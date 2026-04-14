import axios from "axios";

// ✅ Only send token if it exists
const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    : {}; // ✅ no header if no token
};

// ✅ GET latest orders
export const latestOrders = async () => {
  return await axios.get(
    "http://localhost:8080/api/v1.0/orders/latest",
    getAuthHeader()
  );
};

// ✅ CREATE order
export const createOrder = async (order) => {
  return await axios.post(
    "http://localhost:8080/api/v1.0/orders",
    order,
    getAuthHeader()
  );
};

// ✅ DELETE order
export const deleteOrder = async (id) => {
  return await axios.delete(
    `http://localhost:8080/api/v1.0/orders/${id}`,
    getAuthHeader()
  );
};