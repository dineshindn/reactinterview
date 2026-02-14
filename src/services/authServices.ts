import api from "../api";
import type { LoginData } from "../types/auth";

export const login =async (data: LoginData) => {
 const response = await api.post("/user/login", data);
 return response.data;
}