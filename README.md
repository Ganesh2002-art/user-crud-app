User CRUD React Application

A simple and extensible React-based CRUD (Create, Read, Update, Delete) web application to manage user data.
The application is designed with scalability and maintainability in mind using a configuration-driven form architecture.

🔗 Live Demo: https://strong-kelpie-106a4e.netlify.app/

📦 Source Code: https://github.com/Ganesh2002-art/user-crud-app

Tech Stack

Frontend: React (JavaScript)

Mock Backend: JSON-server

Styling: Plain CSS

Deployment: Netlify (auto-deployed from GitHub)

Features

Create, read, update, and delete users

Input validation for all required fields

Clean and user-friendly UI

Config-driven form rendering

Easy to extend with new fields

Proper separation of concerns (components, services, config)

User Fields

First Name (required)

Last Name (required)

Email Address (required)

Phone Number (required, validated)

Setup Instructions (Local)
1. Install dependencies
npm install

2. Start mock backend (JSON-server)
npx json-server --watch db.json --port 5000

3. Start React application
npm start


The app will run on http://localhost:3000
Mock API will be available at http://localhost:5000/users

API Details

Since backend API details were not provided, JSON-server is used as a mock REST API.

Supported endpoints:

GET /users

POST /users

PUT /users/:id

DELETE /users/:id

The frontend is fully decoupled from the backend and can be connected to a real API without UI changes.

Extensibility (Key Design Highlight)

The user form is configuration-driven.

How to add a new field

Open src/config/userFormConfig.js

Add a new field configuration object

No changes are required in form UI or validation logic

Example:

{
  name: "dateOfBirth",
  label: "Date of Birth",
  type: "date",
  required: false
}


This approach ensures minimal code changes and high maintainability.

Design Decisions

Used a service layer (services/userApi.js) for API abstraction

Implemented config-based form rendering for scalability

Kept UI clean and minimal using plain CSS

Mock backend used as permitted in the assignment

Deployment

The frontend is deployed on Netlify

Netlify automatically builds and deploys from the GitHub repository

Mock backend (JSON-server) is intended for local development and testing

Assumptions

Backend API can be replaced with a real service without frontend refactoring

Authentication and authorization are out of scope for this task

Author

Siva Naga Ganesh Babi Devana
