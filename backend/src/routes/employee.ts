import { Router } from "express";
import employeeController from "../controllers/employee.controller";
import contractController from "../controllers/contract.controller";
import { authentication } from "../middleware/authentication";
import {
  generalManager,
  manager,
  humanResourceManager,
  humanResource,
  headDepartment,
  supervisor,
} from "../middleware/role";

const employee = Router();

employee.get("/count", employeeController.countEmployee);
employee.get("/count/department", employeeController.countEmployeeByDepartment);

employee.get(
  "/contract/list/:NIP",
  authentication(humanResource),
  contractController.getContractEmployee
);
employee.post(
  "/contract",
  authentication(humanResource),
  contractController.createContract
);
employee.get(
  "/contract/:id",
  authentication(humanResource),
  contractController.getContractById
);
employee.put(
  "/contract/:id",
  authentication(humanResource),
  contractController.updateContract
);
employee.delete(
  "/contract/:id",
  authentication(humanResource),
  contractController.deleteContract
);

employee.get(
  "/",
  authentication([
    ...humanResource,
    ...generalManager,
    ...manager,
    ...humanResourceManager,
  ]),
  employeeController.getEmployee
);
employee.get(
  "/:id",
  authentication([...humanResource, ...headDepartment, ...supervisor]),
  employeeController.getEmployeeById
);
employee.post(
  "/",
  authentication(humanResource),
  employeeController.createEmployee
);
employee.put(
  "/:id",
  authentication(humanResource),
  employeeController.updateEmployee
);
employee.delete(
  "/:id",
  authentication(humanResource),
  employeeController.deleteEmployee
);

export default employee;
