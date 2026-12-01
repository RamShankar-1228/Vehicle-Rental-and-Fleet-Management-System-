# 🚗 Vehicle Rental and Fleet Management System

![HTML5](https://img.shields.io/badge/HTML5-Markup-orange?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript&logoColor=black) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white) ![JSON%20Server](https://img.shields.io/badge/JSON%20Server-Local%20API-green)

A web-based **Vehicle Rental and Fleet Management System (VRMS)** built to demonstrate the complete vehicle discovery and rental-request workflow, together with basic fleet administration. Customers can explore vehicles, create an account, sign in and submit booking requests. Administrators can manage vehicle records and review booking requests through the admin modules.

The project includes a multi-page HTML/CSS/JavaScript application backed by a JSON Server development API, plus a separate React + Vite portal demonstrating component-based fleet management.

> 🎯 **Project goal:** Demonstrate an end-to-end rental request experience and essential fleet administration in a local academic project.

---

## 📚 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Run the Main Website](#run-the-main-website)
  - [Run the React Portal](#run-the-react-portal)
- [Application Pages](#application-pages)
- [API and Data Storage](#api-and-data-storage)
- [Customer Workflow](#customer-workflow)
- [Administrator Workflow](#administrator-workflow)
- [Validation and User Experience](#validation-and-user-experience)
- [Demo Limitations and Security](#demo-limitations-and-security)
- [Possible Future Improvements](#possible-future-improvements)
- [Team Contributions](#team-contributions)

---

## 🌟 Overview

The application provides a simple vehicle-rental experience for customers and a basic management interface for administrators.

The main website contains pages for the home screen, vehicle catalogue, vehicle details, customer registration and login, booking, advance booking, payment preview, administrator login, dashboard and fleet management.

The project is intended as an **academic demonstration and learning project**. It illustrates front-end development, JavaScript form handling, browser storage, REST-style API operations and a small React application.

## ✨ Features

### 👤 Customer Side

- Browse the home page and vehicle catalogue.
- Explore cars, bikes and SUVs with vehicle images, descriptions, rates and availability information.
- Search and filter vehicles by keyword, category, type, price range and availability.
- Open vehicle details and carry the selected vehicle into the booking page.
- Register a customer account and sign in.
- Restrict access to booking and advance-booking pages to signed-in customers.
- Return customers to the booking page they originally requested after login.
- Prefill available customer details in the booking form.
- Submit rental booking requests with pickup and return dates.
- Submit advance rental requests.

### 🛠️ Administrator & Fleet Side

- Open the administrator login and dashboard modules.
- View vehicle and booking information through the management interface.
- Add new vehicle records.
- Edit existing vehicle information.
- Delete vehicle records.
- Search fleet records.
- Review booking requests, update their status or delete a request.
- View dashboard counts such as total vehicles, available vehicles, total bookings and pending bookings.

### ⚛️ Additional Module

- A separate React portal demonstrates reusable components, props, state, forms, React Router, Context API and array-based add/delete operations.

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 | Layout, styling and responsive presentation |
| JavaScript (ES6+) | Form validation, page interactions and application logic |
| JSON Server | Local REST API for development data |
| JSON | Initial vehicle, booking and user data |
| Local Storage | Browser-side data and offline fallback |
| Session Storage | Current customer demo session |
| React 18 | Component-based React portal |
| React Router | Navigation in the React portal |
| Vite | React development server and build tool |
| npm | Dependency and script management |

## 📁 Project Structure

```text
Vehicle-Rental-and-Fleet-Management-System/
│
├── index.html                  # Home page
├── vehicles.html               # Vehicle catalogue
├── vehicle-details.html        # Vehicle information and booking links
├── register.html               # Customer registration
├── customer-login.html         # Customer sign-in
├── login.html                  # Additional login page
├── booking.html                # Rental booking form
├── pre-booking.html            # Advance booking request
├── payment.html                # Payment preview page
├── admin-login.html            # Administrator login
├── admin-dashboard.html        # Booking and fleet dashboard
├── fleet-management.html       # Fleet CRUD interface
│
├── css/
│   └── style.css               # Shared website styling
│
├── js/
│   ├── api.js                  # JSON Server API and offline fallback
│   ├── common.js               # Shared helpers, validation and session guard
│   ├── index.js                # Home page interactions
│   ├── catalog.js              # Catalogue-related functionality
│   ├── vehicles.js             # Vehicle search and filters
│   ├── vehicle-details.js      # Vehicle detail and booking navigation
│   ├── register.js             # Customer registration
│   ├── customer-login.js       # Customer sign-in
│   ├── login.js                # Login page functionality
│   ├── booking.js              # Booking form handling
│   ├── pre-booking.js          # Advance booking form handling
│   ├── payment.js              # Payment preview interaction
│   ├── admin-login.js          # Administrator login interaction
│   ├── admin-guard.js          # Administrator page guard
│   ├── admin-dashboard.js      # Dashboard display helpers
│   ├── dashboard-crud.js       # Booking dashboard CRUD operations
│   ├── fleet-management.js     # Fleet module entry point
│   └── fleet-crud.js           # Vehicle CRUD operations
│
├── images/                     # Vehicle and application images
├── db.json                     # JSON Server database
├── package.json                # Main project scripts and dependencies
│
└── react-app/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.jsx            # React application and components
        └── style.css           # React portal styling
```

> The repository also contains project notes and documentation files such as `START-HERE.txt`, `TEAM-CONTRIBUTION-MAP.txt` and `SYLLABUS-COVERAGE.md`.

## 🚀 Getting Started

### 📋 Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- npm (included with Node.js)
- A modern web browser

Check your installation:

```bash
node -v
npm -v
```

### 🌐 Run the Main Website

**1. Open a terminal in the project root folder.**

```bash
cd Vehicle-Rental-and-Fleet-Management-System
```

**2. Install the project dependencies.**

```bash
npm install
```

**3. Start the JSON Server API.**

```bash
npm run api
```

The API will be available at:

```text
http://localhost:3000
```

**4. Open a second terminal in the same project folder and start the website server.**

```bash
npx serve .
```

**5. Open the local URL printed by the `serve` command** in your browser.

Keep both the JSON Server terminal and website server running while using the API-backed features. Do not open the HTML files directly using `file://`; use the local website server.

### ⚛️ Run the React Portal

The React portal is a separate application inside the `react-app` folder.

**1. Open another terminal.**

```bash
cd Vehicle-Rental-and-Fleet-Management-System/react-app
```

**2. Install its dependencies.**

```bash
npm install
```

**3. Start the Vite development server.**

```bash
npm run dev
```

**4. Open the local URL displayed in the terminal** (Vite commonly uses `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🖥️ Application Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Main landing page |
| Vehicle Catalogue | `vehicles.html` | Browse and filter vehicles |
| Vehicle Details | `vehicle-details.html` | View vehicle information and continue to booking |
| Registration | `register.html` | Create a customer demo account |
| Customer Login | `customer-login.html` | Sign in before booking |
| Booking | `booking.html` | Submit a rental booking request |
| Advance Booking | `pre-booking.html` | Save an advance rental request |
| Payment | `payment.html` | Demonstrate the payment interface; no transaction is processed |
| Admin Login | `admin-login.html` | Open the administrator demo flow |
| Admin Dashboard | `admin-dashboard.html` | Review booking and fleet information |
| Fleet Management | `fleet-management.html` | Add, edit, search and delete vehicle records |

## 🔌 API & Data Storage

The main application uses **JSON Server** as a local development API. Its base URL is configured in `js/api.js`:

```text
http://localhost:3000
```

The initial data is stored in `db.json`, which contains three top-level collections:

- `vehicles` — vehicle records, including category, daily/hourly rate, status, image and description.
- `bookings` — rental booking records.
- `users` — API-side user collection.

### 📡 Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/vehicles` | Get all vehicles |
| POST | `/vehicles` | Add a vehicle |
| GET | `/vehicles/:id` | Get a vehicle by ID |
| PATCH | `/vehicles/:id` | Update a vehicle |
| DELETE | `/vehicles/:id` | Delete a vehicle |
| GET | `/bookings` | Get all bookings |
| POST | `/bookings` | Create a booking |
| GET | `/bookings/:id` | Get a booking by ID |
| PATCH | `/bookings/:id` | Update a booking, such as its status |
| DELETE | `/bookings/:id` | Delete a booking |
| GET | `/users` | Get users from the API |
| POST | `/users` | Create a user through the API |

You can test the API in a browser while the JSON Server is running. For example:

```text
http://localhost:3000/vehicles
http://localhost:3000/bookings
http://localhost:3000/users
```

### 💾 Offline Fallback

The shared data layer in `js/api.js` attempts to use the JSON Server API first. If the API request fails, supported vehicle, booking and user operations fall back to browser `localStorage`.

**Important:** API data in `db.json` and fallback data in browser storage are separate stores. Data saved in one store is not automatically synchronized with the other.

Customer registration and the demo customer session use browser storage (`localStorage` and `sessionStorage`) in the current implementation. Advance booking requests are also saved in browser storage.

## 🔄 Customer Workflow

1. Open the website and browse the available vehicle catalogue.
2. Search or filter vehicles and open a vehicle's details.
3. Select the booking option for the required vehicle.
4. If not signed in, the application redirects the customer to the customer login page.
5. New customers can create an account through the registration page and then sign in.
6. After successful sign-in, the customer is returned to the requested booking destination when it is an allowed booking page.
7. The booking form can be prefilled with the signed-in customer's available details.
8. Submit the form to save the booking request.
9. The administrator can review API-backed booking requests in the dashboard.

## 🛡️ Administrator Workflow

1. Open the administrator login page.
2. Continue through the administrator demo login flow.
3. Use the dashboard to review booking records and summary counts.
4. Change a booking's status to `Pending`, `Approved` or `Cancelled`, or delete a booking.
5. Open Fleet Management to search vehicle records.
6. Add a vehicle, edit an existing record or delete a record.

The administrator interface is a project demonstration, not a secure production administration system.

## ✅ Validation & User Experience

The shared JavaScript helpers provide client-side validation and feedback, including:

- Name format checks.
- Ten-digit mobile number validation.
- Email field validation.
- Minimum password length and password confirmation during registration.
- Pickup-date restrictions and return-date checks.
- Customer sign-in checks before opening booking pages.
- Feedback messages for successful actions and validation errors.

These checks improve the demo workflow but do not replace server-side validation.

## ⚠️ Demo Limitations & Security

This project is designed for local academic demonstration. Please keep the following limitations in mind:

- Customer registration currently stores account information in browser `localStorage`; passwords are not securely hashed.
- Customer sign-in and booking-page protection are implemented in client-side JavaScript and browser session storage.
- JSON Server is a development data service, not a production database or identity provider.
- The API does not implement production-grade authentication or authorization for customer booking records.
- The administrator login flow is a demo and must not be treated as secure access control.
- The payment page is a UI demonstration only. **No real payment is processed. Do not enter real card, banking or payment credentials.**
- Browser-storage fallback data is local to that browser and is not automatically synchronized with the JSON Server database.
- The React portal currently uses its own in-memory sample data and is separate from the main website's JSON Server data.

Before deploying publicly, add server-side authentication, password hashing, secure session cookies or signed tokens, role-based authorization, server-side input validation, rate limiting, HTTPS and a production database. Integrate a trusted payment provider only if real payments are required.

## 🔮 Possible Future Improvements

- Implement secure backend registration, login and role-based access control.
- Connect the React portal to the same backend API.
- Add booking availability checks to prevent overlapping reservations.
- Add booking history and customer profile management.
- Add server-side validation and stronger error handling.
- Integrate a secure payment gateway for real transactions.
- Add automated tests and deployment configuration.
- Improve reporting and fleet-maintenance tracking.

## 👥 Team Contributions

The project contribution map included in the repository lists the following responsibilities:

| Team member | Contribution |
|---|---|
| Ram Shankar Singh | Home page, login, registration and base application structure |
| Pratham Vishnani | Vehicle details and vehicle discovery experience |
| Rajat | Booking, advance booking and payment demonstration pages |
| Priya Sharma | Admin login, admin dashboard and fleet management |

Shared work includes the stylesheet and image assets. See [`TEAM-CONTRIBUTION-MAP.txt`](TEAM-CONTRIBUTION-MAP.txt) for the repository's contribution notes.

---

🚘 **Project:** Vehicle Rental and Fleet Management System  
🎓 **Purpose:** Academic project / learning demonstration  
🌐 **Main application:** HTML, CSS, JavaScript and JSON Server  
⚛️ **Additional portal:** React and Vite
