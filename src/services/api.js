import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL;

if (!BASE_URL) {
  console.error('REACT_APP_API_URL is not defined in your .env file!');
}

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor — log outgoing requests
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — normalize errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with non-2xx
      const msg = error.response.data?.message || `Server error: ${error.response.status}`;
      return Promise.reject(new Error(msg));
    } else if (error.request) {
      // No response received
      return Promise.reject(new Error('No response from server. Check your internet connection.'));
    } else {
      return Promise.reject(new Error(error.message || 'An unexpected error occurred.'));
    }
  }
);

export const submitContactForm = async (formData) => {
  const payload = {
    title: formData.subject,
    body: `From: ${formData.name} <${formData.email}>\n\n${formData.message}`,
    userId: 1,
  };
  const response = await apiClient.post('/posts', payload);
  return response.data;
};

export default apiClient;
