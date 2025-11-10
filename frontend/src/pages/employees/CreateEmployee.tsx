import { TitlePage } from "../../components";
import { useCreateEmployeeMutation } from "../../state/api";
import { EmployeeForm } from "../../components/Form/EmployeeForm";

export const CreateEmployee = () => {
  return (
    <>
      <TitlePage title="Create Employee" description="Form create employee" />
      <EmployeeForm
        createForm={true}
        formFunction={useCreateEmployeeMutation}
      />
    </>
  );
};
