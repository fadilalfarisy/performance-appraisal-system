import { Request, Response, NextFunction } from "express";
import { reportService } from "../services/report.service";
import { ResponseError } from "../middleware/error";
import path from "path";
import { validateRequestBody } from "../middleware/validation";
import { ReportRequest, reportSchema } from "../schema/report";
import { AuthRequest } from "../middleware/authorization";

const getReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await reportService.getAllReport();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getReportHumanResource = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await reportService.getReportByStatus("CREATED", department);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getReportHeadDepartment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await reportService.getReportByStatus("CREATED", department);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getReportManager = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await reportService.getReportByStatus(
      "ASSESSED",
      department
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
const getReportGeneralManager = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await reportService.getReportByStatus(
      "VERIFIED",
      department
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
const getReportCompleted = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const department = req.auth?.department;
    const result = await reportService.getReportByStatus(
      "COMPLETED",
      department
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createReport = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const report = validateRequestBody(reportSchema, req.body) as ReportRequest;

    const { department, employee } = report;
    const result = await reportService.createReport(department, employee);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const viewReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reportId = req.params.id;
    const result = await reportService.viewReport(reportId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const changeStatusReport = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    const stasus = req.body.status;
    const result = await reportService.changeStatusReport(id, stasus);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const deleteReport = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    const result = await reportService.deleteReport(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const generateReport = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const reportId = req.params.id;
    const fileName = await reportService.createReportPDF(reportId);

    res.status(200).json(fileName);
  } catch (error) {
    next(error);
  }
};

const downloadPDF = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const fileName = req.params.fileName;
    const filePath = path.join(__dirname, "../../repo/", fileName);

    res.setHeader(
      "Access-Control-Allow-Origin",
      process.env.FE_ORIGIN as string
    );
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);

    console.log(filePath);

    res.status(200).sendFile(filePath);
  } catch (error) {
    next(error);
  }
};

const countReportByStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await reportService.countReportByStatus();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getReport,
  getReportHumanResource,
  getReportHeadDepartment,
  getReportManager,
  getReportGeneralManager,
  getReportCompleted,
  createReport,
  changeStatusReport,
  deleteReport,
  generateReport,
  downloadPDF,
  viewReport,
  countReportByStatus,
};
