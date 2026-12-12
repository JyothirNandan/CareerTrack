import api from './api';

export async function getApplications({ search = '', status = '', signal } = {}) {
  const { data } = await api.get('/applications', {
    params: { search, status },
    signal,
  });
  return data.data;
}

export async function getStats(signal) {
  const { data } = await api.get('/applications/stats', { signal });
  return data.data;
}

export async function getApplication(id, signal) {
  const { data } = await api.get(`/applications/${id}`, { signal });
  return data.data;
}

export async function createApplication(payload) {
  const { data } = await api.post('/applications', payload);
  return data.data;
}

export async function updateApplication(id, payload) {
  const { data } = await api.put(`/applications/${id}`, payload);
  return data.data;
}

export async function deleteApplication(id) {
  const { data } = await api.delete(`/applications/${id}`);
  return data;
}
