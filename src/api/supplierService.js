import axiosInstance from "./axiosConfig"; // adjust path if needed

export const getAllOrders = () => {
  return axiosInstance.get("/supplier/orders");
};

export const updateOrderStatus = (orderId, newStatus) => {
  return axiosInstance.put(
    `/supplier/order/update/${orderId}?newStatus=${newStatus}`
  );
};
