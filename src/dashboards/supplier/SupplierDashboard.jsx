import { Link, Outlet } from "react-router-dom";

const SupplierDashboard = () => {
  return (
    <div className="supplier-dashboard">
      <h1 className="supplier-title">Supplier Dashboard</h1>

      <nav className="supplier-nav">
        <Link to="/supplier/dashboard/order-list">
          Order List
        </Link>
        {/* 
        <Link to="/supplier/dashboard/update-order-status">
          Update Order Status
        </Link> 
        */}
      </nav>

      <div className="supplier-content">
        <Outlet />
      </div>
    </div>
  );
};

export default SupplierDashboard;
