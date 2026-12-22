# 🌿 Plant Care Hub

A production-grade MERN application for AI-powered plant health monitoring, disease diagnosis, weather-based care advice, and multi-language support.

---

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express (MVC) |
| Database | MongoDB + Mongoose |
| Charts | Recharts |
| Icons | Lucide React |
| i18n | react-i18next (EN / HI / TE) |
| Image Storage | Cloudinary |
| PWA | vite-plugin-pwa |

---

## 📁 Project Structure

```
plant-care-hub/
├── backend/
│   ├── controllers/       # Business logic
│   ├── middleware/        # Error handler, validation
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express routes
│   ├── utils/             # Cloudinary, weather advice
│   ├── seed.js            # Sample data seeder
│   └── server.js          # Entry point
└── frontend/
    ├── public/            # Static assets, manifest
    └── src/
        ├── components/    # Navbar, PlantCard, Chatbot…
        ├── locales/       # en.json, hi.json, te.json
        ├── pages/         # Dashboard, Doctor, Weather…
        ├── utils/         # api.js, healthUtils, chatbot
        └── i18n.js        # i18next config
```

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plant-care-hub
OPENWEATHER_API_KEY=your_openweather_api_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PERENUAL_API_KEY=your_perenual_api_key
NODE_ENV=development
```

> All external API keys are optional. The app runs fully in **demo/mock mode** without them.

---

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB running locally (or Atlas URI)

### 1. Clone & Install

```bash
# Backend
cd backend
cp .env.example .env   # Fill in your keys
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Seed Sample Data

```bash
cd backend
npm run seed
```

### 3. Start Development Servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev       # Runs on http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev       # Runs on http://localhost:5173
```

### 4. Build for Production

```bash
cd frontend
npm run build     # Output: dist/
```

---

## 🌍 Multi-Language Support

The app ships with full translations in:
- 🇬🇧 **English** (`en.json`)
- 🇮🇳 **Hindi** (`hi.json`)
- 🇮🇳 **Telugu** (`te.json`)

Switch language using the **Globe** dropdown in the navbar. The selection persists via `localStorage`.

---

## 🌿 Features

| Feature | Description |
|---|---|
| **AI Plant Doctor** | Upload plant photo → get disease name, confidence %, and treatments |
| **Weather Care** | Enter city → get weather + plant care advice mapped to conditions |
| **Health Score** | Formula: `(water × 0.6) + (sun × 0.4)` with Good / Moderate / Poor status |
| **Analytics** | Recharts line + bar charts, health history trends |
| **Plant Library** | Search real plants via Perenual API (mock fallback included) |
| **Chatbot** | Keyword-based floating assistant (multilingual) |
| **PWA** | Installable, offline-capable via service worker |
| **Cloudinary** | Image upload & storage for plant photos |

---

## 🔌 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/plants` | List all plants |
| POST | `/api/plants` | Create plant |
| PUT | `/api/plants/:id` | Update plant |
| DELETE | `/api/plants/:id` | Delete plant |
| POST | `/api/diagnose` | Diagnose plant (image upload) |
| GET | `/api/weather?city=X&lang=Y` | Weather + care advice |
| GET | `/api/library?q=X` | Search plant library |
| GET | `/api/analytics` | Health analytics |

---

## 🧪 Health Score Formula

```
Score = (waterLevel × 0.6) + (sunlight × 0.4)

Status:
  ≥ 70  → Good     ✅
  ≥ 40  → Moderate ⚠️
  < 40  → Poor     ❌
```

---

## 📦 Production Notes

- Replace mock AI diagnosis with a real ML API (e.g. Google Vision, Plant.id)
- Add JWT authentication for multi-user support
- Configure CORS `origin` in `server.js` for your production domain
- Use MongoDB Atlas for cloud database
- Deploy frontend to Vercel / Netlify, backend to Railway / Render

---

## 📄 License

MIT © Plant Care Hub
