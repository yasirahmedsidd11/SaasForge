/**
 * Login Page with Ant Design
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Form, Input, Button, Checkbox, Card, Typography, Space, Divider } from 'antd';
import { UserOutlined, LockOutlined, GithubOutlined, GoogleOutlined } from '@ant-design/icons';
import { useAuth } from '../../../hooks';
import { ROUTES } from '../../../config';
import { FadeIn } from '../../../components/animations';
import './AntAuthPages.css';

const { Title, Text } = Typography;

const AntLoginPage = () => {
  const { login, isLoading, error } = useAuth();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    await login(values);
  };

  return (
    <div className="ant-auth-page">
      <div className="ant-auth-page__container">
        <FadeIn>
          <Card className="ant-auth-page__card" bordered={false}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div className="ant-auth-page__header">
                <Title level={2} style={{ margin: 0 }}>Welcome Back</Title>
                <Text type="secondary">Sign in to your account</Text>
              </div>

              <Form
                form={form}
                name="login"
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

                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: 'Please input your email!' },
                    { type: 'email', message: 'Please enter a valid email!' },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    placeholder="Email"
                    autoComplete="email"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[{ required: true, message: 'Please input your password!' }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Password"
                    autoComplete="current-password"
                  />
                </Form.Item>

                <Form.Item>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Form.Item name="rememberMe" valuePropName="checked" noStyle>
                      <Checkbox>Remember me</Checkbox>
                    </Form.Item>
                    <Link to={ROUTES.FORGOT_PASSWORD}>Forgot password?</Link>
                  </div>
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                    block
                  >
                    Sign In
                  </Button>
                </Form.Item>
              </Form>

              <Divider>Or continue with</Divider>

              <Space direction="vertical" style={{ width: '100%' }}>
                <Button
                  icon={<GoogleOutlined />}
                  block
                  size="large"
                >
                  Sign in with Google
                </Button>
                <Button
                  icon={<GithubOutlined />}
                  block
                  size="large"
                >
                  Sign in with GitHub
                </Button>
              </Space>

              <div className="ant-auth-page__footer">
                <Text>
                  Don't have an account? <Link to={ROUTES.REGISTER}>Sign up</Link>
                </Text>
              </div>
            </Space>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
};

export default AntLoginPage;

