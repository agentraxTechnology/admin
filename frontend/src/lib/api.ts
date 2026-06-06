const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> || {}),
  };
  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

export async function getProjects(params = '') { return fetchAPI(`/projects${params}`); }
export async function getProject(slug: string) { return fetchAPI(`/projects/${slug}`); }
export async function getServices() { return fetchAPI('/services'); }
export async function getTestimonials() { return fetchAPI('/testimonials'); }
export async function getBlogs(params = '') { return fetchAPI(`/blogs${params}`); }
export async function getBlog(slug: string) { return fetchAPI(`/blogs/${slug}`); }
export async function getTeamMembers() { return fetchAPI('/team'); }
export async function getSettings() { return fetchAPI('/settings'); }
export async function getSEOData() { return fetchAPI('/seo'); }

export async function createContact(data: Record<string, unknown>) { return fetchAPI('/contact', { method: 'POST', body: JSON.stringify(data) }); }
export async function createBooking(data: Record<string, unknown>) { return fetchAPI('/bookings', { method: 'POST', body: JSON.stringify(data) }); }
export async function createLead(data: Record<string, unknown>) { return fetchAPI('/leads', { method: 'POST', body: JSON.stringify(data) }); }
