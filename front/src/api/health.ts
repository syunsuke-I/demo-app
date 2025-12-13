import { apiClient } from "./client";

type HealthResponse = {
  status: string;
  database: string;
};

export function getHealth() {
  return apiClient<HealthResponse>("/health");
}
