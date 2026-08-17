import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";

export function sendJson(response: VercelResponse, status: number, payload: unknown) {
  response.status(status).setHeader("Cache-Control", "no-store").json(payload);
}

export function methodNotAllowed(response: VercelResponse, methods: string[]) {
  response.setHeader("Allow", methods.join(", "));
  sendJson(response, 405, { error: "Method not allowed" });
}

export function getJsonBody(request: VercelRequest): Record<string, unknown> {
  if (!request.body || typeof request.body !== "object" || Array.isArray(request.body)) {
    return {};
  }
  return request.body as Record<string, unknown>;
}

export function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function optionalText(value: unknown, maxLength: number): string | null {
  const parsed = text(value, maxLength);
  return parsed || null;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function requireEnvironment(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export async function requireAdmin(request: VercelRequest) {
  const authorization = request.headers.authorization;
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return null;

  const url = requireEnvironment("SUPABASE_URL");
  const anonKey = requireEnvironment("SUPABASE_ANON_KEY");
  const adminEmail = requireEnvironment("ADMIN_EMAIL").toLowerCase();
  const client = createClient(url, anonKey, { auth: { persistSession: false } });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user?.email || data.user.email.toLowerCase() !== adminEmail) return null;
  return data.user;
}
