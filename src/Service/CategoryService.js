import axios from "axios";

const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const addCategory =  async (category) => {
  return await axios.post(
    "http://localhost:8080/api/v1.0/admin/categories",
    category,
    getAuthHeader()
  );
};

export const deleteCategory = async (id) => {
  return await axios.delete(
    `http://localhost:8080/api/v1.0/admin/categories/${id}`,
    getAuthHeader()
  );
};

export const fetchCategories = async () => {
  return await axios.get(
    "http://localhost:8080/api/v1.0/categories",
    getAuthHeader()
  );
};