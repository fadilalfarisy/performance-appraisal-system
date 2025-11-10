import { CriteriaRequest } from "../schema/criteria";
import { SelectQuery, ModifyQuery } from "../utils/query";

const getAllCriteria = () => {
  return SelectQuery(`SELECT * FROM criteria ORDER BY criteria_id ASC`);
};

const getCriteriaById = (id: string) => {
  const queryString = `SELECT * FROM criteria WHERE criteria_id = ?`;
  return SelectQuery(queryString, [id]);
};

const updateCriteria = (id: string, criteria: CriteriaRequest) => {
  const queryString = `UPDATE criteria SET ? WHERE criteria_id = ?`;
  return ModifyQuery(queryString, [criteria, id]);
};

export const criteriaService = {
  getAllCriteria,
  getCriteriaById,
  updateCriteria,
};
