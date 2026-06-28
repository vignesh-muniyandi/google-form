# Intern Details Form

A Google Forms-style intern details submission app with a frontend in React/Vite and a backend in Express/MongoDB.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
  - [1. Clone Repository](#1-clone-repository)
  - [2. Install Dependencies](#2-install-dependencies)
  - [3. Configure Environment Variables](#3-configure-environment-variables)
  - [4. Start Servers](#4-start-servers)
- [File Structure](#file-structure)
- [How It Works](#how-it-works)
- [Google OAuth Setup](#google-oauth-setup)
- [Testing the App](#testing-the-app)
- [Troubleshooting](#troubleshooting)
- [Production Notes](#production-notes)
- [Backend API](#backend-api)
- [Credits](#credits)

## Project Overview

This project is a form application designed to collect intern details using a Google Forms-like UI. The frontend uses React with Tailwind CSS styling, while the backend uses Express, MongoDB, and file uploads.

The form supports:
- Required fields for intern details
- File uploads for documents
- Optional Google OAuth account switching
- Client-side validation
- Backend form submission and storage

## Features

- Responsive Google Forms-style UI
- File upload handling with validation
- Submit and clear form actions
- Footer text and branded formatting
- Optional Google OAuth account selection
- Backend API for form submission and uploads

## Prerequisites

You need:
- Node.js 18+ and npm
- MongoDB instance running locally or remotely
- Google OAuth client ID for account switching

## Setup Instructions

### 1. Clone Repository

```bash
cd ~/Desktop
git clone <repository-url> form
cd form
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment Variables

#### Backend
Create `.env` inside `backend/`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/internDetails
PORT=5000
```

#### Frontend
Create `.env` inside `frontend/`:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

> Note: This project uses Vite, so environment variables must start with `VITE_` for frontend access.

### 4. Start Servers

Open two terminal windows:

```bash
# Terminal 1
cd backend
npm run dev
```

```bash
# Terminal 2
cd frontend
npm run dev
```

Then open `http://localhost:5173` in the browser.

## File Structure

```text
form/
├── README.md
├── IMPLEMENTATION_SUMMARY.md
├── OAUTH_SETUP_COMPLETE.md
├── QUICK_START.md
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── internController.js
│   ├── models/
│   │   └── Intern.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── internRoutes.js
│   ├── uploads/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── GOOGLE_OAUTH_SETUP.md
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── data/
        │   └── formFields.js
        ├── index.css
        ├── main.jsx
        └── components/
            ├── AccountSection.jsx
            ├── FileUploadField.jsx
            ├── Footer.jsx
            ├── HeaderCard.jsx
            └── InputField.jsx
```

## How It Works

### Frontend

- `App.jsx` renders the form and manages state
- `HeaderCard.jsx` contains the form title and account switch section
- `AccountSection.jsx` handles OAuth account switching and user profile state
- `InputField.jsx` renders text inputs
- `FileUploadField.jsx` renders file upload inputs
- `Footer.jsx` displays the Google Forms-style footer text

### Backend

- `server.js` starts the Express server
- `config/db.js` connects to MongoDB
- `internRoutes.js` handles form submission
- `authRoutes.js` supports optional OAuth token verification
- `internController.js` stores form submissions
- `authController.js` validates Google access tokens (optional)

## Google OAuth Setup

To enable Google account switching, follow these steps:

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Create or select a project
3. Open `OAuth consent screen`
4. Select `External`
5. Add app name and support email
6. Save and continue
7. Open `Credentials`
8. Create `OAuth client ID` → `Web application`
9. Add redirect URIs:
   - `http://localhost:5173`
10. Copy the Client ID
11. Put it in `frontend/.env` as `VITE_GOOGLE_CLIENT_ID`

### If OAuth is not configured

The app still works, but account switching uses a simple email fallback.

## Testing the App

### 1. Open the form

Visit `http://localhost:5173`.

### 2. Fill required fields

The required fields are:
- Full name
- Father name
- Aadhar number
- PAN number

### 3. Upload required files

The form supports JPEG, PNG, and PDF uploads.

### 4. Submit the form

Click `Submit` and verify the backend receives the data.

### 5. Clear the form

Click `Clear form` to reset inputs.

## Troubleshooting

### Backend fails to start

- Ensure MongoDB is running
- Check `backend/.env` for a valid `MONGODB_URI`
- Verify port 5000 is free

### Frontend fails to start

- Ensure `frontend/.env` exists
- Check `VITE_GOOGLE_CLIENT_ID` is valid
- Restart Vite after changes

### Google OAuth not working

- Confirm OAuth client ID is correct
- Confirm `http://localhost:5173` is authorized
- Check browser console for OAuth errors

## Production Notes

For production deployment:

- Use HTTPS
- Secure `VITE_GOOGLE_CLIENT_ID` and backend variables
- Add your production domain to Google OAuth authorized redirect URIs
- Enable optional backend token verification for security

## Backend API

### POST /api/interns

Submits intern form data and uploads files.

Request body:
- `fullName`
- `fatherName`
- `aadharNumber`
- `panNumber`
- `email` (optional)
- `aadharFile`
- `panFile`

### POST /api/auth/verify-token

Optional endpoint for verifying Google access tokens.

### POST /api/auth/user-profile

Optional endpoint for fetching a verified user profile from Google.

## Credits

- Built with React, Vite, Tailwind CSS, Express, MongoDB
- Google OAuth integration powered by `@react-oauth/google`
- UI inspired by Google Forms
