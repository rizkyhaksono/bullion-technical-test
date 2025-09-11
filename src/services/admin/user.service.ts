import { baseHeaders, BASE_API } from "../api.config"

const adminGetUsers = async (offset: number = 0, limit: number = 10) => {
  const res = await fetch(`${BASE_API}/admin?offset=${offset}&limit=${limit}`, {
    method: "GET",
    headers: baseHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

const adminGetUserById = async (id: string) => {
  const res = await fetch(`${BASE_API}/admin/${id}`, {
    method: "GET",
    headers: baseHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
};

const adminUpdateUser = async (data: {
  id: string;
  first_name: string;
  last_name: string;
  gender: string;
  date_of_birth: string;
  email: string;
  phone: string;
  address: string;
}) => {
  const res = await fetch(`${BASE_API}/admin/${data.id}/update`, {
    method: "PUT",
    headers: baseHeaders(),
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

const adminDeleteUser = async (id: string) => {
  const res = await fetch(`${BASE_API}/admin/${id}/delete`, {
    method: "DELETE",
    headers: baseHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete user");
  return res.json();
};

export {
  adminGetUsers,
  adminGetUserById,
  adminUpdateUser,
  adminDeleteUser,
}