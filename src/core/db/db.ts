import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../../prisma/generated/client.ts";
import { env } from "../config/config.ts";

const connectionString = env.POSTGRES_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

export const db = new PrismaClient({ adapter, log: env.NODE_ENV === "development" ? ["error", "info", "query", "warn"] : ["error"] });
