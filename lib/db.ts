import { Pool } from "pg";

// Anslutningen sätts med DATABASE_URL, till exempel för Azure Database for PostgreSQL:
// postgresql://användare:lösenord@<server>.postgres.database.azure.com:5432/<databas>?sslmode=require
// Lokalt utan SSL: lägg till DATABASE_SSL=false.
const globalForDb = globalThis as unknown as { htPool?: Pool };

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL saknas");
  }

  if (!globalForDb.htPool) {
    globalForDb.htPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: true },
      max: 5,
      connectionTimeoutMillis: 5000,
    });
  }

  return globalForDb.htPool;
}
