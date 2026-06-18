import { env } from "@/config/env";

export async function Delete(endpoint: string, token?: string) {
  const response = await fetch(env.API_BASE_URL + endpoint, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  const result = await response.json();

  if (response.ok) {
    return result;
  }

  console.error(result);
}
