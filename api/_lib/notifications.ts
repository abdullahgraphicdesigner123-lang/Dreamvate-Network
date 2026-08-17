import type { Lead } from "../../src/lib/types";

export async function notifyAdminOfLead(lead: Lead) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !recipient || !from) return { sent: false, reason: "Email environment variables are not configured" };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      subject: `New Dreamvate Network lead from ${lead.full_name}`,
      text: [
        `Name: ${lead.full_name}`,
        `Email: ${lead.email}`,
        `Phone: ${lead.phone || "Not provided"}`,
        `Company: ${lead.company || "Not provided"}`,
        `Service: ${lead.selected_service || "Not specified"}`,
        "",
        lead.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Email notification failed: ${details.slice(0, 300)}`);
  }

  return { sent: true };
}
