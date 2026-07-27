# 💻 Personal Portfolio Website

[![Live Demo](https://img.shields.io/badge/Live-Demo-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://simhadriportfoli.netlify.app/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A modern, responsive, and performance-optimized personal portfolio web application designed to showcase software engineering projects, technical expertise, work experience, and educational background. 

📍 **Live Website:** [simhadriportfoli.netlify.app](https://simhadriportfoli.netlify.app/)

---

## 📌 Project Overview

* **Role:** Personal Showcase & Developer Landing Page
* **Deployment Platform:** Netlify (Continuous Deployment via GitHub)
* **Design Focus:** Responsive UX/UI, Clean Accessibility, Fast Load Performance

---

## 📊 Performance & Optimization Metrics

| Area | Engineering Standard | Key Benefit |
| :--- | :--- | :--- |
| **Bundler & Build** | Vite Hot Module Replacement (HMR) | Rapid development & minimal production bundle size |
| **Styling Engine** | Tailwind CSS / Modern CSS | Zero-runtime CSS processing & consistent design system |
| **Mobile Responsiveness** | Mobile-First Fluid Grid Layout | Seamless viewing across mobile, tablet, and desktop viewports |

---

## ✨ Key Features

* 🚀 **Interactive Project Showcase:** Detailed cards featuring live demo links, source code repositories, and technology badges.
* 🛠️ **Categorized Skill Matrix:** Clear visual display of technical proficiencies spanning Frontend, Backend, Machine Learning, and DevOps tools.
* 📬 **Contact Form Integration:** Direct communication channel for potential employers, client inquiries, or technical collaborations.
* 📱 **Adaptive Navigation:** Interactive navbar with smooth scrolling and responsive mobile drawer menu.
* ⚡ **Optimized Asset Delivery:** Minified static resources and lazy-loaded visual components for top-tier Lighthouse performance scores.

---

## 🛠️ Tech Stack & Dependencies

* **Frontend Framework:** React.js
* **Build Tooling & Server:** Vite
* **Styling & UI Components:** Tailwind CSS, Lucide Icons
* **Hosting & Deployment:** Netlify CI/CD
* **Version Control:** Git & GitHub

---

## 📂 Project Structure

```text
simhadri-portfolio/
│
├── public/                  # Public static assets & favicon
│   └── vite.svg
│
├── src/
│   ├── assets/              # Images, profile photos, and custom graphics
│   ├── components/          # Modular React components
│   │   ├── Navbar.jsx       # Header & navigation bar
│   │   ├── Hero.jsx         # Introduction & landing section
│   │   ├── Skills.jsx       # Tech stack display module
│   │   ├── Projects.jsx     # Featured project cards grid
│   │   ├── Experience.jsx   # Career & education timeline
│   │   └── Contact.jsx      # Contact form & social media links
│   │
│   ├── data/                # Static data objects for skills & projects
│   │   └── portfolioData.js
│   │
│   ├── App.jsx              # Main React root component
│   ├── index.css            # Global CSS styles & Tailwind imports
│   └── main.jsx             # React DOM entry point
│
├── index.html               # Main HTML template
├── package.json             # NPM dependencies & build scripts
├── tailwind.config.js       # Tailwind design tokens & setup
├── vite.config.js           # Vite build pipeline setup
└── README.md                # Repository documentation
