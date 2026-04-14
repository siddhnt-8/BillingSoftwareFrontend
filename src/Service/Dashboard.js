import axios from "axios";

const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const fetchDashboardData = async () => {
  return await axios.get(
    "http://localhost:8080/api/v1.0/dashboard",
    getAuthHeader()
  );
};