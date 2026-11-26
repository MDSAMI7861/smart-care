# SmartCare – Emergency Management System

> **Modern Healthcare Web Application**  
> *A unified, professional emergency management platform for patient registration, live queue monitoring, clinical records management, and real-time operational analytics.*

---

## 🏥 Overview

**SmartCare – Emergency Management System** is a modern, responsive web application designed for hospital emergency departments and urgent care centers. It provides a single, unified interface for healthcare staff to rapidly intake arriving patients, organize and prioritize the live emergency queue, track patient status transitions from waiting to discharge, and review real-time department analytics.

### ⚠️ Educational Prototype Disclaimer
*SmartCare is an educational simulation and web development management prototype. It does not diagnose medical conditions or substitute for certified clinical judgment. Emergency medical decisions must be made by qualified healthcare professionals.*

---

## 🎨 Design & Aesthetic

- **Color Palette**:
  - Background: Warm Off-White / Ivory (`#FAF8F3`)
  - Cards: Crisp White (`#FFFFFF`) with subtle soft shadows
  - Primary Accent: Soft Healthcare Teal (`#3A9D91`)
  - Secondary Accent: Soothing Sage Green (`#A8C7B5`)
  - Headings: Deep Warm Navy (`#263B46`)
  - Text: Soft Charcoal (`#59666A`)
  - Borders: Light Beige (`#EAE6DE`)
  - Urgency Tiers: Soft Red (Critical), Soft Peach (High), Pale Yellow (Moderate), and Mint Green (Low).
- **Typography**: Clean, readable Plus Jakarta Sans with clear hierarchy.
- **Unified Interface**: One cohesive console for all staff members without confusing fragmented portals.

---

## 🚀 Key Features

### 1. Emergency Dashboard
- Top-level operational indicators:
  - Total registered patients
  - Emergency patients (Critical & High urgency count)
  - Patients currently waiting
  - Completed & discharged cases
  - Available emergency beds
- Interactive charts:
  - Waiting queue urgency mix (Donut Chart)
  - Patient flow pipeline (Bar Chart)
- Highest-urgency waiting patient card with one-click direct admission to treatment.
- Live hospital activity feed with recent timestamps.

### 2. Patient Registration
- Streamlined emergency intake form capturing:
  - Patient Full Name (required)
  - Age & Gender (required)
  - Verified Contact Phone Number (required)
  - Urgency Level selection (Critical, High, Moderate, Low)
  - Presenting symptoms (multi-select chip toggles + chief complaint description)
  - Optional vital signs (Heart rate, SpO₂, Blood pressure, Temperature)
- Field-level validation with immediate inline feedback.
- Instant success notification toast with patient ID, urgency badge, and quick-action navigation.
- Persistent data storage using browser LocalStorage.

### 3. Live Emergency Queue
- Clear, organized queue of active patients prioritized by clinical urgency and arrival time.
- Displays patient information, contact number, chief complaint, elapsed waiting time, and status.
- One-click status transitions:
  - **Admit to Treatment**: moves patient from *Waiting* into an emergency cubicle.
  - **Discharge**: marks patient *Completed*.
- Real-time search by patient name, ID, or phone number.
- Multi-criteria filtering by Urgency tier and Status.
- Full patient details modal.

### 4. Patient Records
- Complete searchable database of all registered patients.
- Search by name, ID, or phone number.
- Filter records by status (Waiting, Under Treatment, Completed) and urgency.
- View comprehensive profile modal with recorded vitals and care timeline.
- Delete records with confirmation.
- Export all records to CSV.
- Printable Emergency Intake Card.

### 5. Hospital Analytics
- Visual statistics calculated directly from stored patient data:
  - Case status distribution (Donut chart).
  - Patient urgency breakdown (Bar chart).
  - Patient registration trends over time (Area chart).
  - Key operational performance indicators (Completion rate, critical response window).
- Timeframe filters: All Records, Active Today, This Week.

### 6. Activity History & Audit Trail
- Transparent chronological log of all registrations, status transitions, and patient discharges.
- Patient lifecycle timeline tracker.

---

## 🛠️ Technology Stack

- **React 18**: Component-based user interface.
- **Vite 6**: Fast modern frontend build tool.
- **Tailwind CSS**: Custom warm-light healthcare design system.
- **Recharts**: Responsive SVG data visualizations.
- **Lucide React**: Clean, modern iconography.
- **LocalStorage API**: Persistent client-side data management.

---

## 📦 Getting Started

```bash
# Clone or navigate to the project directory
cd "c:\smart care"

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

Visit **http://localhost:3000** in your browser to explore the platform.

### Building for Production
```bash
npm run build
npm run preview
```
