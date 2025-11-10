import { ModifyQuery, SelectQuery } from "../utils/query";
import { pool } from "../config/database";
import { ResponseError } from "../middleware/error";
import { EmployeeRequest } from "../schema/employee";

const getAllEmployee = async () => {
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
  FROM employee e
  LEFT JOIN contract c 
    ON e.NIP = c.employee_NIP 
    AND c.end_contract = (SELECT MAX(c2.end_contract) FROM contract c2 WHERE c2.employee_NIP = e.NIP)
  ORDER BY e.NIP ASC`;
  return await SelectQuery(queryString);
};

const getEmployeeById = async (NIP: string) => {
  const queryString = `
  SELECT 
    e.NIP,
    e.full_name,
    e.birth_date,
    e.address,
    e.gender,
    e.position,
    e.department
  FROM employee e
  WHERE e.NIP = ?`;
  return await SelectQuery(queryString, [NIP]);
};

const createEmployee = async (
  employee: Omit<EmployeeRequest, "contract">,
  contract: string[][]
) => {
  const queryCreateEmployee = `INSERT INTO employee SET ?`;
  const queryCreateContract = `INSERT INTO contract (start_contract, end_contract, employee_NIP) VALUES ?`;

  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    const resultEmployee = await ModifyQuery(queryCreateEmployee, [employee]);
    await ModifyQuery(queryCreateContract, [contract]);
    await db.commit();

    return resultEmployee;
  } catch (error) {
    console.log(error);
    await db.rollback();
    throw new ResponseError(400, "Failed to create employee");
  }
};

const updateEmployee = async (NIP: string, employee: EmployeeRequest) => {
  const queryString = `UPDATE employee SET ? WHERE NIP = ?`;
  return await ModifyQuery(queryString, [employee, NIP]);
};

const deleteEmployee = async (NIP: string) => {
  const queryString = `DELETE FROM employee WHERE NIP = ?`;
  return await ModifyQuery(queryString, [NIP]);
};

const countEmployee = () => {
  const queryString = `SELECT COUNT(*) AS total FROM employee`;
  return SelectQuery(queryString);
};

const countEmployeeByDepartment = () => {
  const queryString = `
  SELECT department, COUNT(*) AS total
  FROM employee
  GROUP BY department;`;
  return SelectQuery(queryString);
};

export const employeeService = {
  getAllEmployee,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  countEmployee,
  countEmployeeByDepartment,
};
