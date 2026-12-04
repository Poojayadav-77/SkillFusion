import axios from 'axios';

const BASE_URL = "http://localhost:8080/api";

export const registerUser = (data) =>
    axios.post(`${BASE_URL}/users/register`, data);
export const loginUser = (email, password) =>
    axios.post(`${BASE_URL}/users/login?email=${email}&password=${password}`);
export const getUser = (id) =>
    axios.get(`${BASE_URL}/users/${id}`);

export const addSkill = (data) =>
    axios.post(`${BASE_URL}/skills/add`, data);
export const getSkills = (userId) =>
    axios.get(`${BASE_URL}/skills/user/${userId}`);
export const deleteSkill = (id) =>
    axios.delete(`${BASE_URL}/skills/${id}`);

export const getRecommendations = (skill) =>
    axios.get(`${BASE_URL}/recommend/${skill}`);

export const addCertification = (data) =>
    axios.post(`${BASE_URL}/certifications/add`, data);
export const getCertifications = (userId) =>
    axios.get(`${BASE_URL}/certifications/user/${userId}`);
export const deleteCertification = (id) =>
    axios.delete(`${BASE_URL}/certifications/${id}`);

export const addNote = (data) =>
    axios.post(`${BASE_URL}/notes/add`, data);
export const getNotes = (userId) =>
    axios.get(`${BASE_URL}/notes/user/${userId}`);
export const deleteNote = (id) =>
    axios.delete(`${BASE_URL}/notes/${id}`);