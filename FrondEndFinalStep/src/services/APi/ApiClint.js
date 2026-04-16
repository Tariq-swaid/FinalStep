// config Axios

import axios from "axios";

// Helper to get fresh data
const getLanguage = () => {
  return localStorage.getItem("language") || "ar";
};

// Token refresh callback registry - allows SignalR to reconnect when token refreshes
const tokenRefreshCallbacks = [];

const onTokenRefreshed = (callback) => {
  tokenRefreshCallbacks.push(callback);
  // Return unsubscribe function
  return () => {
    const index = tokenRefreshCallbacks.indexOf(callback);
    if (index > -1) tokenRefreshCallbacks.splice(index, 1);
  };
};

const notifyTokenRefreshed = (newToken) => {
  console.log("🔄 Token refreshed, notifying subscribers...");
  tokenRefreshCallbacks.forEach(callback => {
    try {
      callback(newToken);
    } catch (error) {
      console.error("Error in token refresh callback:", error);
    }
  });
};

// 1. General API (no token needed)
const api = axios.create({
  baseURL: "/api",
});

// 2. Token API (Authenticated)
const TokenApi = axios.create({
  baseURL: "/api",
});

// THIS is the Interceptor. It runs before every request sent via TokenApi.
TokenApi.interceptors.request.use(
  (config) => {
    // Get the token from storage right now
    const token = localStorage.getItem("authToken");

    console.log("🌐 API Request:", {
      url: config.url,
      method: config.method,
      hasToken: !!token,
      tokenPreview: token ? `${token.substring(0, 20)}...` : "NO TOKEN",
    });

    // If token exists, add it to the headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn("⚠️ No token in localStorage for API request!");
    }

    // Always ensure language is up to date
    config.headers["Accept-Language"] = getLanguage();

    return config;
  },
  (error) => {
    console.error("❌ Request Interceptor Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling token refresh and debugging
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  isRefreshing = false;
  failedQueue = [];
};

TokenApi.interceptors.response.use(
  (response) => {
    console.log("✅ API Response Success:", {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error("❌ API Response Error:", {
      url: error.config?.url,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
    });

    const { config, response } = error;

    // Handle 401 Unauthorized - Attempt to refresh token
    if (response?.status === 401 && config && !config._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          config.headers.Authorization = `Bearer ${token}`;
          return TokenApi(config);
        });
      }

      config._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refreshToken");
      const token = localStorage.getItem("authToken");
      if (!refreshToken) {
        console.warn("⚠️ No refresh token available. Redirecting to login...");
        localStorage.removeItem("authToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/auth/login";
        return Promise.reject(error);
      }

      return api
        .post("/Account/RefreshToken", { refreshToken, token })
        .then((res) => {
          const { token, refreshToken: newRefreshToken } = res.data;
          localStorage.setItem("authToken", token);
          if (newRefreshToken) {
            localStorage.setItem("refreshToken", newRefreshToken);
          }

          config.headers.Authorization = `Bearer ${token}`;
          processQueue(null, token);

          // Notify subscribers (SignalR) about token refresh
          notifyTokenRefreshed(token);

          return TokenApi(config);
        })
        .catch((refreshError) => {
          console.error("❌ Token Refresh Failed:", refreshError);
          localStorage.removeItem("authToken");
          localStorage.removeItem("refreshToken");
          window.location.href = "/auth/login";
          processQueue(refreshError, null);
          return Promise.reject(refreshError);
        });
    }

    return Promise.reject(error);
  }
);

export { api, TokenApi, onTokenRefreshed };
