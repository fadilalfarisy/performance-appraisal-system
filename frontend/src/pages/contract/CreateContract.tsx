import { TitlePage } from "../../components";
import { useCreateContractMutation } from "../../state/api";
import { ContractForm } from "../../components/Form/ContractForm";

export const CreateContract = () => {
  return (
    <>
      <TitlePage
        title="Create Contract"
        description="Form to create contract"
      />
      <ContractForm
        createForm={true}
        formFunction={useCreateContractMutation}
      />
    </>
  );
};
