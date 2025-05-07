import dotenv from "dotenv";
dotenv.config();
import axios from "axios";
import toast from "react-hot-toast";

const instance = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_SERVER}`,
    headers:{
        'Content-Type': 'application/json'
    },
    withCredentials: true
});

instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname !== "/login") {
      handleUnauthorized();
    }
    return Promise.reject(err);
  }
);

function handleUnauthorized() {
  toast.error("Session expired. Redirecting to login...");
  localStorage.clear();
  sessionStorage.clear();

  instance.get("/auth/logout").catch((err) => {
    console.warn("Failed to hit logout endpoint:", err.message);
  });

  window.location.href = "/login";
}

export const get = (url, params) => instance.get(url, { params });
export const post = (url, data) => instance.post(url, data);
export const put = (url, data) => instance.put(url, data);
export const deleteRequest = (url) => instance.delete(url);

// Add a request interceptor
instance.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
instance.interceptors.response.use(
  function (response) {
    console.log("Interceptor response: ", response);
    return response;
  },
  function (error) {
    console.log("interceptor terminated error: ", error);
    return Promise.reject(error);
  }
);
