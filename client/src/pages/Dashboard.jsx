import { Await, useLoaderData } from "react-router-dom";
import { api } from "../services/api";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  BarElement,
  Title,
} from "chart.js";
import BarChart from "../components/dashboard/BarChart";
import PieChart from "../components/dashboard/PieChart";
import { Suspense } from "react";
import LoadingSpinner from "../components/common/LoadingSpinner";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export function Dashboard() {
  const data = useLoaderData();

  return (
    <Suspense fallback={<LoadingSpinner width={90} />}>
      <Await resolve={data}>
        {(resolveData) => <DashBoardHelper departments={resolveData.data} />}
      </Await>
    </Suspense>
  );
}

const DashBoardHelper = ({ departments }) => {
  const totalEmployees = departments.reduce((accumulator, currentDept) => {
    return accumulator + currentDept.totalEmployees;
  }, 0);
  return (
    <div className="w-[80%] mx-auto mt-10">
      <div className="flex max-lg:flex-col justify-around mb-10">
        <div className="justify-between max-lg:mx-auto max-lg:flex gap-3 max-sm:flex-col">
          <div className="bg-[#f26522] mb-10 text-white h-40 rounded-xl w-70 flex flex-col justify-center items-center gap-5">
            <p className="font-bold text-2xl">Total Departments</p>
            <p className="font-bold text-5xl">{departments.length}</p>
          </div>

          <div className="bg-primary text-white h-40 rounded-xl w-70 flex flex-col justify-center items-center gap-5">
            <p className="font-bold text-2xl">Total Employees</p>
            <p className="font-bold text-5xl">{totalEmployees}</p>
          </div>
        </div>
        <div className="w-fit max-lg:mt-10 max-lg:mx-auto">
          <PieChart departments={departments} />
        </div>
      </div>
      <BarChart departments={departments} />
    </div>
  );
};
export default Dashboard;

export const loader = () => {
  const deptData = api.getDepartments();
  return deptData;
};
