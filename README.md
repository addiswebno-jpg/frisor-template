# Frisør Template

Single-page Norwegian frisør salon website template. React (CRA + craco) frontend, FastAPI backend.

## Structure

- `frontend/` — React app (Tailwind, shadcn/ui)
- `backend/` — FastAPI server
- `tests/`, `test_reports/` — test scaffolding

## Local development

Frontend:
```bash
cd frontend
yarn install
yarn start
```

Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```
