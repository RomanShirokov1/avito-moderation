import { useAppSelector } from '@/app/store';
import { ConfigProvider, theme as antdTheme } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { useEffect } from 'react';

const darkTokens = {
  colorBgBase: '#0f1115',
  colorBgLayout: '#0f1115',
  colorBgContainer: '#171a21',
  colorBgElevated: '#1f2430',
  colorBorder: '#2b3240',
  colorBorderSecondary: '#232838',

  colorText: '#e6e9ef',
  colorTextSecondary: '#a8b0bf',

  colorPrimary: '#3b82f6',
  colorPrimaryHover: '#60a5fa',

  controlItemBgHover: '#242a38',
  controlItemBgActive: '#2c3446',

  colorFillTertiary: '#232838',
  colorFillSecondary: '#2c3446',
};

const darkComponents = {
  Switch: {
    colorPrimary: '#3b82f6',
    colorPrimaryHover: '#60a5fa',
    colorTextQuaternary: '#cbd5e1',
    colorBgContainer: '#2c3446',
    handleBg: '#ffffff',
  },
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const mode = useAppSelector((s) => s.theme);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: mode === 'dark' ? darkTokens : undefined,
        components: mode === 'dark' ? darkComponents : undefined,
      }}>
      {children}
    </ConfigProvider>
  );
};
