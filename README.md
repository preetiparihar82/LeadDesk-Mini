# LeadDesk Mini — Full-Stack Lead Capture & Management Application

LeadDesk Mini is a full-stack SaaS CRM application designed for capturing, organizing, and managing business sales inquiries in one streamlined workspace. It features a clean **Light Theme UI** (1400px max-width layout), a **Bulk CSV/Excel Lead Import System**, a dedicated **Outbound Calling & Range Assignment System**, direct lead form resetting upon submission, Role-Based Access Control (RBAC) with Employee Management, 20-minute JWT token security, and Admin Password Management.

---

## Task Credit & Live URL

- **Task Credit**: [Built for Digital Heroes Training Task](https://digitalheroesco.com)
- **Local Application URL**: `http://localhost:5173`
- **Backend API URL**: `http://localhost:5000`
- **Public GitHub Repository**: [https://github.com/preetiparihar82/LeadDesk-Mini.git](https://github.com/preetiparihar82/LeadDesk-Mini.git)

---

## 🚀 Commands to Run Backend & Frontend

Follow these step-by-step commands to run both the backend server and frontend client locally:

### Prerequisites
- Node.js (v18 or higher)
- NPM (v9 or higher)

---

### Step 1: Start Backend API Server

Open a terminal window and execute:

```bash
# Navigate to the server folder
cd server

# Install server dependencies (Express, Sequelize, MySQL2, JWT, etc.)
npm install

# Start the backend development server
npm run dev
```

> **Backend Status**: Server will run at `http://localhost:5000/api`.  
> *Note: If MySQL environment variables are not provided in `.env`, the server automatically initializes an in-memory SQLite database so it works out-of-the-box with zero setup!*

---

### Step 2: Start Frontend Application

Open a **second terminal window** and execute:

```bash
# Navigate to the client folder
cd client

# Install client dependencies (React, Vite, Tailwind CSS, Lucide React, etc.)
npm install

# Start the Vite development server
npm run dev
```

> **Frontend Status**: Application will run at `http://localhost:5173`. Open your browser and navigate to `http://localhost:5173`.

---

## 🔑 Test Credentials

### 1. System Administrator
- **Email**: `admin@leaddesk.com`
- **Password**: `adminPassword123!`
- **Role**: `admin` (Full control over Leads Pipeline, Outbound Range Assignments, Bulk CSV Imports, Employee Management, and Password Change).

### 2. Sales Employee / Representative
- **Email**: `john.rep@leaddesk.com`
- **Password**: `employeePassword123!`
- **Role**: `employee` (Access restricted to assigned outbound calling prospects and updating lead statuses & call notes).

---

## Key Features

- **Lead Source Separation**:
  - **Website Inquiries** (`source = 'website'`): Inbound organic leads submitted via public landing form.
  - **Outbound Calling Leads** (`source = 'imported'`): Outbound leads imported via CSV/Excel for sales calling.
- **Admin Lead Range Assignment Tool**:
  - Admin can assign imported leads to specific Employees individually or in ID ranges (e.g. assign Lead #1 to #50 to Employee A).
  - `PATCH /api/leads/assign` supports batch allocations.
- **Employee Outbound Calling Workspace**:
  - Dedicated calling panel for employees to view assigned calling targets.
  - Record **Call Notes**, update **Call Status** (`Pending Call`, `Call Answered`, `Follow Up`, `Closed Deal`, `Not Interested`), and track call outcomes in real time.
- **Bulk CSV / Excel Lead Import**: Admin can upload `.csv` or `.xlsx` files or paste batch lead records with client-side preview, sample CSV download, and bulk database creation.
- **Clean Light Theme SaaS Interface**: Redesigned UI with slate-50 background, crisp white card panels, indigo-600 accents, slate-900 typography, and no AI dark glows. Constrained to `max-w-[1400px]` with full responsiveness across all devices.
- **Instant Lead Capture Form Reset**: Public lead inquiry form displays an inline success notification banner and immediately clears all inputs on submit.
- **Role-Based Access Control (RBAC)**:
  - **Admin (`admin`)**: Full system permissions — Lead pipeline management, Outbound Range Allocations, Bulk CSV lead imports, Team Member/Employee creation & removal, and Admin Password Security settings.
  - **Employee (`employee`)**: Access restricted to assigned outbound calling prospects and updating lead statuses (`HTTP 403 Forbidden` on admin endpoints).
- **Security & Data Hardening**:
  - Signed JWT tokens configured with **20-minute expiry** (`JWT_EXPIRES_IN=20m`).
  - Passwords stored securely using `bcrypt` salt hashing.
  - Admin Password Change endpoint (`POST /api/auth/change-password`) with current password verification.
- **Database Persistence**: Powered by **MySQL** & **Sequelize ORM** with automatic SQLite fallback for zero-setup local development execution.

---

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with clean Light Theme (max-w-[1400px] layout)
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **HTTP Client**: Axios with `withCredentials: true`

### Backend
- **Runtime & Server**: Node.js & Express.js REST API
- **ORM & Database**: Sequelize ORM with `mysql2` driver (MySQL)
- **Authentication**: JSON Web Token (20-min expiry) in HTTP-Only Cookie & `bcryptjs`
- **Validation & Security**: `express-validator`, `cookie-parser`, `cors`
- **Environment Management**: `dotenv`

---

## Data Models

### Lead Model (`Lead` / `leads` table)

```text
Lead
├── id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
├── name (VARCHAR, required, min 2 chars)
├── email (VARCHAR, required, valid email format)
├── budget (ENUM: ['Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000+', 'Not Sure Yet'])
├── message (TEXT, required)
├── status (ENUM: ['New', 'Contacted', 'Closed'], default: 'New')
├── source (ENUM: ['website', 'imported'], default: 'website')
├── assignedToId (INTEGER, nullable, references Admin/User ID)
├── assignedToName (VARCHAR, nullable)
├── callNotes (TEXT, nullable)
├── callStatus (ENUM: ['Pending Call', 'Call Answered', 'Follow Up', 'Closed Deal', 'Not Interested'], default: 'Pending Call')
├── createdAt (DATETIME, automatic timestamp)
└── updatedAt (DATETIME, automatic timestamp)
```

### Admin / User Model (`Admin` / `admins` table)

```text
Admin
├── id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
├── name (VARCHAR)
├── email (VARCHAR, unique, lowercase)
├── password (VARCHAR, bcrypt hashed)
├── role (ENUM: ['admin', 'employee'], default: 'admin')
├── createdAt (DATETIME)
└── updatedAt (DATETIME)
```

---

## API Endpoints Summary

### Public Endpoints
- `POST /api/leads` — Submit single lead inquiry (`source = 'website'`).

### Authentication Endpoints
- `POST /api/auth/login` — Authenticate Admin or Employee (sets 20-min HTTP-only cookie).
- `GET /api/auth/me` — Verify authenticated user profile.
- `POST /api/auth/logout` — Clear auth cookie.
- `POST /api/auth/change-password` — Change password (Admin only).

### Protected Lead & Calling Endpoints (Admin & Employee)
- `GET /api/leads?source=website|imported` — Fetch leads & metrics.
- `GET /api/leads/:id` — Fetch single lead.
- `PATCH /api/leads/:id/status` — Update pipeline status (`New`, `Contacted`, `Closed`).
- `PATCH /api/leads/:id/call-notes` — Update sales call notes & call status (`Pending Call`, `Call Answered`, `Follow Up`, `Closed Deal`, `Not Interested`).

### Protected Admin-Only Endpoints
- `PATCH /api/leads/assign` — Bulk or range lead assignment to Employees.
- `POST /api/leads/upload` — Bulk import lead records from CSV/Excel data (`source = 'imported'`).
- `GET /api/employees` — Fetch team member directory.
- `POST /api/employees` — Create new Employee or Admin account.
- `DELETE /api/employees/:id` — Delete staff account.
