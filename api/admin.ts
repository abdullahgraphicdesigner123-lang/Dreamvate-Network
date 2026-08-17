import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  getJsonBody,
  methodNotAllowed,
  optionalText,
  requireAdmin,
  sendJson,
  text,
} from "./_lib/http";
import { getAdminClient } from "./_lib/supabase";

const tables = {
  services: "services",
  portfolio: "portfolio_projects",
  testimonials: "testimonials",
  settings: "website_settings",
} as const;

type Resource = keyof typeof tables;

export default async function handler(request: VercelRequest, response: VercelResponse) {
  try {
    const user = await requireAdmin(request);
    if (!user) return sendJson(response, 401, { error: "Unauthorized" });

    const resource = typeof request.query.resource === "string" ? request.query.resource as Resource : "dashboard";
    if (resource === "dashboard" && request.method === "GET") return await dashboard(response);
    if (!(resource in tables)) return sendJson(response, 400, { error: "Unknown admin resource" });

    if (request.method === "GET") return await listResource(resource, response);
    if (request.method === "POST") return await createResource(resource, request, response);
    if (request.method === "PATCH") return await updateResource(resource, request, response);
    if (request.method === "DELETE") return await deleteResource(resource, request, response);
    return methodNotAllowed(response, ["GET", "POST", "PATCH", "DELETE"]);
  } catch (error) {
    console.error("Admin API error", error);
    return sendJson(response, 500, { error: "Unable to process admin request" });
  }
}

async function dashboard(response: VercelResponse) {
  const client = getAdminClient();
  const [leads, newLeads, contactedLeads, completedLeads, services, projects, testimonials, recent] = await Promise.all([
    client.from("leads").select("id", { count: "exact", head: true }),
    client.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    client.from("leads").select("id", { count: "exact", head: true }).eq("status", "contacted"),
    client.from("leads").select("id", { count: "exact", head: true }).eq("status", "completed"),
    client.from("services").select("id", { count: "exact", head: true }),
    client.from("portfolio_projects").select("id", { count: "exact", head: true }),
    client.from("testimonials").select("id", { count: "exact", head: true }),
    client.from("leads").select("*").order("created_at", { ascending: false }).limit(6),
  ]);

  const firstError = [leads, newLeads, contactedLeads, completedLeads, services, projects, testimonials, recent].find((item) => item.error);
  if (firstError?.error) return sendJson(response, 500, { error: "Unable to load dashboard data" });

  return sendJson(response, 200, {
    stats: {
      totalLeads: leads.count || 0,
      newLeads: newLeads.count || 0,
      contactedLeads: contactedLeads.count || 0,
      completedLeads: completedLeads.count || 0,
      totalServices: services.count || 0,
      totalPortfolioProjects: projects.count || 0,
      totalTestimonials: testimonials.count || 0,
    },
    recentLeads: recent.data || [],
  });
}

async function listResource(resource: Resource, response: VercelResponse) {
  const table = tables[resource];
  if (resource === "settings") {
    const { data, error } = await getAdminClient().from(table).select("*").eq("id", "default").maybeSingle();
    if (error) return sendJson(response, 500, { error: "Unable to load settings" });
    return sendJson(response, 200, { item: data || defaultSettings() });
  }

  const { data, error } = await getAdminClient().from(table).select("*").order("created_at", { ascending: false });
  if (error) return sendJson(response, 500, { error: `Unable to load ${resource}` });
  return sendJson(response, 200, { items: data || [] });
}

async function createResource(resource: Resource, request: VercelRequest, response: VercelResponse) {
  const body = getJsonBody(request);
  const payload = resourcePayload(resource, body);
  if (payload.error) return sendJson(response, 400, { error: payload.error });

  const { data, error } = await getAdminClient().from(tables[resource]).upsert(payload.data, { onConflict: resource === "settings" ? "id" : undefined }).select("*").single();
  if (error || !data) return sendJson(response, 500, { error: `Unable to create ${resource}` });
  return sendJson(response, 201, { item: data });
}

async function updateResource(resource: Resource, request: VercelRequest, response: VercelResponse) {
  const body = getJsonBody(request);
  const id = resource === "settings" ? "default" : typeof request.query.id === "string" ? request.query.id : "";
  if (!id) return sendJson(response, 400, { error: "An item id is required." });
  const payload = resourcePayload(resource, body, true);
  if (payload.error) return sendJson(response, 400, { error: payload.error });

  const { data, error } = await getAdminClient().from(tables[resource]).update(payload.data).eq("id", id).select("*").single();
  if (error || !data) return sendJson(response, 404, { error: `${resource} item not found` });
  return sendJson(response, 200, { item: data });
}

async function deleteResource(resource: Resource, request: VercelRequest, response: VercelResponse) {
  if (resource === "settings") return sendJson(response, 400, { error: "Settings cannot be deleted." });
  const id = typeof request.query.id === "string" ? request.query.id : "";
  if (!id) return sendJson(response, 400, { error: "An item id is required." });
  const { error } = await getAdminClient().from(tables[resource]).delete().eq("id", id);
  if (error) return sendJson(response, 500, { error: `Unable to delete ${resource} item` });
  return sendJson(response, 204, null);
}

function resourcePayload(resource: Resource, body: Record<string, unknown>, partial = false): { data?: Record<string, unknown>; error?: string } {
  if (resource === "settings") {
    return {
      data: {
        id: "default",
        agency_email: text(body.agency_email, 254),
        phone_number: text(body.phone_number, 50),
        whatsapp_number: text(body.whatsapp_number, 50),
        social_links: typeof body.social_links === "object" && body.social_links ? body.social_links : {},
        address: text(body.address, 300),
        business_hours: text(body.business_hours, 200),
      },
    };
  }

  if (resource === "services") {
    const name = text(body.name, 120);
    if (!partial && !name) return { error: "Service name is required." };
    return {
      data: {
        ...(name ? { name } : {}),
        short_description: text(body.short_description, 300),
        full_description: optionalText(body.full_description, 3000),
        icon_url: optionalText(body.icon_url, 1000),
        is_active: typeof body.is_active === "boolean" ? body.is_active : true,
      },
    };
  }

  if (resource === "portfolio") {
    const title = text(body.title, 160);
    if (!partial && !title) return { error: "Project title is required." };
    return {
      data: {
        ...(title ? { title } : {}),
        client_name: optionalText(body.client_name, 160),
        category: optionalText(body.category, 120),
        description: optionalText(body.description, 3000),
        image_url: optionalText(body.image_url, 1000),
        project_url: optionalText(body.project_url, 1000),
        is_published: typeof body.is_published === "boolean" ? body.is_published : false,
        is_featured: typeof body.is_featured === "boolean" ? body.is_featured : false,
      },
    };
  }

  const clientName = text(body.client_name, 160);
  const testimonial = text(body.testimonial, 3000);
  if (!partial && (!clientName || !testimonial)) return { error: "Client name and testimonial are required." };
  const rating = Number(body.rating);
  return {
    data: {
      ...(clientName ? { client_name: clientName } : {}),
      ...(testimonial ? { testimonial } : {}),
      company: optionalText(body.company, 160),
      client_image_url: optionalText(body.client_image_url, 1000),
      rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, Math.round(rating))) : 5,
      is_published: typeof body.is_published === "boolean" ? body.is_published : false,
    },
  };
}

function defaultSettings() {
  return {
    id: "default",
    agency_email: "",
    phone_number: "",
    whatsapp_number: "",
    social_links: {},
    address: "",
    business_hours: "",
  };
}
