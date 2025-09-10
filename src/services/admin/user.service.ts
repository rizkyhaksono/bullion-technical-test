import { useMutation, useQuery } from "@tanstack/vue-query"
import { baseHeaders, BASE_API } from "../api.config"

const useAdminGetUsers = (offset: number = 0, limit: number = 10) => {
  return useQuery({
    queryKey: ['QKEY_ADMIN_GET_USERS', offset, limit],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/admin?offset=${offset}&limit=${limit}`, {
        method: "GET",
        headers: baseHeaders(),
      });
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    }
  })
};

const useAdminGetUsersById = (id: string) => {
  return useQuery({
    queryKey: ['QKEY_ADMIN_GET_USER_BY_ID', id],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/admin/${id}`, {
        method: "GET",
        headers: baseHeaders(),
      });
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    }
  })
};

const useAdminPutUserById = () => {
  return useMutation({
    mutationFn: async (data: {
      first_name: string;
      last_name: string;
      gender: string;
      date_of_birth: string;
      email: string;
      phone: string;
      address: string;
    }) => {
      const res = await fetch(`${BASE_API}/admin/${data.email}`, {
        method: "PUT",
        headers: baseHeaders(),
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to update user");
      return res.json();
    }
  })
};

const useAdminDeleteUserById = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${BASE_API}/admin/${id}`, {
        method: "DELETE",
        headers: baseHeaders(),
      });
      if (!res.ok) throw new Error("Failed to delete user");
      return res.json();
    }
  })
};

export {
  useAdminGetUsers,
  useAdminGetUsersById,
  useAdminPutUserById,
  useAdminDeleteUserById,
}