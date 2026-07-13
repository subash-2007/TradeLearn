# TradeLearn – AI-Powered Stock Learning & Virtual Trading Platform

## Overview

TradeLearn is a full-stack MERN application designed to help users learn stock market investing through a risk-free virtual trading environment. The platform integrates real-time market data, interactive stock charts, AI-powered assistance, educational content, portfolio management, and performance analytics to provide a practical and engaging learning experience for beginners and aspiring investors.

---

## Features

- Virtual Stock Trading (Paper Trading)
- Real-Time Stock Market Data
- Interactive Stock Charts
- Portfolio Management
- Watchlist Management
- AI Investment Chatbot
- Learning Modules
- Daily Quizzes and Assessments
- Leaderboard and Rankings
- Company Search
- Market News Integration
- Profit and Loss Analytics
- User Dashboard
- Notifications and Alerts
- Secure Authentication (JWT)
- Responsive User Interface
- Dark and Light Mode

---

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Chart.js / Recharts

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt.js
- REST APIs

### Database
- MongoDB
- Mongoose

### External APIs
- Yahoo Finance API / Alpha Vantage API
- OpenAI API / Gemini API

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Project Structure

```text
TradeLearn/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
├── README.md
└── LICENSE
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/tradelearn.git
cd tradelearn
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

OPENAI_API_KEY=your_openai_api_key

STOCK_API_KEY=your_stock_api_key
```

---

## Running the Project

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

---

## Modules

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Encryption

### Dashboard
- Portfolio Overview
- Market Summary
- Learning Progress
- Watchlist

### Virtual Trading
- Buy Stocks
- Sell Stocks
- Transaction History
- Portfolio Tracking
- Profit and Loss Calculation

### Learning Platform
- Beginner Guides
- Stock Market Tutorials
- Investment Strategies
- Interactive Quizzes

### AI Assistant
- Investment Guidance
- Stock Market Concepts
- Learning Support
- Frequently Asked Questions

### Analytics
- Portfolio Performance
- Investment Reports
- Trading Statistics
- Leaderboard Rankings

---

## Security

- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Input Validation
- Environment Variable Protection
- REST API Security

---

## Future Enhancements

- AI-Based Stock Recommendations
- Social Trading Community
- Real-Time News Sentiment Analysis
- Cryptocurrency Trading Simulation
- Mobile Application
- Email Notifications
- Multi-Language Support
- Advanced Portfolio Analytics
- Trading Challenges
- Certificate Generation

---

## Learning Outcomes

- Full-Stack MERN Development
- REST API Development
- MongoDB Database Design
- JWT Authentication
- API Integration
- Responsive UI Design
- State Management
- Real-Time Data Handling
- AI API Integration
- Secure Web Application Development

---

## License

This project is developed for educational and portfolio purposes.
