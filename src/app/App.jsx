/**
 * App Component
 * Root component with all providers
 */

import { Provider, useSelector } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import { ConfigProvider, theme as antdTheme, App as AntApp } from 'antd';
import { store } from '../redux';
import i18n from './i18n';
import Main from './Main';
import { FeatureFlagProvider } from '../context';
import { WebSocketProvider } from '../context';
import { NotificationProvider } from '../context';
import { getThemeConfig } from './antdTheme';
import analytics from '../lib/analytics';
import errorTracking from '../lib/errorTracking';
import { useEffect } from 'react';

// Import global styles
import '../styles/index.css';

// Theme wrapper component to access Redux state
const ThemeWrapper = ({ children }) => {
  const currentTheme = useSelector((state) => state.ui.theme);
  const themeConfig = getThemeConfig(currentTheme);

  return (
    <ConfigProvider
      theme={{
        ...themeConfig,
        algorithm: currentTheme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
    >
      <AntApp>
        {children}
      </AntApp>
    </ConfigProvider>
  );
};

const App = () => {
  useEffect(() => {
    // Initialize analytics and error tracking
    analytics.init();
    errorTracking.init();
  }, []);

  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <ThemeWrapper>
          <FeatureFlagProvider>
            <NotificationProvider>
              <WebSocketProvider autoConnect={false}>
                <Main />
              </WebSocketProvider>
            </NotificationProvider>
          </FeatureFlagProvider>
        </ThemeWrapper>
      </I18nextProvider>
    </Provider>
  );
};

export default App;

