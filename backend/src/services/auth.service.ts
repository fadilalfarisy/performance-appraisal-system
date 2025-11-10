import { RowDataPacket } from "mysql2";
import { SelectQuery } from "../utils/query";

interface ResponseLogin extends RowDataPacket {
  id: string;
  username: string;
  password: string;
  role: string;
}

const login = (username: string) => {
  const queryString = `
  SELECT
    u.user_id as id,
    u.username,
    u.password,
    u.role 
  FROM users AS u
  WHERE username = ?`;
  return SelectQuery<Partial<ResponseLogin>>(queryString, [username]);
};

export const auth = {
  login,
};
