# Ski Lift Ticket API

FastAPI backend for the Queue Manager frontend.

## Run with Docker (recommended)

From the project root (`SkiLift Ticket/`):

```bash
docker compose up -d --build
```

API: http://localhost:8000  
Health: http://localhost:8000/api/health  
Swagger: http://localhost:8000/docs

## Run locally (without Docker)

```bash
cd 2026_TAB_13_KORGA-main
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Client | client@demo.skilift.pl | any |
| Employee | employee@demo.skilift.pl | any |
| Manager | manager@demo.skilift.pl | any |
| Guest | guest@demo.skilift.pl | any |

Also: legacy login `admin` / `admin` is not exposed via REST — use demo emails above.
