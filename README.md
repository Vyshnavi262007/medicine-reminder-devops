# 💊 MediCare AI - Medicine Reminder & Healthcare Platform

> AI-Powered Medicine Reminder and Healthcare Monitoring System with DevOps Infrastructure

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-green?logo=flask)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)
![Kubernetes](https://img.shields.io/badge/K8s-Ready-blue?logo=kubernetes)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start (Local Development)](#-quick-start-local-development)
- [Docker Deployment](#-docker-deployment)
- [Kubernetes Deployment](#-kubernetes-deployment)
- [API Documentation](#-api-documentation)
- [CI/CD Pipeline](#-cicd-pipeline)

---

## ✨ Features

### Core Features
- 💊 **Medicine Management** - Add, edit, delete, and track medications
- ⏰ **Smart Reminders** - Set and manage medication reminders with scheduling
- 🤖 **AI Health Chatbot** - Get instant health tips and medicine information
- 🆘 **Emergency SOS** - One-tap emergency alert system with contact management
- 📋 **Prescription Upload** - Upload and manage medical prescriptions
- 📊 **Health Analytics** - Track adherence rates and medication history
- 👤 **User Profile** - Manage personal and medical information
- 🛡️ **Admin Dashboard** - User management and system analytics

### Technical Features
- 🔐 JWT-based authentication with role-based access
- 🌗 Dark/Light theme support
- 📱 Fully responsive design (mobile-first)
- 🐳 Dockerized microservices architecture
- ☸️ Kubernetes-ready with Helm-like manifests
- 🔄 CI/CD with GitHub Actions and Jenkins
- 🗄️ SQLite (dev) / MySQL (production) database support

---

## 🛠️ Tech Stack

| Layer        | Technology                                    |
|-------------|----------------------------------------------|
| **Frontend** | React 19, Vite 8, React Router, Axios        |
| **Backend**  | Python Flask 3.0, SQLAlchemy, JWT             |
| **Database** | SQLite (dev) / MySQL 8.0 (prod)              |
| **DevOps**   | Docker, Docker Compose, Kubernetes, Nginx     |
| **CI/CD**    | GitHub Actions, Jenkins                       |

---

## 📁 Project Structure

```
MEDICINE_REMINDER_DEVOPS/
├── backend/                    # Flask Backend API
│   ├── app/
│   │   ├── __init__.py         # App factory
│   │   ├── config.py           # Configuration
│   │   ├── extensions.py       # Flask extensions
│   │   ├── models/             # Database models
│   │   │   ├── user.py
│   │   │   ├── medicine.py
│   │   │   ├── reminder.py
│   │   │   ├── emergency_contact.py
│   │   │   └── prescription.py
│   │   ├── routes/             # API routes
│   │   │   ├── auth.py
│   │   │   ├── medicines.py
│   │   │   ├── reminders.py
│   │   │   ├── emergency.py
│   │   │   ├── prescriptions.py
│   │   │   ├── chatbot.py
│   │   │   └── admin.py
│   │   └── utils/
│   ├── run.py                  # Entry point
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components (11 pages)
│   │   ├── context/            # React contexts
│   │   ├── services/           # API service layer
│   │   ├── App.jsx             # Main app with routing
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Complete design system
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── index.html
├── k8s/                        # Kubernetes manifests
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── mysql-deployment.yaml
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   └── ingress.yaml
├── nginx/                      # Nginx reverse proxy
│   └── nginx.conf
├── .github/workflows/          # CI/CD
│   └── ci-cd.yml
├── docker-compose.yml          # Docker orchestration
├── Jenkinsfile                 # Jenkins pipeline
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Python 3.10+** installed
- **Node.js 18+** and **npm** installed
- **Git** installed

### Step 1: Clone and Setup Backend

```bash
# Navigate to the project
cd MEDICINE_REMINDER_DEVOPS

# Create Python virtual environment
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
# source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# The .env file is already configured for SQLite (no MySQL needed for dev)
# Start the backend server
python run.py
```

The backend will start on **http://localhost:5000**

### Step 2: Setup Frontend (Open a NEW terminal)

```bash
# Navigate to frontend directory
cd MEDICINE_REMINDER_DEVOPS/frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on **http://localhost:5173**

### Step 3: Open the App

Open your browser and go to **http://localhost:5173**

- Register a new account from the landing page
- Login and explore all features!

---

## 🐳 Docker Deployment

### Prerequisites
- Docker and Docker Compose installed

### Run with Docker Compose

```bash
cd MEDICINE_REMINDER_DEVOPS

# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Services
| Service    | URL                    |
|-----------|------------------------|
| Frontend  | http://localhost:3000   |
| Backend   | http://localhost:5000   |
| Nginx     | http://localhost:80     |
| MySQL     | localhost:3306         |

---

## ☸️ Kubernetes Deployment

### Prerequisites
- kubectl configured with a cluster
- Docker images pushed to a registry

```bash
# Apply all manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/mysql-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/ingress.yaml

# Check status
kubectl -n medicare get all
```

---

## 📡 API Documentation

### Authentication
| Method | Endpoint              | Description           | Auth |
|--------|----------------------|----------------------|------|
| POST   | `/api/auth/register` | Register new user    | No   |
| POST   | `/api/auth/login`    | Login & get JWT      | No   |
| GET    | `/api/auth/me`       | Get current user     | Yes  |
| PUT    | `/api/auth/profile`  | Update profile       | Yes  |

### Medicines
| Method | Endpoint                  | Description          | Auth |
|--------|--------------------------|---------------------|------|
| GET    | `/api/medicines`         | List all medicines  | Yes  |
| POST   | `/api/medicines`         | Add a medicine      | Yes  |
| PUT    | `/api/medicines/:id`     | Update medicine     | Yes  |
| DELETE | `/api/medicines/:id`     | Delete medicine     | Yes  |

### Reminders
| Method | Endpoint                   | Description            | Auth |
|--------|---------------------------|----------------------|------|
| GET    | `/api/reminders`          | List all reminders   | Yes  |
| POST   | `/api/reminders`          | Create reminder      | Yes  |
| GET    | `/api/reminders/today`    | Today's reminders    | Yes  |
| GET    | `/api/reminders/upcoming` | Upcoming reminders   | Yes  |
| GET    | `/api/reminders/stats`    | Reminder statistics  | Yes  |
| PUT    | `/api/reminders/:id`      | Update reminder      | Yes  |
| DELETE | `/api/reminders/:id`      | Delete reminder      | Yes  |

### Emergency
| Method | Endpoint                       | Description           | Auth |
|--------|-------------------------------|----------------------|------|
| GET    | `/api/emergency/contacts`     | List contacts        | Yes  |
| POST   | `/api/emergency/contacts`     | Add contact          | Yes  |
| PUT    | `/api/emergency/contacts/:id` | Update contact       | Yes  |
| DELETE | `/api/emergency/contacts/:id` | Delete contact       | Yes  |
| POST   | `/api/emergency/sos`          | Trigger SOS alert    | Yes  |

### Prescriptions
| Method | Endpoint                    | Description            | Auth |
|--------|----------------------------|----------------------|------|
| GET    | `/api/prescriptions`       | List prescriptions   | Yes  |
| POST   | `/api/prescriptions`       | Upload prescription  | Yes  |
| GET    | `/api/prescriptions/:id`   | Download file        | Yes  |
| DELETE | `/api/prescriptions/:id`   | Delete prescription  | Yes  |

### AI Chatbot
| Method | Endpoint       | Description          | Auth |
|--------|---------------|---------------------|------|
| POST   | `/api/chatbot` | Send chat message   | Yes  |

### Admin
| Method | Endpoint                 | Description          | Auth  |
|--------|-------------------------|---------------------|-------|
| GET    | `/api/admin/users`      | List all users      | Admin |
| DELETE | `/api/admin/users/:id`  | Delete user         | Admin |
| GET    | `/api/admin/analytics`  | System analytics    | Admin |

### Health Check
| Method | Endpoint      | Description    | Auth |
|--------|--------------|---------------|------|
| GET    | `/api/health` | Service status | No   |

---

## 🔄 CI/CD Pipeline

### GitHub Actions (`.github/workflows/ci-cd.yml`)
- Runs on push to `main` and `develop` branches
- Steps: Lint → Test → Build → Deploy

### Jenkins (`Jenkinsfile`)
- Multi-stage pipeline
- Stages: Checkout → Build → Test → Docker Build → Deploy

---

## 🎨 Frontend Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Marketing landing page with features, testimonials |
| Login | `/login` | Email/password authentication |
| Register | `/register` | New user registration |
| Dashboard | `/dashboard` | Health overview, reminders, adherence |
| Medicines | `/medicines` | Medicine inventory management |
| Reminders | `/reminders` | Medicine history and tracking |
| Prescriptions | `/prescriptions` | Upload and manage prescriptions |
| Emergency | `/emergency` | SOS button and emergency contacts |
| AI Chatbot | `/chatbot` | Full-page AI health assistant |
| Profile | `/profile` | Personal and medical information |
| Admin | `/admin` | Admin panel (admin role only) |

---

## 📝 License

This project is built for educational and demonstration purposes.

---

**Built with ❤️ for better healthcare**
