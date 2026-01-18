# Productivity Management Dashboard API

A robust backend API for a task management application, built with **Node.js**, **Express**, and **SQLite**. This system allows users to track tasks, view productivity analytics, and manage their workflow securely.

## 🚀 Features

*   **User Authentication**: Secure Registration and Login using JWT (JSON Web Tokens).
*   **Task Management**: Full CRUD capabilities for tasks (Title, Description, Priority, Status, Deadlines).
*   **Smart Filtering**: Search and filter tasks by status, priority, or keywords.
*   **Productivity Dashboard**: Real-time aggregation of productivity stats (Completion rate, Overdue tasks, etc.).
*   **Automated Status**: Logic to detect and flag overdue tasks.
*   **Secure**: Implements bcrypt hashing for passwords and Helmet for security headers.

## 🛠️ Technology Stack

*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: SQLite (using `sqlite3` for persistence)
*   **Auth**: JSON Web Tokens (JWT) & bcryptjs
*   **Utils**: Dotenv, Cors, Morgan

## ⚙️ Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Niharika-p-18/productivity-dashboard-api.git
    cd productivity-dashboard-api
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory (or use the defaults in `src/config/database.js`):
    ```env
    PORT=3000
    JWT_SECRET=your_super_secret_key
    DB_PATH=./productivity.sqlite
    ```

4.  **Run the Server**
    *   Development Mode (with Nodemon):
        ```bash
        npm run dev
        ```
    *   Production Mode:
        ```bash
        npm start
        ```

5.  **Verify Setup**
    Run the included verification script to test all endpoints:
    ```bash
    node verify.js
    ```

## 📡 API Endpoints

### Authentication
*   `POST /api/auth/register` - Create a new user account.
*   `POST /api/auth/login` - Authenticate and receive a Bearer Token.

### Tasks
*   `GET /api/tasks` - Retrieve tasks (Supports query params: `status`, `priority`, `search`).
*   `POST /api/tasks` - Create a new task.
*   `GET /api/tasks/:id` - Get details of a specific task.
*   `PUT /api/tasks/:id` - Update an existing task.
*   `DELETE /api/tasks/:id` - Delete a task.

### Dashboard
*   `GET /api/dashboard/stats` - Get aggregated productivity statistics.

## 📂 Project Structure

```
├── src/
│   ├── config/         # Database configuration
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Auth and security middleware
│   ├── models/         # Database models/queries
│   ├── routes/         # API Route definitions
│   ├── app.js          # Express app setup
│   └── server.js       # Entry point
├── verify.js           # Verification script
└── ...
```

## 🤝 Contributing
Feel free to open issues or submit pull requests to improve the project!
