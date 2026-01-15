import React from "react";
import { Link, Outlet } from "react-router-dom";
 // make sure this path is correct

const TechnicianDashboard = () => {
  return (
    <div className="technician-dashboard">
      <h1 className="technician-title">Technician Dashboard</h1>

      <nav className="technician-nav">
        <Link to="/technician/dashboard/maintenance-list">
          Maintenance List
        </Link>
        {/* <Link to="/technician/dashboard/update-maintenance">
          Update Maintenance
        </Link> */}
      </nav>

      <div className="technician-content">
        <Outlet />
      </div>
    </div>
  );
};

export default TechnicianDashboard;
