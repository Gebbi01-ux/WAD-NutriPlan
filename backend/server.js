require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default:fetch})=>fetch(...args));
const app = express();
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// PostgreSQL storage via pool
async function saveUser(data) {
  const result = await pool.query(
    `INSERT INTO users (name, weight_kg, height_cm, activity_level, preferences)
     VALUES ($1,$2,$3,$4,$5) RETURNING id`,
    [data.name, data.weight_kg, data.height_cm, data.activity, JSON.stringify(data.preferences)]
  );
  return result.rows[0].id;
}

async function savePlan(userId, plan) {
  await pool.query(
    `INSERT INTO plans (user_id, plan) VALUES ($1,$2)`,
    [userId, JSON.stringify(plan)]
  );
}

async function getForumPosts() {
  const result = await pool.query(`SELECT * FROM forum_posts ORDER BY created_at DESC`);
  return result.rows;
}

async function addForumPost(content) {
  const result = await pool.query(
    `INSERT INTO forum_posts (user_id, content) VALUES (1,$1) RETURNING *`,
    [content]
  );
  return result.rows[0];
}

function calculateCalories({weight_kg, height_cm, age=30, sex='male', activity='moderate', goal='maintain'}) {
  // Simple Mifflin-St Jeor approximation
  const bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + (sex === 'male' ? 5 : -161);
  const activityFactors = {sedentary:1.2, light:1.375, moderate:1.55, active:1.725, very:1.9};
  const factor = activityFactors[activity] || 1.55;
  let cals = Math.round(bmr * factor);
  if (goal === 'lose') cals -= 500;
  if (goal === 'gain') cals += 400;
  return cals;
}

function generatePlan(user) {
  const calories = calculateCalories(user);
  // Very simple meal distribution
  const meals = [
    {name:'Breakfast', cal: Math.round(calories * 0.25)},
    {name:'Lunch', cal: Math.round(calories * 0.35)},
    {name:'Snack', cal: Math.round(calories * 0.1)},
    {name:'Dinner', cal: Math.round(calories * 0.3)}
  ];
  const workouts = [];
  for (let i=1;i<=7;i++){
    workouts.push({
      day: i,
      type: i%2===0 ? 'Cardio' : 'Strength',
      duration_min: i%2===0 ? 30 : 40
    });
  }
  return {calories, meals, workouts};
}

// Save user to DB
app.post('/api/user', async (req, res) => {
  try {
    const id = await saveUser(req.body);
    res.json({ id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Generate plan and save
app.post('/api/generate-plan', async (req, res) => {
  try {
    const user = req.body;
    const plan = generatePlan(user);
    const userId = await saveUser(user);
    await savePlan(userId, plan);
    res.json({ plan });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Forum endpoints
app.get('/api/forum', async (req, res) => {
  try {
    const posts = await getForumPosts();
    res.json({ posts });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/forum', async (req, res) => {
  try {
    const post = await addForumPost(req.body.content);
    res.json({ post });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});


app.listen(PORT, ()=> console.log('NutriPlan backend running on', PORT));

app.get('/', (req, res) => {
  res.send('NutriPlan API is running 🚀');
});

