/**
 * Users Page with Ant Design
 */

import { useState } from 'react';
import { Layout, Card, Table, Button, Input, Space, Tag, Avatar, Typography } from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { AntHeader, AntSidebar, AntFooter } from '../../../components/layout';
import { FadeIn } from '../../../components/animations';
import '../dashboard/pages/AntDashboardPage.css';

const { Content } = Layout;
const { Title } = Typography;

const AntUsersPage = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [searchText, setSearchText] = useState('');

  const columns = [
    {
      title: 'User',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space>
          <Avatar src={record.avatar} icon={<UserOutlined />} />
          <div>
            <div style={{ fontWeight: 500 }}>{text}</div>
            <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.email}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => {
        const colors = {
          admin: 'red',
          manager: 'blue',
          user: 'green',
        };
        return <Tag color={colors[role]}>{role.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          active: 'success',
          inactive: 'default',
          suspended: 'error',
        };
        return <Tag color={colors[status]}>{status}</Tag>;
      },
    },
    {
      title: 'Joined',
      dataIndex: 'joined',
      key: 'joined',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined />} size="small">
            Edit
          </Button>
          <Button type="link" danger icon={<DeleteOutlined />} size="small">
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const data = [
    {
      key: '1',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://i.pravatar.cc/150?img=1',
      role: 'admin',
      status: 'active',
      joined: '2024-01-15',
    },
    {
      key: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      avatar: 'https://i.pravatar.cc/150?img=2',
      role: 'manager',
      status: 'active',
      joined: '2024-02-20',
    },
    {
      key: '3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      avatar: 'https://i.pravatar.cc/150?img=3',
      role: 'user',
      status: 'inactive',
      joined: '2024-03-10',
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Title level={2}>Users</Title>
                    <Typography.Text type="secondary">
                      Manage your users and their permissions
                    </Typography.Text>
                  </div>
                  <Button type="primary" icon={<PlusOutlined />}>
                    Add User
                  </Button>
                </div>

                <Card bordered={false}>
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <Input
                      placeholder="Search users..."
                      prefix={<SearchOutlined />}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      size="large"
                      allowClear
                    />

                    <Table
                      columns={columns}
                      dataSource={data}
                      pagination={{
                        total: data.length,
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Total ${total} users`,
                      }}
                    />
                  </Space>
                </Card>
              </Space>
            </FadeIn>
          </div>
        </Content>
        <AntFooter />
      </Layout>
    </Layout>
  );
};

export default AntUsersPage;

