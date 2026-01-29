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
  { id: "name", width: 25, label: "Name" },
  { id: "budget", width: 15, label: "Budget" },
  { id: "establishedDate", width: 15, label: "Established Date" },
  { id: "totalEmployees", width: 15, label: "Total Employees" },
  { id: "status", width: 20, label: "Status" },
];

const DepartmentTable = React.memo(({ currInput, departments }) => {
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
    departments.forEach((dept) => {
      dept.tempId = index;
      index++;
    });
  }, [departments]);

  let newDepartments = departments.filter((department) =>
    department.name.toLowerCase().includes(currInput.toLowerCase()),
  );

  React.useEffect(() => {
    setPage(0);
  }, [currInput]);

  const visibleRows = React.useMemo(
    () =>
      [...newDepartments]
        .sort(getComparator(order, orderBy))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [order, orderBy, page, rowsPerPage, newDepartments],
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
              {visibleRows.map((row) => {
                return (
                  <TableRow
                    onClick={() => navigate(row.id)}
                    hover
                    tabIndex={-1}
                    key={row.id}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell>{row.tempId}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.budget}</TableCell>
                    <TableCell>{row.establishedDate}</TableCell>
                    <TableCell>{row.totalEmployees}</TableCell>
                    <TableCell>
                      <div
                        className={`${row.status == "active" ? "bg-[rgba(173,235,179,0.9)]" : row.status === "inActive" ? "bg-[rgba(235,111,111,0.27)]" : "bg-[rgba(216,239,41,0.44)]"}  w-30 px-3 py-1 text-center rounded-2xl text-whit font-medium`}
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
          count={newDepartments.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
});

DepartmentTable.propTypes = {
  currInput: PropTypes.string.isRequired,
};

export default DepartmentTable;
