users-frontend

User Management Dashboard frontend using React and Ant Design

About

This project is the frontend for the User Management Dashboard, built with React, Ant Design, and Axios.
It connects to a FeathersJS backend (PostgreSQL via Knex) to manage users.

Key features:

Display users in a table with pagination and sorting

Add/Edit users using a modal form

Soft delete users (deleted: true) with confirmation

Filter users by gender (Male, Female, All)

Search users by name or email

Loading indicators and success/error messages

Prerequisites

Node.js
 (v18+)

npm

Running backend API (users-backend)

Setup

Clone the repository

git clone (https://github.com/FathimaAs919/userfrontend)
cd users-frontend

Install dependencies

npm install

Configure environment variables

Create a .env file in the root:

REACT_APP_API_BASE_URL=http://localhost:3030

Replace http://localhost:3030 with your backend URL if different.

Start the development server

npm start

The app will run at http://localhost:3000 by default.

The frontend automatically connects to the backend via the REACT_APP_API_BASE_URL environment variable.

Usage
User Table

Displays all active users (deleted=false)

Columns: Name, Email, Gender, Actions (Edit/Delete)

Supports sorting and pagination

Add/Edit User

Click Add User button or Edit in table row

Modal form with fields:

Name (required)

Email (required, valid email)

Gender (required)

Soft Delete

Click Delete in table row

Confirmation popup appears

User is removed instantly from table (soft-deleted on backend)

Filters

Gender Filter: Select Male, Female, or All

Search: Type in name or email to filter table results

UX Enhancements

Loading spinner while fetching data

Disabled submit button with spinner during add/edit

Project Structure
users-frontend/
├── src/
│   ├── api/
│   │   └── axios.js         # Axios instance with baseURL
│   ├── components/
│   │   ├── UserTable.jsx    # Main dashboard table
│   │   └── UserModal.jsx    # Add/Edit modal
│   ├── App.js
│   └── index.js
├── package.json
├── .env                     # API base URL
└── README.md
Scripts
Command	Description
npm start	Start development server
npm run build	Create production build
npm test	Run frontend tests
Help & Documentation

React Docs

Ant Design Docs

Axios Docs
