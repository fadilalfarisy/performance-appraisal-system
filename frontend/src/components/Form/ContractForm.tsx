import { useNavigate, useParams } from "react-router-dom";
import { Form, DatePicker, message } from "antd";
import dayjs from "dayjs";
import {
  useCreateContractMutation,
  useUpdateContractMutation,
} from "../../state/api";
import { errorHandling, dateFormat } from "../../utils/handling";
import { FormButton } from "../Button/FormButton";

type IContract = {
  start_contract: string;
  end_contract: string;
};

type Props = {
  createForm: boolean;
  formFunction:
    | typeof useCreateContractMutation
    | typeof useUpdateContractMutation;
  initialValues?: IContract;
};

export const ContractForm = ({
  createForm,
  formFunction,
  initialValues,
}: Props) => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();

  const [queryContract, { isLoading }] = formFunction();

  const onFinish = async (values: any) => {
    try {
      const request = {
        start_contract: values.contract[0],
        end_contract: values.contract[1],
      };
      if (createForm) {
        await queryContract({ ...request, employee_NIP: id }).unwrap();
        message.success("Record was created");
        form.resetFields();
      }
      if (!createForm) {
        await queryContract({ id, body: request }).unwrap();
        message.success("Record was updated");
        navigate(-1);
      }
    } catch (error: any) {
      errorHandling(error);
    }
  };

  const onFinishFailed = (error: any) => {
    console.log("Received values of form: ", error);
  };

  return (
    <>
      <Form
        name="createContract"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        form={form}
        initialValues={
          createForm
            ? {}
            : {
                contract: [
                  dayjs(initialValues?.start_contract, dateFormat),
                  dayjs(initialValues?.end_contract, dateFormat),
                ],
              }
        }
        layout="vertical"
        autoComplete="off"
      >
        <Form.Item
          label="Contract"
          name="contract"
          hasFeedback
          rules={[{ required: true }]}
        >
          <DatePicker.RangePicker
            format={dateFormat}
            placeholder={["Start Contract", "End Contract"]}
          />
        </Form.Item>
      </Form>

      <FormButton
        submitName={createForm ? "Save" : "Update"}
        form={form}
        isLoading={isLoading}
      />
    </>
  );
};
