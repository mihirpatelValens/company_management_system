export const departments = [
  {
    id: "1",
    name: "Engineering",
    description: "Software development team",
    location: "Building A, Floor 3",
    budget: 500000,
    establishedDate: "2020-01-15",
    managerId: "101",
    totalEmployees: 4,
    status: "active"
  },
  {
    id: "2",
    name: "Human Resources",
    description: "Employee management and hiring",
    location: "Building B, Floor 1",
    budget: 200000,
    establishedDate: "2019-06-10",
    managerId: "105",
    totalEmployees: 2,
    status: "active"
  },
  {
    id: "3",
    name: "Marketing",
    description: "Marketing and brand promotion",
    location: "Building C, Floor 2",
    budget: 300000,
    establishedDate: "2018-09-20",
    managerId: "108",
    totalEmployees: 2,
    status: "active"
  },
  {
    id: "4",
    name: "Sales",
    description: "Sales and customer acquisition",
    location: "Building D, Floor 4",
    budget: 400000,
    establishedDate: "2017-04-05",
    managerId: "110",
    totalEmployees: 1,
    status: "under-review"
  },
  {
    id: "5",
    name: "Finance",
    description: "Financial planning and budgeting",
    location: "Building E, Floor 2",
    budget: 350000,
    establishedDate: "2016-11-12",
    managerId: "107",
    totalEmployees: 1,
    status: "active"
  },
  {
    id: "6",
    name: "Product",
    description: "This dipartment Provide diff Product Manufeture Techinque",
    location: "Building D, Floor 4",
    budget: 900000,
    establishedDate: "2026-04-05",
    managerId: "110",
    totalEmployees: 9,
    status: "under-review"
  },
  {
    id: "7",
    name: "Medical",
    description: "Here we will Provide the Medical resources",
    location: "Building E, Floor 2",
    budget: 780000,
    establishedDate: "2025-11-12",
    managerId: "107",
    totalEmployees: 6,
    status: "active"
  }


]


export const employees = [
  {
    id: "101",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1-234-567-8901",
    departmentId: "1",
    position: "Senior Software Engineer",
    salary: 120000,
    hireDate: "2021-03-15",
    status: "active",
    skills: [
      "React",
      "Node.js",
      "TypeScript",
      "AWS"
    ],
    address: {
      street: "123 Tech Street",
      city: "San Francisco",
      state: "CA",
      zipCode: "94107"
    }
  },
  {
    id: "102",
    firstName: "Alice",
    lastName: "Smith",
    email: "alice.smith@company.com",
    phone: "+1-234-567-8902",
    departmentId: "1",
    position: "Frontend Developer",
    salary: 95000,
    hireDate: "2022-01-10",
    status: "active",
    skills: [
      "React",
      "CSS",
      "Framer Motion"
    ],
    address: {
      street: "45 UI Lane",
      city: "San Jose",
      state: "CA",
      zipCode: "95112"
    }
  },
  {
    id: "103",
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@company.com",
    phone: "+1-234-567-8903",
    departmentId: "1",
    position: "Backend Developer",
    salary: 100000,
    hireDate: "2020-09-18",
    status: "on-leave",
    skills: [
      "Node.js",
      "MongoDB",
      "Docker"
    ],
    address: {
      street: "88 Server Road",
      city: "Oakland",
      state: "CA",
      zipCode: "94607"
    }
  },
  {
    id: "104",
    firstName: "Emma",
    lastName: "Williams",
    email: "emma.williams@company.com",
    phone: "+1-234-567-8904",
    departmentId: "1",
    position: "QA Engineer",
    salary: 85000,
    hireDate: "2021-11-22",
    status: "active",
    skills: [
      "Jest",
      "Cypress",
      "Manual Testing"
    ],
    address: {
      street: "12 Test Blvd",
      city: "Fremont",
      state: "CA",
      zipCode: "94536"
    }
  },
  {
    id: "105",
    firstName: "Sophia",
    lastName: "Brown",
    email: "sophia.brown@company.com",
    phone: "+1-234-567-8905",
    departmentId: "2",
    position: "HR Manager",
    salary: 90000,
    hireDate: "2019-05-12",
    status: "active",
    skills: [
      "Recruitment",
      "Payroll",
      "Communication"
    ],
    address: {
      street: "10 People St",
      city: "San Mateo",
      state: "CA",
      zipCode: "94401"
    }
  },
  {
    id: "106",
    firstName: "Liam",
    lastName: "Davis",
    email: "liam.davis@company.com",
    phone: "+1-234-567-8906",
    departmentId: "2",
    position: "HR Executive",
    salary: 65000,
    hireDate: "2022-08-01",
    status: "active",
    skills: [
      "Onboarding",
      "Employee Relations"
    ],
    address: {
      street: "22 Office Park",
      city: "Redwood City",
      state: "CA",
      zipCode: "94061"
    }
  },
  {
    id: "107",
    firstName: "Olivia",
    lastName: "Martinez",
    email: "olivia.martinez@company.com",
    phone: "+1-234-567-8907",
    departmentId: "5",
    position: "Finance Manager",
    salary: 110000,
    hireDate: "2018-04-16",
    status: "active",
    skills: [
      "Budgeting",
      "Accounting",
      "Forecasting"
    ],
    address: {
      street: "77 Finance Ave",
      city: "Palo Alto",
      state: "CA",
      zipCode: "94301"
    }
  },
  {
    id: "108",
    firstName: "Noah",
    lastName: "Wilson",
    email: "noah.wilson@company.com",
    phone: "+1-234-567-8908",
    departmentId: "3",
    position: "Marketing Manager",
    salary: 95000,
    hireDate: "2019-07-30",
    status: "active",
    skills: [
      "SEO",
      "Content Marketing",
      "Brand Strategy"
    ],
    address: {
      street: "19 Market Street",
      city: "Mountain View",
      state: "CA",
      zipCode: "94040"
    }
  },
  {
    id: "109",
    firstName: "Ava",
    lastName: "Taylor",
    email: "ava.taylor@company.com",
    phone: "+1-234-567-8909",
    departmentId: "3",
    position: "Content Specialist",
    salary: 70000,
    hireDate: "2021-02-14",
    status: "active",
    skills: [
      "Copywriting",
      "Social Media"
    ],
    address: {
      street: "55 Content Way",
      city: "Sunnyvale",
      state: "CA",
      zipCode: "94085"
    }
  },
  {
    id: "110",
    firstName: "James",
    lastName: "Anderson",
    email: "james.anderson@company.com",
    phone: "+1-234-567-8910",
    departmentId: "4",
    position: "Sales Director",
    salary: 130000,
    hireDate: "2017-10-05",
    status: "active",
    skills: [
      "Negotiation",
      "CRM",
      "Leadership"
    ],
    address: {
      street: "99 Sales Plaza",
      city: "San Carlos",
      state: "CA",
      zipCode: "94070"
    }
  }
]