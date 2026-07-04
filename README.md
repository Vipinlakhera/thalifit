# ThaliFit — Indian Thali-Based Diet Planner (MERN)

Yeh ek generic "calorie counter" nahi hai. ThaliFit ka poora concept iss idea par based hai
ki ek healthy Indian meal ka structure calorie count se zyada, **plate ka balance** hota hai —
traditional thali mein anaj (roti/chawal), dal/protein, sabzi aur salad/raita ka ek proportion
hota hai. ICMR-NIN ki "My Plate" guidance se inspired, is app ka signature feature hai:

**Plate Balance Score (0-100)** — har logged meal ko yeh batata hai ki wo ideal thali ratio
(25% anaj, 25% dal/protein, 35% sabzi, 15% salad-raita) ke kitna kareeb hai.

## Features

- JWT authentication (register/login)
- Profile-based BMR (Mifflin-St Jeor) + TDEE + goal-adjusted calorie & macro targets
- Real Indian food database (30+ dishes: North/South/East/West, veg/non-veg/vegan) tagged
  by thali category
- Auto-generated daily thali plan (breakfast/lunch/dinner) matching your calorie target
- Meal logging with instant Plate Balance Score + macro totals
- Daily streak tracking
- Progress page with calorie & plate-score trend chart (recharts)

## Tech Stack

- **MongoDB** + Mongoose
- **Express** (REST API)
- **React** (Vite) + Tailwind CSS + React Router + Recharts
- **Node.js** + JWT + bcrypt

## Project Structure

```
diet-planner/
├── backend/
│   ├── models/         User, Food, MealLog
│   ├── routes/         auth, profile, food, log, plan
│   ├── middleware/      auth.js (JWT guard)
│   ├── utils/           calculations.js (BMR/TDEE + Plate Balance Score algorithm)
│   ├── data/             seedFoods.js (real Indian food dataset)
│   └── server.js
└── frontend/
    └── src/
        ├── pages/        Landing, Login, Register, Profile, Dashboard, PlanToday, LogMeal, Progress
        ├── components/   Navbar, PlateBalanceRing (signature SVG chart), ProtectedRoute
        ├── context/      AuthContext
        └── api/          axios instance
```

## Setup

### 1. MongoDB
Make sure MongoDB is running locally (`mongod`) or use a MongoDB Atlas connection string.

### 2. Backend

```bash
cd backend
cp .env.example .env      # edit MONGO_URI and JWT_SECRET
npm install
npm run seed               # loads the Indian food database
npm run dev                 # starts API on http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                 # starts app on http://localhost:5173
```

### 4. Use the App

1. Register a new account
2. Fill your profile (age, gender, height, weight, activity, goal, diet type, region)
3. Check your calorie/macro targets on the Profile page
4. Go to **Aaj ki Thali** to see an auto-generated balanced meal plan
5. Log real meals on **Meal Log** and see your Plate Balance Score
6. Track trends on **Progress**

## Notes / Next Steps

- The food database in `backend/data/seedFoods.js` is a starter set — add more regional
  dishes freely, they'll automatically flow into search, plan generation, and scoring.
- `JWT_SECRET` must be changed to a long random string before any real deployment.
- For production, set `CLIENT_URL` (backend) and `VITE_API_URL` (frontend) to your deployed URLs.
