// services/api.ts
import axios from "axios";

// console.log(
//   "HOST API base URL from environment variable:",
//   import.meta.env.VITE_HOST_API_URL,
// );
console.log(
  "LOCAL API base URL from environment variable:",
  import.meta.env.VITE_LOCAL_API_URL,
);
export const api = axios.create({
  baseURL: import.meta.env.VITE_HOST_API_URL,
});
