# Civil Service Reviewer Hub 🇵🇭

A modern, responsive, full-stack Civil Service Examination (CSE) online reviewer and examination platform designed for Filipino civil service examinees.

Built with **React 19 (Vite)**, **Node.js (Express)**, and **MySQL / In-Memory Mock Fallback**, featuring an intuitive user interface, interactive mascot companion, mock exam simulations, rationalized answer keys, and a comprehensive admin management portal.

---

## 🛠️ Technology Stack

### Frontend
- **Framework & Runtime:** [React 19](https://react.dev/) (SPA) with JavaScript (ES Modules)
- **Build Tool & Bundler:** [Vite 8](https://vitejs.dev/) with Fast Refresh & Rolldown
- **Routing:** [React Router v7](https://reactrouter.com/) (Declarative Client-side routing)
- **HTTP Client:** [Axios](https://axios-http.com/) (API communication with error interceptors)
- **Styling & UI:**
  - Custom CSS3 with Design Tokens / CSS Variables
  - Modern Soft Blue & Navy Theme (`#0B1F4D`, `#1D4ED8`, `#2563EB`, `#EEF4FF`)
  - Fully Responsive layout (Mobile bottom navigation bar, tablet, and desktop views)
  - Interactive CSS3 / SVG animations (Animated Owl Mascot, cheer speech bubbles, floating elements)
- **Linter:** [Oxlint](https://oxc-project.github.io/)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js v4](https://expressjs.com/) (RESTful API architecture)
- **Security & Headers:**
  - [Helmet](https://helmetjs.github.io/) (HTTP response security headers)
  - [CORS](https://github.com/expressjs/cors) (Cross-Origin Resource Sharing)
  - [Express Rate Limit](https://github.com/express-rate-limit/express-rate-limit) (Brute force & DDoS protection)
- **Authentication & Validation:**
  - [JSON Web Token (JWT)](https://jwt.io/) (Admin session tokens)
  - [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js) (Password hashing)
  - [Express Validator](https://express-validator.github.io/) (Strict request body sanitation and validation)
- **Data Import / Export & File Handling:**
  - [Multer](https://github.com/expressjs/multer) (File upload handling)
  - [csv-parser](https://github.com/mafintosh/csv-parser) & [fast-csv](https://c2fo.github.io/fast-csv/) (Bulk CSV question import and export)
  - [uuid](https://github.com/uuidjs/uuid) (Unique attempt and session ID generation)
- **Dev Tooling:** [Nodemon](https://nodemon.io/) (Auto-reload on code changes)

### Database & Persistence
- **Primary Database:** [MySQL 8.0+](https://www.mysql.com/) via [`mysql2/promise`](https://github.com/sidorares/node-mysql2) connection pools
- **Fallback / Standalone Mode:** Embedded in-memory / JSON fallback with over **912 curated, subject-pure CSE questions and verified solutions**, allowing the frontend and backend to run seamlessly even without a live local MySQL instance.

---

## 🚀 Quick Start (Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x, v20.x, or v22.x recommended)
- [npm](https://www.npmjs.com/) (v9+)
- *(Optional)* [MySQL Server](https://dev.mysql.com/downloads/mysql/) / MySQL Workbench

### 1. Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/Dnielllll/cse-reviewer.git
cd cse-reviewer

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install
cd ..
```

### 2. Run the Development Servers
From the root directory:

```bash
# Starts both Backend (Port 5000) and Frontend (Port 5173/5174)
npm run dev
```

Or run them individually in separate terminals:

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

- **Frontend App:** `http://localhost:5173` (or `http://localhost:5174`)
- **Backend API:** `http://localhost:5000`

---

## 🗄️ MySQL Database Setup (Optional)

When you are ready to connect to a local MySQL server:

1. Ensure your MySQL service is running on port `3306`.
2. Open **MySQL Workbench** or run the scripts via CLI:
   - Create tables: `database/schema.sql`
   - Seed questions and reviewers: `database/seed.sql`
3. Configure `backend/.env`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=civil_service_reviewer
   JWT_SECRET=super_secret_cse_jwt_key_2027_reviewer_hub
   ```
4. If MySQL is not connected or configured, the system gracefully falls back to the embedded data store.

---

## 📚 Reviewer Editions & Syllabi Included

The system covers both **Professional (2nd-Level Eligibility)** and **Sub-Professional (1st-Level Eligibility)** Civil Service Examinations following the official CSC syllabus:

1. **2027 CS Exam Reviewer Master Edition** (Year: 2027)
   - Comprehensive coverage of mathematics, logic, verbal aptitude, constitutional concepts, and ethical standards.
2. **CSE 2027 Professional and Sub-Professional Reviewer** (Year: 2027)
   - Targeted drills per subject and mock exams with timed mode options.
3. **CSE 2026 Reviewer Examination Professional and Sub-Professional** (Year: 2026)
   - High-yield practice tests and past examination questions.

### Covered Subjects & Competencies
- **Verbal Ability:** Word Meaning, Vocabulary, Sentence Completion, Error Recognition, Sentence Structure, Paragraph Organization, Reading Comprehension.
- **Numerical Ability:** Basic Operations, Decimals, Fractions, Percentages, Number Sequence, Word Problems.
- **Analytical Ability (Prof):** Word Analogy, Symbolic Logic, Abstract Reasoning, Identifying Assumptions, Drawing Conclusions, Data Interpretation.
- **Clerical Ability (Sub-Prof):** Alphabetical Filing, Spelling, Standard Office Procedures.
- **General Information:** 1987 Philippine Constitution, Republic Act No. 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), Peace and Human Rights Concepts, Environmental Management and Protection.

---

## 💻 System Features & Modules

### Public Portal (Examinee Facing)
- **Interactive Landing Page (`/`):** Hero section featuring study mode options, quick start actions, and the interactive animated owl mascot.
- **Reviewer Selection (`/reviewers`):** Browse available editions and mock examination packages.
- **Level Selection (`/reviewers/:reviewerId/levels`):** Choose between Professional and Sub-Professional tracks.
- **Subject & Mock Mode (`/reviewers/:reviewerId/levels/:levelId/subjects`):** Select individual subjects or full simulation.
- **Exam Interface (`/exam/:attemptId`):**
  - Timed examination countdown with automatic submission upon time expiry.
  - Exit warning & auto-submit protection when navigating back or closing the tab mid-exam.
  - Question navigation palette with answered, unanswered, and flagged indicators.
  - State persistence across accidental browser refresh or navigation.
- **Practice Mode (`/practice`) & All Questions (`/all-questions`):**
  - Interactive Practice Setup to choose Reviewer Edition, Professional or Sub-Professional level, and Subject Area.
  - **Practice Bookmarked Questions** mode to re-drill saved hard questions, plus built-in Scratchpad and Choice Eliminator tools.
- **Past Exams & Weakest Subject Analytics (`/history`):**
  - Performance Breakdown by Subject showing average accuracy and highlighting your weakest subject to focus on next.
- **Scoring & Pass/Fail Analysis (`/results/:attemptId`):**
  - Score breakdown against the 80.00% CSC passing benchmark.
  - Detailed summary of correct, incorrect, and omitted questions.
- **Rationalized Review (`/results/:attemptId/review`):**
  - Full item-by-item answer key review with verified explanations.
- **Examination History (`/history`):**
  - Track progression across mock tests and subject drills with option to clear local history.
- **About Page (`/about`):** Platform information, mission, and exam readiness tips.

### Administrator Portal (`/admin`)
- **Admin Authentication (`/admin/login`):** Secured by JWT tokens with password hashing.
  - *Default Username:* `admin`
  - *Default Password:* `admin123`
- **Dashboard Overview (`/admin/dashboard`):** Real-time analytics on questions, subjects, editions, and test attempts.
- **Reviewer Edition Manager (`/admin/reviewers`):** Create, update, toggle active status, and remove review editions.
- **Question Bank Manager (`/admin/questions`):**
  - Filter by edition, level, subject, and topic.
  - Create and edit items with 4 multiple-choice options and rationales.
  - Bulk CSV import and CSV export capabilities.
- **Exam Configuration (`/admin/configs`):** Configure time limits, question pools, and passing percentages.
- **Reports & Attempt Logs (`/admin/reports`):** Inspect examinee performance metrics and score distributions.

---

## 📁 Project Directory Structure

```text
cse-reviewer/
├── backend/                   # Node.js & Express REST API
│   ├── config/                # Database pool & environment configuration
│   ├── controllers/           # API request controllers (exam, reviewer, admin)
│   ├── middleware/            # Auth, rate limiting, and validator middleware
│   ├── models/                # Data models and database query operations
│   ├── routes/                # Express router definitions
│   └── server.js              # Server entry point
├── frontend/                  # React 19 + Vite SPA
│   ├── public/                # Static assets (images, mascot layers, icons)
│   └── src/
│       ├── components/        # Reusable UI components (Mascot, Navbar, SubjectCard)
│       ├── context/           # React context providers
│       ├── pages/             # Page views (Home, Reviewers, Exam, Results, Admin)
│       └── App.jsx            # Route definitions
├── database/                  # SQL scripts (schema.sql, seed.sql)
├── assets/                    # Platform graphics and artwork
└── package.json               # Root scripts
```

---

## 📄 License

This project is created for educational and civil service review preparation purposes.
