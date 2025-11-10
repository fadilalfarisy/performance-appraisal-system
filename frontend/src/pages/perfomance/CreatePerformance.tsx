import { TitlePage } from "../../components";
import { useCreatePerformanceMutation } from "../../state/api";
import { PerformanceForm } from "../../components/Form/PerformanceForm";

export const CreatePerformance = () => {
  return (
    <>
      <TitlePage
        title="Create Record Daily Performance"
        description="Form create daily performance"
      />
      <PerformanceForm
        createForm={true}
        formFunction={useCreatePerformanceMutation}
      />
    </>
  );
};
