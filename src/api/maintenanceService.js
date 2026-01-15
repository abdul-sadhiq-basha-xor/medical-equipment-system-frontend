import axios from "./axiosConfig";

export const getAllMaintenance = () => axios.get("/technician/maintenance");

export const updateMaintenance = (maintenanceId, data) =>
  axios.put(`/technician/maintenance/update/${maintenanceId}`, data);

export const deleteMaintenance = (maintenanceId) =>
  axios.delete(`/technician/maintenance/${maintenanceId}`);
