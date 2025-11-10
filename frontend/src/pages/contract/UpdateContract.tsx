import { Navigate, useParams } from "react-router-dom";
import { TitlePage } from "../../components";
import {
  useGetContractByIdQuery,
  useUpdateContractMutation,
} from "../../state/api";
import { ContractForm } from "../../components/Form/ContractForm";

export const UpdateContract = () => {
  const { id } = useParams();

  const {
    data: initialValueContract,
    isError,
    isSuccess,
  } = useGetContractByIdQuery(id);

  if (isError) {
    return <Navigate to={"/dashboard/employee"} />;
  }

  if (isSuccess) {
    return (
      <>
        <TitlePage
          title="Update Contract"
          description="Form to update contract"
        />
        <ContractForm
          createForm={false}
          formFunction={useUpdateContractMutation}
          initialValues={initialValueContract}
        />
      </>
    );
  }
};
