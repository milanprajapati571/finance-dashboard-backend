# Finance Data Processing and Access Control Backend

**Developer:** Milan Prajapati  
**Contact:** milanprajapati571@gmail.com

## 📌 Project Overview

This project is a robust, RESTful API built for a role-based finance dashboard system. It provides a secure backend for managing user roles, handling financial transactions (income/expenses), and generating aggregated dashboard analytics. The system enforces strict Role-Based Access Control (RBAC) to ensure users can only access or modify data permitted by their assigned role.

## 🛠 Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs for password hashing
- **Deployment/Testing:** Local setup with an included automated Postman collection.

## ✨ Core Features

1. **User Authentication & Authorization:** Secure registration and login flow utilizing JWT.
2. **Strict Role-Based Access Control (RBAC):** Custom Express middleware intercepts requests, decodes the JWT, and blocks unauthorized actions before they reach the controller.
3. **Financial Records Management:** Full CRUD capabilities for tracking income and expenses, complete with category and date tracking.
4. **Data Aggregation Engine:** The dashboard summary endpoint (`/api/dashboard/summary`) utilizes MongoDB's native aggregation pipeline (`$group`, `$sum`) to calculate net balance and totals directly at the database level, ensuring high performance rather than computing large datasets in server memory.
5. **Input Validation & Error Handling:** Centralized error handling to prevent server crashes and return standard HTTP status codes (e.g., `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`).

---

## 🔐 Role & Access Matrix

The system revolves around three strict user roles. The backend enforces these boundaries on every protected route.

| Feature / Action             | **Viewer** | **Analyst** | **Admin** |
| :--------------------------- | :--------: | :---------: | :-------: |
| **View Individual Records**  |     ✅     |     ✅      |    ✅     |
| **View Dashboard Analytics** |     ❌     |     ✅      |    ✅     |
| **Create New Records**       |     ❌     |     ❌      |    ✅     |
| **Delete Records**           |     ❌     |     ❌      |    ✅     |
| **Manage Users**             |     ❌     |     ❌      |    ✅     |

---

## 🚀 Local Setup & Installation

**1. Clone the repository**

```bash
git clone <your-github-repo-url>
cd finance-dashboard-backend
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure Environment Variables**
Create a `.env` file in the root directory and add the following:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finance_dashboard  # Or your MongoDB Atlas connection string
JWT_SECRET=your_super_secret_jwt_key
```

**4. Start the Server**

```bash
# For standard start
npm start

# For development with auto-restart
npm run dev
```

The server will start on `http://localhost:5000`.

---

## 📡 API Documentation & Endpoints

### 1. Authentication Routes (`/api/auth`)

- `POST /register`
  - **Access:** Public
  - **Body:** `{ "email": "...", "password": "...", "role": "Admin" }`
  - **Description:** Creates a new user. Allowed roles: `Viewer`, `Analyst`, `Admin`.
- `POST /login`
  - **Access:** Public
  - **Body:** `{ "email": "...", "password": "..." }`
  - **Description:** Authenticates user and returns a signed JWT.

### 2. Financial Records Routes (`/api/records`)

- `GET /`
  - **Access:** Viewer, Analyst, Admin
  - **Header:** `Authorization: Bearer <token>`
  - **Description:** Fetches all financial records.
- `POST /`
  - **Access:** Admin Only
  - **Header:** `Authorization: Bearer <token>`
  - **Body:** `{ "amount": 5000, "type": "income", "category": "Salary", "description": "..." }`
  - **Description:** Creates a new financial record. Returns `403 Forbidden` if attempted by Viewer or Analyst.
- `DELETE /:id`
  - **Access:** Admin Only
  - **Header:** `Authorization: Bearer <token>`
  - **Description:** Deletes a specific record by its MongoDB ID.

### 3. Dashboard Routes (`/api/dashboard`)

- `GET /summary`
  - **Access:** Analyst, Admin
  - **Header:** `Authorization: Bearer <token>`
  - **Description:** Returns aggregated totals. Example response:
    ```json
    {
      "totalIncome": 5000,
      "totalExpenses": 1500,
      "netBalance": 3500
    }
    ```

---

## 🧪 Testing with Postman (Automated)

To make evaluation as smooth as possible, I have included an exported Postman collection in the root of this repository:
📄 `Finance Dashboard API.postman_collection.json`

**How to use it:**

1. Import the file into Postman.
2. The collection includes a script on the `Login` route. When you log in as a user, **Postman will automatically capture the JWT and apply it to all other requests.**
3. You can easily test the RBAC boundaries by logging in as a `Viewer`, and then attempting to run the `Create Record` request (which will automatically and correctly fail with a `403 Forbidden`).

---

## 🧠 Assumptions & Technical Trade-offs

- **Data Aggregation:** Instead of building a complex ORM relational setup, I utilized MongoDB's flexible schema and `$aggregate` pipelines. This is significantly faster for generating dashboard totals than querying all rows and calculating the sum in Node.js memory.
- **Authentication:** Assumed local JWT-based authentication is sufficient for the scope of this assignment, bypassing complex OAuth flows. The JWT is set to expire in 1 day.
- **Data Deletion:** Implemented hard-delete functionality for Admins to keep the CRUD flow simple for this assessment. In a production financial system, a soft-delete (flagging `isActive: false`) would be implemented to maintain strict auditing and historical accuracy.
- **Currency:** Assumed a single, standard integer currency base for all financial records to simplify aggregation logic.
