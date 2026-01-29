import { Link } from "react-router";
import DepartmentTable from "../components/departments/DepartmentTable";
import { useEffect, useState } from "react";
import { api } from "../services/api";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { useDebounce } from "../hooks/useDebounce";

const Departments = () => {
  const [departmentInp, setDepartmentInp] = useState("");

  const debounce = useDebounce(departmentInp, 300);

  const [depts, setDepts] = useState({
    status: false,
    data: [],
    message: "",
    resolved: false,
  });

  console.log(import.meta.env)
  console.log(import.meta.env.VITE_API_KEY)
  const resolveData = async () => {
    try {
      const res = await api.getDepartments();
      setDepts((prev) => ({
        ...prev,
        status: true,
        data: res.data,
        resolved: true,
      }));
    } catch (error) {
      let msg;
      if (error.message === "Network Error") {
        msg = "Server Not Response!";
      } else
        msg = error.response.data.message || "fail to fetch departments data";
      setDepts((prev) => ({
        ...prev,
        status: false,
        message: msg,
        resolved: true,
      }));
    }
  };

  useEffect(() => {
    resolveData();
  }, []);

  return (
    <div className="w-[90%] mx-auto">
      <DepartmentHeader
        departmentInp={departmentInp}
        setDepartmentInp={setDepartmentInp}
      />

      {depts.resolved ? (
        <DepartmentTable currInput={debounce} departments={depts.data} />
      ) : (
        <LoadingSpinner />
      )}
      <p>{depts.message}</p>
    </div>
  );
};

export default Departments;

const DepartmentHeader = ({ departmentInp, setDepartmentInp }) => {
  return (
    <div className="flex max-md:flex-col justify-between px-5 py-2 bg-gray-4 my-3">
      <div>
        <Link
          to="new"
          className="px-5 py-2 bg-[#f26522] text-white font-semibold rounded-xs cursor-pointer"
        >
          Add new Department
        </Link>
      </div>
      <div className="text-black w-fit max-md:mt-5 border-2 rounded-[7px]">
        <input
          className="px-3 py-2 outline-none w-60"
          type="text"
          value={departmentInp}
          placeholder="Search By Department"
          onChange={(e) => setDepartmentInp(e.target.value)}
        />

        <button
          onClick={() => setDepartmentInp("")}
          className="px-5 font-medium py-2 rounded-xs cursor-pointer"
        >
          clear
        </button>
      </div>
    </div>
  );
};
