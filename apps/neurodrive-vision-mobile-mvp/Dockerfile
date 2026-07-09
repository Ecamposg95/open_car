# Build context = apps/neurodrive-vision-mobile-mvp
# (set Railway's "Root Directory" to this folder).

# ---- Stage 1: build the React frontend ----
FROM node:20-alpine AS frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# ---- Stage 2: Python backend that serves the SPA ----
FROM python:3.11-slim AS runtime
WORKDIR /app

COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

COPY backend/ ./backend/
# Bundle the compiled frontend where config.static_dir looks for it.
COPY --from=frontend /app/frontend/dist ./backend/app/static

ENV APP_ENV=production
WORKDIR /app/backend
EXPOSE 8000
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
