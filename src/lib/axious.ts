import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://your-api.com/api",
  withCredentials: true, // agar cookies use ho rahi ho
  headers: {
    "Content-Type": "application/json",
  },
});

