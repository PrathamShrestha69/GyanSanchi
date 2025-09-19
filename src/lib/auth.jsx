import { useMutation } from "@tanstack/react-query";
import axiosInstance from "./axiosInstance.jsx";

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("users/register", data);
      return response.data;
    },
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("users/login", data);
      return response.data;
    },
  });
};

export const logoutUser = async () => {
  const token =
    localStorage.getItem("token") || process.env.REACT_APP_API_TOKEN;
  const response = await axiosInstance.post(
    "users/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};


