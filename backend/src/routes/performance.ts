import { Router } from "express";
import performanceController from "../controllers/performance.controller";
import { authentication } from "../middleware/authentication";
import { headDepartment, supervisor } from "../middleware/role";

const performance = Router();

performance.get(
  "/",
  authentication([...headDepartment, ...supervisor]),
  performanceController.getAllEmployee
);

performance.get(
  "/employee/:NIP",
  authentication([...headDepartment, ...supervisor]),
  performanceController.getPerformanceByEmployee
);
performance.get(
  "/:id",
  authentication(supervisor),
  performanceController.getPerformanceById
);
performance.post(
  "/",
  authentication(supervisor),
  performanceController.createPerformance
);
performance.put(
  "/:id",
  authentication(supervisor),
  performanceController.updatePerformance
);
performance.delete(
  "/:id",
  authentication(supervisor),
  performanceController.deletePerformance
);

export default performance;
