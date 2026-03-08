Course Management System

## Overview

The Course Management System is a Full Stack MERN (MongoDB, Express.js, React.js, Node.js) application designed to manage educational courses efficiently. The system provides complete CRUD functionality along with searching, filtering by instructor, and automatic calculation of total fees collected.

This project demonstrates full-stack architecture, RESTful API development, database modeling, and modular frontend component design.

---

## Features

### Course Management (CRUD Operations)

* Create new courses with validation
* Retrieve and display all courses
* Update existing course details
* Delete courses with confirmation
* Automatic createdAt and updatedAt timestamps using Mongoose

### Search and Filter System

* Search courses by course name
* Filter courses by instructor name
* Apply and reset filters dynamically
* Real-time filtering without page refresh

### Fee Calculation Feature

* Dynamic calculation of total fees collected
* Total fees calculated using course fees and enrolled students

```
Total Fees Collected = courseFees × enrolledStudents
```

### User Interface

* Responsive layout
* Loading state handling
* Empty state handling
* Clean UI using Tailwind CSS and DaisyUI
* Toast notifications using React Hot Toast

---

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS
* DaisyUI
* Lucide React
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* dotenv

---

## System Architecture

Client (React Frontend)
↓
REST API (Express Backend)
↓
MongoDB Database

The frontend communicates with the backend using RESTful APIs. The backend processes requests, applies business logic, and interacts with MongoDB using Mongoose models.

---

## CRUD Implementation

### Create

Courses are created using a POST request with required field validation before storing in MongoDB.

### Read

Courses are retrieved using GET requests and rendered dynamically in a structured card layout.

### Update

Course details are modified using PUT requests. The updatedAt field is automatically managed through Mongoose timestamps.

### Delete

Courses are permanently removed using DELETE requests after confirmation.

---

## API Endpoints

```
GET     /courses
GET     /courses/:id
POST    /courses
PUT     /courses/:id
DELETE  /courses/:id
```

---

## Database Schema

Each course document includes:

* courseName (String)
* instructorName (String)
* courseDuration (String)
* courseFees (Number)
* enrolledStudents (Number)
* createdAt (Date)
* updatedAt (Date)

---

## Project Structure

```
Course-Management-System/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── courseController.js
│   │   ├── models/
│   │   │   └── Course.js
│   │   ├── routes/
│   │   │   └── courseRoutes.js
│   │   └── server.js
│   │
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CourseCard.jsx
│   │   │   └── CourseNotFound.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreateCoursePage.jsx
│   │   │   └── CourseDetailPage.jsx
│   │   │
│   │   ├── lib/
│   │   │   ├── axios.js
│   │   │   └── utils.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## Installation and Setup

### Backend Setup

```
cd backend
npm install
npm run dev
```

### Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## Learning Outcomes

* Full Stack MERN development
* REST API design and implementation
* Database schema modeling using Mongoose
* React state management
* Event handling and propagation
* Conditional rendering
* Dynamic UI updates without page reload
* Modular project structuring

---

## Author

Ishika Satoor
