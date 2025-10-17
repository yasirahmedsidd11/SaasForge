/**
 * Header Component with Ant Design
 * Application header with navigation and theme toggle
 */

import { Layout, Menu, Button, Dropdown, Avatar, Space, Switch } from 'antd';
import {
    UserOutlined,
    SettingOutlined,
    LogoutOutlined,
    DashboardOutlined,
    TeamOutlined,
    MenuOutlined,
    SunOutlined,
    MoonOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, useTheme } from '../../hooks';
import { ROUTES } from '../../config';
import './AntHeader.css';

const { Header } = Layout;

const AntHeader = ({ onMenuToggle }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { theme, toggleTheme, isDarkMode } = useTheme();

    const menuItems = [
        {
            key: ROUTES.DASHBOARD,
            icon: <DashboardOutlined />,
            label: 'Dashboard',
            onClick: () => navigate(ROUTES.DASHBOARD),
        },
        {
            key: ROUTES.USERS,
            icon: <TeamOutlined />,
            label: 'Users',
            onClick: () => navigate(ROUTES.USERS),
        },
        {
            key: ROUTES.SETTINGS,
            icon: <SettingOutlined />,
            label: 'Settings',
            onClick: () => navigate(ROUTES.SETTINGS),
        },
    ];

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'Profile',
            onClick: () => navigate(ROUTES.SETTINGS_PROFILE),
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: 'Settings',
            onClick: () => navigate(ROUTES.SETTINGS),
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            onClick: logout,
            danger: true,
        },
    ];

    return (
        <Header className="ant-header">
            <div className="ant-header__container">
                <div className="ant-header__left">
                    <Button
                        type="text"
                        icon={<MenuOutlined />}
                        onClick={onMenuToggle}
                        className="ant-header__menu-btn"
                    />
                    <div className="ant-header__logo" onClick={() => navigate(ROUTES.HOME)}>
                        <h1>SaaSForge</h1>
                    </div>
                </div>

                <Menu
                    mode="horizontal"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    className="ant-header__menu"
                />

                <div className="ant-header__actions">
                    <Space size="middle">
                        <Button
                            type="text"
                            icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                            onClick={toggleTheme}
                            className="ant-header__theme-btn"
                        />

                        {user && (
                            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                                <Space className="ant-header__user">
                                    <Avatar
                                        src={user.avatar}
                                        icon={<UserOutlined />}
                                        style={{ cursor: 'pointer' }}
                                    />
                                    <span className="ant-header__username">
                                        {user.firstName} {user.lastName}
                                    </span>
                                </Space>
                            </Dropdown>
                        )}
                    </Space>
                </div>
            </div>
        </Header>
    );
};

export default AntHeader;

