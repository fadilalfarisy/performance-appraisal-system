import { PerformanceRequest } from "../schema/performance";
import { SelectQuery, ModifyQuery } from "../utils/query";

const getAllEmployee = async (department?: string) => {
  let queryString = `
  SELECT 
    e.NIP,
    e.full_name,
    DATE_ADD(e.birth_date, INTERVAL 14 HOUR) AS birth_date,
    e.address,
    e.gender,
    e.position,
    e.department,
    DATE_ADD(c.end_contract, INTERVAL 14 HOUR) AS end_contract
  FROM employee e
  LEFT JOIN contract c 
    ON e.NIP = c.employee_NIP 
    AND c.end_contract = (SELECT MAX(c2.end_contract) FROM contract c2 WHERE c2.employee_NIP = e.NIP) `;

  if (department) {
    queryString += `WHERE e.department = "${department}" ORDER BY e.NIP ASC`;
  } else {
    queryString += `ORDER BY e.NIP ASC`;
  }

  return await SelectQuery(queryString);
};

const getPerformanceByEmployee = (NIP: string) => {
  const queryString = `
  SELECT p.*
  FROM data_performance p
  JOIN employee e ON p.employee_NIP = e.NIP
  WHERE p.employee_NIP = ?`;
  return SelectQuery(queryString, [NIP]);
};

const getPerformanceById = (id: string) => {
  const queryString = `
  SELECT *
  FROM data_performance
  WHERE performance_id = ?`;
  return SelectQuery(queryString, [id]);
};

const createPerformance = (newPerformance: PerformanceRequest) => {
  const queryString = "INSERT INTO data_performance SET ?";
  return ModifyQuery(queryString, [newPerformance]);
};

const updatePerformance = (id: string, newPerformance: PerformanceRequest) => {
  const queryString = "UPDATE data_performance SET ? WHERE performance_id = ?";
  return ModifyQuery(queryString, [newPerformance, id]);
};

const deletePerformance = (id: string) => {
  const queryString = "DELETE FROM data_performance WHERE performance_id = ?";
  return ModifyQuery(queryString, [id]);
};

export const performanceService = {
  getAllEmployee,
  getPerformanceByEmployee,
  getPerformanceById,
  createPerformance,
  updatePerformance,
  deletePerformance,
};
