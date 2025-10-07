# My Full-Stack Application

This repository contains a modern full-stack application structure.

The project is split into two primary services:
1.**`frontend`**: Built with **React** and scaffolded using **Vite**.
2.**`backend`**: A **Node.js** server utilizing **Express**.

## 🚀 Getting Started

Follow these steps to set up and run the application locally for development.

---

### Prerequisites

Ensure you have the following installed on your system:

* **Node.js** (LTS version)
* **npm** (Node Package Manager)
* **Git**

---

### 1. Project Initialization

If you are setting up the repository from scratch, use these commands to create the core directory structure. *(Skip this step if you have already cloned the repository.)*

```bash
# 1. Create the root directory
mkdir my-fullstack-app
cd my-fullstack-app

# 2. Scaffold the Vite/React frontend
npm create vite@latest frontend -- --template react

# 3. Create and initialize the Node.js backend
mkdir backend
cd backend
npm init -y
````


### 2\. Dependency Installation

Navigate to the respective service directories and install their dependencies.

#### Frontend Installation

```bash
cd frontend
# Install base dependencies
npm install
# Install React Router for routing
npm install react-router-dom
```

#### Backend Installation

```bash
cd ../backend # Navigate back to root and then into backend
# Install Express and CORS middleware
npm install express cors
```


### 3\. Development Workflow

You must run the frontend and backend services **concurrently in separate terminal sessions**.

#### 🖥️ Starting the Frontend Server

This command starts the **Vite** development server with Hot Module Replacement (HMR).

```bash
cd frontend
npm run dev
```

#### ⚙️ Starting the Backend Server

Choose **Option B** for automatic restarts using **Nodemon** during development.

```bash
cd backend

# Option A: Start with Node (Manual restart required)
node index.js

# Option B: Start with Nodemon (Recommended for development)
# Install globally once if needed: npm install -g nodemon
nodemon index.js
```

-----

### 4\. Version Control (Git)

Standard commands for managing changes:

| Command | Description |
| :--- | :--- |
| `git add .` | Stage all current changes. |
| `git commit -m "Your commit message"` | Commit your staged changes. |
| `git push` | Push local commits to the remote repository. |

```
```