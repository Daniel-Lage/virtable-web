import z from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  API_BASE_URL: z.url(),
  NODE_ENV: z.enum(["development", "production", "test"]),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Invalid environment variables:",
    z.treeifyError(parsedEnv.error),
  );
  process.exit(1);
}

export const env = parsedEnv.data;
