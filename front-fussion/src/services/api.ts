import axios from 'axios';
import { environments } from '@/config/environments';

const API_URL = environments.apiUrl;

console.log('🔗 URL de la API:', API_URL); // ← Agrega esto para debug

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('🔐 Token en interceptor:', token); // ← Debug token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('📤 Request config:', config); // ← Debug request
    return config;
  },
  (error) => {
    console.error('❌ Error en interceptor de request:', error);
    return Promise.reject(error);
  }
);

// Interceptor para responses
apiClient.interceptors.response.use(
  (response) => {
    console.log('📥 Response recibida:', response); // ← Debug response
    return response;
  },
  (error) => {
    console.error('❌ Error en interceptor de response:', error);
    return Promise.reject(error);
  }
);

export default apiClient;