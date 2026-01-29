# Advanced React & JavaScript Exercise: Company Management System

## 📋 Project Overview
Create a **Company Management System** that manages departments and employees. This exercise will test your knowledge of React, JavaScript fundamentals, state management, API integration, and routing.

## 🎯 Learning Objectives
- React components and hooks
- State management (useState, useContext, or Redux)
- API integration with Axios/Fetch
- React Router for navigation
- Form handling and validation
- JavaScript ES6+ features
- CRUD operations
- Data manipulation and filtering

## 🏗️ Project Structure

### 1. **Backend API (Mock API or Local JSON Server)**
Create a mock backend with the following endpoints:

```javascript
// Departments API
GET    /api/departments          - List all departments
GET    /api/departments/:id      - Get department details
POST   /api/departments          - Create new department
PUT    /api/departments/:id      - Update department
DELETE /api/departments/:id      - Delete department

// Employees API
GET    /api/employees            - List all employees
GET    /api/employees/:id        - Get employee details
POST   /api/employees            - Create new employee
PUT    /api/employees/:id        - Update employee
DELETE /api/employees/:id        - Delete employee

// Combined API
GET    /api/departments/:id/employees  - Get employees by department
GET    /api/dashboard/stats            - Get dashboard statistics
```

### 2. **Data Models**

```javascript
// Department Model
{
  id: string,
  name: string,
  description: string,
  location: string,
  budget: number,
  establishedDate: string,
  managerId: string, // Reference to employee
  totalEmployees: number,
  status: 'active' | 'inactive' | 'under-review'
}

// Employee Model
{
  id: string,
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  departmentId: string,
  position: string,
  salary: number,
  hireDate: string,
  status: 'active' | 'on-leave' | 'terminated',
  skills: string[],
  address: {
    street: string,
    city: string,
    state: string,
    zipCode: string
  }
}
```

## 🚀 Exercise Tasks

### **Level 1: Basic Implementation**

#### Task 1.1: Setup Project
```bash
npx create-react-app company-management-system
cd company-management-system
npm install react-router-dom axios chart.js react-chartjs-2 @mui/material @mui/icons-material
```

#### Task 1.2: Create Mock Data Service
```javascript
// services/mockData.js
export const departments = [
  {
    id: '1',
    name: 'Engineering',
    description: 'Software development team',
    location: 'Building A, Floor 3',
    budget: 500000,
    establishedDate: '2020-01-15',
    managerId: '101',
    totalEmployees: 25,
    status: 'active'
  },
  // Add 4 more departments
];

export const employees = [
  {
    id: '101',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1-234-567-8901',
    departmentId: '1',
    position: 'Senior Software Engineer',
    salary: 120000,
    hireDate: '2021-03-15',
    status: 'active',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    address: {
      street: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94107'
    }
  },
  // Add 9 more employees
];
```

#### Task 1.3: Create API Service
```javascript
// services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  // Department APIs
  getDepartments: () => axios.get(`${API_BASE_URL}/departments`),
  getDepartment: (id) => axios.get(`${API_BASE_URL}/departments/${id}`),
  createDepartment: (data) => axios.post(`${API_BASE_URL}/departments`, data),
  updateDepartment: (id, data) => axios.put(`${API_BASE_URL}/departments/${id}`, data),
  deleteDepartment: (id) => axios.delete(`${API_BASE_URL}/departments/${id}`),
  
  // Employee APIs
  getEmployees: () => axios.get(`${API_BASE_URL}/employees`),
  getEmployee: (id) => axios.get(`${API_BASE_URL}/employees/${id}`),
  createEmployee: (data) => axios.post(`${API_BASE_URL}/employees`, data),
  updateEmployee: (id, data) => axios.put(`${API_BASE_URL}/employees/${id}`, data),
  deleteEmployee: (id) => axios.delete(`${API_BASE_URL}/employees/${id}`),
  
  // Combined APIs
  getDepartmentEmployees: (departmentId) => 
    axios.get(`${API_BASE_URL}/departments/${departmentId}/employees`),
  getDashboardStats: () => axios.get(`${API_BASE_URL}/dashboard/stats`)
};
```

### **Level 2: Core Components**

#### Task 2.1: Create Navigation Component
```javascript
// components/Navigation.jsx
const Navigation = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/departments">Departments</Link></li>
        <li><Link to="/employees">Employees</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>
    </nav>
  );
};
```

#### Task 2.2: Create Department List Component
Requirements:
- Display departments in a table
- Add search functionality
- Add sorting by name, budget, totalEmployees
- Add pagination (10 items per page)
- Include status indicators
- Add "Add New Department" button

#### Task 2.3: Create Employee List Component
Requirements:
- Display employees with department name (not just ID)
- Filter by department, position, status
- Search by name or email
- Show employee count per department
- Export to CSV functionality

### **Level 3: Advanced Features**

#### Task 3.1: Create Dashboard with Statistics
```javascript
// components/Dashboard.jsx
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDepartments: 0,
    totalEmployees: 0,
    activeEmployees: 0,
    avgSalary: 0,
    departmentDistribution: [],
    recentHires: []
  });
  
  // Display:
  // 1. Total departments and employees cards
  // 2. Pie chart: Employees per department
  // 3. Bar chart: Department budget distribution
  // 4. Line chart: Employee growth over time
  // 5. Recent hires table
};
```

#### Task 3.2: Create Department Detail View
```javascript
// pages/DepartmentDetail.jsx
const DepartmentDetail = ({ id }) => {
  // Show:
  // 1. Department information
  // 2. List of employees in this department
  // 3. Department budget vs actual spending
  // 4. Department performance metrics
  // 5. Edit department button
  // 6. Add employee to department button
};
```

#### Task 3.3: Create Employee Form (Create/Edit)
Requirements:
- Form validation (required fields, email format, phone format)
- Department dropdown (loaded from API)
- Salary range validation
- Skills input with tags
- Address fields grouping
- Form submission with loading state
- Error handling

### **Level 4: Complex Features**

#### Task 4.1: Implement Context for State Management
```javascript
// context/CompanyContext.jsx
const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Implement:
  // 1. Fetch all data on initial load
  // 2. Methods to add/update/delete departments and employees
  // 3. Computed values: total employees per department
  // 4. Search and filter methods
};
```

#### Task 4.2: Create Advanced Reports Page
```javascript
// pages/Reports.jsx
const Reports = () => {
  // Include:
  // 1. Salary distribution by department (histogram)
  // 2. Employee tenure analysis
  // 3. Department budget utilization
  // 4. Employee turnover rate
  // 5. Export reports as PDF
  // 6. Date range filters
};
```

#### Task 4.3: Add Real-time Features
- Notification when new employee is added
- Live update of employee count
- Department budget alerts
- Search with debounce

### **Level 5: Bonus Challenges (Optional) **

#### Task 5.1: Implement Drag & Drop
- Drag employees between departments
- Visual feedback during drag
- Update department assignment on drop

#### Task 5.2: Create Import/Export Functionality
- Import departments/employees from CSV
- Export filtered data to Excel/PDF
- Template download for bulk upload

#### Task 5.3: Add Advanced Search
- Full-text search across all fields
- Filter by multiple criteria
- Save search queries

#### Task 5.4: Implement Performance Optimization
- Virtual scrolling for large lists
- Memoization of expensive calculations
- Lazy loading of components
- Image optimization for employee photos

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorBoundary.jsx
│   ├── departments/
│   │   ├── DepartmentList.jsx
│   │   ├── DepartmentCard.jsx
│   │   ├── DepartmentForm.jsx
│   │   └── DepartmentStats.jsx
│   ├── employees/
│   │   ├── EmployeeList.jsx
│   │   ├── EmployeeCard.jsx
│   │   ├── EmployeeForm.jsx
│   │   └── EmployeeTable.jsx
│   └── dashboard/
│       ├── StatsCard.jsx
│       ├── DepartmentChart.jsx
│       └── RecentActivity.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Departments.jsx
│   ├── Employees.jsx
│   ├── DepartmentDetail.jsx
│   ├── EmployeeDetail.jsx
│   ├── Reports.jsx
│   └── Settings.jsx
├── services/
│   ├── api.js
│   ├── mockData.js
│   └── localStorageService.js
├── context/
│   └── CompanyContext.jsx
├── hooks/
│   ├── useDepartments.js
│   ├── useEmployees.js
│   └── useForm.js
├── utils/
│   ├── validators.js
│   ├── formatters.js
│   ├── filters.js
│   └── exportUtils.js
├── styles/
│   └── App.css
├── App.js
└── index.js
```

## 🛣️ Routing Structure

```javascript
// App.js
function App() {
  return (
    <Router>
      <CompanyProvider>
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/:id" element={<DepartmentDetail />} />
          <Route path="/departments/new" element={<DepartmentForm />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/:id" element={<EmployeeDetail />} />
          <Route path="/employees/new" element={<EmployeeForm />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CompanyProvider>
    </Router>
  );
}
```

## 🧪 Testing Tasks

### Test 1: Data Manipulation
```javascript
// Given this data:
const departments = [...];
const employees = [...];

// Write functions to:
// 1. Get total salary per department
// 2. Find department with highest average salary
// 3. Get employees hired in last 6 months
// 4. Group employees by position
// 5. Calculate department budget utilization
```

### Test 2: Component Logic
```javascript
// Create custom hooks:
// 1. useLocalStorage - persist form data
// 2. useDebounce - for search input
// 3. usePagination - for list pagination
// 4. useFormValidation - for form validation
```

## 📝 Submission Requirements

1. Working application with all Level 1-3 features
2. Clean, well-documented code
3. Responsive design
4. Error handling
5. At least 5 tests
6. README with setup instructions
7. Live demo URL

## 💡 Tips (Optional to follow where you think)

- Start with mock data before connecting to API
- Break down complex tasks into smaller functions
- Use console.log for debugging
- Test each component in isolation
- Don't forget error boundaries
- Implement loading states
- Validate forms properly
- Make it mobile-friendly
- Add keyboard navigation
