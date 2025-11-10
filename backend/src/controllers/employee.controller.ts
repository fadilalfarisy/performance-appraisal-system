import { Request, Response, NextFunction } from "express";
import { employeeService } from "../services/employee.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { EmployeeRequest, employeeSchema } from "../schema/employee";

const getEmployee = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await employeeService.getAllEmployee();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getEmployeeById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeNIP: string = req.params.id;

    const [result] = await employeeService.getEmployeeById(employeeNIP);
    if (!result)
      throw new ResponseError(
        404,
        `Employee with id ${employeeNIP} is not found`
      );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employee = validateRequestBody(
      employeeSchema,
      req.body
    ) as EmployeeRequest;

    const { contract, ...employeeWithoutContract } = employee;
    const newEmployee: Omit<EmployeeRequest, "contract"> =
      employeeWithoutContract;
    const newContract: Pick<EmployeeRequest, "contract"> = { contract };

    const formatContractList = newContract.contract?.map((duration) => {
      return [duration[0], duration[1], employee.NIP];
    }) as string[][];

    const result = await employeeService.createEmployee(
      newEmployee,
      formatContractList
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const updateEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeNIP = req.params.id;
    const employee = validateRequestBody(
      employeeSchema,
      req.body
    ) as EmployeeRequest;

    const result = await employeeService.updateEmployee(employeeNIP, employee);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const deleteEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeNIP = req.params.id;
    const result = await employeeService.deleteEmployee(employeeNIP);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const countEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [result] = await employeeService.countEmployee();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const countEmployeeByDepartment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await employeeService.countEmployeeByDepartment();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getEmployee,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  countEmployee,
  countEmployeeByDepartment,
};
