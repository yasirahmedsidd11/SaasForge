/**
 * Sidebar Component with Ant Design
 * Collapsible sidebar navigation
 */

import { Layout, Menu } from 'antd';
import {
    DashboardOutlined,
    TeamOutlined,
    SettingOutlined,
    UserOutlined,
    AppstoreOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '../../config';
import './AntSidebar.css';

const { Sider } = Layout;

const AntSidebar = ({ collapsed, onCollapse }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        {
            key: ROUTES.DASHBOARD,
            icon: <DashboardOutlined />,
            label: 'Dashboard',
            onClick: () => navigate(ROUTES.DASHBOARD),
        },
        {
            key: 'users-section',
            icon: <TeamOutlined />,
            label: 'Users',
            children: [
                {
                    key: ROUTES.USERS,
                    icon: <TeamOutlined />,
                    label: 'All Users',
                    onClick: () => navigate(ROUTES.USERS),
                },
                {
                    key: ROUTES.USER_PROFILE,
                    icon: <UserOutlined />,
                    label: 'Profile',
                    onClick: () => navigate(ROUTES.USER_PROFILE.replace(':id', 'me')),
                },
            ],
        },
        {
            key: 'settings-section',
            icon: <SettingOutlined />,
            label: 'Settings',
            children: [
                {
                    key: ROUTES.SETTINGS_PROFILE,
                    label: 'Profile',
                    onClick: () => navigate(ROUTES.SETTINGS_PROFILE),
                },
                {
                    key: ROUTES.SETTINGS_SECURITY,
                    label: 'Security',
                    onClick: () => navigate(ROUTES.SETTINGS_SECURITY),
                },
                {
                    key: ROUTES.SETTINGS_PREFERENCES,
                    label: 'Preferences',
                    onClick: () => navigate(ROUTES.SETTINGS_PREFERENCES),
                },
            ],
        },
    ];

    return (
        <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={onCollapse}
            className="ant-sidebar"
            width={256}
            breakpoint="lg"
            style={{
                overflow: 'auto',
                height: '100vh',
                position: 'sticky',
                left: 0,
                top: 0,
                bottom: 0,
            }}
        >
            <div className="ant-sidebar__logo">
                {!collapsed && <h2>SaaSForge</h2>}
                {collapsed && <AppstoreOutlined style={{ fontSize: 24 }} />}
            </div>

            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                defaultOpenKeys={['users-section', 'settings-section']}
                items={menuItems}
                className="ant-sidebar__menu"
            />
        </Sider>
    );
};

export default AntSidebar;

