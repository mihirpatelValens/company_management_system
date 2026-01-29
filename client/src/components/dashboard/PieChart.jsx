import { Pie } from "react-chartjs-2";
const PieChart = ({ departments }) => {
  const empData = {
    labels: departments.map((dept) => dept.name),
    datasets: [
      {
        label: "Employees",
        data: departments.map((dept) => dept.totalEmployees),
        backgroundColor: [
          "rgba(63, 81, 181, 0.7)",
          "rgba(233, 30, 99, 0.7)",
          "rgba(76, 175, 80, 0.7)",
          "rgba(255, 152, 0, 0.7)",
          "rgba(156, 39, 176, 0.7)",
          "rgba(0, 188, 212, 0.7)",
          "rgba(199, 199, 199, 0.7)",
        ],
        borderColor: [
          "rgba(63, 81, 181, 0.7)",
          "rgba(233, 30, 99, 0.7)",
          "rgba(76, 175, 80, 0.7)",
          "rgba(255, 152, 0, 0.7)",
          "rgba(156, 39, 176, 0.7)",
          "rgba(0, 188, 212, 0.7)",
          "rgba(199, 199, 199, 0.7)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const empOption = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Employee Per Department" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => "$" + value.toLocaleString(),
        },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div style={{}}>
      <Pie data={empData} width={400} options={empOption} height={400} />
    </div>
  );
};

export default PieChart;
