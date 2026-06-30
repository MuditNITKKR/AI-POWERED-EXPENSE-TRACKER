# AI-Powered Expense Tracker 💰🤖

An intelligent full-stack expense management application that helps users track income and expenses, manage budgets, visualize spending patterns, and receive AI-generated financial insights and savings recommendations using Google's Gemini AI.

## 🚀 Features

### 🔐 Authentication & Security

* User Registration and Login
* JWT-based Authentication
* Password Hashing using bcrypt
* Protected API Routes
* Secure PostgreSQL Database Integration

### 💵 Expense & Income Management

* Add Income and Expense Transactions
* Edit Existing Transactions
* Delete Transactions
* Categorize Transactions
* Transaction Search and Filtering
* Date-wise Transaction Tracking

### 📊 Dashboard Analytics

* Monthly Income Summary
* Monthly Expense Summary
* Current Balance Calculation
* Savings Rate Analysis
* Category-wise Spending Breakdown
* Monthly Financial Trends

### 🎯 Budget Management

* Create Monthly Budgets
* Track Budget Utilization
* Remaining Budget Calculation
* Budget Performance Monitoring

### 🤖 AI Financial Assistant

Powered by Google Gemini AI:

* Personalized Financial Insights
* Monthly Spending Analysis
* Budget Alerts and Recommendations
* Savings Suggestions
* Spending Pattern Analysis
* Financial Health Reports

### 📈 Data Visualization

* Income vs Expense Trends
* Category-wise Spending Charts
* Monthly Analytics Dashboard
* Financial Performance Overview

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* PostgreSQL
* JWT Authentication
* bcrypt
* Google Gemini AI API

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router

### Database

* PostgreSQL

### AI Integration

* Google Gemini API

---

## 📂 Project Structure

```bash
project-root/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── db.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── context/
│   │
│   └── public/
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-powered-expense-tracker.git
cd ai-powered-expense-tracker
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=8000

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_API_KEY=your_gemini_api_key
```

---

## ▶️ Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```bash
http://localhost:8000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

## 🔄 Application Workflow

### User Authentication

1. User registers an account.
2. Password is hashed using bcrypt.
3. User logs in.
4. JWT token is generated.
5. Protected APIs use JWT verification middleware.

### Expense Tracking

1. User adds income or expense transactions.
2. Data is stored in PostgreSQL.
3. Dashboard updates automatically.
4. Charts and analytics are generated.

### AI Insight Generation

1. Financial data is collected from the database.
2. Spending patterns are analyzed.
3. Data is sent to Gemini AI.
4. AI generates:

   * Financial insights
   * Budget recommendations
   * Savings suggestions
5. Results are displayed on the dashboard.

---

## 📊 Database Entities

### Users

Stores user account information.

### Categories

Stores transaction categories.

### Transactions

Stores income and expense records.

### Budgets

Stores user-defined spending limits.

---

## 🔒 Security Features

* Password Hashing (bcrypt)
* JWT Authentication
* Protected API Routes
* Environment Variable Protection
* SQL Injection Prevention using Parameterized Queries

---

## 🎯 Future Enhancements

* OCR-based Bill Scanning
* Voice Expense Entry
* Recurring Transactions
* Financial Goal Tracking
* Investment Tracking
* Multi-Currency Support
* Export Reports to PDF
* Mobile Application

---

## 💡 Why This Project?

Traditional expense trackers only store financial data. This project goes a step further by integrating Generative AI to provide personalized financial intelligence, helping users make smarter financial decisions and improve saving habits.

---

## 👨‍💻 Author

Developed as a Full-Stack AI Project using Node.js, React, PostgreSQL, and Google Gemini AI.
