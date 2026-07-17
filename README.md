# Task Manager Web Application

A full-stack **Task Manager Application** built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.

This application allows users to register, login, and manage their daily tasks securely.

---

## 🚀 Features

- User Authentication (Register/Login)
- JWT based secure authentication
- Password encryption using bcrypt
- Create new tasks
- View all tasks
- Update tasks
- Delete tasks
- Mark tasks as completed
- Protected routes
- Responsive UI
- REST API integration

---

## 📸 Screenshots

### Login Page
<img width="931" height="883" alt="image" src="https://github.com/user-attachments/assets/331428ff-2524-4d40-a971-c1208b2c9a3c" />



### Register Page
<img width="756" height="579" alt="image" src="https://github.com/user-attachments/assets/6d7ae534-7315-40ba-826f-5e54b8fd42b6" />



### Dashboard
<img width="355" height="510" alt="image" src="https://github.com/user-attachments/assets/68e51c3b-0917-4625-b9e8-a5b46cd6d8fd" />


---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

## Tools

- Git
- GitHub
- VS Code
- Postman

---

# 📁 Project Structure

```
task-manager
│
├── task-manager-frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   │
│   └── package.json
│
├── task-manager-backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── server.js
│   └── package.json
│
├── screenshots
│   ├── login.png
│   ├── register.png
│   └── dashboard.png
│
└── README.md
```

---

# ⚙️ Installation & Setup

## Clone Repository

```bash
git clone <your-github-repository-url>
```

Go inside project folder:

```bash
cd task-manager
```

---

# Backend Setup

Open terminal:

```bash
cd task-manager-backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal:

```bash
cd task-manager-frontend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔐 Authentication Flow

1. User registers an account
2. Password is encrypted using bcrypt
3. User logs in
4. Backend generates JWT token
5. Token is used for protected task operations

---

# 📌 API Endpoints

## Authentication

### Register User

```
POST /api/auth/register
```

### Login User

```
POST /api/auth/login
```

---

## Tasks

### Get Tasks

```
GET /api/tasks
```

### Create Task

```
POST /api/tasks
```

### Update Task

```
PUT /api/tasks/:id
```

### Delete Task

```
DELETE /api/tasks/:id
```

---

# 🔒 Environment Variables

The following files are ignored:

```
.env
node_modules
```

Sensitive information is not uploaded to GitHub.

---

# 🚀 Future Improvements

- Add task priority
- Add due dates
- Add reminders
- Add dark mode
- Deploy application
- Add email verification

---

# 👩‍💻 Author

**Manshi Rai**

🎓 B.Tech Computer Science Student

💻 Full Stack Developer

🔗 GitHub: https://github.com/manshirai09

💼 LinkedIn: *https://www.linkedin.com/in/manshi-rai09/*


---

# 📄 License

This project is created for learning and internship purposes.
