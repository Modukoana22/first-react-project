import axios from "axios";

const api = axios.create({
  baseURL: "https://verp-dev-api.sethala.com",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

export default api;
