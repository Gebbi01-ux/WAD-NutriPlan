# NutriPlan — Personalized Meal & Fitness Planner

A minimal full-stack starter for **NutriPlan** (React frontend + Node/Express backend + PostgreSQL).  
Theme: pastel blue and pastel gray.

## Features included
- Body input form (weight, height, activity, preferences)
- Simple algorithm to generate meal & workout plans
- Weekly calendar UI
- Recipe search stub (Spoonacular API placeholder)
- Simple forum (posts stored in backend; replace with DB)
- PostgreSQL schema file included

## How to run (locally)
1. Install Node 18+
2. Start backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. Start frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Update `.env` in backend with your Spoonacular key and DATABASE_URL.

This is a starter scaffold — extend algorithms, auth, and database integration for production.
