-- PostgreSQL schema for NutriPlan
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  weight_kg REAL,
  height_cm REAL,
  activity_level TEXT,
  preferences JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE forum_posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE plans (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  plan JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
