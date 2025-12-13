import { apiClient } from "./client";

type HelloResponse = {
  message: string;
};

export function getHello() {
  return apiClient<HelloResponse>("/");
}
