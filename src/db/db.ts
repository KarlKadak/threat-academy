import { drizzle, NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { DatabaseError, Pool, PoolConfig } from "pg";
import * as schema from "./schema";
import { loadEnv } from "@/envConfig";
import { ExtractTablesWithRelations } from "drizzle-orm";
import { PgTransaction } from "drizzle-orm/pg-core";
import { AsyncLocalStorage } from "async_hooks";

loadEnv();
const connectionString = process.env.DATABASE_URL!;

const config: PoolConfig = {
  connectionString,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
};

export const pool = new Pool(config);

const transactionContext = new AsyncLocalStorage<
  | PgTransaction<
      NodePgQueryResultHKT,
      typeof import("./schema"),
      ExtractTablesWithRelations<typeof import("./schema")>
    >
  | undefined
>();

export const withTransaction = async <T>(fn: () => Promise<T>): Promise<T> =>
  await db.transaction(async (tx) =>
    transactionContext.run(tx, async () => fn())
  );

const db = drizzle(pool, { schema });

export const getDb = () => {
  const tx = transactionContext.getStore();
  return tx ? tx : db;
};

export const isUniqueConstraintError = (error: unknown): boolean => {
  return error instanceof DatabaseError && error.code === "23505";
};
