import { Request, Response, NextFunction } from "express";
import { criteriaService } from "../services/criteria.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { CriteriaRequest, criteriaSchema } from "../schema/criteria";

const getCriteria = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await criteriaService.getAllCriteria();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getCriteriaById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const criteriaId = req.params.id;
    const [result] = await criteriaService.getCriteriaById(criteriaId);
    if (!result)
      throw new ResponseError(404, `Criteria with id ${criteriaId} not found`);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const updateCriteria = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const criteriaId = req.params.id;
    const criteria = validateRequestBody(
      criteriaSchema,
      req.body
    ) as CriteriaRequest;
    const result = await criteriaService.updateCriteria(criteriaId, criteria);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getCriteria,
  getCriteriaById,
  updateCriteria,
};
