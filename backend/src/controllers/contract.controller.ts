import { NextFunction, Request, Response } from "express";
import { contractService } from "../services/contract.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { ContractRequest, contractSchema } from "../schema/contract";

const getContractEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeNIP = req.params.NIP;
    const result = await contractService.getContractEmployee(employeeNIP);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getContractById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    const [result] = await contractService.getContractById(id);
    if (!result) throw new ResponseError(404, "Contract not found");

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createContract = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const contract = validateRequestBody(
      contractSchema,
      req.body
    ) as ContractRequest;
    const result = await contractService.createContract(contract);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const updateContract = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const contractId = req.params.id;
    const contract = validateRequestBody(
      contractSchema,
      req.body
    ) as ContractRequest;

    console.log(contract);

    const result = await contractService.updateContract(contractId, contract);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const deleteContract = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const contractId = req.params.id;
    const result = await contractService.deleteContract(contractId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getContractEmployee,
  getContractById,
  createContract,
  updateContract,
  deleteContract,
};
