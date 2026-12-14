# Task Manager (React + Vite)

## Chalane ka tareeqa (Git Bash)
    npm install
    npm run dev
Browser mein http://localhost:5173 kholein.

## GitHub par push
    git init
    git add .
    git commit -m "frontend"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/frontend.git
    git push -u origin main

## Azure Static Web App settings
- Build preset: React
- App location: /
- Output location: dist

## Backend (Node) jodna
`.env.example` ki copy `.env` naam se banayein. Backend ko ye routes chahiye (CORS on):

| Method | Route          | Body      | Jawab                       |
|--------|----------------|-----------|-----------------------------|
| GET    | /api/tasks     |           | [{ id, title, done }]       |
| POST   | /api/tasks     | { title } | naya task                   |
| PATCH  | /api/tasks/:id | { done }  | updated task                |
| DELETE | /api/tasks/:id |           | status 204                  |
