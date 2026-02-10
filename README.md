# Online Donation Platform - Setup Guide

This project consists of a React frontend and a Node.js backend.

## 🚀 How to Run

### 1. Backend Setup
1. Open a terminal in `server/`.
2. Run `npm install`.
3. Create a `.env` file (one has been provided for you) and add your `STRIPE_SECRET_KEY`.
4. Start the server:
   ```bash
   node index.js
   ```

### 2. Frontend Setup
1. Open a terminal in `client/`.
2. Run `npm install`.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## ✨ Features
- **Glassmorphism UI**: High-end visual effects with blurred backgrounds and floating blobs.
- **Embedded Quotes**: Inspirational quotes that rotate every 6 seconds to encourage giving.
- **Campaign Management**: Pre-configured campaign cards with progress tracking.
- **Payment Gateway**: Integration-ready Stripe setup for secure contributions.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Framer Motion (Animations), Lucide (Icons), CSS.
- **Backend**: Node.js, Express, Stripe API.
