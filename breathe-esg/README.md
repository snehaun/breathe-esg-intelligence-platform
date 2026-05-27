# Breathe ESG Intelligence Platform

## Overview

Breathe ESG is a full-stack ESG intelligence prototype designed to ingest enterprise sustainability data, detect suspicious emission records, and support analyst review workflows before audit approval.

The platform simulates a real-world ESG operations dashboard used by sustainability and compliance teams.

---

# Features

## Backend (Django REST Framework)

- REST APIs for ESG data
- Emission record management
- Company and data source models
- Suspicious activity detection
- Audit-ready architecture
- CSV ingestion endpoint
- Admin management panel

---

## Frontend (React + Vite)

- ESG analyst dashboard
- Metrics cards
- Suspicious record filtering
- Search functionality
- CSV upload interface
- Emission charts
- Analyst approval workflow UI

---

# Tech Stack

## Backend
- Python
- Django
- Django REST Framework
- SQLite
- Pandas

## Frontend
- React
- Vite
- Axios
- Recharts

---

# Suspicious Record Logic

Records with extremely high quantities are automatically flagged as suspicious for analyst review.

Example:
- Fuel quantity > 10000 liters

---

# Project Structure

```bash
breathe-esg
│
├── backend
├── frontend
└── sample_sap_data.csv
```

---

# Setup Instructions

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Future Improvements

- AI-powered anomaly detection
- Multi-source ERP integration
- Real-time notifications
- Authentication and role management
- Advanced ESG analytics
- Cloud deployment

---

# Author

Sneha Nagargoje