import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export function getErrorMessage<T = unknown>(error: T): string {
  if (axios.isAxiosError(error)) {
    console.log(error.response);

    return error.response?.data;
  }
  return "Неизвестная ошибка";
}
