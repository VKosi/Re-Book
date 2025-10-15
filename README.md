Full-Stack Project: Authenticated To-Do/Book Manager
This is a simple, single-repository full-stack application.

Client (rebook): A front-end application built with React/Vite that handles user authentication and task/book management.

API (server): A REST API built with Node.js and Express that stores data in memory and manages JWT-based authentication.

🛑 Prerequisites
You must have the following software installed on your machine:

Node.js & npm (Version 16 or higher recommended)

1. Installation and Setup
1.1 Server Dependencies (The API)
From the project root folder:

Navigate into the API folder:

cd server

Install dependencies (Express, JWT, Bcrypt, etc.):

npm install

Return to the root:

cd ..

1.2 Client Dependencies (The React App)
From the project root folder:

Navigate into the client folder:

cd rebook

Install all React packages:

npm install

Install the concurrent runner utility (necessary for the single launch command):

npm install concurrently

2. Launch (Single Command)
To run both the React client and Express API simultaneously, you must use the start-all script.

2.1 Update rebook/package.json:
Ensure the following script is in the "scripts" section of the rebook/package.json file:

"scripts": {
  "dev": "vite",
  "start-all": "concurrently \"npm run dev\" \"node ../server/server.js\""
},

2.2 Run Command:
Execute this command from the rebook directory:

npm run start-all

3. Access Points
Component

Port

Description

Front-End (App)

http://localhost:5173

View and interact with the application here.

Back-End (API)

http://localhost:3000

The endpoint for all data requests.

4. API Endpoints Reference
The following endpoints are available at the base URL: http://localhost:3000
