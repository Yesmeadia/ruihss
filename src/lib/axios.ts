import axios from "axios";

/**
 * Shared Axios instance configured for internal Next.js API routes
 * and ready to point to a future Laravel backend via NEXT_PUBLIC_API_BASE_URL.
 */
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default apiClient;
