import axios from "axios";


const API_URL = "http://localhost:8080/clients";


// GET ALL
export const getAllClients = () => {
    return axios.get(API_URL);
};


// CREATE
export const createClient = (client) => {
    return axios.post(API_URL, client);
};


// GET BY ID
export const getClientById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};


// UPDATE
export const updateClient = (id, client) => {
    return axios.put(`${API_URL}/${id}`, client);
};


// DELETE
export const deleteClient = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};