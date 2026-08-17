export type LeadStatus = "new" | "contacted" | "completed";

export interface Lead {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  selected_service: string | null;
  message: string;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  short_description: string;
  full_description: string | null;
  icon_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client_name: string | null;
  category: string | null;
  description: string | null;
  image_url: string | null;
  project_url: string | null;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  company: string | null;
  testimonial: string;
  client_image_url: string | null;
  rating: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface WebsiteSettings {
  id: string;
  agency_email: string;
  phone_number: string;
  whatsapp_number: string;
  social_links: Record<string, string>;
  address: string;
  business_hours: string;
  updated_at: string;
}

export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  completedLeads: number;
  totalServices: number;
  totalPortfolioProjects: number;
  totalTestimonials: number;
}
