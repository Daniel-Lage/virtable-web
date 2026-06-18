import { env } from "@/config/env";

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

  console.error(result);
}
