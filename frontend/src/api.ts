import axios from 'axios';

const getApiBaseUrl = () => {
  if (
    typeof window !== 'undefined' &&
    window.location.hostname &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return `http://${window.location.hostname}:8000/api`;
  }
  return 'http://127.0.0.1:8000/api';
};

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to attach Bearer token automatically
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('careerpath_token') || sessionStorage.getItem('careerpath_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to format error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let msg = 'An unexpected error occurred.';
    if (error.response?.data?.detail) {
      if (typeof error.response.data.detail === 'string') {
        msg = error.response.data.detail;
      } else if (Array.isArray(error.response.data.detail)) {
        // Pydantic validation errors list
        msg = error.response.data.detail.map((d: any) => d.msg || JSON.stringify(d)).join('; ');
      } else {
        msg = JSON.stringify(error.response.data.detail);
      }
    } else if (error.response?.data?.message) {
      msg = error.response.data.message;
    } else if (error.message) {
      msg = error.message;
    }
    return Promise.reject(new Error(msg));
  }
);
