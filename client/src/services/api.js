import axios from "axios";

const api = axios.create({
  baseURL: "https://foodcloud-api.onrender.com/",
});

export default api;