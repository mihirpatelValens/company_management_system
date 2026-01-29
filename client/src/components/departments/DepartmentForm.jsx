import {
  Await,
  redirect,
  useActionData,
  useLoaderData,
  useSearchParams,
} from "react-router";
import { api } from "../../services/api";
import { useEffect, useState } from "react";
import Form from "../reuseable/Form";
import DepartmentInput from "./DepartmentInput";
import { toast } from "react-toastify";
import { CircularProgress } from "@mui/material";

const deptDef = {
  name: "",
  description: "",
  location: "",
  budget: "",
  establishedDate: "",
  managerId: "",
  totalEmployees: "",
  status: "active",
};

const DepartmentForm = () => {
  const [searchParams] = useSearchParams();
  const deptId = searchParams.get("id");
  let netWorkError = "";

  const [dept, setDept] = useState({
    status: false,
    data: deptDef,
    message: "",
    resolve: false,
  });

  const [depts, setDepts] = useState({
    status: false,
    data: [],
    message: "",
    resolve: false,
  });

  const [emps, setEmps] = useState({
    status: false,
    data: [],
    message: "",
    resolve: false,
  });

  const { department, departments, employees } = useLoaderData();
  const actionData = useActionData();

  const resolveData = async (value, setVal) => {
    try {
      const res = await value;
      setVal((prev) => ({
        ...prev,
        status: true,
        data: res.data,
        resolve: true,
      }));
    } catch (error) {
      let msg = "";
      console.log(error);
      if (error.message === "Network Error") {
        msg = "Server not responding!";
        netWorkError = "Server not responding!";
      } else
        msg = error.response.data.message || "fail to fetch data from server!";

      toast.error(msg);
      setVal((prev) => ({
        ...prev,
        status: false,
        message: msg,
        resolve: true,
      }));
    }
  };

  useEffect(() => {
    resolveData(departments, setDepts);
    resolveData(employees, setEmps);
    if (deptId) resolveData(department, setDept);
    else setDept((prev) => ({ ...prev, status: true }));
  }, [department, departments, employees]);

  const errorState = {
    message: [dept.message, depts.message, emps.message],
    loading: !(dept.status && depts.status && emps.status),
    fetched: (dept.resolve && depts.resolve && emps.resolve),
  };

  console.log(errorState)
  return (
    <div className="relative w-[90%] mx-auto">
      {!errorState.fetched && (
        <div className="absolute w-full flex justify-center items-center backdrop-blur-[1px] h-full">
          <div className="">
            <CircularProgress />
          </div>
        </div>
      )}
      <Form.Header
        id={deptId}
        title1="Add New Department"
        title2="Edit New Department"
      />
      {actionData?.error && (
        <p className="text-red-500 mx-8 mt-8">{actionData.error}</p>
      )}
      <p>{netWorkError}</p>
      <DepartmentInput
        deptId={deptId}
        department={dept.data}
        employees={emps.data}
        departments={depts.data}
        errorState={errorState}
      />
    </div>
  );
};

export default DepartmentForm;

export const loader = ({ request }) => {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  const dept = id ? api.getDepartment(id) : {};
  const deptsData = api.getDepartments();
  const empData = api.getEmployees();

  return {
    department: dept,
    employees: empData,
    departments: deptsData,
  };
};

export const action = async ({ request }) => {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  const data = await request.json();

  try {
    await new Promise((res) => setTimeout(res, 1000));
    if (request.method === "PUT") await api.updateDepartment(id, data);
    else await api.createDepartment(data);
    return redirect("/departments");
  } catch (error) {
    return {
      error: error.response?.data?.message || "An unexpected error occurred",
      status: error.response?.status || 500,
    };
  }
};
