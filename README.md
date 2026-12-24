# Resume Builder (Capstone Project)

A full-featured React Resume Builder web application built with **Material UI**, **Redux Toolkit**, **React Hook Form**, **React Router**, and **jsPDF**, with unit tests powered by **React Testing Library** and **Vitest**.

## Live Demo
- Production URL: https://resume-builder-capstone.vercel.app

## Features
- **4 Pre-defined Resume Templates** populated from dummy data (`src/data/Data.js`) via Redux with hover-to-select overlay.
- **Details Filling Flow** with 4 tabbed sections (Personal Info, Work Experience, Education, Key Skills) and full `react-hook-form` validation.
- **Live Preview & PDF Export** with custom filename support via `jspdf` + `html2canvas` and a confirmation modal on download.
- **About Us Page** with project highlights and social sharing links.
- **Unit Testing** using React Testing Library and Vitest.

## Scripts
```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm test         # Run React Testing Library unit tests
npm run build    # Build production bundle
```
