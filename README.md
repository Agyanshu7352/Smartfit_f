# SmartFit Designer

> **AI-Powered Body Type Detection & Outfit Recommendation System**

SmartFit Designer is a full-stack web application that uses computer vision to detect a user's body type from a full-body photograph and provides personalized outfit recommendations based on body shape, occasion, and style preferences — with direct shopping links to major Indian e-commerce platforms.

---

## Table of Contents

- [System Architecture](#system-architecture)
- [How It Works — Workflow](#how-it-works--workflow)
- [AI/ML Pipeline](#aiml-pipeline)
- [Outfit Recommendation Algorithm](#outfit-recommendation-algorithm)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Setup & Installation](#setup--installation)
- [Future Scope](#future-scope)

---

## System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│            React 18 + Vite + Tailwind CSS v4                 │
│                                                              │
│  ┌──────────┐  ┌───────────────┐  ┌────────────────────────┐ │
│  │   Hero   │  │   AI Demo     │  │   Outfit Recommender   │ │
│  │ Landing  │  │ Photo Upload  │  │  Occasion + Style Pick │ │
│  │          │  │ Body Results  │  │  Outfit Cards + Links  │ │
│  └──────────┘  └──────┬────────┘  └──────────┬─────────────┘ │
│                       │                      │               │
│  ┌──────────┐  ┌──────┴────────┐  ┌──────────┴─────────────┐ │
│  │Showcase  │  │  Dashboard    │  │   Profile Page         │ │
│  │Trending  │  │  History      │  │   User Settings        │ │
│  │ Outfits  │  │  Body Stats   │  │   Preferences          │ │
│  └──────────┘  └───────────────┘  └────────────────────────┘ │
└──────────────────────────┬───────────────────────────────────┘
                           │  REST API (HTTP/JSON)
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                        BACKEND                               │
│                   FastAPI (Python 3.11+)                      │
│                                                              │
│  ┌──────────┐  ┌────────────────┐  ┌───────────────────────┐ │
│  │Auth API  │  │Body Analysis   │  │  Recommendation API   │ │
│  │JWT Tokens│  │MediaPipe Pose  │  │  Rule-Based Scoring   │ │
│  │Register  │  │33 Landmarks    │  │  Shopping Links Gen   │ │
│  │Login     │  │Classification  │  │  History Tracking     │ │
│  └──────────┘  └────────────────┘  └───────────────────────┘ │
│                                                              │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │               SQLite Database (SQLAlchemy ORM)           │ │
│  │  Users | Profiles | BodyAnalyses | Recommendations       │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

---

## How It Works — Workflow

```
  ┌─────────────┐         ┌──────────────────┐         ┌────────────────────┐
  │  1. UPLOAD   │────────▶│  2. AI DETECTION  │────────▶│ 3. RECOMMENDATION  │
  │  Full-body   │         │  MediaPipe Pose   │         │  Rule-based engine │
  │  photo       │         │  Landmarker       │         │  scores outfits    │
  └─────────────┘         └──────────────────┘         └────────────────────┘
                                   │                            │
                                   ▼                            ▼
                          ┌──────────────────┐         ┌────────────────────┐
                          │  Body Type:       │         │  Top 6 outfits     │
                          │  • Hourglass  ⌛  │         │  + Styling tips     │
                          │  • Pear       🍐  │         │  + Color palettes   │
                          │  • Rectangle  ▬   │         │  + Shopping links   │
                          │  • Apple      🍎  │         │    (Amazon, Myntra, │
                          │  • Inv. Triangle 🔻│         │     Flipkart, Ajio) │
                          └──────────────────┘         └────────────────────┘
```

**Step-by-step flow:**

1. **User uploads** a full-body photo (JPG/PNG/WebP, max 16 MB)
2. **Image decoded** from Base64 → RGB NumPy array via Pillow
3. **MediaPipe Pose Landmarker** detects 33 body landmarks on the image
4. **Key landmarks extracted**: Left/Right Shoulder (#11, #12) and Left/Right Hip (#23, #24)
5. **Measurements calculated**:
   - `shoulder_width` = Euclidean distance between shoulder landmarks
   - `hip_width` = Euclidean distance between hip landmarks
   - `waist_width` = estimated as `(shoulder + hip) / 2 × 0.85`
   - `shoulder_hip_ratio` = shoulder_width ÷ hip_width
   - `waist_hip_ratio` = waist_width ÷ hip_width
6. **Body type classified** using ratio-based thresholds (see below)
7. **Styling tips** returned based on detected body type
8. **Outfit recommendations** generated based on body type + selected occasion
9. **Shopping links** generated for Amazon, Myntra, Flipkart, Ajio, ASOS

---

## AI/ML Pipeline

### Model Used: MediaPipe Pose Landmarker (Lite)

| Property | Value |
|----------|-------|
| **Model** | BlazePose (Google MediaPipe) |
| **Variant** | `pose_landmarker_lite.task` |
| **Model Size** | ~5.5 MB |
| **Landmarks Detected** | 33 body keypoints |
| **Input** | Single RGB image |
| **Inference Mode** | CPU (no GPU required) |
| **Latency** | ~100–300ms per image |
| **Framework** | MediaPipe Tasks API (Python) |

### 33 Landmark Points (BlazePose)

```
 0: Nose                    17: Left Pinky
 1: Left Eye (inner)        18: Right Pinky
 2: Left Eye                19: Left Index
 3: Left Eye (outer)        20: Right Index
 4: Right Eye (inner)       21: Left Thumb
 5: Right Eye               22: Right Thumb
 6: Right Eye (outer)       23: Left Hip          ← USED
 7: Left Ear                24: Right Hip          ← USED
 8: Right Ear               25: Left Knee
 9: Mouth (left)            26: Right Knee
10: Mouth (right)           27: Left Ankle
11: Left Shoulder           ← USED                28: Right Ankle
12: Right Shoulder          ← USED                29: Left Heel
13: Left Elbow              30: Right Heel
14: Right Elbow             31: Left Foot Index
15: Left Wrist              32: Right Foot Index
16: Right Wrist
```

**We primarily use landmarks #11, #12, #23, #24** to calculate shoulder and hip widths.

### Body Type Classification Algorithm

```python
# Ratio-based decision tree

shoulder_hip_ratio = shoulder_width / hip_width
waist_hip_ratio   = waist_width / hip_width

if 0.95 ≤ shoulder_hip_ratio ≤ 1.05 AND waist_hip_ratio < 0.75:
    → HOURGLASS   (shoulders ≈ hips, narrow waist)

elif shoulder_hip_ratio < 0.90:
    → PEAR        (hips wider than shoulders)

elif shoulder_hip_ratio > 1.10:
    → INVERTED TRIANGLE  (shoulders wider than hips)

elif waist_hip_ratio > 0.85:
    → APPLE       (wider midsection)

else:
    → RECTANGLE   (shoulders ≈ hips ≈ waist)
```

### Classification Thresholds

| Body Type | Shoulder/Hip Ratio | Waist/Hip Ratio | Confidence Range |
|-----------|-------------------|-----------------|-----------------|
| **Hourglass** | 0.95 – 1.05 | < 0.75 | 85–95% |
| **Pear** | < 0.90 | Any | 80–95% |
| **Inverted Triangle** | > 1.10 | Any | 80–95% |
| **Apple** | Any | > 0.85 | 75–95% |
| **Rectangle** | 0.90 – 1.10 | 0.75 – 0.85 | ~70% (fallback) |

### Model Configuration

```python
PoseLandmarkerOptions(
    running_mode       = RunningMode.IMAGE,
    num_poses          = 1,
    min_pose_detection_confidence  = 0.5,
    min_pose_presence_confidence   = 0.5,
    min_tracking_confidence        = 0.5,
)
```

---

## Outfit Recommendation Algorithm

The recommendation engine is a **rule-based weighted scoring system** (not ML-based).

### Scoring Formula

```
Total Score = Body Match (40) + Color (20) + Budget (15) + Season (10) + Trending (10) + Style (5)
                                                                              Max = 100 points
```

| Factor | Max Points | How It Works |
|--------|-----------|-------------|
| **Body Type + Occasion Match** | 40 | Perfect match if outfit is in the database for this body type + occasion |
| **Color Compatibility** | 20 | Hex color distance between user's preferred colors and outfit palette |
| **Budget Match** | 15 | Low/Moderate/High alignment (0 diff = 15, 1 diff = 9, 2 diff = 3) |
| **Season Match** | 10 | Exact season match = 10, "all" season = 8, mismatch = 3 |
| **Trending Bonus** | 10 | +10 if outfit is marked as trending |
| **Style Preference** | 5 | Keyword matching against outfit name/description |

### Outfit Database

| Metric | Count |
|--------|-------|
| **Body types covered** | 5 (Hourglass, Pear, Rectangle, Apple, Inverted Triangle) |
| **Occasions** | 8 (Wedding, Party, Casual, Office, Date Night, Festival, Gym, Interview) |
| **Gender categories** | 4 (Women, Men, Boys, Girls) |
| **Total curated outfits** | 60+ unique outfit combinations |
| **Shopping platforms** | 5 (Amazon, Myntra, Flipkart, Ajio, ASOS) |

### Shopping Link Generation

```
For each outfit item:
  search_query = "silk wrap saree women wedding"
  
  → Amazon:   https://www.amazon.in/s?k=silk+wrap+saree+women+wedding
  → Myntra:   https://www.myntra.com/silk+wrap+saree+women+wedding
  → Flipkart: https://www.flipkart.com/search?q=silk+wrap+saree+women+wedding
  → Ajio:     https://www.ajio.com/search/?text=silk+wrap+saree+women+wedding
  → ASOS:     https://www.asos.com/search/?q=silk+wrap+saree+women+wedding
```

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.3 | UI library — component-based SPA |
| **Vite** | 5.3 | Build tool — fast HMR, modern bundling |
| **Tailwind CSS** | 4.2 | Utility-first CSS framework |
| **Framer Motion** | 11.3 | Animations and transitions |
| **React Router DOM** | 7.13 | Client-side routing |
| **Lucide React** | 1.7 | Icon library |
| **Three.js / R3F** | 0.167 | 3D elements (Hero section) |

### Backend

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Python** | 3.11+ | Backend language |
| **FastAPI** | 0.115 | Async REST API framework with auto-docs |
| **Uvicorn** | 0.32 | ASGI server |
| **SQLAlchemy** | 2.0 | ORM for database operations |
| **Pydantic** | 2.10 | Request/response validation |
| **MediaPipe** | 0.10.18 | Pose landmark detection (AI) |
| **OpenCV** | 4.10 | Image processing |
| **Pillow** | 11.0 | Image decoding |
| **NumPy** | 1.26 | Numerical computations |
| **python-jose** | 3.3 | JWT token generation |
| **Passlib + Bcrypt** | 1.7 | Password hashing |

### Database

| Technology | Purpose |
|-----------|---------|
| **SQLite** | Development database (file-based, zero config) |
| **SQLAlchemy ORM** | Database abstraction layer |

### Infrastructure

| Tool | Purpose |
|------|---------|
| **Docker** | Containerization |
| **Docker Compose** | Multi-service orchestration |

---

## Project Structure

```
smartfit/
│
├── Backend/
│   ├── app/
│   │   ├── api/                    # API Route Handlers
│   │   │   ├── auth.py             # Registration, Login, JWT
│   │   │   ├── body_analysis.py    # Photo upload, ML analysis
│   │   │   ├── recommendations.py  # Outfit generation engine
│   │   │   ├── inspiration.py      # Trending outfits browse
│   │   │   └── profile.py          # User profile CRUD
│   │   │
│   │   ├── core/                   # Core Config
│   │   │   ├── config.py           # Environment settings
│   │   │   └── security.py         # JWT + password hashing
│   │   │
│   │   ├── db/
│   │   │   └── database.py         # SQLAlchemy engine + session
│   │   │
│   │   ├── ml/                     # AI/ML Module
│   │   │   ├── body_detector.py    # MediaPipe pose detection + classification
│   │   │   ├── outfit_recommender.py  # Scoring algorithm
│   │   │   ├── outfit_dataset.py   # 60+ curated outfits database
│   │   │   └── models/
│   │   │       └── pose_landmarker_lite.task  # Pre-trained model (5.5 MB)
│   │   │
│   │   ├── models/
│   │   │   └── models.py           # SQLAlchemy table definitions
│   │   │
│   │   └── schemas/
│   │       └── schemas.py          # Pydantic request/response models
│   │
│   ├── main.py                     # FastAPI app entry point
│   ├── requirements.txt            # Python dependencies
│   ├── Dockerfile                  # Backend container
│   └── docker-compose.yml          # Full-stack orchestration
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── sections/           # Page sections
│   │   │   │   ├── Hero.jsx        # Landing hero with animations
│   │   │   │   ├── AIDemo.jsx      # Photo upload + body results
│   │   │   │   ├── Recommendations.jsx  # Occasion picker + outfit cards
│   │   │   │   ├── Showcase.jsx    # Trending outfit gallery
│   │   │   │   ├── Dashboard.jsx   # User dashboard with tabs
│   │   │   │   ├── HowItWorks.jsx  # 3-step explainer
│   │   │   │   └── Testimonials.jsx
│   │   │   ├── ui/                 # Reusable UI components
│   │   │   ├── auth/               # Login/Register modal
│   │   │   └── layout/             # Nav + Footer
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Authentication state management
│   │   ├── api/
│   │   │   └── client.js           # HTTP client (fetch wrapper)
│   │   ├── pages/                  # Route-level pages
│   │   ├── styles/
│   │   │   └── globals.css         # Design system tokens
│   │   └── App.jsx                 # Root component + routing
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── .gitignore
└── README.md                       # ← This file
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | ✗ | Create new user account |
| POST | `/api/v1/auth/login` | ✗ | Login, returns JWT tokens |
| POST | `/api/v1/auth/refresh` | ✓ | Refresh access token |

### Body Analysis
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/body/analyze` | ✓ | Analyze body type (saves to DB) |
| POST | `/api/v1/body/test-analyze` | ✗ | Analyze body type (guest, no save) |
| GET | `/api/v1/body/history` | ✓ | Get user's past analyses |
| GET | `/api/v1/body/{id}` | ✓ | Get specific analysis by ID |
| DELETE | `/api/v1/body/{id}` | ✓ | Delete an analysis |

### Recommendations
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/recommend/generate` | Optional | Generate outfit recommendations |
| GET | `/api/v1/recommend/history` | ✓ | Get past recommendations |

### Inspiration
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/inspiration/trending` | ✗ | Browse trending outfits |

### Profile
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/profile/` | ✓ | Get user profile |
| PUT | `/api/v1/profile/` | ✓ | Update user profile |
| GET | `/api/v1/profile/preferences` | ✓ | Get style preferences |
| PUT | `/api/v1/profile/preferences` | ✓ | Update style preferences |

---

## Database Schema

```
┌──────────────┐       ┌───────────────────┐       ┌──────────────────┐
│    users     │       │  user_profiles    │       │  body_analyses   │
├──────────────┤       ├───────────────────┤       ├──────────────────┤
│ id (PK)      │◄──┐   │ id (PK)           │       │ id (PK)          │
│ email        │   ├──▶│ user_id (FK)      │   ┌──▶│ user_id (FK)     │
│ password_hash│   │   │ body_type         │   │   │ body_type        │
│ first_name   │   │   │ height            │   │   │ confidence_score │
│ last_name    │   │   │ weight            │   │   │ measurements     │
│ is_active    │   │   │ preferred_style   │   │   │ created_at       │
│ created_at   │   │   │ preferred_colors  │   │   └──────────────────┘
└──────────────┘   │   │ budget_range      │   │
                   │   └───────────────────┘   │   ┌──────────────────┐
                   │                           │   │ recommendations  │
                   │                           │   ├──────────────────┤
                   ├───────────────────────────┼──▶│ id (PK)          │
                   │                           │   │ user_id (FK)     │
                   │                           └───│ body_analysis_id │
                   │                               │ occasion         │
                   │                               │ style            │
                   │                               │ outfit_data      │
                   │                               │ confidence_score │
                   │                               │ created_at       │
                   │                               └──────────────────┘
                   │
                   │   ┌──────────────────┐    ┌──────────────────┐
                   ├──▶│   feedback       │    │ shopping_clicks  │
                   │   ├──────────────────┤    ├──────────────────┤
                   │   │ id (PK)          │    │ id (PK)          │
                   │   │ user_id (FK)     │    │ user_id (FK)     │
                   │   │ recommendation_id│    │ recommendation_id│
                   │   │ rating (1-5)     │    │ platform         │
                   │   │ feedback_text    │    │ item_name        │
                   │   └──────────────────┘    │ clicked_at       │
                   │                           └──────────────────┘
```

---

## Setup & Installation

### Prerequisites

- Python 3.11+
- Node.js 18+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/smartfit-designer.git
cd smartfit-designer
```

### 2. Backend Setup

```bash
cd Backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Download ML model (required)
# Place pose_landmarker_lite.task in Backend/app/ml/models/
# Download from: https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task

# Create .env file (copy from .env.example and update)
cp .env.example .env

# Run the backend server
python main.py
# Server runs at http://localhost:8000
# API docs at  http://localhost:8000/docs
```

### 3. Frontend Setup

```bash
cd Frontend

# Install dependencies
npm install

# Run development server
npm run dev
# App runs at http://localhost:5173
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation (Swagger)**: http://localhost:8000/docs

---

## Key Features

| Feature | Description | Status |
|---------|-------------|--------|
| 📸 AI Body Detection | Upload photo → detect body type using MediaPipe | ✅ Working |
| 👗 Outfit Recommendations | Body type + occasion → ranked outfit suggestions | ✅ Working |
| 🛒 Shopping Links | Direct links to Amazon, Myntra, Flipkart, Ajio, ASOS | ✅ Working |
| 🔐 User Authentication | JWT-based registration, login, token refresh | ✅ Working |
| 📊 Dashboard | Scan history, body analysis stats, style preferences | ✅ Working |
| ✨ Outfit Inspiration | Browse trending outfits with style filters | ✅ Working |
| 👤 User Profile | Body measurements, style DNA, preferences | ✅ Working |
| 🎨 Premium UI | Dark luxury design with animations | ✅ Working |

---

## Screenshots

> Add screenshots of the running application here before presenting.

---

## Future Scope

- **Gender-aware body detection** — Different classification thresholds for men, women, boys, girls
- **PostgreSQL migration** — Production-ready database with Alembic migrations
- **Multi-person body profiles** — Scan and save profiles for family members
- **Virtual try-on** — Overlay recommended outfits on the user's photo
- **Wardrobe closet** — Catalog existing clothing for better recommendations
- **Real product matching** — Affiliate API integration for actual product suggestions with sizes
- **Mobile app** — React Native or PWA for on-the-go styling

---

## Authors

- **Your Name** — Full-stack development, ML integration, UI/UX design

---

## License

This project is built for academic/educational purposes.
