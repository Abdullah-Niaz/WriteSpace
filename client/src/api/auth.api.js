import api from "./axios";

export const registerUser = async (payload) => (await api.post("/auth/register", payload)).data;
export const loginUser = async (payload) => (await api.post("/auth/login", payload)).data;
export const getMe = async () => (await api.get("/auth/me")).data.user;
