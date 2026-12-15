import api  from "../api/api";

export const getAllZones = () => api.get("/zones/all");
export const getFreeZones = () => api.get("/zones/free");
export const createZone = (data) => api.post("/zones/save", data);
export const updateZone = (id, data) => api.put(`/zones/update/${id}`, data);
export const deleteZone = (id) => api.delete(`/zones/delete/${id}`);
