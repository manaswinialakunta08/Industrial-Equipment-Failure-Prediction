# Machine Health Monitor — Industrial Equipment Failure Prediction

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.143.0-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38B2AC)](https://tailwindcss.com/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.4.2-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)

**Machine Health Monitor** is an end-to-end predictive maintenance web application that pairs a **FastAPI** inference service and a tuned **Extra Trees** classification pipeline (`threshold = 0.45`) with a calm, modern **React 19** interface designed for clarity, responsiveness, and fast operator decision-making.

---

## Table of Contents

- [Overview](#overview)
- [Application Experience](#application-experience)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [API Reference](#api-reference)
- [Dataset & Machine Learning Pipeline](#dataset--machine-learning-pipeline)
- [Local Development Setup](#local-development-setup)
- [Verified Test Cases](#verified-test-cases)
- [Project Structure](#project-structure)
- [Scope & Limitations](#scope--limitations)

---

## Overview

Unplanned equipment breakdowns lead to costly downtime, scrapped production runs, and reactive maintenance cycles. **Machine Health Monitor** helps operators and maintenance teams evaluate equipment condition using six operational readings before issues escalate:

1. **Machine Type** (`L`, `M`, or `H` duty tier)
2. **Air Temperature** (`K`)
3. **Process Temperature** (`K`)
4. **Rotational Speed** (`RPM`)
5. **Torque** (`Nm`)
6. **Tool Wear** (`Minutes`)

Incoming readings are validated both in the browser and by FastAPI/Pydantic before being scored by a serialized **Extra Trees** pipeline (`models/final_extra_trees_threshold_045.pkl`) using an empirically tuned **`0.45`** decision cutoff.

---

## Application Experience

The redesigned frontend uses a clean off-white (`#F8F9F7`), sage green, muted teal, and subtle blue palette with **Plus Jakarta Sans** and **Inter** typography, floating glassmorphic navigation, and lightweight CSS 3D depth across three focused pages:

| Section | Component | Purpose |
|---|---|---|
| **Home** *(Default Landing)* | `HomePage.jsx` | Hero section with an interactive 3D parallax machine stage (`HomeHeroIllustration.jsx`), floating status indicators, a 3-step *How It Works* walkthrough (`Step3DIllustration.jsx`), and quick CTAs. |
| **Dashboard** | `DashboardPage.jsx` | Real-time session summary (*Machines Checked*, *Good Condition*, *Needs Attention*, *Recent Checks*), isometric 3D monitor visual (`Machine3DIllustration.jsx`), and a *Recent Machine Checks* log with one-click re-check. |
| **Check Machine Health** | `CheckHealthPage.jsx` | Accessible 6-input form (`MachineCheckForm.jsx`) with **Normal Sample**, **Risk Sample**, and **Clear All** actions, inline validation, and an animated result card (`HealthResultPanel.jsx`) with green/amber/red indicators and next-step guidance. |

### Key Capabilities
- **Real-Time Prediction & Health Polling:** Polls `GET /` to display live backend readiness (`Service Ready` / `Service Offline`) and submits readings to `POST /predict`.
- **Interactive 3D Visuals Without Heavy Overhead:** Combines pointer-tracked CSS 3D perspective (`perspective: 1200px`, `preserve-3d`) and lightweight SVG illustrations with `prefers-reduced-motion` support.
- **Session-Scoped History:** Persists checks during the active browser session via `sessionStorage` (`frontend/src/utils/storage.js`) without fabricating statistics or placeholder records.
- **Fully Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible mobile navigation drawer and stacked check cards.

---

## System Architecture

```mermaid
flowchart LR
    subgraph Frontend ["Frontend — React 19 + Vite + Tailwind CSS"]
        NAV["Floating Navbar (Home · Dashboard · Check Machine Health)"]
        HOME["HomePage (3D Parallax Stage & How It Works)"]
        DASH["DashboardPage (Session KPIs & Recent Checks)"]
        CHECK["CheckHealthPage (MachineCheckForm & HealthResultPanel)"]
        STORE["sessionStorage History"]
    end

    subgraph Backend ["Backend — FastAPI (Port 8000)"]
        HEALTH["GET / (Health Check)"]
        PRED["POST /predict"]
        VAL["Pydantic v2 Schema + Thermal Guard (T_proc >= T_air)"]
        DF["Pandas DataFrame Builder"]
    end

    subgraph ML ["Inference Pipeline"]
        PKL[("final_extra_trees_threshold_045.pkl")]
        SCORE["Extra Trees Raw Score"]
        CUT{"Score >= 0.45?"}
    end

    NAV --> HOME
    NAV --> DASH
    NAV --> CHECK
    CHECK -->|HTTP POST JSON| PRED
    NAV -->|Poll| HEALTH
    PRED --> VAL --> DF --> PKL --> SCORE --> CUT
    CUT -->|JSON Result| CHECK
    CHECK --> STORE --> DASH
```

---

## Technology Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| **Backend API** | FastAPI | `0.143.0` | REST endpoints, OpenAPI docs (`/docs`), CORS middleware |
| **ASGI Server** | Uvicorn | `0.54.0` | Local and development HTTP server |
| **Validation** | Pydantic | `2.14.1` | Input bounds and type enforcement |
| **ML Pipeline** | PyCaret / scikit-learn | `3.3.2` / `1.4.2` | Preprocessing and Extra Trees classification |
| **Data Handling** | pandas / NumPy | `2.1.4` / `1.26.4` | Inference DataFrame formatting and evaluation |
| **Frontend UI** | React | `19.2.8` | Component-driven UI and state management |
| **Build & Lint** | Vite / oxlint | `8.3.0` / `1.81.0` | Fast HMR dev server, bundling, and zero-warning linting |
| **Styling & Icons** | Tailwind CSS / Lucide React | `3.4.19` / `1.56.0` | Utility-first styling, custom palette, and crisp icons |

---

## API Reference

- **Base URL:** `http://127.0.0.1:8000`
- **Interactive Docs:** `http://127.0.0.1:8000/docs`

### `GET /`
Returns service status metadata used by the frontend connection badge.

### `POST /predict`

**Request Body:**
```json
{
  "machine_type": "L",
  "air_temperature": 303.0,
  "process_temperature": 313.0,
  "rotational_speed": 1400,
  "torque": 55.0,
  "tool_wear": 240
}
```

**Response Body:**
```json
{
  "failure_probability": 0.73,
  "threshold": 0.45,
  "prediction": "FAILURE RISK DETECTED",
  "failure_risk_detected": true
}
```

### Validation Rules (`backend/main.py`)

| Field | Type | Constraints |
|---|---|---|
| `machine_type` | `string` | Must match `^[LMH]$` (`L`, `M`, or `H`) |
| `air_temperature` | `float` | `250.0` to `350.0` K |
| `process_temperature` | `float` | `250.0` to `400.0` K, and `process_temperature >= air_temperature` |
| `rotational_speed` | `integer` | `1` to `10,000` RPM |
| `torque` | `float` | `0.0` to `200.0` Nm |
| `tool_wear` | `integer` | `0` to `300` minutes |

---

## Dataset & Machine Learning Pipeline

The model was trained on the **AI4I 2020 Predictive Maintenance Dataset** (`data/raw/ai4i2020.csv`, 10,000 observations, 3.4% failure prevalence).

- **Leakage Prevention (`src/preprocessing.py`):** Removed `UDI`, `Product ID`, and post-failure diagnostic indicators (`TWF`, `HDF`, `PWF`, `OSF`, `RNF`) before creating an 80/20 stratified split (`8,000` training / `2,000` test samples).
- **Threshold Tuning (`src/tune_threshold.py`):** Selected `0.45` over `0.50` to improve minority-class failure detection.
- **Held-Out Test Evaluation (`src/evaluate_final_model.py`, $N = 2,000$ at threshold `0.45`):**

| Metric | Value | Notes |
|---|---:|---|
| **Accuracy** | `96.35%` | `1,927 / 2,000` overall predictions correct |
| **Failure Precision** | `47.42%` | `46 / 97` flagged alerts were actual failures |
| **Failure Recall** | `67.65%` | `46 / 68` actual failures detected |
| **Failure F1-Score** | `55.76%` | Harmonic balance at `0.45` cutoff |
| **Confusion Matrix** | `TN: 1,881` · `FP: 51` · `FN: 22` · `TP: 46` | — |

---

## Local Development Setup

### Prerequisites
- **Python 3.11+**
- **Node.js 18+** and **npm**

### 1. Start the FastAPI Backend
From the project root:

```powershell
# Activate the Python 3.11 virtual environment
.venv311\Scripts\activate

# (Or create a fresh environment and install dependencies)
# python -m venv .venv311
# .venv311\Scripts\activate
# pip install -r requirements.txt

# Launch the API server
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

Backend URL: `http://127.0.0.1:8000` · Swagger Docs: `http://127.0.0.1:8000/docs`

### 2. Start the React Frontend
In a second terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173` (configurable backend URL via `frontend/.env` using `VITE_API_BASE_URL`).

### 3. Lint & Production Build
```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

---

## Verified Test Cases

Both quick-load samples on the **Check Machine Health** page correspond to verified `/predict` responses:

| Preset | Input Parameters | Expected Output |
|---|---|---|
| **Normal Sample** | `Type: M`, `Air: 300.0 K`, `Process: 310.0 K`, `Speed: 1500 RPM`, `Torque: 40.0 Nm`, `Tool Wear: 120 min` | `failure_probability: 0.0` (`0.0%`) · `NO FAILURE FLAGGED` · `failure_risk_detected: false` |
| **Risk Sample** | `Type: L`, `Air: 303.0 K`, `Process: 313.0 K`, `Speed: 1400 RPM`, `Torque: 55.0 Nm`, `Tool Wear: 240 min` | `failure_probability: 0.73` (`73.0%`) · `FAILURE RISK DETECTED` · `failure_risk_detected: true` |

---

## Project Structure

```text
Industrial-Equipment-Failure-Prediction/
├── backend/
│   └── main.py                             # FastAPI app, Pydantic schema, CORS & /predict endpoint
├── data/
│   ├── raw/
│   │   └── ai4i2020.csv                    # Raw AI4I 2020 dataset
│   └── processed/                          # Stratified train/test CSV splits & test predictions
├── frontend/
│   ├── public/
│   │   └── favicon.svg                     # Brand icon
│   ├── src/
│   │   ├── assets/
│   │   │   └── home-machine.jpg            # Isometric 3D machine hero visual
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── HealthResultPanel.jsx   # Animated prediction result & recommendations
│   │   │   │   ├── HomeHeroIllustration.jsx# Interactive 3D parallax hero stage
│   │   │   │   ├── Machine3DIllustration.jsx# Dashboard 3D machine status visual
│   │   │   │   ├── StatCard.jsx            # Dashboard KPI summary card
│   │   │   │   ├── StatusPill.jsx          # Good Condition / Needs Attention badges
│   │   │   │   └── Step3DIllustration.jsx  # 3D isometric illustrations for How It Works
│   │   │   ├── forms/
│   │   │   │   └── MachineCheckForm.jsx    # 6-input health check form & sample presets
│   │   │   └── layout/
│   │   │       └── Navbar.jsx              # Responsive 3-section floating navigation bar
│   │   ├── pages/
│   │   │   ├── HomePage.jsx                # Default landing page (Hero, How It Works, CTA)
│   │   │   ├── DashboardPage.jsx           # Session metrics & recent checks log
│   │   │   └── CheckHealthPage.jsx         # Health check workflow & error handling
│   │   ├── services/
│   │   │   └── api.js                      # FastAPI health & /predict client
│   │   ├── utils/
│   │   │   ├── formatters.js               # Unit, date, percentage & tier formatters
│   │   │   └── storage.js                  # Session-scoped check history storage
│   │   ├── App.jsx                         # Root state & 3-page navigation controller
│   │   ├── index.css                       # Tailwind setup & 3D/float keyframe animations
│   │   └── main.jsx                        # React entrypoint
│   ├── .env                                # Local API base URL configuration
│   ├── index.html                          # Document title & Google Fonts (Plus Jakarta Sans, Inter)
│   ├── package.json                        # Frontend dependencies & scripts
│   ├── tailwind.config.js                  # Custom sage, tealcalm & mistblue design tokens
│   └── vite.config.js                      # Vite configuration
├── models/
│   ├── best_failure_model.pkl              # Baseline selected model artifact
│   ├── final_extra_trees_threshold_045.pkl # Production Extra Trees pipeline (threshold 0.45)
│   └── random_forest_model.pkl             # Random Forest comparison artifact
├── reports/                                # EDA & distribution figures
├── src/                                    # Data prep, model comparison, threshold tuning & eval scripts
├── requirements.txt                        # Python environment dependencies
└── README.md                               # Project documentation
```

---

## Scope & Limitations

- **Decision Support Only:** Outputs are uncalibrated ensemble probability scores designed to assist maintenance prioritization, not replace physical inspection or automated safety interlocks.
- **Manual / API Input Scope:** The system evaluates readings submitted via the UI or REST API and does not connect directly to live industrial PLC/OPC-UA telemetry streams.
- **Author:** A. Manaswini

