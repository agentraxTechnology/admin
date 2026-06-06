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

export async function login(email: string, password: string) { return fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); }
export async function getMe() { return fetchAPI('/auth/me'); }
export async function getDashboard() { return fetchAPI('/dashboard'); }

export async function getAdminProjects(params = '') { return fetchAPI(`/projects/admin/all${params}`); }
export async function createProject(data: Record<string, unknown>) { return fetchAPI('/projects', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateProject(id: string, data: Record<string, unknown>) { return fetchAPI(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteProject(id: string) { return fetchAPI(`/projects/${id}`, { method: 'DELETE' }); }
export const getProjects = getAdminProjects;

export async function getAdminServices() { return fetchAPI('/services/admin'); }
export async function createService(data: Record<string, unknown>) { return fetchAPI('/services', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateService(id: string, data: Record<string, unknown>) { return fetchAPI(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteService(id: string) { return fetchAPI(`/services/${id}`, { method: 'DELETE' }); }
export const getServices = getAdminServices;

export async function getAdminBlogs(params = '') { return fetchAPI(`/blogs/admin/all${params}`); }
export async function createBlog(data: Record<string, unknown>) { return fetchAPI('/blogs', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateBlog(id: string, data: Record<string, unknown>) { return fetchAPI(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteBlog(id: string) { return fetchAPI(`/blogs/${id}`, { method: 'DELETE' }); }
export const getBlogs = getAdminBlogs;

export async function getAdminTestimonials() { return fetchAPI('/testimonials/admin'); }
export async function createTestimonial(data: Record<string, unknown>) { return fetchAPI('/testimonials', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateTestimonial(id: string, data: Record<string, unknown>) { return fetchAPI(`/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteTestimonial(id: string) { return fetchAPI(`/testimonials/${id}`, { method: 'DELETE' }); }
export const getTestimonials = getAdminTestimonials;

export async function getLeads(params = '') { return fetchAPI(`/leads${params}`); }
export async function createLead(data: Record<string, unknown>) { return fetchAPI('/leads', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateLead(id: string, data: Record<string, unknown>) { return fetchAPI(`/leads/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteLead(id: string) { return fetchAPI(`/leads/${id}`, { method: 'DELETE' }); }

export async function getContacts(params = '') { return fetchAPI(`/contact${params}`); }
export async function updateContact(id: string, data: Record<string, unknown>) { return fetchAPI(`/contact/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteContact(id: string) { return fetchAPI(`/contact/${id}`, { method: 'DELETE' }); }

export async function getBookings(params = '') { return fetchAPI(`/bookings${params}`); }
export async function updateBooking(id: string, data: Record<string, unknown>) { return fetchAPI(`/bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteBooking(id: string) { return fetchAPI(`/bookings/${id}`, { method: 'DELETE' }); }

export async function getAdminTeam() { return fetchAPI('/team/admin'); }
export async function createTeamMember(data: Record<string, unknown>) { return fetchAPI('/team', { method: 'POST', body: JSON.stringify(data) }); }
export async function updateTeamMember(id: string, data: Record<string, unknown>) { return fetchAPI(`/team/${id}`, { method: 'PUT', body: JSON.stringify(data) }); }
export async function deleteTeamMember(id: string) { return fetchAPI(`/team/${id}`, { method: 'DELETE' }); }
export const getTeam = getAdminTeam;

export async function getMedia() { return fetchAPI('/media'); }
export async function uploadMedia(file: File) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/media`, { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : {}, body: formData });
  if (!res.ok) { const err = await res.json().catch(() => ({ message: 'Upload failed' })); throw new Error(err.message); }
  return res.json();
}
export async function deleteMedia(id: string) { return fetchAPI(`/media/${id}`, { method: 'DELETE' }); }

export async function getSettings() { return fetchAPI('/settings'); }
export async function updateSettings(data: Record<string, unknown>) { return fetchAPI('/settings', { method: 'PUT', body: JSON.stringify(data) }); }
export async function getSEOData() { return fetchAPI('/seo'); }
export async function updateSEOPage(page: string, data: Record<string, unknown>) { return fetchAPI(`/seo/${page}`, { method: 'PUT', body: JSON.stringify(data) }); }
