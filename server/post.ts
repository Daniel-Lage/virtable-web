import { env } from "@/config/env";
import { ApiAuthError } from "@/models/api_auth_error";
import { ApiFieldError } from "@/models/api_field_error";
import { ApiRuntimeError } from "@/models/api_runtime_error";

export async function Post(endpoint: string, body: string, token?: string) {
  const response = await fetch(env.API_BASE_URL + endpoint, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body,
  });

  const result = await response.json();

  if (response.ok) {
    return result;
  }

  if (response.status === 401) {
    throw new ApiAuthError(result.error);
  }

  if (response.status === 400) {
    throw new ApiFieldError(result.error, result.fields);
  }

  if (response.status === 500 || response.status === 405) {
    throw new ApiRuntimeError(result.error, result.message);
  }
}
