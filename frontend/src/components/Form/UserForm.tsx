import { useNavigate, useParams } from "react-router-dom";
import { Form, Input, Select, message } from "antd";
import { useCreateUserMutation, useUpdateUserMutation } from "../../state/api";
import { errorHandling } from "../../utils/handling";
import { option } from "../../constants/optionType";
import { FormButton } from "../Button/FormButton";

type Props = {
  createForm: boolean;
  formFunction: typeof useCreateUserMutation | typeof useUpdateUserMutation;
  initialValues?: Object;
};

export const UserForm = ({
  createForm,
  formFunction,
  initialValues,
}: Props) => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();

  const [queryUser, { isLoading }] = formFunction();

  const onFinish = async (values: any) => {
    try {
      if (createForm) {
        await queryUser(values).unwrap();
        message.success("Record was created");
        form.resetFields();
      }
      if (!createForm) {
        await queryUser({ id, body: values }).unwrap();
        message.success("Record was updated");
        navigate(-1);
      }
    } catch (err: any) {
      errorHandling(err);
    }
  };

  const onFinishFailed = (error: any) => {
    console.log("Received values of form: ", error);
  };

  return (
    <>
      <Form
        name={createForm ? "Create User" : "Update User"}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        form={form}
        initialValues={createForm ? {} : { ...initialValues, password: "" }}
        layout="vertical"
        autoComplete="off"
      >
        <Form.Item
          label="Username"
          name="username"
          hasFeedback
          rules={[{ required: true, min: 7, max: 20, whitespace: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Role"
          name="role"
          hasFeedback
          rules={[{ required: true }]}
        >
          <Select showSearch optionFilterProp="label" options={option.role} />
        </Form.Item>

        {createForm ? (
          <Form.Item
            label="Password"
            name="password"
            hasFeedback
            rules={[{ required: true, min: 7, max: 255, whitespace: true }]}
          >
            <Input.Password />
          </Form.Item>
        ) : (
          <Form.Item
            label="New Password"
            name="password"
            rules={[{ min: 7, max: 255, whitespace: true }]}
            tooltip="Fill the field to replace password"
          >
            <Input.Password placeholder="Reset password" />
          </Form.Item>
        )}
      </Form>

      <FormButton
        submitName={createForm ? "Save" : "Update"}
        form={form}
        isLoading={isLoading}
      />
    </>
  );
};
