import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";

const globalForMySQL = globalThis as typeof globalThis & {
  mysqlPool?: Pool;
};

function createPool(): Pool {
  return mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "w07_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    decimalNumbers: true
  });
}

const pool = globalForMySQL.mysqlPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForMySQL.mysqlPool = pool;
}

export async function executeQuery<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const [rows] = await pool.execute<T[]>(sql, params);
  return rows;
}
