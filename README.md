# Employee Management System

A full-stack Employee Management System built using React, Node.js, Express.js and MongoDB.

## 🚀 Features

- Employee Management
  - Add employees
  - Update employee details
  - Delete employees
  - View employee records

- Department Management
  - Add departments
  - Edit departments
  - Delete departments
  - Manage department information

- Leave Management
  - Apply for leave
  - View leave records
  - Manage leave status
  - Delete leave records

- Payroll Management
  - Generate payroll
  - Calculate net salary
  - Track paid and pending salaries
  - Search payroll records

- Authentication
  - Login system
  - User registration
  - Remember me functionality
  - Password confirmation

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## 📁 Project Structure

```text
Employee-Management-System/
│
├── Frontend/
│   ├── public/
│   └── src/
│       ├── pages/
│       │   ├── Employee.jsx
│       │   ├── Department.jsx
│       │   ├── Leave.jsx
│       │   ├── Payroll.jsx
│       │   ├── Login.jsx
│       │   └── Settings.jsx
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── backend/
│   ├── models/
│   │   ├── Employee.js
│   │   ├── Department.js
│   │   ├── Leave.js
│   │   ├── Payroll.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   ├── departmentRoutes.js
│   │   ├── leaveRoutes.js
│   │   ├── payrollRoutes.js
│   │   └── authRoutes.js
│   │
│   └── server.js
│
└── README.md
