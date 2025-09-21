import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5050/api", // backend running port
  withCredentials: true, // required to send cookies
});

export const signup = async (data) => {
  return API.post("/auth/signup", data);
};

export const login = async (data) => {
  return API.post("/auth/login", data);
};

export const logout = async () => {
  return API.get("/auth/logout");
};
