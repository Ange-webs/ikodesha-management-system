import api from "../api/api";

export const createRentPayment = (rentalApplicationId,data) => api.post("/rent-payments/save", data, { params: { rentalApplicationId } });
export const getRentPaymentOfTenant = (nationalId) => api.get(`/rent-payments/tenant/${nationalId}`);
export const deleteRentPayment = (id) => api.delete(`/rent-payments/delete/${id}`);
