import axios from "axios";

// Base URL of your backend - change if deployed elsewhere
const API_BASE = "http://localhost:5000/api/notes";

// Small wrapper functions - like a Retrofit/Feign client in Java land
export const getNotes = () => axios.get(API_BASE);
export const getNote = (id) => axios.get(`${API_BASE}/${id}`);
export const createNote = (data) => axios.post(API_BASE, data);
export const updateNote = (id, data) => axios.put(`${API_BASE}/${id}`, data);
export const togglePin = (id) => axios.patch(`${API_BASE}/${id}/pin`);
export const deleteNote = (id) => axios.delete(`${API_BASE}/${id}`);
