import { Router } from "express";
import report from "./report";
import user from "./user";
import criteria from "./criteria";
import auth from "./auth";
import performance from "./performance";
import employee from "./employee";
import { authorization } from "../middleware/authorization";

const router = Router();

router.use("/auth", auth);
router.use("/users", authorization, user);
router.use("/employee", authorization, employee);
router.use("/criteria", authorization, criteria);
router.use("/performance", authorization, performance);
router.use("/report", authorization, report);

export default router;
