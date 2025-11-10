import { useNavigate } from "react-router-dom";
import { Button, Form, Input, Typography, Card } from "antd";
import { useSignInMutation } from "../../state/api";
import { errorHandling } from "../../utils/handling";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../state/store";
import { AuthState, setAuth } from "../../state/auth";
import { useEffect } from "react";

const { Title, Paragraph } = Typography;

type SignInForm = {
  username: string;
  password: string;
};

export const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const auth = useSelector((state: RootState) => state.auth);
  const [login, { isLoading }] = useSignInMutation();

  const onFinish = async (values: SignInForm) => {
    try {
      const result = await login(values).unwrap();
      const authValue: AuthState = {
        logged: true,
        username: result.username,
        role: result.role,
        accessToken: result.token,
      };
      dispatch(setAuth(authValue));
    } catch (error) {
      errorHandling(error);
    }
  };

  useEffect(() => {
    if (auth.logged) navigate("/dashboard");
  }, [auth.logged]);

  return (
    <span
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: 60,
      }}
    >
      <Card style={{ flex: 1, maxWidth: 500 }}>
        <div style={{ textAlign: "center", marginBottom: "18px" }}>
          <Title>Login</Title>
          <Paragraph>Performance Appraisal Tool</Paragraph>
        </div>

        <Form name="login" onFinish={onFinish} layout="vertical">
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, min: 6, max: 20 }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, min: 6, max: 255 }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button block type="primary" htmlType="submit" loading={isLoading}>
              Sign In
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </span>
  );
};
