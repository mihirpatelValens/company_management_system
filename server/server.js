// const express = require('express');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const fs = require('fs');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Load data from db.json
// let rawData = fs.readFileSync('db.json');
// let db = JSON.parse(rawData);

// // Departments API
// app.get('/api/departments', (req, res) => {
//   res.json(db.departments);
// });

// app.get('/api/departments/:id', (req, res) => {
//   const dept = db.departments.find(d => d.id === req.params.id);
//   res.json(dept || null);
// });

// app.post('/api/departments', (req, res) => {
//   const newDept = req.body;
//   db.departments.push(newDept);
//   fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//   res.json(newDept);
// });

// app.put('/api/departments/:id', (req, res) => {
//   db.departments = db.departments.map(d =>
//     d.id === req.params.id ? req.body : d
//   );
//   fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//   res.json(req.body);
// });

// app.delete('/api/departments/:id', (req, res) => {
//   db.departments = db.departments.filter(d => d.id !== req.params.id);
//   fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//   res.json({ success: true });
// });

// // Employees API
// app.get('/api/employees', (req, res) => {
//   res.json(db.employees);
// });

// app.get('/api/employees/:id', (req, res) => {
//   const emp = db.employees.find(e => e.id === req.params.id);
//   res.json(emp || {});
// });

// app.post('/api/employees', (req, res) => {
//   const newEmp = req.body;

//   // Simulate a 5-second network delay
//   setTimeout(() => {
//     db.employees.push(newEmp);
//     fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//     res.json(newEmp);
//   }, 2000);
// });

// app.put('/api/employees/:id', (req, res) => {
//   db.employees = db.employees.map(e =>
//     e.id === req.params.id ? req.body : e
//   );
//   fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//   res.json(req.body);
// });

// app.delete('/api/employees/:id', (req, res) => {
//   db.employees = db.employees.filter(e => e.id !== req.params.id);
//   fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
//   res.json({ success: true });
// });

// // Combined APIs
// app.get('/api/departments/:id/employees', (req, res) => {
//   const deptEmployees = db.employees.filter(e => e.departmentId === req.params.id);
//   res.json(deptEmployees);
// });

// app.get('/api/dashboard/stats', (req, res) => {
//   res.json({
//     totalDepartments: db.departments.length,
//     totalEmployees: db.employees.length,
//     activeDepartments: db.departments.filter(d => d.status === 'active').length,
//     activeEmployees: db.employees.filter(e => e.status === 'active').length
//   });
// });

// // Start server
// const PORT = 3001;
// app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));



const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Helper function to save data safely
const saveDatabase = (data) => {
  try {
    fs.writeFileSync('db.json', JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error("Save Error:", err);
    return false;
  }
};

// Load data from db.json
let rawData = fs.readFileSync('db.json');
let db = JSON.parse(rawData);

// --- DEPARTMENTS API ---

app.get('/api/departments', (req, res) => {
  res.json(db.departments);
});

app.get('/api/departments/:id', (req, res) => {
  const dept = db.departments.find(d => d.id === req.params.id);
  if (!dept) return res.status(404).json({ message: "Department not found" });
  res.json(dept);
});

app.post('/api/departments', (req, res) => {
  const newDept = req.body;
  if (!newDept.id) return res.status(400).json({ message: "Invalid department data" });
  
  db.departments.push(newDept);
  if (saveDatabase(db)) {
    res.status(201).json(newDept);
  } else {
    res.status(500).json({ message: "Error saving to disk" });
  }
});

app.put('/api/departments/:id', (req, res) => {
  const index = db.departments.findIndex(d => d.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Department not found" });

  db.departments[index] = req.body;
  saveDatabase(db);
  res.json(req.body);
});

app.delete('/api/departments/:id', (req, res) => {
  const originalLength = db.departments.length;
  db.departments = db.departments.filter(d => d.id !== req.params.id);
  
  if (db.departments.length === originalLength) {
    return res.status(404).json({ message: "Department not found" });
  }

  saveDatabase(db);
  res.json({ success: true });
});

// --- EMPLOYEES API ---

app.get('/api/employees', (req, res) => {
  res.json(db.employees);
});

app.get('/api/employees/:id', (req, res) => {
  const emp = db.employees.find(e => e.id === req.params.id);
  if (!emp) return res.status(404).json({ message: "Employee not found" });
  res.json(emp);
});

app.post('/api/employees', (req, res) => {
  const newEmp = req.body;
  if (!newEmp.id) return res.status(400).json({ message: "Invalid employee data" });

  setTimeout(() => {
    db.employees.push(newEmp);
    saveDatabase(db);
    res.status(201).json(newEmp);
  }, 2000);
});

app.put('/api/employees/:id', (req, res) => {
  const index = db.employees.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Employee not found" });

  db.employees[index] = req.body;
  saveDatabase(db);
  res.json(req.body);
});

app.delete('/api/employees/:id', (req, res) => {
  db.employees = db.employees.filter(e => e.id !== req.params.id);
  saveDatabase(db);
  res.json({ success: true });
});

// --- COMBINED/STATS API ---

app.get('/api/departments/:id/employees', (req, res) => {
  // Empty array is fine here if no employees found - it's a filter, not a direct lookup
  const deptEmployees = db.employees.filter(e => e.departmentId === req.params.id);
  res.json(deptEmployees);
});

app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalDepartments: db.departments.length,
    totalEmployees: db.employees.length,
    activeDepartments: db.departments.filter(d => d.status === 'active').length,
    activeEmployees: db.employees.filter(e => e.status === 'active').length
  });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));