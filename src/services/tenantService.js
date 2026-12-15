import api from "../api/api";

export const getAlltenants = () => api.get("/tenants/all");
export const searchTenantsByLastName = (lastName) => api.get("/tenants/by-last-name", { params: { lastName } });
export const getTenantsOfRentalAgent =(rentalAgentId) => api.get(`/tenants/by-rental-agent/${rentalAgentId}`);
export const createTenant = (data) => api.post("/tenants/save", data);
export const updateTenant = (id, data) => api.put(`/tenants/update/${id}`, data);
export const deleteTenant = (id) => api.delete(`/tenants/delete/${id}`);
