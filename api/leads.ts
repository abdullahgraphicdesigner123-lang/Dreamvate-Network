import type { VercelRequest, VercelResponse } from "@vercel/node";
import type { Lead, LeadStatus } from "../src/lib/types";
import { notifyAdminOfLead } from "./_lib/notifications";
import {
  getJsonBody,
  isValidEmail,
  methodNotAllowed,
  optionalText,
  requireAdmin,
  sendJson,
  text,
} from "./_lib/http";
import { getAdminClient } from "./_lib/supabase";

const allowedStatuses: LeadStatus[] = ["new", "contacted", "completed"];

export default async function handler(request: VercelRequest, response: VercelResponse) {
  try {
    if (request.method === "POST") {
      return await createLead(request, response);
    }

    const user = await requireAdmin(request);
    if (!user) return sendJson(response, 401, { error: "Unauthorized" });

    if (request.method === "GET") return await listLeads(request, response);
    if (request.method === "PATCH") return await updateLead(request, response);
    if (request.method === "DELETE") return await deleteLead(request, response);
    return methodNotAllowed(response, ["GET", "POST", "PATCH", "DELETE"]);
  } catch (error) {
    console.error("Lead API error", error);
    return sendJson(response, 500, { error: "Unable to process lead request" });
  }
}

async function createLead(request: VercelRequest, response: VercelResponse) {
  const body = getJsonBody(request);
  if (text(body.website, 80)) return sendJson(response, 201, { success: true });

  const fullName = text(body.full_name ?? body.fullName, 120);
  const email = text(body.email, 254).toLowerCase();
  const message = text(body.message, 4000);
  if (fullName.length < 2 || !isValidEmail(email) || message.length < 5) {
    return sendJson(response, 400, { error: "Please provide a valid name, email, and message." });
  }

  const leadPayload = {
    full_name: fullName,
    email,
    phone: optionalText(body.phone, 40),
    company: optionalText(body.company, 160),
    selected_service: optionalText(body.selected_service ?? body.selectedService, 120),
    message,
    status: "new",
  };

  const { data, error } = await getAdminClient().from("leads").insert(leadPayload).select("*").single();
  if (error || !data) {
    console.error("Lead insert error", error);
    return sendJson(response, 500, { error: "Unable to save your inquiry right now." });
  }

  try {
    await notifyAdminOfLead(data as Lead);
  } catch (error) {
    console.error("Lead notification error", error);
  }

  return sendJson(response, 201, { success: true, lead: data });
}

async function listLeads(request: VercelRequest, response: VercelResponse) {
  const status = typeof request.query.status === "string" ? request.query.status : "";
  let query = getAdminClient().from("leads").select("*").order("created_at", { ascending: false });
  if (allowedStatuses.includes(status as LeadStatus)) query = query.eq("status", status);
  const { data, error } = await query;
  if (error) return sendJson(response, 500, { error: "Unable to load leads" });
  return sendJson(response, 200, { leads: data || [] });
}

async function updateLead(request: VercelRequest, response: VercelResponse) {
  const id = typeof request.query.id === "string" ? request.query.id : "";
  const status = getJsonBody(request).status;
  if (!id || !allowedStatuses.includes(status as LeadStatus)) {
    return sendJson(response, 400, { error: "A valid lead id and status are required." });
  }
  const { data, error } = await getAdminClient().from("leads").update({ status }).eq("id", id).select("*").single();
  if (error || !data) return sendJson(response, 404, { error: "Lead not found" });
  return sendJson(response, 200, { lead: data });
}

async function deleteLead(request: VercelRequest, response: VercelResponse) {
  const id = typeof request.query.id === "string" ? request.query.id : "";
  if (!id) return sendJson(response, 400, { error: "A lead id is required." });
  const { error } = await getAdminClient().from("leads").delete().eq("id", id);
  if (error) return sendJson(response, 500, { error: "Unable to delete lead" });
  return sendJson(response, 204, null);
}
