# EmployIQ | Employee Management System

\<p align="center">
&#x20; \<strong>A Full-Stack MERN Application for Employee Record Management\</strong>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Express.js-API-000000?logo=express](https://img.shields.io/badge/Express.js-API-000000?logo=express)" />
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/License-Educational-blue](https://img.shields.io/badge/License-Educational-blue)" />
\</p>

---

## 📌 Overview

**EmployIQ** is a full-stack Employee Management System developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application provides an intuitive dashboard that enables administrators to manage employee information efficiently through CRUD (Create, Read, Update and Delete) operations.

It includes employee registration, record management, search functionality, form validation and persistent database storage.

## 🖥️ Project Preview

\<p align="center">
&#x20; \<img src="./screenshots/dashboard.png" alt="EmployIQ Dashboard" width="100%" />
\</p>

\<p align="center">
&#x20; \<em>EmployIQ – Main Dashboard and Employee Directory\</em>
\</p>

## ✨ Key Features

| Feature              | Description                                      |
| -------------------- | ------------------------------------------------ |
| Dashboard            | Displays employee statistics and records         |
| Add Employee         | Register new employees                           |
| View Employees       | Display all employee records                     |
| Edit Employee        | Update employee information                      |
| Delete Employee      | Delete records with confirmation                 |
| Search               | Search by name, email or designation             |
| Validation           | Required fields and email validation             |
| Duplicate Protection | Prevent duplicate email addresses                |
| Data Persistence     | Store records in MongoDB                         |
| Modern UI            | Clean dashboard and organized employee directory |

## 🛠️ Technology Stack

| Layer                | Technology     |
| -------------------- | -------------- |
| Frontend             | React.js       |
| Programming Language | JavaScript     |
| Styling              | CSS            |
| Build Tool           | Vite           |
| Backend Runtime      | Node.js        |
| Backend Framework    | Express.js     |
| Database             | MongoDB        |
| ODM                  | Mongoose       |
| API Communication    | Fetch API      |
| Version Control      | Git and GitHub |

## 🏗️ System Architecture

EmployIQ follows a client-server architecture. The React frontend communicates with the Express backend through REST APIs, while MongoDB stores employee records.

```mermaid
flowchart TB
    A["Administrator"] --> B["React Dashboard"]
    B --> C["Fetch API / HTTP"]
    C --> D["Node.js + Express Server"]
    D --> E["Employee Routes"]
    E --> F["Mongoose Model"]
    F --> G[("MongoDB Database")]
    G --> F
    F --> E
    E --> D
    D --> C
    C --> B
```

### Architecture Components

**1. Frontend – React.js**

- Renders the dashboard and employee directory.
- Manages application state using React Hooks.
- Handles form submission and validation.
- Sends API requests to the backend.

**2. Backend – Node.js and Express.js**

- Provides RESTful API endpoints.
- Processes CRUD requests.
- Validates incoming employee data.
- Returns JSON responses.

**3. Database – MongoDB**

- Stores employee records.
- Maintains persistent data.
- Supports employee record retrieval and modification.

**4. Mongoose**

- Defines employee schema.
- Handles database queries.
- Applies schema-level validation.

## 🔄 Application Workflow

```mermaid
flowchart TD
    A["Open Application"] --> B["Load Dashboard"]
    B --> C["Fetch Employees"]
    C --> D["Express REST API"]
    D --> E[("MongoDB")]
    E --> F["Display Employee Records"]
    F --> G{"Select Operation"}
    G --> H["Add Employee - POST"]
    G --> I["View Employees - GET"]
    G --> J["Edit Employee - PUT"]
    G --> K["Delete Employee - DELETE"]
    G --> L["Search Employee - Local Filter"]
    H --> E
    J --> E
    K --> E
    L --> F
    E --> M["Return Response"]
    M --> F
```

## 📂 Project Structure

```text
jyoti-nayak/
│
├── backend/
│   ├── models/
│   │   └── Employee.js
│   │
│   ├── routes/
│   │   └── employeeRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-employee.png
│   ├── mongodb-records.png
│   └── crud-testing.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 🔌 REST API Documentation

**Base URL**

```text
http://localhost:5000/api/employees
```

| HTTP Method | Endpoint             | Function               |
| ----------- | -------------------- | ---------------------- |
| GET         | `/api/employees`     | Retrieve all employees |
| POST        | `/api/employees`     | Create an employee     |
| PUT         | `/api/employees/:id` | Update an employee     |
| DELETE      | `/api/employees/:id` | Delete an employee     |

### Employee Request Body

```json
{
  "name": "Jyoti Nayak",
  "email": "jyoti@example.com",
  "designation": "Software Engineer"
}
```

### Example API Operations

**Create Employee – POST**

```http
POST /api/employees
Content-Type: application/json
```

**Get Employees – GET**

```http
GET /api/employees
```

**Update Employee – PUT**

```http
PUT /api/employees/:id
```

**Delete Employee – DELETE**

```http
DELETE /api/employees/:id
```

## 🗄️ Database Design

The application uses a MongoDB collection named `employees`.

### Employee Schema

| Field         | Data Type | Description                |
| ------------- | --------- | -------------------------- |
| `_id`         | ObjectId  | Unique document identifier |
| `name`        | String    | Employee full name         |
| `email`       | String    | Unique email address       |
| `designation` | String    | Employee job designation   |
| `createdAt`   | Date      | Creation timestamp         |
| `updatedAt`   | Date      | Last update timestamp      |

Mongoose manages the schema, validation and database operations.

### Database Preview

\<p align="center">
<img width="956" height="423" alt="image" src="https://github.com/user-attachments/assets/fb7b2823-a486-47f1-b345-ea4a80d5f66e" />

\</p>

\<em>MongoDB Compass – Employee collection and stored records.\</em>

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas or local MongoDB server
- MongoDB Compass (optional)
- Git

### 1. Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd employee-management
cd jyoti-nayak
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

### 4. Start Backend Server

```bash
npm run dev
```

Expected server address:

```text
http://localhost:5000
```

### 5. Install Frontend Dependencies

Open a separate terminal:

```bash
cd frontend
npm install
```

### 6. Start Frontend

```bash
npm run dev
```

Open the Vite development URL shown in the terminal, usually:

```text
http://localhost:5173
```

## 🧪 Testing and Validation

The following scenarios should be verified:

| Test Case       | Expected Result                      |
| --------------- | ------------------------------------ |
| Add employee    | Employee is saved in MongoDB         |
| View employees  | Records are displayed                |
| Edit employee   | Existing record is updated           |
| Delete employee | Record is removed from MongoDB       |
| Search employee | Matching records are displayed       |
| Empty form      | Validation message is displayed      |
| Invalid email   | Email validation prevents submission |
| Duplicate email | Backend returns an error             |
| Page refresh    | Existing records remain available    |

### CRUD Verification

\<p align="center">   \<img src="./screenshots/crud-testing.png" alt="Employee CRUD Testing" width="100%" /> \</p>

## 🔐 Security and Configuration

- Environment variables are stored in `.env`.
- `.env` files are excluded from Git using `.gitignore`.
- Dependency directories are excluded from version control.
- Backend validation protects database operations.
- Duplicate employee email addresses are restricted.

**Never publish database credentials or private environment variables.**

## 📸 Additional Screenshots

### Add Employee

\<p align="center">
<img width="770" height="341" alt="image" src="https://github.com/user-attachments/assets/abf05e20-64a6-4ebc-9866-187036afebf5" />

\</p>

### MongoDB Database

\<p align="center">
<img width="942" height="482" alt="image" src="https://github.com/user-attachments/assets/4768b735-9853-4376-8ff9-3c9addcb4eed" />

\</p>

## 🤖 AI Assistance Disclosure

AI tools were used as development assistance for understanding technical concepts, debugging, improving code structure and preparing project documentation.

The implementation, configuration, integration and testing were carried out as part of this individual practical assessment.

## 👩‍💻 Author

**Jyoti Nayak**

B.Tech – Computer Science and Engineering

- GitHub: [jyotinayak321](https://github.com/jyotinayak321)
- Project: EmployIQ – Employee Management System

---

\<p align="center">
&#x20; \<strong>Built with React, Node.js, Express.js and MongoDB.\</strong>
\</p>
