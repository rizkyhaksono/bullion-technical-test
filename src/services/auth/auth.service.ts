import { BASE_API, baseHeaders } from "../api.config";

const authLogin = async (data: {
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
};

const authRegister = async (formData: FormData) => {
  const res = await fetch(`${BASE_API}/auth/register`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Registration failed");
  return res.json();
};

export {
  authLogin,
  authRegister,
}