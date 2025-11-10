import { Request, Response, NextFunction } from "express";
import { performanceService } from "../services/performance.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { PerformanceRequest, performanceSchema } from "../schema/performance";
import { AuthRequest } from "../middleware/authorization";

const getAllEmployee = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await performanceService.getAllEmployee(department);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getPerformanceByEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeNIP = req.params.NIP;
    const result = await performanceService.getPerformanceByEmployee(
      employeeNIP
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getPerformanceById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const performanceId = req.params.id;
    const [result] = await performanceService.getPerformanceById(performanceId);

    if (!result)
      throw new ResponseError(
        404,
        `Performance with id ${performanceId} not found`
      );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createPerformance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const performance = validateRequestBody(
      performanceSchema,
      req.body
    ) as PerformanceRequest;
    const result = await performanceService.createPerformance(performance);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

const updatePerformance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const performanceId = req.params.id;
    const performance = validateRequestBody(
      performanceSchema,
      req.body
    ) as PerformanceRequest;

    const result = await performanceService.updatePerformance(
      performanceId,
      performance
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const deletePerformance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const performanceId = req.params.id;
    const result = await performanceService.deletePerformance(performanceId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getAllEmployee,
  getPerformanceByEmployee,
  getPerformanceById,
  createPerformance,
  updatePerformance,
  deletePerformance,
};
