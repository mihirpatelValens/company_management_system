import {
  Await,
  redirect,
  useActionData,
  useParams,
  useLoaderData,
} from "react-router";
import { api } from "../../services/api";
import { useEffect, useState } from "react";
import EmpFromInput from "./EmpFromInput";
import Form from "../reuseable/Form";
import { toast } from "react-toastify";

const defaultValue = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  departmentId: "1",
  position: "",
  status: "active",
  salary: "",
  hireDate: "",
  skills: ["React"],
  address: {
    street: "",
    city: "",
    state: "",
    zipCode: "",
  },
};

const EmployeeForm = () => {
  const params = useParams();

  const { employee, departments } = useLoaderData();
  const actionData = useActionData();

  const [depts, setDepts] = useState({
    status: false,
    data: [],
    message: "",
  });

  const [empy, setEmpy] = useState({
    status: false,
    data: [],
    message: "",
  });

  console.log(depts, empy);
  const resolveData = async (value, setVal) => {
    try {
      const res = await value;
      setVal((prev) => ({ ...prev, status: true, data: res.data }));
    } catch (error) {
      console.log(error);
      let msg;
      if (error.message === "Network Error") {
        msg = "Server Not Response!";
      } else
        msg = error.response.data.message || "fail to fetch related data";
      toast.error(msg);
      setVal((prev) => ({
        ...prev,
        status: false,
        message: msg,
      }));
    }
  };

  useEffect(() => {
    resolveData(departments, setDepts);
    if (params.id) resolveData(employee, setEmpy);
    else setDepts((prev) => ({ ...prev, status: true }));
  }, [employee, departments]);

  const errorState = {
    message: [depts.message, empy.message],
    loading: !(depts.status && empy.status),
  };

  return (
    <div className="w-[90%] mx-auto">
      <Form.Header
        id={params.id}
        title1="Add New Employee"
        title2="Edit new Employee"
      />
      {actionData?.error && (
        <p className="text-red-500 mx-8 mt-8">{actionData.error}</p>
      )}
      <EmpFromInput
        employee={empy.data}
        departments={depts.data}
        params={params}
        errorState={errorState}
      />
    </div>
  );
};

export default EmployeeForm;

export const action = async ({ request, params }) => {
  const data = await request.json();
  try {
    await new Promise((res) => setTimeout(res, 1000));
    if (params.id) await api.updateEmployee(params.id, data);
    else await api.createEmployee(data);
    return redirect("/employees");
  } catch (error) {
    console.log(error);
    return {
      error: error.response?.data?.message || "An unexpected error occurred",
      status: error.response?.status || 500,
    };
  }
};

export const loader = ({ request, params }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  if (pathname.split("/").length === 3) params = {};
  const empData = params.id ? api.getEmployee(params.id) : {};
  const deptData = api.getDepartments();
  return {
    employee: empData,
    departments: deptData,
  };
};
