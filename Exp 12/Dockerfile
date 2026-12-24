# Build React frontend
FROM node:22-alpine AS frontend

WORKDIR /app/frontend

COPY frontend/package*.json ./

RUN npm install

COPY frontend/ .

RUN npm run build

# Backend
FROM node:22-alpine

WORKDIR /app

COPY backend/package*.json ./backend/

RUN cd backend && npm install

COPY backend/ ./backend/

COPY --from=frontend /app/frontend/dist ./frontend/dist

EXPOSE 5000

CMD ["node", "backend/server.js"]