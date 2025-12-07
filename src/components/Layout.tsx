/**
 * Main layout component with sidebar navigation
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Layout as AntLayout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingOutlined, UserOutlined, PlusOutlined, HeartOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = AntLayout;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setCollapsed(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); 

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Memoize menu items to prevent unnecessary re-renders
  const menuItems = useMemo(() => [
    {
      key: '/products',
      icon: <ShoppingOutlined />,
      label: 'Ürünler',
    },
    {
      key: '/products/add',
      icon: <PlusOutlined />,
      label: 'Ürün Ekle',
    },
    {
      key: '/favorites',
      icon: <HeartOutlined />,
      label: 'Favoriler',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: 'Kullanıcılar',
    },
  ], []);

  const handleMenuClick = useCallback(({ key }: { key: string }) => {
    navigate(key);
  }, [navigate]);

  const siderWidth = collapsed ? 80 : 200;
  const contentMargin = isMobile && collapsed ? 0 : (isMobile ? 0 : siderWidth);

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      {/* Mobile overlay */}
      {isMobile && !collapsed && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            zIndex: 998,
          }}
          onClick={() => setCollapsed(true)}
        />
      )}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={isMobile ? collapsed : collapsed}
        breakpoint="lg"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 999,
        }}
        width={200}
        collapsedWidth={isMobile ? 0 : 80}
        zeroWidthTriggerStyle={{ top: 0 }}
      >
        <div style={{ 
          height: 64, 
          margin: 16, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: 'white',
          fontSize: collapsed ? '20px' : '24px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}>
          {!collapsed ? 'Yönetim Paneli' : 'YP'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <AntLayout style={{ 
        marginLeft: isMobile ? 0 : contentMargin, 
        transition: 'margin-left 0.2s',
        minHeight: '100vh',
      }}>
        <Header style={{ 
          padding: '0 16px', 
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <div style={{ 
            fontSize: 20, 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
          onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
        </Header>
        <Content style={{ 
          margin: isMobile ? '16px 8px' : '24px 16px', 
          padding: isMobile ? 16 : 24, 
          background: '#fff',
          minHeight: 280,
          borderRadius: 8,
          width: '100%',
          maxWidth: '100%',
          overflow: 'hidden',
        }}>
          {children}
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;

