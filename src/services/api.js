import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",
  withCredentials: true,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

const getErrorMessage = (error) => {
  const serverMessage = error?.response?.data?.message;

  if (serverMessage) {
    return serverMessage;
  }

  if (typeof error?.response?.data === "string" && error.response.data.trim()) {
    return error.response.data;
  }

  if (error?.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};

API.interceptors.request.use((config) => {
  config.headers = {
    ...(config.headers || {}),
    Accept: "application/json",
  };

  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = getErrorMessage(error);

    if (status === 401) {
      console.info("Session expired or not authenticated.");
    } else if (status === 403) {
      console.info("You are not allowed to perform this action.");
    } else if (!error.response) {
      console.error("Network error while calling the API.");
    } else {
      console.error(message);
    }

    return Promise.reject({
      ...error,
      message,
      status,
      data: error?.response?.data,
    });
  }
);

export default API;