# Frontend App

A minimal React + TypeScript frontend scaffold added by the frontend engineer. It includes:

- Basic webpack + TypeScript configuration
- App layout with Header and ItemList
- API client wrapper expecting backend endpoints under /api

Endpoints used (assumed):
- GET /api/items -> returns Item[]
- POST /api/items -> accepts { text } and returns created Item
- DELETE /api/items/:id -> deletes item

Run:
- npm install
- npm start

Notes:
- The dev server proxies /api to http://localhost:5000 (configure webpack if your backend is on another port)
