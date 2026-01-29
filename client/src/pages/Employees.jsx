import { useEffect, useState } from "react";
import EmployeeTable from "../components/employees/EmployeeTable";
import { Link, useLoaderData } from "react-router";
import { api } from "../services/api";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { useDebounce } from "../hooks/useDebounce";
import { toast } from "react-toastify";

const Employees = () => {
  const [employeeInp, setEmployeeInp] = useState("");

  const { employees, departments } = useLoaderData();

  const [emps, setEmps] = useState({
    status: false,
    data: [],
    message: "",
    resolved: false,
  });

  const [depts, setDepts] = useState({
    status: false,
    data: [],
    message: "",
    resolved: false,
  });

  console.log(emps, depts);
  const resolveData = async (value, setValue) => {
    try {
      const res = await value;
      setValue((prev) => ({
        ...prev,
        status: true,
        data: res.data,
        resolved: true,
      }));
    } catch (error) {
      let msg;
      if (error.message === "Network Error") msg = "Server Not Response!";
      else msg = error.response.data.message || "fail to fetch related data";
      toast.error(msg)
      setValue((prev) => ({
        ...prev,
        status: false,
        message: msg,
        resolved: true,
      }));
    }
  };

  useEffect(() => {
    resolveData(employees, setEmps);
    resolveData(departments, setDepts);
  }, [departments, employees]);

  const debounce = useDebounce(employeeInp, 300);
  return (
    <div className="w-[90%] mx-auto">
      <EmployeeHeader
        employeeInp={employeeInp}
        setEmployeeInp={setEmployeeInp}
      />

      <EmployeeTable
        currInput={debounce}
        employees={emps.data}
        departments={depts.data}
      />
    </div>
  );
};

export default Employees;

const EmployeeHeader = ({ employeeInp, setEmployeeInp }) => {
  return (
    <div className="flex max-md:flex-col justify-between px-5 py-2 bg-gray-4 my-3">
      <div>
        <Link
          to="new"
          className="px-5 py-2 bg-[#f26522] text-white font-semibold rounded-xs cursor-pointer"
        >
          Add new Employee
        </Link>
      </div>
      <div className="text-black w-fit border-2 max-md:mt-5 rounded-[7px]">
        <input
          className="px-3 py-2 outline-none min-w-60"
          type="text"
          value={employeeInp}
          placeholder="Search By Name or Email"
          onChange={(e) => setEmployeeInp(e.target.value)}
        />

        <button
          onClick={() => setEmployeeInp("")}
          className="px-5 font-medium py-2 rounded-xs cursor-pointer"
        >
          clear
        </button>
      </div>
    </div>
  );
};

export const loader = () => {
  const empData = api.getEmployees();
  const deptData = api.getDepartments();
  return {
    employees: empData,
    departments: deptData,
  };
};
