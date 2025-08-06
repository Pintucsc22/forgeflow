
# 🚀 ForgeFlow

**ForgeFlow** is a full-stack web application designed to demonstrate seamless CI/CD deployment using **Docker** and **Jenkins**. It includes a simple frontend and backend architecture, fully containerized, and integrated with GitHub.

---

## ✨ Features

- 🔧 Node.js Express Backend
- 🌐 Next.js Frontend
- 🐳 Dockerized Setup (Frontend + Backend + MongoDB)
- 🔁 CI/CD Integration using Jenkins Pipeline
- 📦 GitHub Version Control

---

## 📁 Project Structure

```

forgeflow/
├── backend/         # Node.js backend
│   └── Dockerfile
├── frontend/        # Next.js frontend
│   └── Dockerfile
├── docker-compose.yml
├── Jenkinsfile
└── README.md

````

---

## 🐳 Docker Setup 

### 🔧 1. Build and Start the App

```bash
docker-compose up --build
````

### ✅ 2. App Running At

* Frontend: [http://localhost:3000](http://localhost:3000)
* Backend API: [http://localhost:5000](http://localhost:5000)
* MongoDB: Port 27017 

---

## 🔁 Jenkins CI/CD Pipeline

### Steps Performed:

1. Checkout code from GitHub
2. Build Docker images for frontend & backend
3. Run the containers
4. Stop & remove containers after build

---

## 🧰 Technologies Used

* **Frontend:** Next.js
* **Backend:** Node.js, Express
* **Database:** MongoDB (Docker container)
* **Containerization:** Docker, Docker Compose
* **CI/CD:** Jenkins
* **Version Control:** Git & GitHub

---

## 📸 Screenshots

### 🖼️ App Interface

![App Interface](/images/interface.png)

### 🧪 Jenkins Build Success

![Jenkins Build](/images/jenkins-succes.png)

---

## 🛠️ Local Development

To run without Docker:

```bash
# Start backend
cd backend
npm install
npm start

# Start frontend
cd ../frontend
npm install
npm run dev
```

