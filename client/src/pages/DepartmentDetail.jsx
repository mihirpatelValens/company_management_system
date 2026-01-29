import {
  Await,
  Link,
  useLoaderData,
  useNavigate,
  useParams,
  useRouteError,
} from "react-router";
import { useEffect, useState } from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { api } from "../services/api";
import { toast } from "react-toastify";

const DepartmentDetail = () => {
  const params = useParams();
  const { employees, department } = useLoaderData();

  const [emps, setEmps] = useState({
    status: false,
    data: [],
    message: "",
  });

  const [dept, setDept] = useState({
    status: false,
    data: {},
    message: "",
  });

  const resolveData = async (value,setValue) => {
    try {
      const res = await value;
      setValue((prev) => ({ ...prev, status: true, data: res.data }));
    } catch (error) {
      toast.error("fail to fetch data")
      setValue((prev) => ({ 
        ...prev,
        status: false,
        message: "fail to fetch employees data ",
      }));
    }
  };

  useEffect(() => {
    resolveData(department,setDept);
    resolveData(employees,setEmps);
  }, [employees]);

  console.log(dept)
  return (
    <div className="min-h-screen bg-white pt-6">
      <div className="mx-auto w-[90%] max-w-6xl mb-10">
        <Header id={params.id} />
        <DepartmentCard department={dept.data} />

        <DepartmentEmployeesTable empsState={emps} />
      </div>
    </div>
  );
};

export default DepartmentDetail;

const Header = ({ id }) => (
  <div className="mb-6 flex max-sm:flex-col items-center justify-between">
    <h1 className="text-2xl font-semibold text-gray-800">Department Details</h1>

    <div>
      <Link
        to=".."
        relative="path"
        className="rounded-md cursor-pointer bg-[#f26522] px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
      >
        Back To Department
      </Link>
      <Link
        to={"/departments/new/?id=" + id}
        className="rounded-md  mx-3 cursor-pointer bg-primary px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
      >
        Edit Department
      </Link>
    </div>
  </div>
);

const DepartmentCard = ({ department }) => {
  const navigate = useNavigate();
  const deleteHandler = async () => {
    const isDelete = confirm("Do You Really Want to Delete this Department!");
    if (!isDelete) return;

    await api.deleteDepartment(department.id);
    navigate("/departments");
    toast.success("Department Deleted!");
  };
  return (
    <div className="mb-8 rounded-lg bg-white p-6 shadow-lg">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <InfoItem label="dept Id" value={department.id} />
        <InfoItem label="Name" value={department.name} />
        <InfoItem label="Location" value={department.location} />
        <InfoItem label="Manager ID" value={department.managerId} />
        <InfoItem label="Total Employees" value={department.totalEmployees} />
        <InfoItem label="Budget" value={`$${department.budget}`} />
        <InfoItem label="Established Date" value={department.establishedDate} />
        <InfoItem label="Status" value={department.status} badge />
      </div>

      <div className="mt-6">
        <p className="text-sm text-gray-500">Description</p>
        <p className="mt-1 text-gray-800">{department.description}</p>
      </div>
      <button
        onClick={deleteHandler}
        className="rounded-md cursor-pointer mt-5 bg-[#f26522] px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
      >
        Delete Department
      </button>
    </div>
  );
};

const InfoItem = ({ label, value, badge }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    {badge ? (
      <span
        className={`${value == "active" ? "bg-[rgba(173,235,179,0.9)]" : value === "inActive" ? "bg-[rgba(235,111,111,0.27)]" : "bg-[rgba(216,239,41,0.44)]"} mt-1 inline-block rounded-full px-3 py-1 text-sm font-medium`}
      >
        {value}
      </span>
    ) : (
      <p className="mt-1 font-medium text-gray-800">{value}</p>
    )}
  </div>
);

export const DepartmentEmployeesTable = ({ empsState }) => {
  const employees = empsState.data;
  const isLoading = !empsState.status;
  const navigate = useNavigate();
  return (
    <>
      <TableContainer component={Paper} elevation={3}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Salary</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp) => (
              <TableRow
                onClick={() => navigate(`/employees/${emp.id}`)}
                className="cursor-pointer"
                key={emp.id}
              >
                <TableCell>
                  {emp.firstName} {emp.lastName}
                </TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell>{emp.position}</TableCell>
                <TableCell>{emp.status}</TableCell>
                <TableCell align="right">${emp.salary}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <p>{empsState.message}</p>
    </>
  );
};

export const loader = async ({ params }) => {
  const deptData = api.getDepartment(params.id);
  const empData = api.getDepartmentEmployees(params.id);
  return {
    department: deptData,
    employees: empData,
  };
};

export const DeptDetailError = () => {
  const error = useRouteError();
  let message;
  if (error.status === 404) {
    message = "Failed to fetch departmetnts data";
  }
  return (
    <div className="w-[80%] mx-auto">
      <Header />
      <div className="flex rounded-xl flex-col justify-center items-center w-[80%] mx-auto py-10 bg-amber-200">
        <p className="text-3xl font-semibold">{message}</p>
      </div>
    </div>
  );
};
