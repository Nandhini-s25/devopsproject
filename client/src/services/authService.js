import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

export const registerUser = async (payload) => {
  const { data } = await api.post("/register", payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post("/login", payload);
  return data;
};

export const fetchCurrentUser = async (token) => {
  const { data } = await api.get("/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
