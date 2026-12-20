import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export async function fetchIncidents({ status, severity } = {}) {
  const params = {};
  if (status && status !== 'All') params.status = status;
  if (severity && severity !== 'All') params.severity = severity;
  const { data } = await api.get('/incidents', { params });
  return data;
}

export async function createIncident(payload) {
  const { data } = await api.post('/incidents', payload);
  return data;
}

export async function updateIncidentStatus(id, status) {
  const { data } = await api.patch(`/incidents/${id}`, { status });
  return data;
}

export async function deleteIncident(id) {
  const { data } = await api.delete(`/incidents/${id}`);
  return data;
}