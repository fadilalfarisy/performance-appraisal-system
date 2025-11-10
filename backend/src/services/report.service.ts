import { v4 as uuidv4 } from "uuid";
import { SelectQuery, ModifyQuery } from "../utils/query";
import { pool } from "../config/database";
import { assessmentService } from "./assess.service";
import { criteriaService } from "./criteria.service";
import {
  CriteriaType,
  EmployeeType,
  rankingEmployee,
  generatePerformanceReportPDF,
  ReportData,
} from "../utils/saw";
import fs from "fs";
import path from "path";
import { ResponseError } from "../middleware/error";

type Report = {
  id: string;
  report_date: string;
  status: string;
  department: string;
  pdf: string;
};

const getAllReport = async () => {
  const queryString = `
  SELECT 
    r.report_id AS id,
    r.report_date,
    r.status,
    r.department,
    r.pdf_report AS pdf
  FROM report r`;
  return await SelectQuery<Partial<Report>>(queryString);
};

const getReportById = async (report_id: string) => {
  const queryString = `
    SELECT 
      r.report_id AS id,
      r.report_date,
      r.status,
      r.department,
      pdf_report AS pdf
    FROM report r
    WHERE r.report_id = ?`;
  return await SelectQuery<Partial<Report>>(queryString, [report_id]);
};

const getReportByStatus = async (status: string, department?: string) => {
  let queryString = `
  SELECT 
    r.report_id AS id,
    r.report_date,
    r.status AS status,
    r.department AS department,
    r.pdf_report AS pdf
  FROM report r
  WHERE r.status = ?`;

  if (department) {
    queryString += ` AND r.department = "${department}"`;
  }

  return await SelectQuery<Partial<Report>>(queryString, [status]);
};

const createReport = async (department: string, newEmployee: string[]) => {
  const queryCreateReport = `INSERT INTO report (report_id, department) VALUES (?, ?)`;
  const queryCreateAssessment = `INSERT INTO assessment (report_id, employee_NIP) VALUES ?`;

  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    const reportId = uuidv4();
    const createdReport = await ModifyQuery(queryCreateReport, [
      reportId,
      department,
    ]);

    const insertEmployee = newEmployee.map((item: string) => [reportId, item]);
    await ModifyQuery(queryCreateAssessment, [insertEmployee]);

    await db.commit();
    return createdReport;
  } catch (error) {
    console.log(error);
    await db.rollback();
    throw new ResponseError(500, "Failed to create assessment");
  }
};

const createReportPDF = async (report_id: string) => {
  const fileName = await generatePDFReport(report_id);

  if (!fileName) {
    throw new ResponseError(400, "Failed to create pdf report");
  }

  const queryString = `UPDATE report SET pdf_report = ? WHERE report_id = ?`;
  await ModifyQuery(queryString, [fileName, report_id]);

  return fileName;
};

const changeStatusReport = async (report_id: string, status: string) => {
  const [createdReport] = await reportService.getReportById(report_id);
  let updatedReport;

  if (!createdReport.pdf) {
    const fileName = await generatePDFReport(report_id);

    if (!fileName) {
      throw new ResponseError(400, "Failed to create pdf report");
    }

    const queryUpdateReportPdfAndStatus = `UPDATE report SET pdf_report = ?, status = ? WHERE report_id = ?`;
    updatedReport = await ModifyQuery(queryUpdateReportPdfAndStatus, [
      fileName,
      status,
      report_id,
    ]);

    return updatedReport;
  }

  const queryUpdateReportStatus = `UPDATE report SET status = ? WHERE report_id = ?`;
  updatedReport = await ModifyQuery(queryUpdateReportStatus, [
    status,
    report_id,
  ]);

  return updatedReport;
};

const viewReport = async (report_id: string) => {
  const queryString = `
  SELECT
    e.NIP,
    e.full_name,
    e.birth_date,
    e.address,
    e.gender,
    e.position,
    e.department,
    c.end_contract
  FROM assessment a
  LEFT JOIN employee e ON  a.employee_NIP = e.NIP
  LEFT JOIN contract c 
    ON c.contract_id = (
      SELECT c2.contract_id
      FROM contract c2
      WHERE c2.employee_NIP = e.NIP
      ORDER BY c2.end_contract DESC
      LIMIT 1
    )
  WHERE report_id = ?
  ORDER BY e.NIP ASC
  `;
  return await SelectQuery(queryString, [report_id]);
};

const deleteReport = async (id: string) => {
  const [createdReport] = await reportService.getReportById(id);

  if (createdReport.pdf) {
    removeOldPDF(createdReport.pdf as string);
  }

  const queryString = `DELETE FROM report WHERE report_id = ?`;
  return await ModifyQuery(queryString, [id]);
};

const countReportByStatus = () => {
  const queryString = `
  SELECT s.status,
    COUNT(r.report_id) AS total
  FROM (
    SELECT 'CREATED'   AS status
    UNION ALL SELECT 'ASSESSED'
    UNION ALL SELECT 'VERIFIED'
    UNION ALL SELECT 'COMPLETED'
  ) s
  LEFT JOIN report r ON r.status = s.status
  GROUP BY s.status
  ORDER BY CASE s.status
    WHEN 'CREATED' THEN 1
    WHEN 'ASSESSED' THEN 2
    WHEN 'VERIFIED' THEN 3
    WHEN 'COMPLETED' THEN 4
  END;`;
  return SelectQuery(queryString);
};

const generatePDFReport = async (report_id: string) => {
  try {
    const listEmployee = await assessmentService.getAssessment(report_id);
    const listCriteria = await criteriaService.getAllCriteria();
    const [createdReport] = await reportService.getReportById(report_id);

    if (!createdReport) {
      throw new ResponseError(
        404,
        `Can't create pdf report with id ${report_id}`
      );
    }

    if (createdReport.pdf) {
      removeOldPDF(createdReport.pdf as string);
    }

    const calculateWithSAW = rankingEmployee(
      listEmployee as EmployeeType[],
      listCriteria as CriteriaType[]
    );
    const formatedSAW = { ...createdReport, ranking: calculateWithSAW };

    const fileName = await generatePerformanceReportPDF(
      formatedSAW as ReportData,
      listCriteria as CriteriaType[]
    );

    return fileName;
  } catch (error) {
    console.log(error);
    throw new ResponseError(400, "Failed to create pdf report");
  }
};

const removeOldPDF = (fileName: string) => {
  const REPO_PATH = process.env.REPO_PATH || path.join(__dirname, "../../repo");

  const fileToBeRemoved = path.join(REPO_PATH, fileName);

  fs.unlink(fileToBeRemoved, function (err) {
    if (err && err.code == "ENOENT") {
      console.info("File doesn't exist, won't remove it.");
    } else if (err) {
      console.error("Error occurred while trying to remove file");
    } else {
      console.info(`removed`);
    }
  });
};

export const reportService = {
  getAllReport,
  getReportById,
  getReportByStatus,
  createReport,
  deleteReport,
  changeStatusReport,
  createReportPDF,
  viewReport,
  countReportByStatus,
};
