import axios from "axios";

const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const addItem = async (item) => {
  return await axios.post(
    "http://localhost:8080/api/v1.0/admin/items",
    item,
    getAuthHeader()
  );
};

export const deleteItem = async (itemId) => {
  return await axios.delete(
    `http://localhost:8080/api/v1.0/admin/items/${itemId}`,
    getAuthHeader()
  );
};

export const fetchItems = async () => {
  return await axios.get(
    "http://localhost:8080/api/v1.0/items",
    getAuthHeader()
  );
};