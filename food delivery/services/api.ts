import axios from "axios";

// Setup basic Axios in a function that takes base url as an argument and returns an instance of axios
export function setupAxios(baseURL: string) {
  const apiClient = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
  });
  return apiClient;
}
