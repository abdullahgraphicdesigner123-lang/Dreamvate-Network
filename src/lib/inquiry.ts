/** A successful HTTP response alone does not prove that a lead was saved. */
export async function submitInquiry(data: Record<string, FormDataEntryValue>): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    const payload: unknown = await response.json().catch(() => null);
    const result = payload && typeof payload === "object" ? payload as Record<string, unknown> : null;
    if (!response.ok || result?.success !== true) {
      throw new Error(typeof result?.error === "string" ? result.error : "We could not confirm your inquiry. Please try again or contact us directly.");
    }
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("The request took too long. We could not confirm delivery; please contact us directly before resending.");
    }
    if (error instanceof TypeError) {
      throw new Error("We could not confirm delivery. Check your connection or contact us directly before resending.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
