import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://172.18.8.158:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
//   withCredentials: true, // 쿠키 인증 필요한 경우
});

export default api;
