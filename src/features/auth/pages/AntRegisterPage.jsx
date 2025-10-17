/**
 * Register Page with Ant Design
 */

import { Link } from 'react-router-dom';
import { Form, Input, Button, Checkbox, Card, Typography, Space, Row, Col } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useAuth } from '../../../hooks';
import { ROUTES } from '../../../config';
import { FadeIn } from '../../../components/animations';
import './AntAuthPages.css';

const { Title, Text } = Typography;

const AntRegisterPage = () => {
  const { register, isLoading, error } = useAuth();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    const { confirmPassword, ...userData } = values;
    await register(userData);
  };

  return (
    <div className="ant-auth-page">
      <div className="ant-auth-page__container">
        <FadeIn>
          <Card className="ant-auth-page__card" bordered={false}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div className="ant-auth-page__header">
                <Title level={2} style={{ margin: 0 }}>Create Account</Title>
                <Text type="secondary">Sign up to get started</Text>
              </div>

              <Form
                form={form}
                name="register"
                onFinish={onFinish}
                layout="vertical"
                requiredMark={false}
                size="large"
              >
                {error && (
                  <div className="ant-auth-page__error">
                    {error}
                  </div>
                )}

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name="firstName"
                      rules={[{ required: true, message: 'Please input your first name!' }]}
                    >
                      <Input
                        prefix={<UserOutlined />}
                        placeholder="First Name"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="lastName"
                      rules={[{ required: true, message: 'Please input your last name!' }]}
                    >
                      <Input
                        placeholder="Last Name"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: 'Please input your email!' },
                    { type: 'email', message: 'Please enter a valid email!' },
                  ]}
                >
                  <Input
                    prefix={<MailOutlined />}
                    placeholder="Email"
                    autoComplete="email"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[
                    { required: true, message: 'Please input your password!' },
                    { min: 8, message: 'Password must be at least 8 characters!' },
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Password"
                    autoComplete="new-password"
                  />
                </Form.Item>

                <Form.Item
                  name="confirmPassword"
                  dependencies={['password']}
                  rules={[
                    { required: true, message: 'Please confirm your password!' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('password') === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error('Passwords do not match!'));
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Confirm Password"
                    autoComplete="new-password"
                  />
                </Form.Item>

                <Form.Item
                  name="acceptTerms"
                  valuePropName="checked"
                  rules={[
                    {
                      validator: (_, value) =>
                        value ? Promise.resolve() : Promise.reject(new Error('You must accept the terms')),
                    },
                  ]}
                >
                  <Checkbox>
                    I accept the <Link to="/terms">Terms and Conditions</Link>
                  </Checkbox>
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                    block
                  >
                    Sign Up
                  </Button>
                </Form.Item>
              </Form>

              <div className="ant-auth-page__footer">
                <Text>
                  Already have an account? <Link to={ROUTES.LOGIN}>Sign in</Link>
                </Text>
              </div>
            </Space>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
};

export default AntRegisterPage;

