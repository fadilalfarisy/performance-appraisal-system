import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Form,
  Input,
  Row,
  Col,
  Typography,
  DatePicker,
  Select,
  Space,
  message,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import {
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
} from "../../state/api";
import dayjs from "dayjs";
import { errorHandling, dateFormat } from "../../utils/handling";
import { option } from "../../constants/optionType";
import { FormButton } from "../Button/FormButton";
import { Contract } from "../../pages/contract/Contract";

const { Paragraph } = Typography;

type IEmployee = {
  NIP: string;
  full_name: string;
  gender: string;
  birth_date: string;
  department: string;
  position: string;
  address: string;
};

type Props = {
  createForm: boolean;
  formFunction:
    | typeof useCreateEmployeeMutation
    | typeof useUpdateEmployeeMutation;
  initialValues?: IEmployee;
};

export const EmployeeForm = ({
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
        name={createForm ? "Create Employee" : "Update Employee"}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        form={form}
        initialValues={
          createForm
            ? { contract: [{}] }
            : {
                ...initialValues,
                birth_date: dayjs(initialValues?.birth_date, dateFormat),
              }
        }
        layout="vertical"
        autoComplete="off"
      >
        <Form.Item
          label="NIP"
          name="NIP"
          hasFeedback
          rules={[
            {
              required: true,
              whitespace: true,
            },
            { min: 6, max: 6, message: "NIP must be 6 characters long" },
            {
              pattern: new RegExp(/^[0-9]*$/),
              message: "NIP is not a valid number (ex. 072321)",
            },
          ]}
        >
          {createForm ? (
            <Input />
          ) : (
            <Input disabled className="disable" style={{ color: "black" }} />
          )}
        </Form.Item>
        <Form.Item
          label="Full Name"
          name="full_name"
          hasFeedback
          rules={[{ required: true, min: 3, max: 60, whitespace: true }]}
        >
          <Input />
        </Form.Item>

        <Row gutter={[16, 0]}>
          <Col sm={24} md={12}>
            <Form.Item
              label="Gender"
              name="gender"
              hasFeedback
              rules={[{ required: true }]}
            >
              <Select
                showSearch
                optionFilterProp="label"
                options={option.gender}
              />
            </Form.Item>
          </Col>

          <Form.Item
            label="Birth Date"
            name="birth_date"
            hasFeedback
            rules={[{ required: true }]}
          >
            <DatePicker format={dateFormat} placeholder="Birt Date" />
          </Form.Item>

          <Col sm={24} md={12}>
            <Form.Item
              label="Department"
              name="department"
              hasFeedback
              rules={[{ required: true }]}
            >
              <Select
                showSearch
                optionFilterProp="label"
                options={option.department}
              />
            </Form.Item>
          </Col>

          <Col sm={24} md={12}>
            <Form.Item
              label="Position"
              name="position"
              hasFeedback
              rules={[{ required: true }]}
            >
              <Select
                showSearch
                optionFilterProp="label"
                options={option.position}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          label="Address"
          name="address"
          hasFeedback
          rules={[{ required: true, min: 5, max: 255 }]}
        >
          <Input.TextArea />
        </Form.Item>

        {createForm && (
          <Form.List name="contract">
            {(fields, { add, remove }) => (
              <>
                <Paragraph>Contract Duration</Paragraph>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: "flex" }} align="baseline">
                    <Form.Item
                      {...restField}
                      name={[name, "duration"]}
                      hasFeedback
                      rules={[
                        {
                          required: true,
                          message: "Please enter Contract Duration",
                        },
                      ]}
                    >
                      <DatePicker.RangePicker
                        format={dateFormat}
                        placeholder={["Start Contract", "End Contract"]}
                      />
                    </Form.Item>
                    {key > 0 && (
                      <MinusCircleOutlined onClick={() => remove(name)} />
                    )}
                  </Space>
                ))}
                <Button
                  color="default"
                  variant="dashed"
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                >
                  Add Contract Period
                </Button>
              </>
            )}
          </Form.List>
        )}
      </Form>

      {!createForm && (
        <div style={{ marginBottom: 18 }}>
          <Contract />
        </div>
      )}

      <FormButton
        submitName={createForm ? "Save" : "Update"}
        form={form}
        isLoading={isLoading}
      />
    </>
  );
};
