/**
 * Footer Component with Ant Design
 * Application footer
 */

import { Layout, Space, Typography } from 'antd';
import { GithubOutlined, TwitterOutlined, LinkedinOutlined } from '@ant-design/icons';
import './AntFooter.css';

const { Footer } = Layout;
const { Link, Text } = Typography;

const AntFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Footer className="ant-footer">
      <div className="ant-footer__container">
        <div className="ant-footer__content">
          <Text className="ant-footer__text">
            © {currentYear} SaaSForge. All rights reserved.
          </Text>
          
          <Space size="large" className="ant-footer__links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/contact">Contact</Link>
          </Space>

          <Space size="middle" className="ant-footer__social">
            <Link href="https://github.com" target="_blank">
              <GithubOutlined style={{ fontSize: 20 }} />
            </Link>
            <Link href="https://twitter.com" target="_blank">
              <TwitterOutlined style={{ fontSize: 20 }} />
            </Link>
            <Link href="https://linkedin.com" target="_blank">
              <LinkedinOutlined style={{ fontSize: 20 }} />
            </Link>
          </Space>
        </div>
      </div>
    </Footer>
  );
};

export default AntFooter;

