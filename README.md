# 🩸 BloodLink — Blood Bank Management System

A full-stack, role-based Blood Bank Management System built with **Node.js, Express.js and MySQL**. It manages donor registration, live blood inventory for all 8 blood groups, hospital blood requests, and donation appointments — with a modern, interactive dashboard UI.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

---

## ✨ Features

- **Role-based authentication** — Admin, Donor and Hospital Staff logins with JWT tokens and bcrypt password hashing. Each role only gets access to its own actions (for example, only Admin can change inventory, only Admin/Hospital can approve requests).
- **Donor management** — register donors, search by name/city/phone, filter by blood group, card and table views, and an automatic 90-day donation-eligibility check.
- **Live blood inventory** — units tracked for all 8 blood groups (A+, A−, B+, B−, AB+, AB−, O+, O−) with low-stock alerts, a stock-share donut chart and an animated bar chart.
- **Hospital blood requests** — raise requests with urgency levels (Normal / Urgent / Critical). Approving a request **deducts stock automatically inside a MySQL transaction** and is blocked when stock is insufficient, so inventory can never go negative.
- **Donation appointments** — 7-day calendar booking; completing a donation adds 1 unit of the donor's blood group back into inventory.
- **Smart dashboard** — live activity ticker, count-up stats, blood compatibility checker (who can donate to / receive from whom), donation eligibility checker, notifications, global search and dark mode.
- **MVC architecture** — clean separation into models, controllers, routes and middleware, with parameterised SQL queries throughout (no string-concatenated SQL).

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (interactive dashboard UI) |
| Backend | Node.js, Express.js |
| Database | MySQL 8 (relational schema with indexes, foreign keys and constraints) |
| Authentication | JWT (jsonwebtoken) + bcrypt password hashing |
| Architecture | MVC — Models / Controllers / Routes / Middleware |

## 🏗️ How It Works

```text
Browser UI  ──►  Express REST API  ──►  Controllers  ──►  Models (SQL)  ──►  MySQL
   ▲                  │
   └──── JWT auth + role checks on every protected route ────┘
```

The UI auto-detects its mode:

- Opened from **http://localhost:5000** (served by Express), it logs in through the JWT API and every action — donor registration, inventory changes, request approval, appointments — is saved in **MySQL**. The login screen shows **🟢 Connected to MySQL API**.
- Opened as a standalone file (**`demo.html`**), it falls back to demo mode and saves data in the browser's localStorage, so the UI can be explored with zero setup.

## 🚀 Getting Started

### Option A — Instant demo (no setup)

Open **`demo.html`** in any browser and sign in with a demo account below. Everything is interactive.

### Option B — Full project with MySQL (Docker, recommended)

Prerequisites: Node.js and Docker Desktop.

```bash
# 1. Start a fresh MySQL container (choose your own root password)
docker run --name bloodbank-mysql -e MYSQL_ROOT_PASSWORD=your_password -e MYSQL_DATABASE=blood_bank -p 3308:3306 -d mysql:8

# 2. Install dependencies
npm install

# 3. Create your .env file
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
```

Set these values in `.env` (use the same password you chose in step 1):

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3308
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=blood_bank
JWT_SECRET=any_long_random_secret
JWT_EXPIRES_IN=7d
```

```bash
# 4. Create the database tables
#    Windows PowerShell:
Get-Content database\schema.sql | docker exec -i bloodbank-mysql mysql -uroot -pyour_password
#    macOS / Linux:
docker exec -i bloodbank-mysql mysql -uroot -pyour_password < database/schema.sql

# 5. Seed demo users and sample data
npm run seed

# 6. Start the server
npm start
```

Open **http://localhost:5000** and sign in. Next time, just run `docker start bloodbank-mysql` and `npm start`.

> Prefer a locally installed MySQL instead of Docker? Run `database/schema.sql` in MySQL Workbench, set `DB_PORT=3306` and your MySQL root password in `.env`, then continue from step 5.

## 🔑 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@bloodlink.in | Admin@123 |
| Donor | donor@bloodlink.in | Donor@123 |
| Hospital | hospital@bloodlink.in | Hospital@123 |

> These are local demo accounts created by the seed script. Change or remove them before any real deployment.

## 🗄️ Database Schema

| Table | Purpose |
|---|---|
| `users` | Login accounts with role ENUM (`admin` / `donor` / `hospital`) |
| `donors` | Donor profiles — blood group, age, contact, city, last donation date (indexed by blood group and city) |
| `blood_inventory` | One row per blood group with a `CHECK (units >= 0)` constraint |
| `blood_requests` | Patient requests with urgency and status (`Pending` / `Approved` / `Rejected`) |
| `appointments` | Donation appointments linked to donors via foreign key |

Full schema: [`database/schema.sql`](database/schema.sql) · Design notes: [`docs/DATABASE.md`](docs/DATABASE.md)

## 🔌 API Overview

Base URL: `http://localhost:5000/api` — protected routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a user |
| POST | `/auth/login` | Public | Login, returns JWT |
| GET | `/dashboard` | Any | Totals, inventory, low-stock groups |
| GET | `/donors?bloodGroup=O+&search=mysuru` | Any | Search / filter donors |
| POST | `/donors` | Admin, Donor | Register a donor |
| DELETE | `/donors/:id` | Admin | Delete a donor |
| GET | `/inventory` | Any | Units per blood group |
| PATCH | `/inventory/:bloodGroup` | Admin | Add / remove units |
| GET | `/requests?status=Pending` | Any | List blood requests |
| POST | `/requests` | Admin, Hospital | Create a blood request |
| PATCH | `/requests/:id/approve` | Admin, Hospital | Approve + deduct stock (transaction) |
| PATCH | `/requests/:id/reject` | Admin, Hospital | Reject a request |
| GET | `/appointments` | Any | List appointments |
| POST | `/appointments` | Any | Book an appointment |
| PATCH | `/appointments/:id/complete` | Admin, Hospital | Complete donation (+1 unit) |
| PATCH | `/appointments/:id/cancel` | Any | Cancel an appointment |

Full reference: [`docs/API.md`](docs/API.md)

## 📁 Project Structure

```text
blood-bank-management-system/
├── demo.html                  # Standalone interactive demo (browser storage)
├── public/index.html          # Dashboard UI served by Express (MySQL mode)
├── database/schema.sql        # MySQL schema + inventory seed
├── docs/
│   ├── API.md                 # API documentation
│   └── DATABASE.md            # Schema design notes
├── scripts/seed.js            # Demo users + sample data
├── RUN_COMMANDS.txt           # Step-by-step run sequence
└── src/
    ├── config/db.js           # MySQL connection pool
    ├── models/                # SQL queries (user, donor, inventory, request, appointment)
    ├── controllers/           # Request handling and validation
    ├── routes/                # API endpoints with role checks
    ├── middleware/            # JWT auth, role authorisation, error handling
    ├── utils/                 # Async handler helper
    ├── app.js                 # Express app setup
    └── server.js              # Entry point
```

## 💡 Key Engineering Decisions

- **Transactional stock deduction** — approving a request runs inside a MySQL transaction with `SELECT ... FOR UPDATE`, so two simultaneous approvals cannot over-draw the same blood stock.
- **Role-based access control** — JWT payload carries the user's role; route middleware (`authorize('admin')`, etc.) enforces permissions server-side, not just in the UI.
- **Data integrity in the schema** — ENUM blood groups and roles, `CHECK` constraints on units and donor age, foreign keys between users, donors, requests and appointments.
- **Connection pooling** — a MySQL pool (`mysql2`) reuses connections instead of opening a new one per query.
- **Graceful demo fallback** — the same UI works against the real API or standalone in the browser, which makes the project easy to demo anywhere.

## 🔮 Future Improvements

- Email/SMS alerts to eligible donors when a critical request is raised
- Blood unit expiry tracking (FIFO issue of oldest units first)
- Donor medical-report upload and verification workflow
- Admin analytics: monthly donations vs. requests, camp-wise reports
- Deployment with a hosted MySQL instance and CI checks

## 👨‍💻 Author

**Prajwal Mallya** — Final-year B.E. Information Science Engineering student at The National Institute of Engineering, Mysuru.

- GitHub: [github.com/prajwal-mallya](https://github.com/prajwal-mallya)
- Portfolio: [prajwal-portfolio-chi.vercel.app](https://prajwal-portfolio-chi.vercel.app)

---

⭐ If you found this project useful, consider giving it a star!
