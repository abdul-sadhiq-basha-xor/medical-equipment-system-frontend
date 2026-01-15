import { Link, Outlet } from "react-router-dom";


const HospitalDashboard = () => {
  return (
    <div className="hospital-dashboard">
      <h1 className="hospital-title">Hospital Dashboard</h1>

      <nav className="hospital-nav">
        <Link to="/hospital/dashboard/create-hospital">Create Hospital</Link>
        <Link to="/hospital/dashboard/view-hospitals">View Hospitals</Link>
        <Link to="/hospital/dashboard/my-hospitals">My Hospitals</Link>
        <Link to="/hospital/dashboard/add-equipment">Add Equipment</Link>
        <Link to="/hospital/dashboard/view-equipment">View Equipment</Link>
        <Link to="/hospital/dashboard/schedule-maintenance">Schedule Maintenance</Link>
        <Link to="/hospital/dashboard/order-equipment">Order Equipment</Link>
      </nav>

      <div className="hospital-content">
        <Outlet />
      </div>
    </div>
  );
};

export default HospitalDashboard;
