import { api } from "../../lib/api";

export const registerUser = async (email: string, password: string) => {
  return api("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const loginUser = (email: string, password: string) => {
  return api<{ token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });
};

export const verifyEmail = (token: string) => {
  return api(`/auth/verify-email?token=${encodeURIComponent(token)}`, {
    method: "GET",
  });
};

export const logoutUser = () => {
  return api("/auth/logout", {
    method: "POST"
  });
};
