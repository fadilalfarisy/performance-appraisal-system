import bcrypt from "bcrypt";
import employeeJSON from "../dummy/employee.json";
import criteriaJSON from "../dummy/criteria.json";
import contractJSON from "../dummy/contract.json";
import performanceJSON from "../dummy/performance.json";
import userJSON from "../dummy/user.json";
import { pool } from "./database";
import { ModifyQuery } from "../utils/query";

export async function initDB() {
  try {
    const connection = await pool.getConnection();

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DATABASE_NAME}`
    );
    await connection.query(`USE ${process.env.DATABASE_NAME}`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      user_id char(36) NOT NULL DEFAULT (uuid()),
      username varchar(20) NOT NULL,
      password varchar(255) NOT NULL,
      role enum('ADMINISTRATOR','GENERAL MANAGER','PRODUCTION MANAGER','HUMAN RESOURCE MANAGER','HUMAN RESOURCE','HEAD DEPARTMENT SEWING','HEAD DEPARTMENT CUTTING','HEAD DEPARTMENT MARKER','HEAD DEPARTMENT QC','HEAD DEPARTMENT FINISHING','HEAD DEPARTMENT SAMPLE','SUPERVISOR SEWING','SUPERVISOR CUTTING','SUPERVISOR MARKER','SUPERVISOR QC','SUPERVISOR FINISHING','SUPERVISOR SAMPLE') NOT NULL,
      PRIMARY KEY (user_id),
      UNIQUE KEY username_UNIQUE (username)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
  `);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS employee (
      NIP varchar(10) NOT NULL,
      full_name varchar(60) NOT NULL,
      birth_date datetime NOT NULL,
      address varchar(255) NOT NULL,
      gender enum('MALE','FEMALE') NOT NULL,
      department enum('SEWING','CUTTING','MARKER','QC','FINISHING','SAMPLE') NOT NULL,
      position enum('OPERATOR','HELPER','RECORDER') NOT NULL,
      PRIMARY KEY (NIP)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
     `);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS contract (
      contract_id char(36) NOT NULL DEFAULT (uuid()),
      start_contract datetime NOT NULL,
      end_contract datetime NOT NULL,
      employee_NIP varchar(10) NOT NULL,
      PRIMARY KEY (contract_id),
      KEY fk_employee (employee_NIP),
      CONSTRAINT fk_employee FOREIGN KEY (employee_NIP) REFERENCES employee (NIP) ON DELETE CASCADE ON UPDATE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS criteria (
      criteria_id char(36) NOT NULL DEFAULT (uuid()),
      criteria varchar(20) NOT NULL,
      weight int unsigned NOT NULL,
      description varchar(255) NOT NULL,
      criteria_type enum('BENEFIT','COST') NOT NULL,
      PRIMARY KEY (criteria_id),
      UNIQUE KEY criteria_UNIQUE (criteria)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS data_performance (
      performance_id char(36) DEFAULT (uuid()),
      employee_NIP varchar(10) NOT NULL,
      quantity int DEFAULT '0',
      quality int DEFAULT '0',
      discipline int DEFAULT '0',
      running_instruction text,
      responsibility text,
      religiousity text,
      production_target int DEFAULT '0',
      date_performance datetime NOT NULL,
      PRIMARY KEY (performance_id),
      KEY fk_employee_NIP (employee_NIP),
      CONSTRAINT fk_employee_NIP FOREIGN KEY (employee_NIP) REFERENCES employee (NIP) ON DELETE CASCADE ON UPDATE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS report (
      report_id char(36) NOT NULL DEFAULT (uuid()),
      report_date datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
      department enum('SEWING','CUTTING','MARKER','QC','FINISHING','SAMPLE') NOT NULL,
      status enum('CREATED','ASSESSED','VERIFIED','COMPLETED') NOT NULL DEFAULT 'CREATED',
      pdf_report varchar(60) DEFAULT NULL,
      PRIMARY KEY (report_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS assessment (
      assessment_id char(36) NOT NULL DEFAULT (uuid()),
      employee_NIP varchar(10) NOT NULL,
      report_id char(36) NOT NULL,
      criteria_1 int unsigned NOT NULL DEFAULT '0',
      criteria_2 int unsigned NOT NULL DEFAULT '0',
      criteria_3 int unsigned NOT NULL DEFAULT '0',
      criteria_4 int unsigned NOT NULL DEFAULT '0',
      criteria_5 int unsigned NOT NULL DEFAULT '0',
      criteria_6 int unsigned NOT NULL DEFAULT '0',
      criteria_7 int unsigned NOT NULL DEFAULT '0',
      PRIMARY KEY (assessment_id),
      KEY fk_report (report_id),
      KEY fk_employee_assess (employee_NIP),
      CONSTRAINT fk_employee_assess FOREIGN KEY (employee_NIP) REFERENCES employee (NIP) ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT fk_report FOREIGN KEY (report_id) REFERENCES report (report_id) ON DELETE CASCADE ON UPDATE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function initEmployee() {
  try {
    const employee = employeeJSON.map((item) => {
      const {
        NIP,
        full_name,
        birth_date,
        address,
        gender,
        department,
        position,
      } = item;
      return [
        NIP,
        full_name,
        birth_date,
        address,
        gender,
        department,
        position,
      ];
    });
    const queryString =
      "INSERT INTO employee (NIP, full_name, birth_date, address, gender, department, position) VALUES ?";
    const result = await ModifyQuery(queryString, [employee]);
    console.log(result);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function initCriteria() {
  try {
    const employee = criteriaJSON.map((item) => {
      const { criteria_id, criteria, weight, description, criteria_type } =
        item;
      return [criteria_id, criteria, weight, description, criteria_type];
    });
    const queryString =
      "INSERT INTO criteria (criteria_id, criteria, weight, description, criteria_type) VALUES ?";
    const result = await ModifyQuery(queryString, [employee]);
    console.log(result);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function initContract() {
  try {
    const employee = contractJSON.map((item) => {
      const { contract_id, start_contract, end_contract, employee_NIP } = item;
      return [contract_id, start_contract, end_contract, employee_NIP];
    });
    const queryString =
      "INSERT INTO contract (contract_id, start_contract, end_contract, employee_NIP) VALUES ?";
    const result = await ModifyQuery(queryString, [employee]);
    console.log(result);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function initPerformance() {
  try {
    const employee = performanceJSON.map((item) => {
      const {
        performance_id,
        employee_NIP,
        quality,
        quantity,
        discipline,
        running_instruction,
        responsibility,
        religiousity,
        production_target,
        date_performance,
      } = item;
      return [
        performance_id,
        employee_NIP,
        quality,
        quantity,
        discipline,
        running_instruction,
        responsibility,
        religiousity,
        production_target,
        date_performance,
      ];
    });
    const queryString =
      "INSERT INTO data_performance (performance_id, employee_NIP, quality, quantity, discipline, running_instruction, responsibility, religiousity, production_target, date_performance) VALUES ?";
    const result = await ModifyQuery(queryString, [employee]);
    console.log(result);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export async function iniUser() {
  try {
    const password = await bcrypt.hash("rahasia", 10);
    const employee = userJSON.map((item) => {
      const { user_id, username, role } = item;
      return [user_id, username, password, role];
    });
    const queryString =
      "INSERT INTO users (user_id, username, password, role) VALUES ?";
    const result = await ModifyQuery(queryString, [employee]);
    console.log(result);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}
