import { FormEvent, useEffect, useMemo, useState } from "react";
import { adminRequest } from "./lib/adminApi";
import { supabase } from "./lib/supabase";
import type { DashboardStats, Lead, LeadStatus, PortfolioProject, Service, Testimonial, WebsiteSettings } from "./lib/types";

type Section = "dashboard" | "leads" | "services" | "portfolio" | "testimonials" | "settings";
type EditableSection = Exclude<Section, "dashboard" | "leads" | "settings">;
type FormValue = string | number | boolean;
type FormValues = Record<string, FormValue>;

type DashboardPayload = { stats: DashboardStats; recentLeads: Lead[] };
type Editor = { section: EditableSection; item: FormValues; id?: string };

const emptyStats: DashboardStats = { totalLeads: 0, newLeads: 0, contactedLeads: 0, completedLeads: 0, totalServices: 0, totalPortfolioProjects: 0, totalTestimonials: 0 };
const navItems: Array<{ id: Section; label: string; icon: string }> = [
  { id: "dashboard", label: "Overview", icon: "⌂" },
  { id: "leads", label: "Leads", icon: "↗" },
  { id: "services", label: "Services", icon: "✦" },
  { id: "portfolio", label: "Portfolio", icon: "▦" },
  { id: "testimonials", label: "Testimonials", icon: "◌" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

export default function AdminApp() {
  const [sessionReady, setSessionReady] = useState(false);
  const [session, setSession] = useState<{ user: { email?: string | undefined } } | null>(null);
  const [active, setActive] = useState<Section>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<DashboardStats>(emptyStats);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!supabase) {
      setSessionReady(true);
      return undefined;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ? { user: { email: data.session.user.email } } : null);
      setSessionReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ? { user: { email: nextSession.user.email } } : null);
      setSessionReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) void loadData();
  }, [session]);

  async function loadData() {
    setLoading(true);
    try {
      const [dashboard, leadPayload, servicePayload, portfolioPayload, testimonialPayload, settingsPayload] = await Promise.all([
        adminRequest<DashboardPayload>("/api/admin?resource=dashboard"),
        adminRequest<{ leads: Lead[] }>("/api/leads"),
        adminRequest<{ items: Service[] }>("/api/admin?resource=services"),
        adminRequest<{ items: PortfolioProject[] }>("/api/admin?resource=portfolio"),
        adminRequest<{ items: Testimonial[] }>("/api/admin?resource=testimonials"),
        adminRequest<{ item: WebsiteSettings }>("/api/admin?resource=settings"),
      ]);
      setStats(dashboard.stats);
      setRecentLeads(dashboard.recentLeads);
      setLeads(leadPayload.leads);
      setServices(servicePayload.items);
      setPortfolio(portfolioPayload.items);
      setTestimonials(testimonialPayload.items);
      setSettings(settingsPayload.item);
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not load your dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await supabase?.auth.signOut();
    setSession(null);
  }

  if (!sessionReady) return <CenteredMessage message="Preparing your secure workspace..." />;
  if (!supabase) return <CenteredMessage message="Admin configuration is incomplete. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY variables." />;
  if (!session) return <LoginScreen error={loginError} onError={setLoginError} />;

  const sectionLabel = navItems.find((item) => item.id === active)?.label || "Overview";
  return (
    <div className="admin-shell min-h-screen bg-[#070b16] text-snow">
      <div className={`admin-sidebar fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/[0.07] bg-[#0a1020] px-5 py-6 transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 px-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 text-lg text-blue-300 ring-1 ring-blue-400/30">D</div>
          <div><p className="font-display text-sm font-semibold tracking-wide">Dreamvate</p><p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">Network OS</p></div>
        </div>
        <div className="mt-12 px-3"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/60">Workspace</p></div>
        <nav className="mt-4 space-y-1">
          {navItems.map((item) => <button key={item.id} onClick={() => { setActive(item.id); setSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm transition ${active === item.id ? "bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/20" : "text-mist hover:bg-white/[0.04] hover:text-snow"}`}><span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/[0.04] text-xs">{item.icon}</span>{item.label}</button>)}
        </nav>
        <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
          <p className="truncate text-xs text-snow">{session.user.email}</p><p className="mt-1 text-[11px] text-mist">Administrator</p>
          <button onClick={() => void logout()} className="mt-4 text-xs font-medium text-blue-300 transition hover:text-white">Sign out →</button>
        </div>
      </div>
      {sidebarOpen && <button aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-30 bg-black/60 lg:hidden" />}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#070b16]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3"><button onClick={() => setSidebarOpen(true)} className="rounded-xl border border-white/10 px-3 py-2 text-mist lg:hidden">☰</button><div><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-300">Private workspace</p><h1 className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">{sectionLabel}</h1></div></div>
          <div className="flex items-center gap-3"><span className="hidden items-center gap-2 rounded-full border border-white/[0.08] px-3 py-2 text-xs text-mist sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]" />Live system</span><button onClick={() => void loadData()} className="rounded-xl border border-white/10 px-3 py-2 text-xs text-mist transition hover:border-blue-400/40 hover:text-snow">Refresh</button></div>
        </header>
        <div className="mx-auto max-w-[1500px] p-5 sm:p-8 lg:p-10">
          {loading && <div className="mb-5 rounded-2xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 text-sm text-blue-200">Syncing your workspace...</div>}
          {toast && <div className="mb-5 flex items-center justify-between rounded-2xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 text-sm text-blue-100"><span>{toast}</span><button onClick={() => setToast("")} className="text-blue-300">Dismiss</button></div>}
          {active === "dashboard" && <DashboardView stats={stats} recentLeads={recentLeads} onNavigate={setActive} />}
          {active === "leads" && <LeadsView leads={leads} onStatus={async (id, status) => { try { await adminRequest(`/api/leads?id=${id}`, { method: "PATCH", body: JSON.stringify({ status }) }); await loadData(); } catch (error) { setToast(error instanceof Error ? error.message : "Could not update lead."); } }} onDelete={async (id) => { if (!window.confirm("Delete this lead permanently?")) return; try { await adminRequest(`/api/leads?id=${id}`, { method: "DELETE" }); await loadData(); } catch (error) { setToast(error instanceof Error ? error.message : "Could not delete lead."); } }} />}
          {active === "services" && <CollectionView title="Services" description="Keep your offer catalogue clear and current." items={services} columns={["name", "short_description", "is_active"]} labels={{ name: "Service", short_description: "Description", is_active: "Status" }} onAdd={() => setEditor({ section: "services", item: { name: "", short_description: "", full_description: "", icon_url: "", is_active: true } })} onEdit={(item) => setEditor({ section: "services", id: item.id, item: toFormValues(item) })} onDelete={(id) => void removeItem("services", id, loadData, setToast)} />}
          {active === "portfolio" && <CollectionView title="Portfolio" description="Showcase the work that earns the next conversation." items={portfolio} columns={["title", "client_name", "category", "is_published"]} labels={{ title: "Project", client_name: "Client", category: "Category", is_published: "Published" }} onAdd={() => setEditor({ section: "portfolio", item: { title: "", client_name: "", category: "", description: "", image_url: "", project_url: "", is_published: false, is_featured: false } })} onEdit={(item) => setEditor({ section: "portfolio", id: item.id, item: toFormValues(item) })} onDelete={(id) => void removeItem("portfolio", id, loadData, setToast)} />}
          {active === "testimonials" && <CollectionView title="Testimonials" description="Curate the proof behind the Dreamvate promise." items={testimonials} columns={["client_name", "company", "rating", "is_published"]} labels={{ client_name: "Client", company: "Company", rating: "Rating", is_published: "Published" }} onAdd={() => setEditor({ section: "testimonials", item: { client_name: "", company: "", testimonial: "", client_image_url: "", rating: 5, is_published: false } })} onEdit={(item) => setEditor({ section: "testimonials", id: item.id, item: toFormValues(item) })} onDelete={(id) => void removeItem("testimonials", id, loadData, setToast)} />}
          {active === "settings" && settings && <SettingsView settings={settings} onSave={async (next) => { try { await adminRequest("/api/admin?resource=settings", { method: "PATCH", body: JSON.stringify(next) }); await loadData(); setToast("Settings saved successfully."); } catch (error) { setToast(error instanceof Error ? error.message : "Could not save settings."); } }} />}
        </div>
      </main>
      {editor && <EditorModal editor={editor} onClose={() => setEditor(null)} onSaved={async () => { setEditor(null); await loadData(); setToast("Changes saved successfully."); }} onError={setToast} />}
    </div>
  );
}

function LoginScreen({ error, onError }: { error: string; onError: (value: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); onError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) onError("The email or password is incorrect.");
    setBusy(false);
  }
  return <div className="flex min-h-screen items-center justify-center bg-[#070b16] px-5 text-snow"><div className="w-full max-w-md"><div className="mb-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-lg text-blue-300 ring-1 ring-blue-400/30">D</div><div><p className="font-display text-sm font-semibold">Dreamvate Network</p><p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Admin access</p></div></div><div className="rounded-[28px] border border-white/[0.09] bg-white/[0.035] p-7 shadow-2xl shadow-black/20 sm:p-9"><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-300">Private workspace</p><h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">Welcome back.</h1><p className="mt-3 text-sm leading-6 text-mist">Sign in to manage leads, services and the digital presence of Dreamvate Network.</p><form onSubmit={submit} className="mt-8 space-y-5"><label className="block"><span className="mb-2 block text-xs font-medium text-mist">Email</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-blue-400/70" placeholder="admin@example.com" /></label><label className="block"><span className="mb-2 block text-xs font-medium text-mist">Password</span><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-blue-400/70" placeholder="••••••••" /></label>{error && <p className="rounded-xl border border-red-400/20 bg-red-400/10 px-3 py-2.5 text-sm text-red-200">{error}</p>}<button disabled={busy} className="w-full rounded-2xl bg-blue-500 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:opacity-60">{busy ? "Signing in..." : "Sign in to dashboard"}</button></form></div><p className="mt-6 text-center text-xs text-mist/60">Authorized access only · Dreamvate Network</p></div></div>;
}

function DashboardView({ stats, recentLeads, onNavigate }: { stats: DashboardStats; recentLeads: Lead[]; onNavigate: (section: Section) => void }) {
  const cards = [{ label: "Total leads", value: stats.totalLeads, tone: "blue" }, { label: "New leads", value: stats.newLeads, tone: "violet" }, { label: "Contacted", value: stats.contactedLeads, tone: "amber" }, { label: "Completed", value: stats.completedLeads, tone: "emerald" }, { label: "Services", value: stats.totalServices, tone: "slate" }, { label: "Portfolio projects", value: stats.totalPortfolioProjects, tone: "slate" }, { label: "Testimonials", value: stats.totalTestimonials, tone: "slate" }];
  return <div className="space-y-8"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <div key={card.label} className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5"><div className="flex items-start justify-between"><p className="text-xs text-mist">{card.label}</p><span className={`h-2 w-2 rounded-full ${card.tone === "blue" ? "bg-blue-400" : card.tone === "violet" ? "bg-violet-400" : card.tone === "amber" ? "bg-amber-300" : card.tone === "emerald" ? "bg-emerald-300" : "bg-white/30"}`} /></div><p className="mt-6 font-display text-3xl font-semibold tracking-tight">{card.value}</p><p className="mt-2 text-[11px] text-mist/60">Updated just now</p></div>)}</div><div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]"><div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300">Pipeline</p><h2 className="mt-2 font-display text-lg font-semibold">Recent leads</h2></div><button onClick={() => onNavigate("leads")} className="text-xs text-blue-300 hover:text-white">View all →</button></div><div className="mt-6 space-y-3">{recentLeads.length ? recentLeads.map((lead) => <div key={lead.id} className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-black/10 px-4 py-3"><div className="min-w-0"><p className="truncate text-sm font-medium">{lead.full_name}</p><p className="mt-1 truncate text-xs text-mist">{lead.email} {lead.selected_service ? `· ${lead.selected_service}` : ""}</p></div><StatusBadge status={lead.status} /></div>) : <EmptyState message="New inquiries will appear here." />}</div></div><div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-blue-500/15 to-white/[0.03] p-6"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200">Quick actions</p><h2 className="mt-3 font-display text-xl font-semibold">Keep momentum moving.</h2><p className="mt-3 text-sm leading-6 text-mist">Manage the details that make every Dreamvate touchpoint feel intentional.</p><div className="mt-7 space-y-2"><button onClick={() => onNavigate("leads")} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-left text-sm transition hover:border-blue-300/40">Review new leads <span className="float-right text-blue-300">{stats.newLeads} →</span></button><button onClick={() => onNavigate("services")} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-left text-sm transition hover:border-blue-300/40">Update services <span className="float-right text-blue-300">✦</span></button><button onClick={() => onNavigate("settings")} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-left text-sm transition hover:border-blue-300/40">Open settings <span className="float-right text-blue-300">⚙</span></button></div></div></div></div>;
}

function LeadsView({ leads, onStatus, onDelete }: { leads: Lead[]; onStatus: (id: string, status: LeadStatus) => Promise<void>; onDelete: (id: string) => Promise<void> }) {
  const [query, setQuery] = useState(""); const [filter, setFilter] = useState<"all" | LeadStatus>("all");
  const filtered = useMemo(() => leads.filter((lead) => (filter === "all" || lead.status === filter) && [lead.full_name, lead.email, lead.company || "", lead.selected_service || ""].join(" ").toLowerCase().includes(query.toLowerCase())), [leads, filter, query]);
  return <div className="space-y-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm text-mist">Capture every opportunity and keep the pipeline moving.</p></div><div className="flex flex-col gap-3 sm:flex-row"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search leads..." className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm outline-none focus:border-blue-400/60" /><select value={filter} onChange={(event) => setFilter(event.target.value as "all" | LeadStatus)} className="rounded-xl border border-white/10 bg-[#0b1222] px-4 py-2.5 text-sm outline-none"><option value="all">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="completed">Completed</option></select></div></div><div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]"><div className="hidden grid-cols-[1.4fr_1.2fr_1fr_0.8fr_1.1fr] gap-4 border-b border-white/[0.07] px-5 py-4 text-[10px] uppercase tracking-[0.18em] text-mist sm:grid"><span>Lead</span><span>Contact</span><span>Service</span><span>Status</span><span className="text-right">Actions</span></div>{filtered.length ? filtered.map((lead) => <div key={lead.id} className="grid gap-3 border-b border-white/[0.06] px-5 py-4 last:border-0 sm:grid-cols-[1.4fr_1.2fr_1fr_0.8fr_1.1fr] sm:items-center sm:gap-4"><div><p className="text-sm font-medium">{lead.full_name}</p><p className="mt-1 text-xs text-mist">{new Date(lead.created_at).toLocaleDateString()}</p></div><div className="text-xs text-mist"><p className="truncate text-snow">{lead.email}</p><p className="mt-1">{lead.phone || "No phone"}</p></div><p className="text-xs text-mist">{lead.selected_service || "General inquiry"}</p><div><select value={lead.status} onChange={(event) => void onStatus(lead.id, event.target.value as LeadStatus)} className="rounded-full border border-white/10 bg-[#0b1222] px-3 py-1.5 text-xs outline-none"><option value="new">New</option><option value="contacted">Contacted</option><option value="completed">Completed</option></select></div><div className="flex items-center justify-between gap-3 sm:justify-end"><a href={`mailto:${lead.email}`} className="text-xs text-blue-300 hover:text-white">Email →</a><button onClick={() => void onDelete(lead.id)} className="text-xs text-red-300/80 hover:text-red-200">Delete</button></div><div className="rounded-2xl bg-black/15 p-3 text-xs leading-5 text-mist sm:col-span-5"><span className="mr-2 font-medium text-snow">Message:</span>{lead.message}</div></div>) : <EmptyState message="No leads match your filters." />}</div></div>;
}

function toFormValues(item: Record<string, unknown>): FormValues {
  return Object.fromEntries(Object.entries(item).filter(([, value]) => value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean").map(([key, value]) => [key, value === null ? "" : value])) as FormValues;
}

function CollectionView<T extends { id: string }>({ title, description, items, columns, labels, onAdd, onEdit, onDelete }: { title: string; description: string; items: T[]; columns: string[]; labels: Record<string, string>; onAdd: () => void; onEdit: (item: T & Record<string, unknown>) => void; onDelete: (id: string) => void }) {
  return <div className="space-y-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><p className="text-sm text-mist">{description}</p><button onClick={onAdd} className="rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-400">+ Add {title.slice(0, -1)}</button></div><div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]"><div className="hidden grid-cols-[repeat(auto-fit,minmax(0,1fr))_110px] gap-4 border-b border-white/[0.07] px-5 py-4 text-[10px] uppercase tracking-[0.18em] text-mist sm:grid" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr)) 110px` }}>{columns.map((column) => <span key={column}>{labels[column]}</span>)}<span className="text-right">Actions</span></div>{items.length ? items.map((item) => <div key={item.id} className="grid gap-3 border-b border-white/[0.06] px-5 py-4 last:border-0 sm:items-center sm:gap-4" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr)) 110px` }}>{columns.map((column) => <div key={column} className="min-w-0 text-sm"><span className="mr-2 text-[10px] uppercase tracking-wider text-mist sm:hidden">{labels[column]}:</span>{column === "is_active" || column === "is_published" ? <StatusBadge status={(item as T & Record<string, FormValue>)[column] ? "published" : "draft"} /> : <span className="truncate text-mist">{String((item as T & Record<string, FormValue>)[column] ?? "—")}</span>}</div>)}<div className="flex justify-between gap-3 text-xs sm:justify-end"><button onClick={() => onEdit(item as T & Record<string, unknown>)} className="text-blue-300 hover:text-white">Edit</button><button onClick={() => onDelete(item.id)} className="text-red-300/80 hover:text-red-200">Delete</button></div></div>) : <EmptyState message={`No ${title.toLowerCase()} yet.`} />}</div></div>;
}

function SettingsView({ settings, onSave }: { settings: WebsiteSettings; onSave: (settings: Record<string, unknown>) => Promise<void> }) {
  const [form, setForm] = useState({ agency_email: settings.agency_email, phone_number: settings.phone_number, whatsapp_number: settings.whatsapp_number, address: settings.address, business_hours: settings.business_hours, instagram: settings.social_links?.instagram || "", facebook: settings.social_links?.facebook || "", linkedin: settings.social_links?.linkedin || "" });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return <form onSubmit={(event) => { event.preventDefault(); void onSave({ agency_email: form.agency_email, phone_number: form.phone_number, whatsapp_number: form.whatsapp_number, address: form.address, business_hours: form.business_hours, social_links: { instagram: form.instagram, facebook: form.facebook, linkedin: form.linkedin } }); }} className="max-w-4xl space-y-6"><div><p className="text-sm text-mist">A few operational details to keep the public experience accurate.</p></div><div className="grid gap-5 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 sm:grid-cols-2 sm:p-7"><SettingsField label="Agency email" value={form.agency_email} onChange={(value) => update("agency_email", value)} type="email" /><SettingsField label="Phone number" value={form.phone_number} onChange={(value) => update("phone_number", value)} /><SettingsField label="WhatsApp number" value={form.whatsapp_number} onChange={(value) => update("whatsapp_number", value)} /><SettingsField label="Business hours" value={form.business_hours} onChange={(value) => update("business_hours", value)} /><SettingsField label="Address" value={form.address} onChange={(value) => update("address", value)} /><SettingsField label="Instagram URL" value={form.instagram} onChange={(value) => update("instagram", value)} /><SettingsField label="Facebook URL" value={form.facebook} onChange={(value) => update("facebook", value)} /><SettingsField label="LinkedIn URL" value={form.linkedin} onChange={(value) => update("linkedin", value)} /></div><button className="rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400">Save settings</button></form>;
}

function SettingsField({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) { return <label className="block"><span className="mb-2 block text-xs text-mist">{label}</span><input type={type} value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm outline-none focus:border-blue-400/60" /></label>; }

function EditorModal({ editor, onClose, onSaved, onError }: { editor: Editor; onClose: () => void; onSaved: () => Promise<void>; onError: (message: string) => void }) {
  const [form, setForm] = useState<FormValues>(editor.item); const [busy, setBusy] = useState(false);
  const update = (key: string, value: FormValue) => setForm((current) => ({ ...current, [key]: value }));
  async function submit(event: FormEvent) { event.preventDefault(); setBusy(true); try { const path = editor.id ? `/api/admin?resource=${editor.section}&id=${editor.id}` : `/api/admin?resource=${editor.section}`; await adminRequest(path, { method: editor.id ? "PATCH" : "POST", body: JSON.stringify(form) }); await onSaved(); } catch (error) { onError(error instanceof Error ? error.message : "Could not save changes."); } finally { setBusy(false); } }
  const fields = editor.section === "services" ? [{ key: "name", label: "Service name" }, { key: "short_description", label: "Short description" }, { key: "full_description", label: "Full description", area: true }, { key: "icon_url", label: "Icon or image URL" }, { key: "is_active", label: "Active", checkbox: true }] : editor.section === "portfolio" ? [{ key: "title", label: "Project title" }, { key: "client_name", label: "Client name" }, { key: "category", label: "Category" }, { key: "description", label: "Description", area: true }, { key: "image_url", label: "Project image URL" }, { key: "project_url", label: "Project URL" }, { key: "is_published", label: "Published", checkbox: true }, { key: "is_featured", label: "Featured", checkbox: true }] : [{ key: "client_name", label: "Client name" }, { key: "company", label: "Company" }, { key: "testimonial", label: "Testimonial", area: true }, { key: "client_image_url", label: "Client image URL" }, { key: "rating", label: "Rating (1–5)" }, { key: "is_published", label: "Published", checkbox: true }];
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"><div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/10 bg-[#0d1527] p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300">{editor.id ? "Edit" : "Create"} {editor.section}</p><h2 className="mt-2 font-display text-2xl font-semibold">{editor.id ? "Refine the details" : "Add something new"}</h2></div><button onClick={onClose} className="rounded-xl border border-white/10 px-3 py-2 text-mist hover:text-white">×</button></div><form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">{fields.map((field) => field.checkbox ? <label key={field.key} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-black/10 px-4 py-3 text-sm sm:col-span-2"><input type="checkbox" checked={Boolean(form[field.key])} onChange={(event) => update(field.key, event.target.checked)} className="h-4 w-4 accent-blue-500" />{field.label}</label> : <label key={field.key} className={`block ${field.area ? "sm:col-span-2" : ""}`}><span className="mb-2 block text-xs text-mist">{field.label}</span>{field.area ? <textarea required={field.key === "testimonial"} rows={5} value={String(form[field.key] ?? "")} onChange={(event) => update(field.key, event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm outline-none focus:border-blue-400/60" /> : <input required={field.key === "name" || field.key === "title" || field.key === "client_name"} type={field.key === "rating" ? "number" : "text"} min={field.key === "rating" ? 1 : undefined} max={field.key === "rating" ? 5 : undefined} value={String(form[field.key] ?? "")} onChange={(event) => update(field.key, field.key === "rating" ? Number(event.target.value) : event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm outline-none focus:border-blue-400/60" />}</label>)}<div className="flex justify-end gap-3 border-t border-white/[0.07] pt-5 sm:col-span-2"><button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-mist hover:text-white">Cancel</button><button disabled={busy} className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-400 disabled:opacity-60">{busy ? "Saving..." : "Save changes"}</button></div></form></div></div>;
}

async function removeItem(resource: EditableSection, id: string, reload: () => Promise<void>, setToast: (value: string) => void) { if (!window.confirm("Delete this item permanently?")) return; try { await adminRequest(`/api/admin?resource=${resource}&id=${id}`, { method: "DELETE" }); await reload(); setToast("Item deleted."); } catch (error) { setToast(error instanceof Error ? error.message : "Could not delete item."); } }
function StatusBadge({ status }: { status: string }) { const styles: Record<string, string> = { new: "border-blue-300/20 bg-blue-400/10 text-blue-200", contacted: "border-amber-300/20 bg-amber-400/10 text-amber-200", completed: "border-emerald-300/20 bg-emerald-400/10 text-emerald-200", published: "border-emerald-300/20 bg-emerald-400/10 text-emerald-200", draft: "border-white/10 bg-white/[0.05] text-mist" }; return <span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-medium capitalize ${styles[status] || styles.draft}`}>{status}</span>; }
function EmptyState({ message }: { message: string }) { return <div className="px-5 py-12 text-center text-sm text-mist">{message}</div>; }
function CenteredMessage({ message }: { message: string }) { return <div className="flex min-h-screen items-center justify-center bg-[#070b16] px-6 text-center text-sm text-mist">{message}</div>; }
