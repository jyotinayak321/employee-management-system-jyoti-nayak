# Employee Management System

A full-stack MERN application designed to manage employee records through a simple and user-friendly dashboard.

## Project Overview

The Employee Management System allows an administrator to manage employee information efficiently. It supports adding, viewing, updating, and deleting employee records with basic form validation.

This project was developed as part of an individual MERN Practical Assessment.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| CSS | Dashboard styling |
| Git & GitHub | Version control |

## Features

- **Add Employee:** Add employees with name, email, and designation.
- **View Employees:** Display employee records in a structured table.
- **Edit Employee:** Update existing employee information.
- **Delete Employee:** Remove employee records.
- **Form Validation:** Validate required fields and email format.
- **Search Employees:** Find employee records quickly.
- **Responsive Dashboard:** Clean and professional interface.

## Project Structure

```text
employee-management/
└── jyoti-nayak/
    ├── frontend/
    │   ├── src/
    │   │   ├── App.jsx
    │   │   └── App.css
    │   ├── package.json
    │   └── ...
    │
    └── backend/
        ├── models/
        │   └── Employee.js
        ├── routes/
        │   └── employeeRoutes.js
        ├── server.js
        ├── .env
        ├── .gitignore
        └── package.json
```

## Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd employee-management/jyoti-nayak
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Backend Setup

Open another terminal:

```bash
cd employee-management/jyoti-nayak/backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

**Note:** Replace the MongoDB connection string with your own credentials. Never upload `.env` to GitHub.

## API Endpoints

The planned REST API endpoints are:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Fetch all employees |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |

## Current Development Status

- [x] React dashboard implementation
- [x] Employee form and listing interface
- [x] Edit and delete UI functionality
- [x] Basic frontend validation
- [x] Express server initialization
- [ ] Employee model and REST API completion
- [ ] MongoDB connection verification
- [ ] Frontend and backend integration
- [ ] End-to-end testing

*Feature completion should be updated after implementation and testing.*

## Known Issues

- MongoDB Atlas connection configuration is pending verification.
- Persistent database storage and API integration are not yet verified.
- Further integration testing is required.

## AI Assistance Disclosure

AI tools were used for learning support, understanding implementation concepts, debugging errors, and improving code readability.

The project implementation, configuration, testing, and code understanding were carried out as part of the individual assessment work. AI assistance is disclosed in accordance with the assessment guidelines.

## Author

**Jyoti Nayak**

MERN Stack Developer | B.Tech Computer Science & Engineering

---

*Developed as an individual MERN Practical Assessment project.*
