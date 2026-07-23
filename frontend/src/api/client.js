import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

let authToken = sessionStorage.getItem('stl_token') || '';

export function setAuthToken(token) {
  authToken = token || '';
  if (token) {
    sessionStorage.setItem('stl_token', token);
  } else {
    sessionStorage.removeItem('stl_token');
  }
}

export function getAuthToken() {
  return authToken;
}

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export function imageUrl(jobId, imageId) {
  const token = encodeURIComponent(getAuthToken());
  return `/api/stl/uploads/${jobId}/images/${imageId}?token=${token}`;
}

export function fileDownloadUrl(jobId, fileId) {
  const token = encodeURIComponent(getAuthToken());
  return `/api/stl/uploads/${jobId}/files/${fileId}/download?token=${token}`;
}

export function batchDownloadUrl(batchId) {
  const token = encodeURIComponent(getAuthToken());
  return `/api/stl/batches/${batchId}/download?token=${token}`;
}

export default api;
