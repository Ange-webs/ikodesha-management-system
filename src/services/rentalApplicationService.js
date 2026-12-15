import api from "../api/api";

export const getAllRentalApplications = () => api.get("/rental-applications/all");
export const getRentalApplicationByStatus = (status) => api.get("/rental-applications/by-status", { params: { status } });
export const getRentalApplicationsBettween = (start, end) => api.get("/rental-applications/between", { params: { start, end } });
export const getRentalApplicationsStats = () =>api.get("/rental-applications/stats/by-status");
export const getRentalApplicationsById = (id) => api.get(`/rental-applications/${id}`);
export const createRentalApplication = (data) => api.post("/rental-applications/save", data);
export const changeRentalApplicationStatus = (id, status) => api.patch(`/rental-applications/${id}/status`, null, { params: { status } });
export const deleteRentalApplication = (id) => api.delete(`/rental-applications/delete/${id}`);
