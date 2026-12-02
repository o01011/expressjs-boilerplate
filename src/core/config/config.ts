import "dotenv/config";
import { z } from "zod";
import { Environments } from "../consts/environments.const";

const envSchema = z.object({
	NODE_ENV: z.enum(Object.values(Environments)).default(Environments.DEVELOPMENT),

	APP_PORT: z.coerce.number().int().min(1).max(65535).default(3000),
	APP_HOST: z.string().default("0.0.0.0"),
	APP_REQUEST_TIMEOUT: z.string(),
	APP_NAME: z.string(),
	APP_DESCRIPTION: z.string(),
	APP_LOG_LEVEL: z.string(),

	POSTGRES_URL: z.string(),
	POSTGRES_HOST: z.string(),
	POSTGRES_PORT: z.string(),
	POSTGRES_USER: z.string(),
	POSTGRES_PASSWORD: z.string(),
	POSTGRES_DB: z.string(),

	REDIS_URL: z.string(),
	REDIS_PORT: z.string(),
	REDIS_HOST: z.string(),
	REDIS_DATABASES: z.string(),
	REDIS_PASSWORD: z.string(),

	RI_PORT: z.string(),
	RI_DISABLE_ENCRYPTION: z.string(),

	JWT_ACCESS_SECRET: z.string(),
	JWT_ACCESS_EXPIRES_IN: z.string(),
	JWT_REFRESH_SECRET: z.string(),
	JWT_REFRESH_EXPIRES_IN: z.string(),

	THROTTLE_TTL: z.string(),
	THROTTLE_LIMIT: z.string(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
	console.error("Invalid environment variables", z.flattenError(parsed.error).fieldErrors);
	process.exit(1);
}

export const env = parsed.data;
