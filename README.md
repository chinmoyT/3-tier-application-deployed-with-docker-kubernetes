# Notes App

A simple notes app with tags and categories. Create, edit, and delete short notes, filter by tag or category.

## Stack

- **Client**: React (Vite)
- **Server**: FastAPI
- **Database**: MongoDB

## Structure

```
3-tier-application/
├── client/          # React frontend
├── server/          # FastAPI backend
└── docker-compose.yml
```

## Running locally

### With Docker

```
docker-compose up --build
```

- Client: http://localhost:5173
- Server: http://localhost:8000 (docs at /docs)
- MongoDB: localhost:27017

### Without Docker

**Server**
```
cd server
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Client**
```
cd client
npm install
npm run dev
```

Requires a local MongoDB instance, or update `MONGODB_URI` in `server/.env` to point at one (e.g. MongoDB Atlas).

## Data model

A note has: `title`, `content`, `tags` (list of strings), `category` (optional string), `created_at`, `updated_at`.
