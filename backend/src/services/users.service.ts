import { RowDataPacket } from "mysql2";
import { UserRequest } from "../schema/user";
import { SelectQuery, ModifyQuery } from "../utils/query";

interface ResponseUser extends RowDataPacket {
  id: string;
  username: string;
  role: string;
}

const getAllUser = () => {
  const queryString = `
  SELECT 
    u.user_id AS id,
    u.username,
    u.role
  FROM users AS u`;
  return SelectQuery<Partial<ResponseUser>>(queryString);
};

const getUserById = (id: string) => {
  const queryString = `
  SELECT 
    u.user_id AS id,
    u.username,
    u.role
  FROM users AS u
  WHERE u.user_id = ?`;
  return SelectQuery<Partial<ResponseUser>>(queryString, [id]);
};

const createUser = (newUser: UserRequest) => {
  const queryString = "INSERT INTO users SET ?";
  return ModifyQuery(queryString, [newUser]);
};

const updateUser = (id: string, newUser: UserRequest) => {
  const queryString = "UPDATE users SET ? WHERE user_id = ?";
  return ModifyQuery(queryString, [newUser, id]);
};

const deleteUser = (id: string) => {
  const queryString = "DELETE FROM users WHERE user_id = ?";
  return ModifyQuery(queryString, [id]);
};

export const userService = {
  getAllUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
