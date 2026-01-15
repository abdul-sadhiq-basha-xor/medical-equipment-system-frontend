import React, { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../api/supplierService";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  // Format date for display
  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  // Fetch orders from backend
  const fetchOrders = () => {
    getAllOrders()
      .then(res => {
        // Safety: ensure we always have an array
        const data = res.data;
        if (Array.isArray(data)) {
          setOrders(data);
        } else if (Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch orders:", err);
        setOrders([]);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle completing an order
  const handleComplete = (orderId) => {
    updateOrderStatus(orderId, "COMPLETED")
      .then(fetchOrders) // Refresh orders after update
      .catch(err => console.error("Failed to update order:", err));
  };

  return (
    <div className="table-container">
      <h2>Order List</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Order Date</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Equipment</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(orders) && orders.length > 0 ? (
            orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{formatDate(order.orderDate)}</td>
                <td>{order.quantity}</td>
                <td>{order.status}</td>
                <td>{order.equipment?.name || order.equipment?.id || "-"}</td>
                <td>
                  <button className="btn btn-success"
                    onClick={() => handleComplete(order.id)}
                    disabled={order.status === "COMPLETED"}
                  >
                    Complete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
