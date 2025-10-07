# my-fullstack-app
MJ's fullstack app with vite

Full-Stack Application Setup Guide
This guide covers the setup, installation, and local development workflow for this project.

Prerequisites
Ensure you have Node.js (LTS version), npm, and Git installed on your system.

1. Project Initialization (One-Time Setup)
These commands create the project's directory structure.

# 1. Create the root directory
mkdir my-fullstack-app
cd my-fullstack-app

# 2. Scaffold the Vite/React frontend
npm create vite@latest frontend -- --template react

# 3. Create and initialize the Node.js backend
mkdir backend
cd backend
npm init -y

2. Dependency Installation
Navigate to the respective directories to install dependencies for each service.

Frontend
# Navigate to the frontend directory
cd frontend

# Install base dependencies and React Router
npm install
npm install react-router-dom

Backend
# Navigate to the backend directory
cd ../backend

# Install Express and CORS middleware
npm install express cors

3. Development Workflow
Run the frontend and backend servers in separate terminal sessions for local development.

Starting the Frontend Server
The Vite development server provides Hot Module Replacement (HMR).

# Navigate to the frontend directory
cd frontend
# Start the server
npm run dev

Starting the Backend Server
Run with node or nodemon for automatic restarts on file changes.

# Navigate to the backend directory
cd backend

# Option A: Start with Node
node index.js

# Option B: Start with Nodemon (auto-restarts)
# Install globally once if needed
npm install -g nodemon
# Start the server
nodemon index.js

4. Version Control with Git
Common commands for managing changes in your repository.

# Stage all current changes
git add .

# Stage a specific file
git add frontend/src/App.jsx

# Commit your staged changes
git commit -m "Your concise commit message"

# Push local commits to the remote repository
git push

5. Utility Commands
Useful commands for project maintenance.

# Update npm to its latest version
# Note: Using a version manager like nvm is often a safer practice.
npm install -g npm@latest

