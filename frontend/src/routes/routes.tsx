import { createBrowserRouter, Outlet } from "react-router-dom";
import {
  ErrorPage,
  SignIn,
  Employee,
  CreateEmployee,
  UpdateEmployee,
  User,
  Criteria,
  Dashboard,
  UpdateCriteria,
  CreateUser,
  UpdateUser,
  UpdateContract,
  CreateContract,
  HeadDepartment,
  Manager,
  GeneralManager,
  HumanResource,
  Assessment,
  Report,
  InitiateReport,
  ViewReport,
  Performance,
  ViewPerformance,
  CreatePerformance,
  UpdatePerformance,
} from "../pages";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../layouts/ProtectedRoute";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <SignIn />,
    },
    {
      path: "dashboard",
      element: <ProtectedRoute children={<DashboardLayout />} />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "employee",
          element: <Outlet />,
          children: [
            {
              index: true,
              element: <Employee />,
            },
            {
              path: "create",
              element: <CreateEmployee />,
            },
            {
              path: ":id",
              element: <UpdateEmployee />,
            },
            {
              path: "contract/create/:id",
              element: <CreateContract />,
            },
            {
              path: "contract/:id",
              element: <UpdateContract />,
            },
          ],
        },
        {
          path: "criteria",
          element: <Outlet />,
          children: [
            {
              index: true,
              element: <Criteria />,
            },
            {
              path: ":id",
              element: <UpdateCriteria />,
            },
          ],
        },
        {
          path: "human-resource",
          element: <HumanResource />,
        },
        {
          path: "human-resource/initiate",
          element: <InitiateReport />,
        },
        {
          path: "human-resource/:id",
          element: <ViewReport />,
        },
        {
          path: "head-department",
          element: <HeadDepartment />,
        },
        {
          path: "head-department/:id",
          element: <Assessment />,
        },
        {
          path: "manager",
          element: <Manager />,
        },
        {
          path: "general-manager",
          element: <GeneralManager />,
        },
        {
          path: "user",
          element: <Outlet />,
          children: [
            {
              index: true,
              element: <User />,
            },
            {
              path: "create",
              element: <CreateUser />,
            },
            {
              path: ":id",
              element: <UpdateUser />,
            },
          ],
        },

        {
          path: "report",
          element: <Report />,
        },

        {
          path: "performance",
          element: <Outlet />,
          children: [
            {
              index: true,
              element: <Performance />,
            },
            {
              path: "create/:id",
              element: <CreatePerformance />,
            },
            {
              path: "update/:id",
              element: <UpdatePerformance />,
            },
            {
              path: ":id",
              element: <ViewPerformance />,
            },
          ],
        },
      ],
    },
    {
      path: "*",
      element: <ErrorPage />,
    },
  ],
  {
    future: {
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_relativeSplatPath: true,
      v7_skipActionErrorRevalidation: true,
    },
  }
);

export default router;
