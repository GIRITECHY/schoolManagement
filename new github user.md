# 🏫 School Management Web Application — Getting Started Guide

Welcome to the **School Management Web Application**! 

Whether you downloaded this project as a **ZIP file** from GitHub or cloned the repository, this guide will walk you through everything from **required software installation**, **tech stack justifications**, **Firebase setup**, to **running and customizing the system** on your local machine.

---

## 📑 Table of Contents
1. [🌟 Project Overview](#-project-overview)
2. [💻 Tech Stack & Why It Was Chosen](#-tech-stack--why-it-was-chosen)
3. [⚙️ Prerequisites & Required Software](#️-prerequisites--required-software)
4. [🚀 Quickstart: Running the Project Locally](#-quickstart-running-the-project-locally)
5. [🔥 Complete Firebase Setup & Connection Guide](#-complete-firebase-setup--connection-guide)
6. [📁 Project Folder Structure](#-project-folder-structure)
7. [🎓 Portals & Feature Overview](#-portals--feature-overview)
8. [🛠️ Troubleshooting & FAQ](#️-troubleshooting--faq)
9. [🚢 Building for Production & Deployment](#-building-for-production--deployment)

---

## 🌟 Project Overview

This is an all-in-one, modern, full-stack **School & College Management Portal** built for educational institutions. It provides dedicated access for:
- **Administrators**: Manage student & faculty records, publish announcements, handle admissions.
- **Faculty Members**: Mark and view daily/monthly student attendance, manage student profiles, view timetables and exam schedules.
- **Students**: View profiles, counselling info, class timetables, monthly attendance reports, and school announcements.
- **Parents**: Access their child's academic performance, daily attendance status, and institutional updates.
- **Automated ID Card Scanner**: Live camera-based barcode and QR scanner for student attendance tracking with automatic morning and afternoon session logging.

---

## 💻 Tech Stack & Why It Was Chosen

| Technology | Purpose | Why We Chose It |
| :--- | :--- | :--- |
| **Next.js 15 (App Router)** | Full-Stack React Framework | Provides blazing-fast Server Components, dynamic client routing, automatic route pre-rendering, built-in code splitting, and zero-config deployment on Vercel. |
| **React 19** | UI Component Library | The latest version of React with concurrent rendering, modern React hooks (`useState`, `useEffect`, `useCallback`, `useMemo`), and `<Suspense>` boundaries. |
| **TypeScript 5** | Language / Type Safety | Ensures compile-time type safety across database schemas, form inputs, route parameters, and state structures, eliminating runtime type errors. |
| **Tailwind CSS v4 + Vanilla CSS** | Modern Styling & Animations | Delivers high-performance utility classes combined with custom glassmorphism, glowing borders, smooth hover animations, and animated gradient backgrounds (`.bg-custom-light`). |
| **Firebase 12 (Firestore & Auth)** | Database & Authentication | Provides a real-time NoSQL cloud database (`Cloud Firestore`) and secure user session management (`Firebase Authentication`) without the need to maintain an external Node/Express backend server. |
| **html5-qrcode** | Live Web Camera Barcode / QR Scanner | Zero-dependency, browser-native barcode scanner that accesses device webcams to decode Code 128, Code 39, EAN, UPC, and QR codes instantly. |
| **SheetJS (XLSX) & File-Saver** | Excel Export Engine | Allows faculty and admins to export student attendance sheets directly to `.xlsx` files with a single click. |

---

## ⚙️ Prerequisites & Required Software

Before running this project, ensure you have the following free tools installed on your computer:

### 1. Node.js (Version 18.x or 20+ LTS recommended)
Node.js is the JavaScript runtime required to build and run Next.js applications.
- **Download**: [https://nodejs.org/](https://nodejs.org/) (Choose the **LTS** version).
- **Verification**: Open your terminal / command prompt and run:
  ```bash
  node -v
  npm -v
  ```

### 2. Code Editor (Visual Studio Code recommended)
- **Download**: [https://code.visualstudio.com/](https://code.visualstudio.com/)
- **Recommended Extensions**:
  - *Tailwind CSS IntelliSense*
  - *ESLint*
  - *Prettier - Code formatter*

### 3. Git (Optional, but recommended)
- **Download**: [https://git-scm.com/](https://git-scm.com/)

---

## 🚀 Quickstart: Running the Project Locally

Follow these step-by-step instructions to get the application running on your machine:

### Step 1: Extract the ZIP File or Clone the Repo
- If you downloaded a `.zip` file from GitHub:
  1. Right-click the `.zip` file and select **"Extract All..."**.
  2. Open the extracted folder in **VS Code** (`File -> Open Folder...`).
- If using Git:
  ```bash
  git clone https://github.com/your-username/schoolManagement.git
  cd schoolManagement
  ```

### Step 2: Open the Terminal in the Project Directory
In VS Code, press `Ctrl + ~` (or `Cmd + ~` on macOS) or navigate to **Terminal -> New Terminal**.

### Step 3: Install Dependencies
Run the following command to install all required libraries:
```bash
npm install
```
> **Tip**: If you encounter any peer-dependency conflicts on older npm versions, use:
> ```bash
> npm install --legacy-peer-deps
> ```

### Step 4: Start the Development Server
Run the local dev server:
```bash
npm run dev
```

### Step 5: Open in Your Browser
Once the terminal displays `Ready in ... ms`, open your web browser and navigate to:
```
http://localhost:3000
```

---

## 🔥 Complete Firebase Setup & Connection Guide

The project uses **Google Firebase** for database storage (`Cloud Firestore`) and user logins (`Firebase Authentication`). You can connect your own free Firebase project by following these steps:

### Step 1: Create a Project in Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **"Add project"** (or **"Create a project"**).
3. Name your project (e.g., `my-school-system`) and click **Continue**.
4. Disable Google Analytics (optional) and click **Create Project**.

---

### Step 2: Enable Firebase Authentication
1. In your Firebase Project sidebar, click **Build -> Authentication**.
2. Click **Get Started**.
3. Under the **Sign-in method** tab, click **Email/Password**.
4. Toggle **Enable** on and click **Save**.

---

### Step 3: Enable Cloud Firestore Database
1. In your Firebase Project sidebar, click **Build -> Firestore Database**.
2. Click **Create database**.
3. Choose a nearby database location (e.g., `us-central` or `asia-south1`) and click **Next**.
4. Select **Start in test mode** (allows read/write during development) and click **Enable**.

#### Recommended Firestore Security Rules for Development:
Under the **Rules** tab in Cloud Firestore, paste:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
*(Remember to secure these rules before deploying to a public production environment!)*

---

### Step 4: Get Your Firebase Web Configuration Keys
1. In the Firebase Console, click the **Gear icon (⚙️) -> Project settings**.
2. Scroll down to the **"Your apps"** section and click the Web icon (`</>`).
3. Enter an App nickname (e.g., `School Web App`) and click **Register app**.
4. Firebase will display your `firebaseConfig` object looking like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "your-project-id.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project-id.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef"
   };
   ```

---

### Step 5: Connect Firebase to the Project
You can connect Firebase in either of two ways:

#### Option A: Using `.env.local` (Recommended)
Create a `.env.local` file in the root directory of the project and add your keys:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

#### Option B: Direct Config in `src/config/firebase.ts`
Open [`src/config/firebase.ts`](src/config/firebase.ts) and paste your configuration directly inside the `firebaseConfig` object.

---

### Step 6: Understanding the Multi-Tenant Database Structure
This project is structured so each school or admin account owns its own Firestore collection named after their email:
- **Collection Name**: The school/admin's email address (e.g., `admin@gmail.com`).
- **Student Document Structure**:
  ```json
  {
    "role": "student",
    "studentName": "John Doe",
    "regNo": "927621BCSE001",
    "barcode": "927621BCSE001",
    "department": "CSE - Computer Science and Engineering",
    "studentYear": "IV",
    "section": "A",
    "email": "johndoe@gmail.com",
    "dob": "2003-05-15",
    "gender": "Male",
    "contactNumber": "9876543210",
    "residentialAddress": "123 Campus Road",
    "studentStatus": "Day Scholar",
    "admissionType": "Counselling",
    "counsellingDetails": {
      "tneaAppNo": "TNEA20210045",
      "additionalCategories": ["First Graduate"]
    },
    "father": {
      "name": "Robert Doe",
      "occupation": "Engineer",
      "contactNumber": "9876543211",
      "email": "robert@gmail.com"
    },
    "mother": {
      "name": "Jane Doe",
      "occupation": "Teacher",
      "contactNumber": "9876543212",
      "email": "jane@gmail.com"
    },
    "localGuardian": {
      "name": "Uncle Sam",
      "contact": "9876543213",
      "address": "456 City Street"
    },
    "attendance": {
      "2026-08-20": [true, true, true, true, true, false, false, false]
    }
  }
  ```

---

## 📁 Project Folder Structure

```text
schoolManagement/
├── public/                    # Static assets, SVG icons, barcode sample images
├── src/
│   ├── app/                   # Next.js 15 App Router Pages
│   │   ├── page.tsx           # Main Landing Page (4 Portal Cards + ID Scanner)
│   │   ├── layout.tsx         # Root Layout & Font Injection
│   │   ├── globals.css        # Global Tailwind Tokens & Base Styles
│   │   ├── admin/             # Administrator Portal & Management
│   │   │   ├── ChooseStudent/ # Student Directory & Enrollment
│   │   │   ├── ChooseFaculty/ # Faculty Directory
│   │   │   └── Announcements/ # Admin Announcements Publisher
│   │   ├── faculty/           # Faculty Portal
│   │   │   ├── ChooseStudent/ # Student Search, Filter, Edit & View
│   │   │   ├── ChooseDay/     # Today's Period-wise Attendance
│   │   │   ├── ChooseMonth/   # Month-wise Attendance Calendar
│   │   │   ├── ChooseTable/   # Academic Schedule & Time Table
│   │   │   ├── ExamSchedule/  # Examination Timetable
│   │   │   └── Announcement/  # Faculty Announcements & Add Form
│   │   ├── student/           # Student Portal (Profile, Attendance, TimeTable)
│   │   ├── parent/            # Parent Portal (Child Progress, Attendance, Profile)
│   │   └── ScanPage/          # Live Webcam Barcode Scanner
│   ├── components/            # Reusable UI & Logic Components
│   │   ├── common/            # Portal Cards, Header Badges, Form Inputs
│   │   ├── ScanPage/          # CameraScanner, TopRightDatePicker, LeftPanel
│   │   ├── student/           # Student Profile Cards
│   │   └── ChooseStudent/     # Directory Tables, Filter Selectors
│   ├── config/
│   │   └── firebase.ts        # Firebase App, Auth & Firestore Initialization
│   ├── constants/             # Routes, Storage Keys, Departments & Years
│   ├── hooks/                 # Custom React Hooks (useAuth, useStudentData)
│   ├── services/              # Firestore Data Access Layer (StudentService, AttendanceService)
│   └── utils/                 # Utility functions & helpers
├── package.json               # Project Dependencies & Scripts
├── tsconfig.json              # TypeScript Compiler Configuration
└── new github user.md         # This Documentation File
```

---

## 🎓 Portals & Feature Overview

### 1. 🏠 Landing Page (`/`)
- Responsive single-row layout displaying **Students Portal**, **Faculty Portal**, **Administrator Portal**, and **Parents Access**.
- Interactive **Live ID Card Scanner** centered directly below.

### 2. 🛡️ Administrator Portal (`/admin`)
- Add new students and faculty members.
- View, search, and edit complete student profiles.
- Publish broadcast announcements to students, faculty, or parents.

### 3. 👨‍🏫 Faculty Portal (`/faculty`)
- **Student Details**: Acronym-aware fuzzy filtering by department (e.g. `CSE`), year (`I` to `IV`), and registration number.
- **Actions Column**: Quick **Edit** (✏️) and **View** (👁️) buttons in every table row.
- **Today Attendance**: Mark morning (periods 1–5) and afternoon (periods 6–8) attendance.
- **Month-wise Attendance**: Visual calendar view with Excel `.xlsx` report export.

### 4. 🎓 Student & Parent Portals (`/student` & `/parent`)
- View full personal profiles, TNEA counselling details, and parent/guardian contact info.
- Track month-wise attendance percentages.
- View class timetables and school announcements.

### 5. 📷 Live ID Card Scanner (`/ScanPage`)
- Real-time webcam video stream scanning barcodes and QR codes on physical student ID cards.
- Audio beep + instant "WELCOME [Student Name]" screen on successful scan.
- Automatic morning vs afternoon period marking saved straight to Firestore.
- Manual Register Number input bar fallback.

---

## 🛠️ Troubleshooting & FAQ

### Q1: "Camera is not working or says permission denied on ScanPage"
- **Solution**: 
  1. Ensure you click **"Allow"** when the browser asks for camera permission.
  2. Web cameras require a secure context (`http://localhost` or `https://`). If accessing from another mobile device on the local network, enable HTTPS or test on `http://localhost:3000`.
  3. You can also use the built-in **Manual Register Number Input Bar** below the camera viewfinder to mark attendance without a webcam.

### Q2: "Port 3000 is already in use"
- **Solution**: Run Next.js on a different port:
  ```bash
  npm run dev -- -p 3001
  ```

### Q3: "Firebase: Missing or insufficient permissions"
- **Solution**: Make sure your Cloud Firestore Security Rules are set to test mode as shown in [Step 3](#recommended-firestore-security-rules-for-development).

### Q4: "How do I add a new student with a barcode?"
- Go to **Faculty Portal -> Student Details -> Add Student** (or **Admin -> Add Student**).
- Fill in the form and enter the student's Register Number or Barcode in the **Barcode / Reg No** field.

---

## 🚢 Building for Production & Deployment

### 1. Build the Production Bundle
To test the optimized production build locally:
```bash
npm run build
npm run start
```

### 2. Deploying to Vercel (1-Click Free Hosting)
1. Push your code to your GitHub repository.
2. Go to [Vercel](https://vercel.com/) and sign in with GitHub.
3. Click **"Add New Project"** and select your `schoolManagement` repository.
4. Add your Firebase environment variables under the **Environment Variables** section.
5. Click **Deploy**! Your system will be live on a public `.vercel.app` URL with automated HTTPS.

---

## 🤝 Contributing & Support
If you have ideas, feature requests, or find a bug, feel free to open an **Issue** or submit a **Pull Request** on GitHub!

**Happy Coding! 🚀**
