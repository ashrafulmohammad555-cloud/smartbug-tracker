import axios from "axios";

const api = axios.create({ baseURL: "/api/bugs" });

export const fetchBugs = (params) => api.get("/", { params }).then(({ data }) => data);
export const createBug = (data) => api.post("/", data).then(({ data }) => data);
export const updateBug = (id, data) => api.patch(`/${id}`, data).then(({ data }) => data);
export const deleteBug = (id) => api.delete(`/${id}`).then(({ data }) => data);
