import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import { Await, useLoaderData } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
  Button,
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  Divider,
} from "@mui/material";
import {
  FileDownload as CSVIcon,
  PictureAsPdf as PDFIcon,
} from "@mui/icons-material";

import Navigation from "../components/common/Navigation";
import { api } from "../services/api";
import { Suspense } from "react";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
} from "chart.js";
import LoadingSpinner from "../components/common/LoadingSpinner";
ChartJS.register(CategoryScale, LinearScale, BarElement);

const ReportsPage = () => {
  const { data } = useLoaderData();

  return (
    <>
      <Suspense fallback={<LoadingSpinner width={90} />}>
        <Await resolve={data}>
          {(resolveData) => (
            <Helper
              departments={resolveData[0].data}
              employees={resolveData[1].data}
            />
          )}
        </Await>
      </Suspense>
    </>
  );
};

const Helper = ({ departments, employees }) => {
  // 2. LOGIC: Calculate Salary Totals per Department for the Histogram
  // We map through departments and sum up salaries of employees belonging to them
  const salaryDataByDept = departments.map((dept) => {
    const totalSalary = employees
      .filter((emp) => emp.departmentId === dept.id)
      .reduce((sum, emp) => sum + (Number(emp.salary) || 0), 0);

    return { name: dept.name, total: totalSalary };
  });

  // 3. EXPORT: CSV Logic
  const exportToCSV = () => {
    const headers = ["Name", "Email", "Department", "Salary", "Position"];
    const rows = employees.map((emp) => [
      `${emp.firstName} ${emp.lastName}`,
      emp.email,
      departments.find((d) => d.id === emp.departmentId)?.name || "N/A",
      emp.salary,
      emp.position,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `Company_Report_${new Date().toLocaleDateString()}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 4. EXPORT: PDF Logic (using jspdf-autotable)
  const exportToPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    doc.setFontSize(18);
    doc.text("Organization Summary Report", 14, 20);

    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

    const tableColumn = ["Employee", "Department", "Position", "Salary"];
    const tableRows = employees.map((emp) => [
      `${emp.firstName} ${emp.lastName}`,
      departments.find((d) => d.id === emp.departmentId)?.name || "N/A",
      emp.position,
      `$${Number(emp.salary).toLocaleString()}`,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 35,
      theme: "grid",
      styles: { fontSize: 9 },
      headStyles: { fillColor: [63, 81, 181] },
    });

    doc.save("Organization_Report.pdf");
  };

  return (
    <>
      <Box sx={{ p: 4, maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header Section */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={{ xs: 3, md: 0 }}
          sx={{ mb: 4 }}
        >
          {/* Title Section */}
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", color: "#1a237e" }}
            >
              Analytics & Reports
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Overview of department budgets and salary distributions.
            </Typography>
          </Box>

          {/* Action Buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              width: { xs: "100%", md: "auto" },
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="outlined"
              startIcon={<CSVIcon />}
              onClick={exportToCSV}
              fullWidth={{ xs: true, sm: false }}
              className="w-50"
            >
              Export CSV
            </Button>

            <Button
              variant="contained"
              startIcon={<PDFIcon />}
              onClick={exportToPDF}
              color="secondary"
              className="w-50"
              fullWidth={{ xs: true, sm: false }}
            >
              Download PDF
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 4 }} />

        {/* Charts Section */}
        <Grid container spacing={4}>
          {/* Chart 1: Budget Utilization */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 2,
                height: 420,
                width: "100%",
                maxWidth: 800,
                minWidth: {
                  xs: "100%",
                  sm: 500,
                },
                margin: "0 auto",
              }}
            >
              <Bar
                data={getChartData(
                  departments.map((d) => d.name),
                  departments.map((d) => d.budget),
                  "Budget Allocation ($)",
                )}
                options={getOptions("Departmental Budget Allocation")}
              />
            </Paper>
          </Grid>

          {/* Chart 2: Salary Histogram (Distribution) */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 2,
                height: 420,
                width: "100%",
                maxWidth: 800,
                minWidth: {
                  xs: "100%",
                  sm: 500,
                },
                margin: "0 auto",
              }}
            >
              <Bar
                data={getChartData(
                  salaryDataByDept.map((d) => d.name),
                  salaryDataByDept.map((d) => d.total),
                  "Total Salary Cost ($)",
                )}
                options={getOptions("Salary Expenditure by Department")}
              />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};
// --- HELPER FUNCTIONS ---

const getChartData = (labels, dataValues, label) => ({
  labels,
  datasets: [
    {
      label: label,
      data: dataValues,
      backgroundColor: [
        "rgba(63, 81, 181, 0.7)", // Indigo
        "rgba(233, 30, 99, 0.7)", // Pink
        "rgba(76, 175, 80, 0.7)", // Green
        "rgba(255, 152, 0, 0.7)", // Orange
        "rgba(156, 39, 176, 0.7)", // Purple
        "rgba(0, 188, 212, 0.7)", // Cyan
      ],
      borderWidth: 1,
      borderRadius: 4,
    },
  ],
});

const getOptions = (title) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      text: title,
      font: { size: 18, weight: "bold" },
      padding: { bottom: 20 },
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
});

// --- FIXED LOADER ---
export const loader = () => {
  const deptData = api.getDepartments();
  const empData = api.getEmployees();
  return {
    data: Promise.all([deptData, empData]),
  };
};

export default ReportsPage;
