import { Router } from "express";
import reportController from "../controllers/report.controller";
import assessController from "../controllers/assess.controller";
import { authentication } from "../middleware/authentication";
import {
  generalManager,
  manager,
  humanResourceManager,
  humanResource,
  headDepartment,
} from "../middleware/role";

const report = Router();

report.get("/count/status", reportController.countReportByStatus);

report.get(
  "/human-resource",
  authentication(humanResource),
  reportController.getReportHumanResource
);
report.get(
  "/head-department",
  authentication(headDepartment),
  reportController.getReportHeadDepartment
);
report.get(
  "/manager",
  authentication(manager),
  reportController.getReportManager
);
report.get(
  "/general-manager",
  authentication(generalManager),
  reportController.getReportGeneralManager
);

report.get(
  "/completed",
  authentication([
    ...generalManager,
    ...manager,
    ...humanResourceManager,
    ...humanResource,
    ...headDepartment,
  ]),
  reportController.getReportCompleted
);

report.get(
  "/view/:id",
  authentication(humanResource),
  reportController.viewReport
);
report.post("/", authentication(humanResource), reportController.createReport);
report.delete(
  "/:id",
  authentication(humanResource),
  reportController.deleteReport
);

report.put(
  "/generate/:id",
  authentication(headDepartment),
  reportController.generateReport
);
report.put(
  "/status/:id",
  authentication([...generalManager, ...manager, ...headDepartment]),
  reportController.changeStatusReport
);
report.get(
  "/download/:fileName",
  authentication([
    ...generalManager,
    ...manager,
    ...humanResourceManager,
    ...humanResource,
    ...headDepartment,
  ]),
  reportController.downloadPDF
);

report.get(
  "/assessment/:id",
  authentication(headDepartment),
  assessController.getAssessment
);
report.put(
  "/assessment",
  authentication(headDepartment),
  assessController.createAssessment
);
report.get(
  "/performance/:NIP",
  authentication(headDepartment),
  assessController.getDataPerformance
);

export default report;
