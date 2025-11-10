import { Router } from "express";
import criteriaController from "../controllers/criteria.controller";
import { authentication } from "../middleware/authentication";
import { humanResourceManager } from "../middleware/role";

const criteria = Router();

criteria.get("/", criteriaController.getCriteria);
criteria.get(
  "/:id",
  authentication(humanResourceManager),
  criteriaController.getCriteriaById
);
criteria.put(
  "/:id",
  authentication(humanResourceManager),
  criteriaController.updateCriteria
);

export default criteria;
