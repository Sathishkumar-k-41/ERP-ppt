export const roles = [
  "Admin", "Manager", "Drawing", "Accounts", "Quality Engineer",
  "Store Manager", "Employee", "Laser Operator", "Bending Operator", "Driver"
];

export const navItems = [
  { label: "Overview", icon: "LayoutDashboard", path: "/", roles: ["Admin","Manager","Drawing","Accounts","Quality Engineer","Store Manager","Employee","Laser Operator","Bending Operator","Driver"] },
  { label: "Employees", icon: "Users", path: "/employees", roles: ["Admin","Manager"] },
  { label: "Attendance & Overtime", icon: "Clock3", path: "/attendance", roles: ["Admin","Manager","Employee"] },
  { label: "Material Inventory", icon: "Boxes", path: "/inventory", roles: ["Admin","Manager","Store Manager"] },
  { label: "Material Usage", icon: "ClipboardList", path: "/material-usage", roles: ["Admin","Manager","Store Manager","Employee","Laser Operator","Bending Operator"] },
  { label: "Production", icon: "Factory", path: "/production", roles: ["Admin","Manager","Drawing","Laser Operator","Bending Operator","Quality Engineer"] },
  { label: "Quality Control", icon: "ShieldCheck", path: "/quality", roles: ["Admin","Manager","Quality Engineer"] },
  { label: "Drawing Register", icon: "FileImage", path: "/drawings", roles: ["Admin","Manager","Drawing","Laser Operator","Bending Operator"] },
  { label: "Dispatch", icon: "Truck", path: "/dispatch", roles: ["Admin","Manager","Driver"] },
  { label: "Accounts Overview", icon: "ReceiptText", path: "/accounts", roles: ["Admin","Manager","Accounts"] },
  { label: "Reports", icon: "ChartNoAxesCombined", path: "/reports", roles: ["Admin","Manager","Accounts","Store Manager","Quality Engineer"] }
];

export const employees = [
  { id: "EMP-1001", name: "Arun Kumar", department: "Laser", role: "Laser Operator", status: "Present", shift: "General" },
  { id: "EMP-1002", name: "Prakash M", department: "Bending", role: "Bending Operator", status: "Present", shift: "General" },
  { id: "EMP-1003", name: "Suresh R", department: "Store", role: "Store Manager", status: "Present", shift: "General" },
  { id: "EMP-1004", name: "Vignesh K", department: "Quality", role: "Quality Engineer", status: "Late", shift: "General" },
  { id: "EMP-1005", name: "Karthik S", department: "Dispatch", role: "Driver", status: "Present", shift: "General" },
  { id: "EMP-1006", name: "Mohan P", department: "Production", role: "Employee", status: "Absent", shift: "General" }
];

export const stockItems = [
  { code: "RM-001", name: "Rhino Steel Sheet", grade: "CRCA", thickness: "1.5 mm", unit: "Sheets", available: 240, minimum: 50 },
  { code: "RM-002", name: "Stainless Steel Sheet", grade: "SS 304", thickness: "2 mm", unit: "Sheets", available: 86, minimum: 30 },
  { code: "RM-003", name: "MS Flat", grade: "Mild Steel", thickness: "40 x 6 mm", unit: "Kg", available: 420, minimum: 100 },
  { code: "RM-004", name: "Fasteners Set", grade: "Industrial", thickness: "M8", unit: "Sets", available: 28, minimum: 40 }
];

export const materialIssues = [
  { id: "ISS-2401", employee: "Arun Kumar", material: "Rhino Steel Sheet", quantity: 8, unit: "Sheets", cover: "X-Axis Telescopic Cover", date: "2026-11-25", returned: 1 },
  { id: "ISS-2402", employee: "Prakash M", material: "MS Flat", quantity: 25, unit: "Kg", cover: "VMC Way Cover", date: "2026-11-25", returned: 0 },
  { id: "ISS-2403", employee: "Arun Kumar", material: "Stainless Steel Sheet", quantity: 3, unit: "Sheets", cover: "Y-Axis Cover", date: "2026-11-26", returned: 0 }
];

export const productionJobs = [
  { id: "JOB-501", product: "HMC Telescopic Cover", axis: "X-Axis", target: 20, completed: 14, stage: "Laser Cutting", priority: "High" },
  { id: "JOB-502", product: "VMC Way Cover", axis: "Y-Axis", target: 16, completed: 16, stage: "Quality Check", priority: "Normal" },
  { id: "JOB-503", product: "Rhino Steel Cover", axis: "X-Axis", target: 12, completed: 5, stage: "Bending", priority: "Normal" },
  { id: "JOB-504", product: "HMC Telescopic Cover", axis: "Y-Axis", target: 10, completed: 2, stage: "Drawing", priority: "High" }
];

export const attendance = [
  { id: "EMP-1001", name: "Arun Kumar", in: "08:54 AM", out: "06:42 PM", hours: "9h 48m", overtime: "0h 48m", status: "Present" },
  { id: "EMP-1002", name: "Prakash M", in: "09:02 AM", out: "07:10 PM", hours: "10h 08m", overtime: "1h 08m", status: "Present" },
  { id: "EMP-1003", name: "Suresh R", in: "08:48 AM", out: "05:35 PM", hours: "8h 47m", overtime: "0h 00m", status: "Present" },
  { id: "EMP-1004", name: "Vignesh K", in: "09:25 AM", out: "06:00 PM", hours: "8h 35m", overtime: "0h 00m", status: "Late" },
  { id: "EMP-1005", name: "Karthik S", in: "08:58 AM", out: "—", hours: "In progress", overtime: "—", status: "Present" }
];
