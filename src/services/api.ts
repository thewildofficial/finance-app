import axios from 'axios';

export const apiClient = axios.create({
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      axios.isAxiosError(error) && error.response
        ? `API Error: ${error.response.status}`
        : 'Network error — please check your connection';
    return Promise.reject(new Error(message));
  },
);
