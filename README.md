# MediCare Clinic — Appointment Dashboard

A single-page hospital appointment dashboard built with **React 19 + Vite** and plain CSS. Everything is managed with React state — no backend, no API, no database. Refreshing the page resets the data.

## Run it

```bash
npm install
npm run dev
```

## Features

- Sticky header with brand and a Crash Test button (Error Boundary demo)
- Four dynamically calculated stat cards (doctors, appointments, pending, completed)
- Doctor panel with name search, department filter chips, availability badges and selectable cards
- Appointment booking form with controlled inputs, inline validation, and an uncontrolled report-file input read with `useRef`
- Appointments table with status filter chips, per-row status dropdown and delete (with confirm)
- Success banner after booking that auto-hides
- Class-based `ErrorBoundary` with a `FallbackUI` and reload action
- Responsive: 4/2/1-column stat grid; the main grid collapses at 1024px; the table stacks into cards below 640px

## React concepts demonstrated

Components, props, children, reusable UI (`Button`, `Card`, `Badge`, `EmptyState`, `StatCard`), conditional rendering (`if`, ternary, `&&`, `switch` in `Badge`, IIFE in `AppointmentRow`), `.map()` rendering, controlled + uncontrolled components, `useRef`, lifting state up (all appointment state lives in `App`), prop drilling (doctor selection flows App → DoctorPanel → DoctorList → DoctorCard), event handling, form submit, and reusable helpers (`validators.js`, `format.js`, `logger.js`).

## Structure

```
src/
  components/
    layout/    Header, PageContainer
    ui/        Button, Card, Badge, EmptyState
    stats/     StatGrid, StatCard
    doctors/   DoctorPanel, DoctorFilter, DoctorList, DoctorCard
    appointments/ AppointmentForm, AppointmentList, AppointmentRow
    error/     ErrorBoundary, FallbackUI, CrashTest
  data/        doctors.js, appointments.js
  utils/       validators.js, format.js, logger.js
  App.jsx  main.jsx  index.css
```
# Clinic-Appointment-Dashboard
