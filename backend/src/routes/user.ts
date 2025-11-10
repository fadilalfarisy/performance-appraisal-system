import { Router } from "express";
import userController from "../controllers/user.controller";
import { authentication } from "../middleware/authentication";
import { administrator } from "../middleware/role";

const user = Router();

user.get("/", authentication(administrator), userController.getUsers);
user.get("/:id", authentication(administrator), userController.getUserById);
user.post("/", authentication(administrator), userController.createUser);
user.put("/:id", authentication(administrator), userController.updateUser);
user.delete("/:id", authentication(administrator), userController.deleteUser);

export default user;
