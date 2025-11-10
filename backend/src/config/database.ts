import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT
    ? parseInt(process.env.DATABASE_PORT, 10)
    : 3306,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 10,
  maxIdle: 10,
});

export async function testDatabaseConnection() {
  try {
    await pool.query("SELECT 1");
    console.log("Database connection OK");
  } catch (error) {
    console.error("Database connection failed:", error);
    return false;
  }
}
