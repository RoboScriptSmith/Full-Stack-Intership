# Capstone Mini-Project: Internship Issue & Sprint Tracker

A lightweight full-stack web application built at the end of the internship using Node.js (`node:http`, `node:fs`), a RESTful JSON API, persistent file storage, and a responsive HTML/CSS/Vanilla JS dashboard.

## Run Locally

```bash
node capstone-issue-tracker/src/server.js
# Open http://localhost:3030
```

## REST Endpoints

- `GET /api/health` — Service health status
- `GET /api/tasks?status=&priority=&q=` — List & filter tasks
- `POST /api/tasks` — Create a new validated task
- `PATCH /api/tasks/:id` — Update task status, priority, title, or assignee
- `DELETE /api/tasks/:id` — Remove a task
- `GET /api/stats` — Counts grouped by status and priority
