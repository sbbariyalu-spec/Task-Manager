import axios from 'axios';
import { env } from '../config/env';

// ─── Axios Instance ─────────────────────────────────────────────

const api = axios.create({
    baseURL: env.API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ─── Request Interceptor: Attach Auth Token ─────────────────────

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem(env.TOKEN_KEY);
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ─── Response Interceptor: Global Error Handler ─────────────────

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid — force logout
            localStorage.removeItem(env.TOKEN_KEY);
            localStorage.removeItem(env.USER_KEY);
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
