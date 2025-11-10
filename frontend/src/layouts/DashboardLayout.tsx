import { useState, useEffect } from "react";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { UserProfile } from "../components/Modal/UserProfile";
import { filteredMenuByRole } from "../constants/dashboardLink";
import { useSelector } from "react-redux";
import { RootState } from "../state/store";

const { Header, Sider, Content } = Layout;

const DashboardLayout = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useSelector((state: RootState) => state.auth);

  const [collapsed, setCollapsed] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState("/");

  useEffect(() => {
    const pathName = location.pathname;
    setSelectedKeys(pathName);
  }, [location.pathname]);

  return (
    <Layout>
      <Sider
        style={{
          overflow: "auto",
          height: "100vh",
          position: "fixed",
          insetInlineStart: 0,
          top: 0,
          bottom: 0,
          scrollbarWidth: "thin",
          scrollbarGutter: "stable",
          transitionDuration: "0.2s",
          transitionTimingFunction: "ease-in-out",
        }}
        trigger={null}
        collapsible
        collapsed={collapsed}
        collapsedWidth="0"
      >
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKeys]}
          onClick={(item) => {
            navigate(item.key);
          }}
          items={filteredMenuByRole(auth.role)}
          // items={menuItem}
        />
      </Sider>
      <Layout
        style={{
          marginInlineStart: collapsed ? 0 : 200,
          transitionDuration: "0.2s",
          transitionTimingFunction: "ease-in-out",
        }}
      >
        <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 0,
            boxShadow: "0 0 2px 0px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Button
            type="primary"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              marginLeft: "16px",
              width: 42,
              height: 42,
            }}
          />

          <UserProfile />
        </Header>
        <Content
          style={{
            margin: "16px",
            padding: "16px",
            minHeight: "calc(100vh - 96px)",
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
