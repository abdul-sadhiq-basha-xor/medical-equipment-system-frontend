import { data } from "react-router-dom";
import axios from "./axiosConfig";

export const createHospital = (data) => {
  return axios.post("/hospital/my/create", data);
};


export const getHospitals = () => {
  return axios.get("/hospital");
};

export const getMyHospitals  =()=>{
    return axios.get("/hospital/my")
}

export const addEquipment = (hospitalId, data) => {
  return axios.post(`/hospital/equipment?hospitalId=${hospitalId}`, data);
};



export const getHospitalEquipment = (hospitalId) => {
  return axios.get(`/hospital/equipment/${hospitalId}`);
};


// Schedule maintenance for an equipment
export const scheduleMaintenance = (equipmentId, maintenanceData) => {
  return axios.post(`/hospital/maintenance/schedule?equipmentId=${equipmentId}`, maintenanceData);
};

export const placeOrder = (equipmentId, data) => {
  return axios.post(`/hospital/order?equipmentId=${equipmentId}`, data);
};
