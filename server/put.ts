import { env } from "@/config/env";

export async function Put(endpoint: string, body: string, token?: string) {
  const response = await fetch(env.API_BASE_URL + endpoint, {
    method: "PUT",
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
