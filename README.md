# 🩸 BloodLink — Blood Bank Management System

A role-based Blood Bank Management System built with **Node.js, Express.js and MySQL**, with an interactive red dashboard UI (donor registration, live blood inventory, hospital requests and donation appointments).

## Features
- **Donor registration & search** — filter by blood group, search by name/city/phone, 90-day eligibility check
- **Blood inventory tracking** — units for all 8 blood groups, low-stock alerts, admin add/remove units
- **Role-based authentication** — Admin, Donor and Hospital Staff (JWT + bcrypt password hashing)
- **Blood requests** — hospitals raise requests; approval deducts stock automatically inside a MySQL transaction and is blocked when stock is insufficient
- **Donation appointments** — book, complete (+1 unit to inventory) or cancel
- **MVC architecture** — models / controllers / routes / middleware, parameterised SQL queries

## How data storage works
The UI auto-detects its mode. Opened from **http://localhost:5000** (Express), it logs in through the JWT API and every action — donor registration, inventory changes, request approval, appointments — is saved in **MySQL**. Opened as a standalone file (`demo.html`), it falls back to demo mode and saves in the browser's localStorage. The login screen shows which mode is active.

## Quick demo (no setup)
Open **`demo.html`** in any browser. Login with a demo role (credentials are pre-filled):
| Role | Email | Password |
|---|---|---|
| Admin | admin@bloodlink.in | Admin@123 |
| Donor | donor@bloodlink.in | Donor@123 |
| Hospital | hospital@bloodlink.in | Hospital@123 |

Try: register a donor → raise a blood request → approve it and watch inventory drop → complete an appointment and watch stock rise.

## Run the full project
1. Install Node.js and MySQL.
2. Create the database: run `database/schema.sql` in MySQL Workbench (or `mysql -u root -p < database/schema.sql`).
3. Copy `.env.example` to `.env` and fill in your MySQL password + a JWT secret.
4. `npm install`
5. `npm run seed`  (creates demo users + sample data)
6. `npm start`  → open http://localhost:5000

## Project structure
```
blood-bank-management-system/
├── demo.html                  # standalone interactive demo
├── public/index.html          # UI served by Express
├── database/schema.sql        # MySQL schema + inventory seed
├── docs/API.md, DATABASE.md   # technical documentation
├── scripts/seed.js            # demo users & sample data
└── src/
    ├── config/db.js           # MySQL connection pool
    ├── models/                # SQL queries (donor, inventory, request, ...)
    ├── controllers/           # request handling & validation
    ├── routes/                # API endpoints + role checks
    ├── middleware/            # JWT auth, role authorisation, errors
    ├── app.js                 # Express app
    └── server.js              # entry point
```

## API & database docs
See `docs/API.md` for endpoints and `docs/DATABASE.md` for the schema design.

Built by Prajwal Mallya.
