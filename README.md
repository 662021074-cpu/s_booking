# 🎵 Studio Booking System

ระบบจองสตูดิโอออนไลน์ พัฒนาด้วย Next.js ตามโจทย์วิชา Advanced Web  
รองรับผู้ใช้งาน 2 ประเภท (User / Admin) พร้อมระบบ Authentication และ Role-based Access Control (RBAC)

---

## 📌 Project Overview

ระบบนี้อนุญาตให้ผู้ใช้ทำการจองห้องสตูดิโอผ่านเว็บแอปพลิเคชัน  
โดยมีการจัดการสิทธิ์ดังนี้:

- 👤 User: จัดการ booking ของตนเองเท่านั้น
- 👑 Admin: จัดการ booking ทั้งหมดในระบบ

ระบบถูกออกแบบตามแนวคิด MVC, CRUD, Authentication และ RBAC

---

## 🏗 Tech Stack

- Next.js (App Router)
- NextAuth (Credentials Provider)
- Prisma ORM
- PostgreSQL (Supabase)
- Tailwind CSS

---

## 👥 Roles & Permissions

### User
- Create booking
- View booking ของตนเอง
- Edit booking ของตนเอง
- Delete booking ของตนเอง
- ไม่สามารถเข้าหน้า /admin

### Admin
- View booking ทั้งหมด
- Edit booking ทั้งหมด
- Delete booking ทั้งหมด
- เข้าหน้า /admin ได้

---

## 🗄 Database Structure

ใช้ PostgreSQL (Supabase) + Prisma ORM

### User
- id
- email
- password (hashed ด้วย bcrypt)
- role (admin / user)
- createdAt

### Room
- id
- name
- description
- price

### Booking
- id
- userId (FK → User)
- roomId (FK → Room)
- date
- time
- price
- slipUrl
- createdAt

---

## 🔌 API Endpoints

### Authentication
- POST /api/auth/[...nextauth]

### Booking
- GET /api/bookings
- POST /api/bookings
- GET /api/bookings/[id]
- PATCH /api/bookings/[id]
- DELETE /api/bookings/[id]

---

## 🔐 Authentication & RBAC

- ใช้ NextAuth (Credentials)
- ตรวจสอบสิทธิ์ที่ Backend
- กรณีไม่ Login → 401 Unauthorized
- กรณีไม่มีสิทธิ์ → 403 Forbidden
- มี Ownership Check ก่อน Update/Delete

---

## 🧠 System Architecture (MVC)

- Model → Prisma Models (User, Room, Booking)
- View → Next.js Pages (Dashboard, Detail, Admin)
- Controller → API Routes (/api/*)

---

# 🚀 How to Run Project (Complete Setup)

## 1️⃣ Clone Repository

```bash
git clone https://github.com/662021074-cpu/s_booking