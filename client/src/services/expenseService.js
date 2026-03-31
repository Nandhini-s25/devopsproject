import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

const authConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const fetchExpenses = async (filters, token) => {
  const { data } = await api.get("/expenses", {
    ...authConfig(token),
    params: filters,
  });
  return data;
};

export const createExpense = async (payload, token) => {
  const { data } = await api.post("/expenses", payload, authConfig(token));
  return data;
};

export const updateExpense = async (id, payload, token) => {
  const { data } = await api.put(`/expenses/${id}`, payload, authConfig(token));
  return data;
};

export const deleteExpense = async (id, token) => {
  const { data } = await api.delete(`/expenses/${id}`, authConfig(token));
  return data;
};
