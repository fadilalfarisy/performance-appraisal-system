import {
  StarOutlined,
  PieChartOutlined,
  UserOutlined,
  IdcardOutlined,
  TagOutlined,
  FolderOutlined,
  FundOutlined,
} from "@ant-design/icons";
import { role } from "./roleAccess";

export const menuItem = [
  {
    key: "/dashboard",
    icon: <PieChartOutlined />,
    label: "Dashboard",
    roles: [
      ...role.accessAdministrator,
      ...role.accessGeneralManager,
      ...role.accessManager,
      ...role.accessHumanResource,
      ...role.accessHeadDepartment,
      ...role.accessSupervisor,
      ...role.accessHumanResourceManager,
    ],
  },
  {
    key: "/dashboard/employee",
    icon: <IdcardOutlined />,
    label: "Employee",
    roles: [
      ...role.accessGeneralManager,
      ...role.accessManager,
      ...role.accessHumanResource,
      ...role.accessHumanResourceManager,
    ],
  },
  {
    key: "/dashboard/criteria",
    icon: <TagOutlined />,
    label: "Criteria",
    roles: [
      ...role.accessAdministrator,
      ...role.accessGeneralManager,
      ...role.accessManager,
      ...role.accessHumanResource,
      ...role.accessHeadDepartment,
      ...role.accessSupervisor,
      ...role.accessHumanResourceManager,
    ],
  },
  {
    key: "/assestment",
    icon: <StarOutlined />,
    label: "Assestment",
    children: [
      {
        key: "/dashboard/human-resource",
        label: "Human Resource",
        roles: [...role.accessHumanResource],
      },
      {
        key: "/dashboard/head-department",
        label: "Head Department",
        roles: [...role.accessHeadDepartment],
      },
      {
        key: "/dashboard/manager",
        label: "Manager",
        roles: [...role.accessManager],
      },
      {
        key: "/dashboard/general-manager",
        label: "General Manager",
        roles: [...role.accessGeneralManager],
      },
    ],
    roles: [
      ...role.accessGeneralManager,
      ...role.accessManager,
      ...role.accessHumanResource,
      ...role.accessHeadDepartment,
    ],
  },
  {
    key: "/dashboard/performance",
    icon: <FundOutlined />,
    label: "Performance",
    roles: [...role.accessHeadDepartment, ...role.accessSupervisor],
  },
  {
    key: "/dashboard/user",
    icon: <UserOutlined />,
    label: "User",
    roles: [...role.accessAdministrator],
  },
  {
    key: "/dashboard/report",
    icon: <FolderOutlined />,
    label: "Report",
    roles: [
      ...role.accessGeneralManager,
      ...role.accessManager,
      ...role.accessHumanResource,
      ...role.accessHeadDepartment,
      ...role.accessHumanResourceManager,
    ],
  },
];

export const filteredMenuByRole = (role: string) => {
  return menuItem
    .filter((item) => item.roles?.includes(role))
    .map((item) => ({
      ...item,
      children: item.children
        ? filterMenuByRole(item.children, role)
        : undefined,
    }));
};

const filterMenuByRole = (
  items: {
    key: string;
    label: string;
    roles: string[];
  }[],
  role: string
) => items.filter((item) => item.roles?.includes(role));
