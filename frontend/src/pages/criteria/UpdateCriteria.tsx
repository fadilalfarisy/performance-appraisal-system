import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Result,
  Form,
  Input,
  InputNumber,
  message,
  Select,
} from "antd";
import { TitlePage } from "../../components";
import {
  useGetCriteriaByIdQuery,
  useUpdateCriteriaMutation,
} from "../../state/api";
import { errorHandling } from "../../utils/handling";
import { option } from "../../constants/optionType";

export const UpdateCriteria = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: initialValueCriteria,
    isError,
    isSuccess,
  } = useGetCriteriaByIdQuery(id);
  const [updateCriteria, { isLoading }] = useUpdateCriteriaMutation();

  const onFinish = async (values: any) => {
    try {
      await updateCriteria({ id, body: values }).unwrap();
      message.success("Record was updated");
      navigate(-1);
    } catch (error: any) {
      errorHandling(error);
    }
  };

  const onFinishFailed = (error: any) => {
    console.log("Received values of form: ", error);
  };

  if (isError) {
    return (
      <Result
        status="error"
        title="Something Error"
        subTitle="Oops, Your can't access this page."
      />
    );
  }

  if (isSuccess) {
    console.log(initialValueCriteria);
    return (
      <>
        <TitlePage
          title="Update Criteria"
          description="Form to update criteria"
        />
        <Form
          name="updateCriteria"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={initialValueCriteria}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            label="Criteria"
            name="criteria"
            hasFeedback
            rules={[{ required: true, whitespace: true }]}
          >
            <Input variant="outlined" disabled />
          </Form.Item>
          <Form.Item
            label="Description"
            name="description"
            hasFeedback
            rules={[{ required: true, whitespace: true }]}
          >
            <Input variant="outlined" disabled />
          </Form.Item>
          <Form.Item
            label="Type"
            name="criteria_type"
            hasFeedback
            rules={[{ required: true, whitespace: true }]}
          >
            <Select
              options={option.criteriaType}
              variant="outlined"
              disabled
              style={{ color: "black" }}
            />
          </Form.Item>
          <Form.Item
            label="Weight"
            name="weight"
            hasFeedback
            rules={[{ required: true }]}
          >
            <InputNumber<number>
              min={0}
              max={100}
              formatter={(value) => `${value}%`}
              parser={(value) => value?.replace("%", "") as unknown as number}
            />
          </Form.Item>
          <div style={{ display: "flex", justifyContent: "end", gap: 16 }}>
            <Button onClick={() => navigate(-1)}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
              style={{ minWidth: "120px" }}
            >
              Update
            </Button>
          </div>
        </Form>
      </>
    );
  }
};
