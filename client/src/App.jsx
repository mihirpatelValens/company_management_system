import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./pages/RootLayout";
import ErrorBoundary from "./components/common/ErrorBoundary";
import EmployeeError from "./components/employees/EmployeeError";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorBoundary />,
      children: [
        {
          index: true,
          lazy: () =>
            import("./pages/Dashboard").then((module) => ({
              Component: module.default,
              loader: module.loader,
            })),
        },
        {
          path: "departments",
          lazy: () =>
            import("./pages/Departments").then((module) => ({
              Component: module.default,
            })),
        },
        {
          path: "departments/new",
          lazy: () =>
            import("./components/departments/DepartmentForm").then(
              (module) => ({
                Component: module.default,
                loader: module.loader,
                action: module.action,
              }),
            ),
        },
        {
          path: "departments/:id",
          // errorElement : <DeptDetailError/>,
          lazy: () =>
            import("./pages/DepartmentDetail").then((module) => ({
              Component: module.default,
              errorElement: <module.DeptDetailError/>,
              loader: module.loader,
            })),
        },
        {
          path: "employees",
          
          lazy: () =>
            import("./pages/Employees").then((module) => ({
              Component: module.default,
              loader: module.loader,
            })),
        },
        {
          path: "employees/:id",
          errorElement: <EmployeeError.Detail message="Employee Details"/>,
          lazy: () =>
            import("./pages/EmployeeDetail").then((module) => ({
              Component: module.default,
              loader: module.loader,
            })),
        },
        {
          path: "employees/new",
          lazy: () =>
            import("./components/employees/EmployeeForm").then((module) => ({
              Component: module.default,
              loader: module.loader,
              action: module.action,
            })),
        },
        {
          path: "employees/new/:id",
          // errorElement: <EmployeeError/>,
          lazy: () =>
            import("./components/employees/EmployeeForm").then((module) => ({
              Component: module.default,
              loader: module.loader,
              action: module.action,
            })),
        },
        {
          path: "reports",
          lazy: () =>
            import("./pages/Reports").then((module) => ({
              Component: module.default,
              loader: module.loader,
            })),
        },
        {
          path: "/settings",
          errorElement: <ErrorBoundary />,
          lazy: () =>
            import("./pages/Settings").then((module) => ({
              Component: module.default,
            })),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />;
};

export default App;
