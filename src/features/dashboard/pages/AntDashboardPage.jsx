/**
 * Dashboard Page with Ant Design
 */

import { useState } from 'react';
import { Layout, Card, Row, Col, Statistic, Table, Tag, Space, Typography } from 'antd';
import {
  UserOutlined,
  RiseOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { AntHeader, AntSidebar, AntFooter } from '../../../components/layout';
import { FadeIn, StaggerContainer, StaggerItem } from '../../../components/animations';
import './AntDashboardPage.css';

const { Content } = Layout;
const { Title } = Typography;

const AntDashboardPage = () => {
  const [collapsed, setCollapsed] = useState(false);

  // Sample data
  const stats = [
    {
      title: 'Total Users',
      value: 1250,
      prefix: <UserOutlined />,
      precision: 0,
      valueStyle: { color: '#3b82f6' },
      suffix: <ArrowUpOutlined style={{ fontSize: 12 }} />,
    },
    {
      title: 'Active Users',
      value: 980,
      prefix: <UserOutlined />,
      precision: 0,
      valueStyle: { color: '#10b981' },
    },
    {
      title: 'Revenue',
      value: 125000,
      prefix: <DollarOutlined />,
      precision: 2,
      prefix: '$',
      valueStyle: { color: '#f59e0b' },
    },
    {
      title: 'Growth',
      value: 12.5,
      suffix: '%',
      precision: 1,
      valueStyle: { color: '#10b981' },
      prefix: <RiseOutlined />,
    },
  ];

  const recentActivityColumns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (action) => {
        const colors = {
          'User Registered': 'green',
          'Payment Received': 'blue',
          'Profile Updated': 'orange',
        };
        return <Tag color={colors[action]}>{action}</Tag>;
      },
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
  ];

  const recentActivityData = [
    {
      key: '1',
      user: 'John Doe',
      action: 'User Registered',
      time: '2 hours ago',
    },
    {
      key: '2',
      user: 'Jane Smith',
      action: 'Payment Received',
      time: '3 hours ago',
    },
    {
      key: '3',
      user: 'Bob Johnson',
      action: 'Profile Updated',
      time: '5 hours ago',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AntSidebar collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <AntHeader onMenuToggle={() => setCollapsed(!collapsed)} />
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
          <div className="ant-dashboard">
            <FadeIn>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Title level={2}>Dashboard</Title>
                  <Typography.Text type="secondary">
                    Welcome back! Here's what's happening today.
                  </Typography.Text>
                </div>

                <StaggerContainer>
                  <Row gutter={[16, 16]}>
                    {stats.map((stat, index) => (
                      <Col xs={24} sm={12} lg={6} key={index}>
                        <StaggerItem>
                          <Card bordered={false}>
                            <Statistic
                              title={stat.title}
                              value={stat.value}
                              precision={stat.precision}
                              valueStyle={stat.valueStyle}
                              prefix={stat.prefix}
                              suffix={stat.suffix}
                            />
                          </Card>
                        </StaggerItem>
                      </Col>
                    ))}
                  </Row>

                  <Row gutter={[16, 16]}>
                    <Col xs={24} lg={16}>
                      <StaggerItem>
                        <Card
                          title="Recent Activity"
                          bordered={false}
                        >
                          <Table
                            columns={recentActivityColumns}
                            dataSource={recentActivityData}
                            pagination={false}
                            size="middle"
                          />
                        </Card>
                      </StaggerItem>
                    </Col>
                    <Col xs={24} lg={8}>
                      <StaggerItem>
                        <Card
                          title="Quick Stats"
                          bordered={false}
                        >
                          <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            <Statistic
                              title="Conversion Rate"
                              value={11.28}
                              precision={2}
                              suffix="%"
                              valueStyle={{ color: '#10b981' }}
                            />
                            <Statistic
                              title="Avg. Session Duration"
                              value="4m 32s"
                              valueStyle={{ color: '#3b82f6' }}
                            />
                          </Space>
                        </Card>
                      </StaggerItem>
                    </Col>
                  </Row>
                </StaggerContainer>
              </Space>
            </FadeIn>
          </div>
        </Content>
        <AntFooter />
      </Layout>
    </Layout>
  );
};

export default AntDashboardPage;

