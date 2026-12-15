import api from "../api/api";
export const getRentalAgents = () => api.get("/rental-agents/all");
export const getRentalAgentById = (id) => api.get(`/rental-agents/${id}`);
export const createRentalAgent = (data) => api.post("/rental-agents/save", data);
export const updateRentalAgent = (id, data) => api.put(`/rental-agents/update/${id}`, data);
export const deleteRentalAgent = (id) => api.delete(`/rental-agents/delete/${id}`);
export const addPropertyToRentalAgent = (rentalAgentId, propertyId) => api.put(`/rental-agents/${rentalAgentId}/property-types/${propertyTypeId}`);
export const changeRentalZone = (rentalAgentId, zoneNumber)=> api.patch (`/rental-agents/${rentalAgentId}/zone/`, null, { params: { zoneNumber } });
