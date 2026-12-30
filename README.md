# 🏥 Sunrise Clinic — Appointment Booking System

A full-stack **MERN (MongoDB, Express, React, Node.js)** web application for booking clinic appointments online, with a password-protected admin dashboard.

**Live Demo:** https://sunrise-clinic-coral.vercel.app  
**Admin Page:** https://sunrise-clinic-coral.vercel.app/admin  
**Backend API:** https://sunrise-clinic-api.vercel.app

---

## ✨ Features

### Patient Side
- 🌅 Animated sunrise preloader
- 📝 Appointment form with Name, Phone, Date, Department and Message
- ✅ Validation on both frontend (React) and backend (Express)
- 📅 Past dates are disabled
- 🎨 Glassmorphic navbar, 3D tilt cards and smooth animations
- 🔄 Loading and success states

### Admin Dashboard (`/admin`)
- 🔐 Password protected, verified on the backend
- 🔓 Unlock animation after successful login
- 📊 Total, Pending, Completed and Today's Visits cards
- 🔍 Search by name or phone
- 🗂️ Filter by All, Pending or Done
- ✔️ Mark appointments as done
- 📱 Table view on desktop, card view on mobile

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | React + Vite                      |
| Styling     | Tailwind CSS                      |
| Backend     | Node.js + Express.js              |
| Database    | MongoDB Atlas (via Mongoose)      |
| HTTP Client | Axios (form), Fetch API (admin)   |

---

## 📁 Project Structure

```
clinic-appointment-system/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # Navbar, Preloader, AdminLoader
│   │   ├── pages/        # Appointment, Admin
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
└── README.md
```

---

## ⚙️ Setup

**Requirements:** Node.js 20.19+ or 22.12+, and a MongoDB Atlas (or local MongoDB) database.

### 1. Clone

```bash
git clone https://github.com/ananyasarkar93849-arch/clinic-appointment-system.git
cd clinic-appointment-system
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/sunrise_clinic
ADMIN_KEY=<your-admin-password>
```

```bash
node server.js
```

Runs on `http://localhost:5000`.

> **MongoDB Atlas:** add your IP (or `0.0.0.0/0`) under **Network Access**, otherwise the database will not connect.

### 3. Frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. For deployment, set `VITE_API_URL` to the deployed backend URL.

---

## 🔌 API Endpoints

| Method | Endpoint                     | Description          | Auth |
|--------|------------------------------|----------------------|------|
| POST   | `/api/appointments`          | Book an appointment  | No   |
| GET    | `/api/appointments`          | List all             | Yes  |
| PATCH  | `/api/appointments/:id/done` | Mark as done         | Yes  |

Protected routes require the `x-admin-key` header.

---

## 🤖 AI Tools and Templates Used

- **Claude (Anthropic):** backend validation, admin dashboard code, loading animations, routing setup, deployment config, debugging, code explanations and this README
- **Template:** Vite React starter
