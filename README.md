# Expense Management System (MERN)

A simple MERN stack expense management system for tracking income and expenses with filters, transaction history, and summary cards.

## Tech Stack

- MongoDB
- Express.js
- React + Vite
- Node.js

## Project Structure

```text
project/
  client/
  server/
```

## Quick Start

```bash
npm run install-all
```

Then start each side in a separate terminal:

```bash
npm run server
npm run client
```

## Backend Setup

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Set these values in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/expense-manager
JWT_SECRET=your-secure-secret
```

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

## Features

- Register and login for multiple user accounts
- JWT-protected APIs with per-user expense data isolation
- Add income and expense transactions
- Edit and delete transactions
- Filter by title, type, category, and month
- Dashboard cards for income, expense, and balance
- Pie and line chart analytics
- REST API backed by MongoDB

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/expenses`
- `POST /api/expenses`
- `PUT /api/expenses/:id`
- `DELETE /api/expenses/:id`
