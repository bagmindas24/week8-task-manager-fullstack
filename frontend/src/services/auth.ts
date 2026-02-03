import { apiService } from "./api";

export const login = async (email: string, password: string) => {
  const res = await apiService.login(email, password);

  // store JWT
  localStorage.setItem("token", res.token);
};

export const register = async (
  name: string,
  email: string,
  password: string
) => {
  await apiService.register(email, password, name);
};

export const logout = async () => {
  localStorage.removeItem("token");
};