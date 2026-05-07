# CityWide Pro: Urban Waste Management Dashboard

CityWide Pro is a high-performance mission-control dashboard for urban waste management. It integrates live IoT bin monitoring, geospatial fleet tracking, citizen complaint resolution, and revenue management into a single, unified interface.

## 🚀 Built With
- **Frontend**: React 19, Vite, Tailwind CSS 4, Motion.
- **Backend**: Python Flask.
- **Database**: PostgreSQL (SQLAlchemy ORM).
- **Icons**: Lucide React.

---

## 🛠️ Local Setup Instructions

### 1. Prerequisites
Ensure your PC has the following installed:
- **Node.js** (v18+) & **npm**
- **Python** (v3.9+)
- **PostgreSQL** (v14+)

### 2. Database Configuration
1. Start your PostgreSQL service.
2. Create the target database:
   ```sql
   CREATE DATABASE waste_management;
   ```
3. The application uses the following connection string by default:
   `postgresql://postgres:password@localhost:5432/waste_management`
   *Note: Update the credentials in `backend/app.py` if your database user/password differs.*

### 3. Backend Setup (Flask)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```
3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the Flask server:
   ```bash
   python app.py
   ```
   *The server runs on **port 3000** by default to support the dashboard's environment.*

### 4. Frontend Setup (React)
1. Open a **new terminal** in the project root.
2. Install frontend packages:
   ```bash
   npm install
   ```
3. Build the frontend assets:
   ```bash
   npm run build
   ```
   *This generates the `dist/` folder which Flask serves as static content.*

---

## 📊 Feature Modules

- **Analytics Hub**: Unified view of waste collection metrics and system health.
- **Geospatial Assets**: Real-time map interface for bin and truck tracking.
- **Smart Monitoring**: Live telemetry feed from IoT-enabled waste bins.
- **Fleet Node Control**: Management interface for collection vehicles and drivers.
- **Citizen Support**: Portal for reviewing and managing citizen complaints.
- **Revenue & Billing**: Transaction ledger for taxes, fines, and service subscriptions.
- **Route Optimization**: (Module Provisioning) Geospatial route calculation.

---

## 📂 Project Architecture

```text
├── backend/
│   ├── app.py           # Flask server & REST API
│   └── requirements.txt  # Python dependencies
├── src/
│   ├── App.tsx          # Main React logic & Routes
│   ├── components/      # Reusable UI components
│   └── index.css        # Tailwind 4 styles
├── dist/                # Compiled frontend (generated after build)
├── package.json         # Frontend configuration
└── README.md            # You are here
```

## 🔐 Security & Production
For production deployment, ensure you:
1. Update `SQLALCHEMY_DATABASE_URI` to use a secure environment variable.
2. Set `debug=False` in `app.py`.
3. Use a production-grade WSGI server like `gunicorn`.
