import { Link, useRouteError } from "react-router";

const EmployeeError = () => {
  return <div>EmployeeError</div>;
};

export default EmployeeError;

const EmployeeDetailError = ({ message }) => {
  const error = useRouteError()

  // console.log(error)
  return (
    <>
      <div className="w-[80%] mt-15 mx-auto mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">{message}</h1>

        <div>
          <Link
            to=".."
            relative="path"
            className="rounded-md mx-3 bg-[#f26522] px-5 py-2 text-sm font-medium text-white shadow hover:opacity-90 transition"
          >
            Back To Employees
          </Link>
        </div>
      </div>
      <div className=" w-[80%] mx-auto mt-10 font-semibold text-center bg-white shadow-lg p-6 mb-10">
        <h1 className="text-3xl">Failed to Load User</h1>
        <p>reason : {error? error.message : "nothing..."}</p>
      </div>
    </>
  );
};

export const EmployeeTableError = () => {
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
        />

        <button
          className="px-5 font-medium py-2 rounded-xs cursor-pointer"
        >
          clear
        </button>
      </div>
    </div>
  );
};

EmployeeError.Detail = EmployeeDetailError;
EmployeeError.Table = EmployeeTableError;
