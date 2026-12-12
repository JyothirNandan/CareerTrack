import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

export function getErrorMessage(error) {
  if (error?.code === 'ERR_CANCELED') return '';
  const data = error?.response?.data;
  if (data?.message) return data.message;
  if (error?.code === 'ERR_NETWORK' || !error?.response) {
    return 'Cannot reach the server. Start the backend and confirm MongoDB is connected.';
  }
  return 'Something went wrong. Please try again.';
}

export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors;
  if (!errors || typeof errors !== 'object') return {};
  return errors;
}

export default api;
