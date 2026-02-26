import axios from 'axios';

const API = axios.create({
  baseURL: 'https://tp2-node-js.vercel.app/api/v1',
});

export const getMembers = () => API.get('/members');
export const getMember = (id) => API.get(`/members/${id}`);
export const createMember = (data) => API.post('/members', data);
export const updateMember = (id, data) => API.put(`/members/${id}`, data);
export const deleteMember = (id) => API.delete(`/members/${id}`);
