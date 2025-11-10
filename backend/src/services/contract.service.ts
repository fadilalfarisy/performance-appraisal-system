import { ContractRequest } from "../schema/contract";
import { SelectQuery, ModifyQuery } from "../utils/query";

const getContractEmployee = (NIP: string) => {
  const queryString = `
  SELECT
    employee_NIP,
    contract_id AS id,
    start_contract,
    end_contract
  FROM contract AS c
  WHERE employee_NIP = ?`;
  return SelectQuery(queryString, [NIP]);
};

const getContractById = (id: string) => {
  const queryString = `
  SELECT
    contract_id AS id,
    employee_NIP,
    start_contract,
    end_contract
  FROM contract
  WHERE contract_id = ?`;

  return SelectQuery(queryString, [id]);
};

const createContract = (newContract: ContractRequest) => {
  const queryString = `INSERT INTO contract SET ?`;
  return ModifyQuery(queryString, [newContract]);
};

const updateContract = (id: string, newContract: ContractRequest) => {
  const queryString = `UPDATE contract SET ? WHERE contract_id = ?`;
  return ModifyQuery(queryString, [newContract, id]);
};

const deleteContract = (id: string) => {
  const queryString = `DELETE FROM contract WHERE contract_id = ?`;
  return ModifyQuery(queryString, [id]);
};

export const contractService = {
  getContractEmployee,
  getContractById,
  createContract,
  updateContract,
  deleteContract,
};
