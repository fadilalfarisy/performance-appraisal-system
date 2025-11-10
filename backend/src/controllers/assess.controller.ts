import { Request, Response, NextFunction } from "express";
import { assessmentService } from "../services/assess.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { AssessmentRequest, assessmentSchema } from "../schema/assessment";

const getAssessment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const reportId = req.params.id;
    const result = await assessmentService.getAssessment(reportId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createAssessment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const assseement = validateRequestBody(
      assessmentSchema,
      req.body
    ) as AssessmentRequest;

    const { NIP, report_id, ...valueCriteria } = assseement;
    const reportId = report_id;
    const employeeNIP = NIP;
    const value: Omit<AssessmentRequest, "report_id" | "NIP"> = valueCriteria;

    const result = await assessmentService.createAssessment(
      reportId,
      employeeNIP,
      value
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getDataPerformance = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const employeeNIP = req.params.NIP;

    const [contractDuration] =
      await assessmentService.getContractDurationByEmployee(employeeNIP);

    if (!contractDuration)
      throw new ResponseError(
        404,
        `Contract with employee id ${employeeNIP} is not found`
      );

    const { start_contract, end_contract } = contractDuration;

    const performancRecord =
      await assessmentService.getDataPerformanceByEmployee(
        employeeNIP,
        start_contract as string,
        end_contract as string
      );

    const totalRecordPerformance = performancRecord.length;

    const formatRecordPerformance = performancRecord.reduce(
      (acc, value) => {
        acc.quantity += value.quantity as number;
        acc.quality += value.quality as number;
        acc.discipline += value.discipline as number;
        acc.target += value.production_target as number;

        if (value.running_instruction) {
          acc.running_instruction.push(value.running_instruction);
        }
        if (value.responsibility) {
          acc.responsibility.push(value.responsibility);
        }
        if (value.religiousity) {
          acc.religiousity.push(value.religiousity);
        }

        return acc;
      },
      {
        quantity: 0,
        quality: 0,
        discipline: 0,
        target: 0,
        running_instruction: [] as string[],
        responsibility: [] as string[],
        religiousity: [] as string[],
      }
    );

    const averages = {
      quantity:
        totalRecordPerformance > 0
          ? formatRecordPerformance.quantity / totalRecordPerformance
          : 0,
      quality:
        totalRecordPerformance > 0
          ? formatRecordPerformance.quality / totalRecordPerformance
          : 0,
      discipline:
        totalRecordPerformance > 0
          ? 100 -
            (formatRecordPerformance.discipline / totalRecordPerformance) * 100
          : 0,
      percentage_quantity:
        formatRecordPerformance.target > 0
          ? (formatRecordPerformance.quantity /
              formatRecordPerformance.target) *
            100
          : 0,
      percentage_quality:
        formatRecordPerformance.target > 0
          ? (formatRecordPerformance.quality / formatRecordPerformance.target) *
            100
          : 0,
      target: formatRecordPerformance.target,
      running_instruction:
        formatRecordPerformance.running_instruction.join(", "),
      responsibility: formatRecordPerformance.responsibility.join(", "),
      religiousity: formatRecordPerformance.religiousity.join(", "),
    };

    return res.status(200).json(averages);
  } catch (error) {
    next(error);
  }
};

export default {
  getAssessment,
  createAssessment,
  getDataPerformance,
};
