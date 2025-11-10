import { AssessmentRequest } from "../schema/assessment";
import { SelectQuery, ModifyQuery } from "../utils/query";

type PerformanceSummary = {
  quantity: number;
  quality: number;
  discipline: number;
  production_target: number;
  running_instruction: string;
  responsibility: string;
  religiousity: string;
};

const getAssessment = async (reportId: string) => {
  const queryString = `
  SELECT 
    a.employee_NIP AS NIP,
    e.full_name AS full_name,
    a.report_id,
    a.criteria_1,
    a.criteria_2,
    a.criteria_3,
    a.criteria_4,
    a.criteria_5,
    a.criteria_6
  FROM assessment a
  LEFT JOIN employee e ON  a.employee_NIP = e.NIP
  WHERE report_id = ?
  `;
  return await SelectQuery(queryString, [reportId]);
};

const createAssessment = async (
  reportId: string,
  NIP: string,
  value: Omit<AssessmentRequest, "report_id" | "NIP">
) => {
  const queryString = `
  UPDATE assessment 
  SET ? 
  WHERE report_id = ? AND employee_NIP = ?
  `;
  return await ModifyQuery(queryString, [value, reportId, NIP]);
};

const getContractDurationByEmployee = async (NIP: string) => {
  const queryString = `
  SELECT 
    MAX(contract.end_contract) as end_contract,
    MAX(contract.start_contract) as start_contract
  FROM contract WHERE contract.employee_NIP = ?;
  `;
  return await SelectQuery<
    Partial<{
      start_contract: string;
      end_contract: string;
    }>
  >(queryString, [NIP]);
};

const getDataPerformanceByEmployee = async (
  employeeNIP: string,
  startContract: string,
  endContract: string
) => {
  const queryString = `
  SELECT
    p.quantity,
    p.quality,
    p.discipline,
    p.running_instruction,
    p.responsibility,
    p.religiousity,
    p.production_target
  FROM data_performance p
  JOIN employee e ON p.employee_NIP = e.NIP
  WHERE p.employee_NIP = ?
  AND p.date_performance >= ?
  AND p.date_performance <= ?;
  `;
  return await SelectQuery<Partial<PerformanceSummary>>(queryString, [
    employeeNIP,
    startContract,
    endContract,
  ]);
};

export const assessmentService = {
  getAssessment,
  createAssessment,
  getContractDurationByEmployee,
  getDataPerformanceByEmployee,
};
