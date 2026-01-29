import { Bar } from "react-chartjs-2";
const BarChart = ({ departments }) => {
  const deptData = {
    labels: departments.map((d) => d.name),
    datasets: [
      {
        label: "Budget (USD)",
        data: departments.map((d) => d.budget),
        backgroundColor: [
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

  const deptOption = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Department Budget Distribution",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => "$" + value.toLocaleString(),
        },
      },
    },
  };

  return (
    <div className="w-[90%] h-100 mx-auto my-10">
      <Bar data={deptData} options={deptOption} />
    </div>
  );
};

export default BarChart;