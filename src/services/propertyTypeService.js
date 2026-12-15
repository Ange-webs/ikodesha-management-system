import api from "../api/api";

export const getAllPropertyTypes = () => api.get("/property-types/all");
export const createPropertyType = (data) => api.post("/property-types/save", data);
export const updatePropertyType = (id, data) => api.put(`/property-types/update/${id}`, data);
export const deletePropertyType = (id) => api.delete(`/property-types/delete/${id}`);