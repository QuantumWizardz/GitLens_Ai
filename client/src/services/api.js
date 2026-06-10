import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5002/api/v1',
});

export const analyzeProfile = async (username) => {
  const { data } = await api.post('/analysis/full', { username });
  return data;
};

export const getSavedCandidates = async () => {
  const { data } = await api.get('/candidates/saved');
  return data;
};

export const saveCandidate = async (github_username, tags = [], notes = "") => {
  const { data } = await api.post('/candidates/save', { github_username, tags, notes });
  return data;
};

export const removeCandidate = async (github_username) => {
  const { data } = await api.delete(`/candidates/${github_username}`);
  return data;
};
