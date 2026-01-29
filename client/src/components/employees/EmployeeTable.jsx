import * as React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TablePagination,
  TableRow,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router";
import EnhancedTableHead from "../reuseable/EnhancedTableHead";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) return -1;
  if (b[orderBy] > a[orderBy]) return 1;
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

const headCells = [
  { id: "tempId", width: 5, label: "index" },
  { id: "firstName", width: 10, label: "FirstName" },
  { id: "lastName", width: 10, label: "LastName" },
  { id: "email", width: 15, label: "Email" },
  { id: "departmentId", width: 15, label: "Department" },
  { id: "salary", width: 10, label: "Salary" },
  { id: "status", width: 10, label: "Status" },
];

const EmployeeTable = React.memo(
  ({ currInput = "", employees, departments }) => {
    const [order, setOrder] = React.useState("asc");
    const [orderBy, setOrderBy] = React.useState("id");
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    const navigate = useNavigate();

    const handleRequestSort = (event, property) => {
      const isAsc = orderBy === property && order === "asc";
      setOrder(isAsc ? "desc" : "asc");
      setOrderBy(property);
    };

    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
    };

    React.useMemo(() => {
      let index = 1;
      employees.forEach((emp) => {
        emp.tempId = index;
        index++;
      });
    }, [employees]);

    let newEmployees = employees.filter(
      (employee) =>
        employee.firstName.toLowerCase().includes(currInput.toLowerCase()) ||
        employee.lastName.toLowerCase().includes(currInput.toLowerCase()) ||
        employee.email.toLowerCase().includes(currInput.toLowerCase()),
    );

    React.useEffect(() => {
      setPage(0);
    }, [currInput]);

    const visibleRows = React.useMemo(
      () =>
        [...newEmployees]
          .sort(getComparator(order, orderBy))
          .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [order, orderBy, page, rowsPerPage, newEmployees],
    );

    visibleRows.forEach(
      (emp) =>
        (emp.departmentName =
          departments.find((dept) => dept.id === emp.departmentId)?.name || ""),
    );

    return (
      <Box className="mx-auto" sx={{ width: "100%" }}>
        <Paper sx={{ width: "100%", mb: 2 }}>
          <TableContainer>
            <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
              <EnhancedTableHead
                headCells={headCells}
                order={order}
                orderBy={orderBy}
                onRequestSort={handleRequestSort}
              />
              <TableBody>
                {visibleRows.map((row, i) => {
                  return (
                    <TableRow
                      hover
                      tabIndex={-1}
                      key={row.id}
                      sx={{ cursor: "pointer" }}
                      onClick={() => navigate(row.id)}
                    >
                      <TableCell>{row.tempId}</TableCell>
                      <TableCell>{row.firstName}</TableCell>
                      <TableCell>{row.lastName}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.departmentName}</TableCell>
                      {/* <TableCell>{row.departmentName}</TableCell> */}
                      <TableCell>{row.salary}</TableCell>
                      <TableCell>
                        <div
                          className={`${row.status == "active" ? "bg-[rgba(173,235,179,0.9)]" : row.status === "on-leave" ? "bg-[rgba(235,111,111,0.27)]" : "bg-[rgba(216,239,41,0.44)]"}  w-30 px-3 py-1 text-center rounded-2xl text-whit font-medium`}
                        >
                          {row.status}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10]}
            component="div"
            count={newEmployees.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Box>
    );
  },
);

EmployeeTable.propTypes = {
  currInput: PropTypes.string.isRequired,
};

export default EmployeeTable;
