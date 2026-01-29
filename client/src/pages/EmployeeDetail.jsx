import { Await, Link, useLoaderData, useNavigate } from "react-router";
import { api } from "../services/api";
import { Suspense, useState } from "react";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { toast } from "react-toastify";
import EmployeeError from "../components/employees/EmployeeError";

const EmployeeDetail = () => {
  const data = useLoaderData();

  return (
    <div className="min-h-screen bg-white pt-6">
      <div className="mx-auto w-[90%] max-w-6xl">
        <Suspense fallback={<LoadingSpinner />}>
          <Await resolve={data}>
            {(resolveEmp) => (
              <>
                <Header employee={resolveEmp.data} />
                <MainCard employee={resolveEmp.data} />
              </>
            )}
          </Await>
        </Suspense>
      </div>
    </div>
  );
};

const Header = ({ employee }) => {
  if (Object.keys(employee).length === 0)
    return;

  return (
    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-2xl font-semibold text-gray-800">Employee Details</h1>

      <div>
        <Link
          to=".."
          relative="path"
          className="rounded-md mx-3 bg-[#f26522] px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
        >
          Back To Employees
        </Link>

        <Link
          to={"/employees/new/" + employee.id}
          className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
        >
          Edit Employee
        </Link>
      </div>
    </div>
  );
};

const MainCard = ({ employee }) => {
  if (Object.keys(employee).length === 0)
    return <EmployeeError.Detail message="Employee Details" />;

  const navigate = useNavigate();
  const deleteHandler = async () => {
    const isDelete = confirm("Do You Really Want to Delete this Employee!");
    if (!isDelete) return;

    await api.deleteEmployee(employee.id);
    navigate("/employees");
    toast.success("Employee Deleted!");
  };

  return (
    <>
      <div className="rounded-lg bg-white shadow-lg p-6 mb-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <InfoItem label="Employee Id" value={employee.id} />
          <InfoItem label="First Name" value={employee.firstName} />
          <InfoItem label="Last Name" value={employee.lastName} />
          <InfoItem label="Email" value={employee.email} />
          <InfoItem label="Phone" value={employee.phone} />
          <InfoItem label="Position" value={employee.position} />
          <InfoItem label="Department ID" value={employee.departmentId} />
          <InfoItem label="Salary" value={`$${employee.salary}`} />
          <InfoItem label="Hire Date" value={employee.hireDate} />
          <InfoItem label="Status" value={employee.status} badge />
        </div>

        <div className="my-6 border-t border-gray-200" />

        <div className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-800">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {employee.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-gray-100 px-4 py-1 text-sm text-gray-700 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-gray-800">Address</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoItem label="Street" value={employee.address.street} />
            <InfoItem label="City" value={employee.address.city} />
            <InfoItem label="State" value={employee.address.state} />
            <InfoItem label="Zip Code" value={employee.address.zipCode} />
          </div>
        </div>
        <button
          onClick={deleteHandler}
          className="rounded-md cursor-pointer mt-5 bg-[#f26522] px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
        >
          Delete Employee
        </button>
      </div>
    </>
  );
};
const InfoItem = ({ label, value, badge }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    {badge ? (
      <span
        className={` ${value == "active" ? "bg-[rgba(173,235,179,0.9)]" : value === "on-leave" ? "bg-[rgba(235,111,111,0.27)]" : "bg-[rgba(216,239,41,0.44)]"} mt-1 inline-block rounded-full px-3 py-1 text-sm font-medium`}
      >
        {value}
      </span>
    ) : (
      <p className="mt-1 text-gray-800 font-medium">{value}</p>
    )}
  </div>
);

export default EmployeeDetail;

export const loader = ({ params }) => {
  const empData = api.getEmployee(params.id);
  return empData;
};
