import type { ResultSetHeader } from "mysql2";
import { pool } from "../config/database";

async function SelectQuery<T>(
  queryString: string,
  params?: any[]
): Promise<T[]> {
  const [result] = await pool.execute(queryString, params);
  return result as T[];
}

async function ModifyQuery(
  queryString: string,
  params?: any[]
): Promise<ResultSetHeader> {
  const [result] = await pool.query(queryString, params);
  return result as ResultSetHeader;
}

export { SelectQuery, ModifyQuery };
