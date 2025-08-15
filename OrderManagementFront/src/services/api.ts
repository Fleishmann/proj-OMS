import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7262"
});

export default api;