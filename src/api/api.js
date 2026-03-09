import axios from "axios";
import { clearStorage } from "../utils/Storage";

// ============================
// Base URL
// ============================
const getApiBaseURL = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  if (process.env.NODE_ENV === "production") {
    return "backend Production URL";
  }
  return "https://api.redcloudsolutions.in/api";
};

// ============================
// Axios Instance
// ============================
const API = axios.create({
  baseURL: getApiBaseURL(),

});

// ============================
// GET Request Caching
// ============================
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const pendingRequests = new Map();

const getCacheKey = (url, params = {}) => {
  const sortedParams = Object.keys(params)
    .sort()
    .reduce((result, key) => {
      result[key] = params[key];
      return result;
    }, {});
  return `${url}?${JSON.stringify(sortedParams)}`;
};

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
};

const clearCache = () => {
  cache.clear();
};

// ============================
// Request Interceptor
// ============================
API.interceptors.request.use(
  (request) => {
    // ✅ Set Authorization
    const token = localStorage.getItem("token");
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    } else {
      const basicAuthUsername = process.env.REACT_APP_BASIC_AUTH_USERNAME || "sivaramhradmin";
      const basicAuthPassword = process.env.REACT_APP_BASIC_AUTH_PASSWORD || "admin123";
      const basicAuth = `Basic ${btoa(`${basicAuthUsername}:${basicAuthPassword}`)}`;
      request.headers.Authorization = basicAuth;
    }

    // ✅ Handle GET Caching
    if (request.method === "get") {
      const cacheKey = getCacheKey(request.url, request.params);
      const cachedData = getCachedData(cacheKey);
      if (cachedData) {
        return Promise.reject({
          isCached: true,
          data: cachedData,
          config: request,
        });
      }
      if (pendingRequests.has(cacheKey)) {
        return pendingRequests.get(cacheKey);
      }
    }

    return request;
  },
  (error) => Promise.reject(error)
);

// ============================
// Response Interceptor
// ============================
API.interceptors.response.use(
  (response) => {
    // ✅ Cache GET responses
    if (response.config.method === "get") {
      const cacheKey = getCacheKey(response.config.url, response.config.params);
      setCachedData(cacheKey, response.data);
    }
    return response;
  },
  (error) => {
    // ✅ Serve cached GET responses
    if (error.isCached) {
      return Promise.resolve({
        data: error.data,
        status: 200,
        statusText: "OK",
        headers: {},
        config: error.config,
      });
    }

    // ✅ Handle 401 Unauthorized
    if (error.response?.status === 401) {
      const errorMessage = error.response?.data?.message || "";
      if (errorMessage.includes("deactivated") || errorMessage.includes("Account is deactivated")) {
        alert("Your account has been deactivated. Please contact support.");
      } else if (errorMessage.includes("Session expired")) {
        alert("Your session has expired. Please login again.");
      }
      clearStorage();
      window.location.pathname = "/";
    }

    return Promise.reject(error);
  }
);

// ============================
// Export
// ============================
export { clearCache, getCachedData, setCachedData };
export default API;
