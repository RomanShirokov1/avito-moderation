import { Layout, Menu, Switch, Space } from 'antd';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { toggleTheme } from '@/entities/theme';

const { Header, Content } = Layout;

export const AppLayout = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme);

  const selectedKey = location.pathname.startsWith('/stats') ? '/stats' : '/list';

  return (
    <Layout style={{ minHeight: '100vh', width: '100vw' }}>
      <Header style={{ position: 'sticky', top: 0, zIndex: 1000, display: 'flex' }}>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={[
            { key: '/list', label: <Link to="/list">Список</Link> },
            { key: '/stats', label: <Link to="/stats">Статистика</Link> },
          ]}
          style={{ flex: 1 }}
        />

        <Space style={{ marginLeft: 12 }}>
          <Switch
            checked={mode === 'dark'}
            onChange={() => dispatch(toggleTheme())}
            checkedChildren="🌙"
            unCheckedChildren="☀️"
          />
        </Space>
      </Header>

      <Content style={{ padding: '24px 16px' }}>
        <div style={{ width: '100%', margin: '0 auto', maxWidth: 'min(1600px, 100%)' }}>
          <Outlet />
        </div>
      </Content>
    </Layout>
  );
};
