import { useMutation } from "@tanstack/vue-query"
import { BASE_API, baseHeaders } from "../api.config";

const useAuthLogin = () => {
  return useMutation({
    mutationFn: async (data: {
      email: string;
      password: string;
    }) => {
      const res = await fetch(`${BASE_API}/auth/login`, {
        method: "POST",
        headers: baseHeaders(),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Login failed");
      return res.json();
    }
  })
};

const useAuthRegister = () => {
  return useMutation({
    mutationFn: async (data: {
      first_name: string;
      last_name: string;
      gender: string;
      date_of_birth: string;
      email: string;
      phone: string;
      address: string;
      photo: string;
      password: string;
    }) => {
      const res = await fetch(`${BASE_API}/auth/register`, {
        method: "POST",
        headers: baseHeaders(),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Registration failed");
      return res.json();
    }
  })
};

export {
  useAuthLogin,
  useAuthRegister,
}