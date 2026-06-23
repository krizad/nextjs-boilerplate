# 🎨 Admin Banking Dashboard Mockup (Demo Project)

> เอกสารนี้รวบรวมและปรับปรุง Prompt จาก `stitch_prompts_banking_app.md` ให้เป็นรูปแบบแอปพลิเคชันสำหรับ Admin เพื่อใช้เป็นหน้าจอ Demo อย่างง่าย **โดยไม่ต้องมีระบบ Login** สามารถเข้าสู่หน้า Dashboard ได้ทันที

---

## 📋 สารบัญ

1. [Design System Setup](#-1-design-system-setup)
2. [Admin Dashboard (หน้าหลัก)](#-2-admin-dashboard-หน้าหลัก)
3. [Account List (จัดการบัญชีผู้ใช้)](#-3-account-list-จัดการบัญชีผู้ใช้)
4. [Account Detail (รายละเอียดบัญชี)](#-4-account-detail-รายละเอียดบัญชี)
5. [Forms & Actions (ฟอร์มและโมดอลสำหรับ Admin)](#-5-forms--actions-ฟอร์มและโมดอลสำหรับ-admin)
6. [Global Transaction History (ประวัติธุรกรรมรวม)](#-6-global-transaction-history-ประวัติธุรกรรมรวม)

---

## 🎨 1. Design System Setup

> ใช้ prompt นี้เพื่อตั้งค่า Design System ก่อนให้เป็นตีม Admin

```text
Create a premium FinTech design system for an admin banking web application called "KBank Admin".

Theme requirements:
- Color mode: DARK with deep navy (#0A1628) as primary background
- Primary color: Vibrant emerald green (#00D09C) for CTAs and success states
- Secondary: Electric blue (#3B82F6) for informational elements
- Accent: Warm amber (#F59E0B) for warnings
- Error: Coral red (#EF4444)

Typography:
- Headline font: Inter — clean, modern, highly readable
- Body font: Inter — consistent with headlines
- Monospace for numbers/amounts: use tabular figures

Shape:
- Roundness: ROUND_TWELVE for cards and containers
- Buttons: ROUND_FULL for pill-shaped CTAs

Overall feel: Premium fintech admin portal.
Glass-morphism cards with subtle backdrop blur.
Smooth micro-animations on hover and transitions.
Dark mode focused with high contrast for accessibility.
```

---

## 📊 2. Admin Dashboard (หน้าหลัก)

> หน้าแรกของระบบ เข้าถึงได้ทันทีโดยไม่ต้อง Login

```text
Design a banking admin dashboard home screen for "KBank Admin" web application (desktop).
**No login required.**

Top navigation bar:
- Left: App logo + "KBank Admin" text
- Center: Navigation links — แดชบอร์ด (Dashboard), จัดการบัญชีผู้ใช้ (Accounts), ตรวจสอบธุรกรรม (Transactions)
- Right: Notification bell icon with badge count, Admin user avatar

Main content area:

1. Summary Cards Row (3 cards):
   - Total System Balance: ฿125,750,000.00 — large green text, up arrow +5.2% this month
   - Total Active Accounts: 1,532 accounts — with small pie chart (800 SAVING, 732 CURRENT)
   - Today's System Transactions: 452 transactions — with mini sparkline chart

2. Quick Actions Section (Admin actions):
   - 4 action buttons in a row with icons:
     - เปิดบัญชีให้ลูกค้า (Open Account) — plus icon, green
     - ทำรายการฝากเงิน (Deposit) — arrow-down icon, blue
     - ทำรายการถอนเงิน (Withdraw) — arrow-up icon, amber
     - ปิดบัญชีลูกค้า (Close Account) — X icon, red

3. Recent Global Transactions Table:
   - Column headers: วันที่, เลขอ้างอิง, เลขบัญชี, ประเภท, จำนวนเงิน
   - Show 5 sample rows with alternating subtle background
   - DEPOSIT rows show green amount text with + prefix
   - WITHDRAW rows show red amount text with - prefix
   - "ดูทั้งหมด" (View All) link at bottom

Design: Dark mode, glassmorphism cards, subtle shadows,
smooth hover effects on interactive elements, Thai language labels
```

---

## 📋 3. Account List (จัดการบัญชีผู้ใช้)

```text
Design an account list page for "KBank Admin" web application (desktop).

Page header:
- Title: "บัญชีทั้งหมดในระบบ" (All System Accounts)
- Subtitle showing total count: "พบ 1,532 บัญชี"
- "เปิดบัญชีใหม่" (Open New Account) primary button — top right

Filter/Search bar:
- Search input: ค้นหาด้วยเลขบัญชีหรือชื่อ (Search by account number or name)
- Filter chips: ทั้งหมด (All), ออมทรัพย์ (SAVING), กระแสรายวัน (CURRENT)
- Status filter: Active / Closed toggle

Account table with these columns:
- เลขบัญชี (Account Number) — e.g., "0000000001" in monospace font
- ชื่อเจ้าของ (Owner Name) — e.g., "Somchai Jaidee"
- ประเภท (Type) — badge: green for SAVING, blue for CURRENT
- ยอดคงเหลือ (Balance) — right-aligned, formatted: ฿5,000.00
- สถานะ (Status) — badge: green dot for ACTIVE, red dot for CLOSED
- การดำเนินการโดย Admin (Admin Actions) — icon buttons: view detail, deposit, withdraw, close account

Pagination bar at bottom:
- Showing "แสดง 1-10 จาก 1,532 รายการ"
- Page navigation: Previous, 1, 2, 3, Next
- Items per page dropdown: 10, 25, 50, 100

Design: Dark mode, clean data table with hover row highlight,
glassmorphism container, responsive layout, Thai labels
```

---

## 🏦 4. Account Detail (รายละเอียดบัญชี)

```text
Design an account detail page from the admin perspective for "KBank Admin" web application (desktop).

Breadcrumb: แดชบอร์ด > บัญชี > 0000000001

Account Info Hero Card (top):
- Large glassmorphism card with gradient border (green for ACTIVE, red for CLOSED)
- Account number: "0000000001" — large monospace text
- Owner name: "Somchai Jaidee" — below account number
- Account type badge: "ออมทรัพย์ (SAVING)" — green pill badge
- Status badge: "ใช้งาน (ACTIVE)" — green dot indicator
- Balance display: "฿5,000.00" — extra large, bold, green glow text
- Created date: "สร้างเมื่อ 04 มิ.ย. 2569"

Admin Action buttons row (below hero card):
- ฝากเงิน (Deposit) — green gradient button with arrow-down icon
- ถอนเงิน (Withdraw) — blue outline button with arrow-up icon
- ปิดบัญชี (Close Account) — red outline button with X icon
- (Close Account button should be disabled if status is CLOSED)

Recent Transactions Section:
- Section title: "ธุรกรรมล่าสุดของบัญชีนี้" (Recent Transactions for this Account)
- Timeline-style list showing last 5 transactions:
   - Each item shows: transaction_ref, type icon (↓ deposit / ↑ withdraw),
     amount (green for deposit / red for withdraw),
     balance_after, description, timestamp
- "ดูประวัติทั้งหมด" (View Full History) button at bottom

Balance Trend Chart:
- Small area chart showing balance over last 30 days
- Green gradient fill under the line
- Hover tooltip showing exact balance at each point

Design: Dark mode, premium feel, glassmorphism,
smooth animations, Thai language UI
```

---

## 📝 5. Forms & Actions (ฟอร์มและโมดอลสำหรับ Admin)

> ปรับปรุงฟอร์มให้เป็นการใช้งานในมุมมองของพนักงาน (Admin) ที่ทำให้ลูกค้า

### 5.1 Open Account Form (เปิดบัญชีให้ลูกค้า)

```text
Design an account opening form page for "KBank Admin" banking web application (desktop).
**Admin perspective** - Admin fills this for a customer.

Page title: "เปิดบัญชีใหม่ให้ลูกค้า" (Open New Account for Customer)
Subtitle: "กรอกข้อมูลด้านล่างเพื่อเปิดบัญชีธนาคาร"

Form layout (centered card, max-width 640px):

Form fields:
- ชื่อ-นามสกุล (Full Name)*
- เลขบัตรประชาชน (Citizen ID)*
- เบอร์โทรศัพท์ (Phone Number)*
- ประเภทบัญชี (Account Type)* — Selectable cards (SAVING / CURRENT)
- ยอดเงินเริ่มต้น (Initial Balance) — Number input

Form actions:
- "ย้อนกลับ" (Back)
- "ยืนยันการเปิดบัญชี" (Confirm Open Account) — green gradient button

Design: Dark mode, glassmorphism form card, smooth transitions, Thai labels
```

### 5.2 Deposit Flow Modal (ทำรายการฝากเงิน)

```text
Design a deposit money screen for "KBank Admin" web application (desktop).
Layout: Modal dialog overlay

Modal header: "ทำรายการฝากเงิน" (Deposit Money) with green down-arrow icon
Account info bar:
- เลขบัญชี: 0000000001
- ชื่อเจ้าของ: Somchai Jaidee
- ยอดคงเหลือปัจจุบัน: ฿5,000.00

Form fields:
- จำนวนเงิน (Amount)*
- รายละเอียด (Description)

Preview section: ยอดก่อนฝาก, จำนวนฝาก, ยอดหลังฝาก

Action buttons:
- "ยกเลิก" (Cancel)
- "ยืนยันฝากเงิน" (Confirm Deposit)

Design: Dark mode, glassmorphism modal, Thai language
```

### 5.3 Withdraw Flow Modal (ทำรายการถอนเงิน)

```text
Design a withdraw money screen for "KBank Admin" web application (desktop).
Layout: Modal dialog overlay

Modal header: "ทำรายการถอนเงิน" (Withdraw Money) with amber up-arrow icon
Account info bar:
- เลขบัญชี: 0000000001
- ชื่อเจ้าของ: Somchai Jaidee
- ยอดคงเหลือปัจจุบัน: ฿5,000.00

Form fields:
- จำนวนเงิน (Amount)*
- รายละเอียด (Description)

Preview section: ยอดก่อนถอน, จำนวนถอน, ยอดหลังถอน

Action buttons:
- "ยกเลิก" (Cancel)
- "ยืนยันถอนเงิน" (Confirm Withdrawal)

Design: Dark mode, amber/orange accent theme, glassmorphism, Thai language
```

### 5.4 Close Account Modal (ปิดบัญชีลูกค้า)

```text
Design a close account confirmation dialog for "KBank Admin" web app (desktop).
Layout: Modal overlay

Warning header: Large amber/red warning triangle icon at top center
Title: "ปิดบัญชีลูกค้า" (Close Customer Account) — in red text

Account summary box: Account number, Name, Balance, Status

Warning messages:
- ⚠️ "การปิดบัญชีไม่สามารถย้อนกลับได้"
- 🚨 "กรุณาถอนเงินคงเหลือก่อนปิดบัญชี" (if balance > 0)

Confirmation input: "พิมพ์เลขบัญชีเพื่อยืนยัน"

Action buttons:
- "ยกเลิก" (Cancel)
- "ยืนยันการปิดบัญชี" (Confirm Close) — red button

Design: Dark mode, serious warning tone, red/amber accents
```

---

## 📜 6. Global Transaction History (ประวัติธุรกรรมรวม)

```text
Design a global transaction history page for "KBank Admin" web application (desktop).

Page header:
- Title: "ตรวจสอบธุรกรรมทั้งหมดในระบบ" (All System Transactions)

Filter toolbar:
- Date range picker
- Transaction type filter
- Search by transaction_ref or account number

Transaction table:
- Columns: วันที่/เวลา, เลขอ้างอิง, เลขบัญชี, ประเภท, จำนวนเงิน, ยอดก่อน, ยอดหลัง, รายละเอียด
- Table features: Sortable columns, Hover highlight

Pagination: First/Prev/Next/Last and Items per page selector

Design: Dark mode, data-dense but clean layout
```
