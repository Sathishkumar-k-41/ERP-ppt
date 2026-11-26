# PPT ERP Frontend

Professional React frontend starter for a manufacturing operations ERP.

## Modules included
- Login UI with role selector (frontend demo only)
- Role-filtered navigation for Admin, Manager, Drawing, Accounts, Quality Engineer, Store Manager, Employee, Laser Operator, Bending Operator and Driver
- Overview dashboard
- Employee directory
- Attendance and overtime view
- Material inventory
- Employee-wise material issue/usage register
- Production tracking
- Quality control
- Drawing register
- Dispatch and delivery
- Accounts overview (operational finance only; no salary payment processing)
- Management reports

## Requirements
- Node.js 20.19+ or 22.12+ (Node.js 24 is suitable)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Production build
```bash
npm run build
npm run preview
```

## Important implementation notes
- This is a frontend prototype using sample data. It is not connected to MongoDB or a real authentication API.
- The login form currently accepts any non-empty email and password so the UI can be reviewed. Do not use it for real company accounts.
- Frontend route guards and role-filtered navigation are usability controls only. The Express backend must independently verify JWTs and enforce permissions on every protected API.
- Fingerprint attendance requires the biometric device make/model and its supported SDK, API, database export or local attendance connector. Browser UI alone cannot read a fingerprint device.
- Attendance/overtime rules (shift, grace period, breaks, rounding and overtime approval) must be confirmed by management before production calculations.
- Material consumption must be reconciled against material issue, returns, scrap/wastage, work order and cover/product output.
- No employee salary payment processing is included. Accounts module is for operational invoices, receipts and expenses.
