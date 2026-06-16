import axios from 'axios';
import { toast } from 'react-toastify';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
const requestHandler = (request) => {
  // We can add logs or authorization headers here in future if required
  return request;
};

const errorHandler = (error) => {
  const errorMessage = error.response?.data?.message || error.message || 'Something went wrong';

  // Display error toast notification
  toast.error(`API Error: ${errorMessage}`, {
    position: 'top-right',
    autoClose: 4000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });

  return Promise.reject(error);
};

// Response Interceptor
const responseHandler = (response) => {
  // Simplify data retrieval
  return response.data;
};

api.interceptors.request.use(
  (request) => requestHandler(request),
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => responseHandler(response),
  (error) => errorHandler(error)
);

export default api;
