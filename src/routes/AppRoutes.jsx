import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "../auth/AuthPage";
import ProtectedRoute from "../auth/ProtectedRoute";
import HospitalDashboard from "../dashboards/hospital/HospitalDashboard";
import TechnicianDashboard from "../dashboards/technician/TechnicianDashboard";
import SupplierDashboard from "../dashboards/supplier/SupplierDashboard";
import PrivateLayout from "../components/PrivateLayout";
import CreateHospital from "../dashboards/hospital/CreateHospital";
import ViewHospitals from "../dashboards/hospital/ViewHospitals";
import AddEquipment from "../dashboards/hospital/AddEquipment";
import ViewEquipments from "../dashboards/hospital/ViewEquipments";
import ScheduleMaintenance from "../dashboards/hospital/ScheduleMaintenance";
import OrderEquipment from "../dashboards/hospital/OrderEquipment";
import MaintenanceList from "../dashboards/technician/MaintenanceList";
import OrderList from "../dashboards/supplier/OrderList";
import UpdateOrderStatus from "../dashboards/supplier/UpdateOrderStatus";
import MyHospitals from "../dashboards/hospital/MyHospitals";


const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<AuthPage />} />

      {/* Hospital */}
        <Route
            path="/hospital/dashboard/*"
            element={
                <ProtectedRoute role="HOSPITAL">
                <PrivateLayout>
                    <HospitalDashboard />
                </PrivateLayout>
                </ProtectedRoute>
            }
            >
            <Route path="create-hospital" element={<CreateHospital />} />
            <Route path="view-hospitals" element={<ViewHospitals />} />
            <Route path="my-hospitals" element={<MyHospitals />} />
            <Route path="add-equipment" element={<AddEquipment />} />
            <Route path="view-equipment" element={<ViewEquipments />} />

            <Route path="schedule-maintenance" element={<ScheduleMaintenance />} />
            <Route path="order-equipment" element={<OrderEquipment />} />
        </Route>

        <Route
        path="/technician/dashboard/*"
        element={
            <ProtectedRoute role="TECHNICIAN">
            <PrivateLayout>
                <TechnicianDashboard />
            </PrivateLayout>
            </ProtectedRoute>
        }
        >
        <Route path="maintenance-list" element={<MaintenanceList />} />
       

        </Route>

        <Route
        path="/supplier/dashboard/*"
        element={
            <ProtectedRoute role="SUPPLIER">
            <PrivateLayout>
                <SupplierDashboard />
            </PrivateLayout>
            </ProtectedRoute>
        }
        >
            <Route path="order-list" element={<OrderList/>}/>
            <Route path="update-order-status" element={<UpdateOrderStatus/>}/>


        </Route>
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
      
    </Routes>
  );
};

export default AppRoutes;
