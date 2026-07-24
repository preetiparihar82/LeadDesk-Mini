# LeadDesk Mini — Full-Stack Lead Capture & Management Application

LeadDesk Mini is a full-stack SaaS CRM application designed for capturing, organizing, and managing business sales inquiries in one streamlined workspace. It features a clean **Light Theme UI** (1400px max-width layout), a **Bulk CSV/Excel Lead Import System**, a dedicated **Outbound Calling & Range Assignment System**, direct lead form resetting upon submission, Role-Based Access Control (RBAC) with Employee Management, 20-minute JWT token security, and Admin Password Management.

---

## Task Credit & Live URL

- **Task Credit**: [Built for Digital Heroes Training Task](https://digitalheroesco.com)
- **Local Application URL**: `http://localhost:5173`
- **Backend API URL**: `http://localhost:5000`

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

## Test Credentials

- **Default Admin Account**:
  - **Email**: `admin@leaddesk.com`
  - **Password**: `adminPassword123!`
