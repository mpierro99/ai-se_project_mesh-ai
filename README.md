# MeshAI

A full-stack AI assistant app. Users upload PDF documents to a personal knowledge base and ask questions about them through a chat interface. It uses retrieval-augmented generation (RAG): documents are split into chunks, embedded, stored in MongoDB, and the most relevant chunks are sent to the AI model (Nebius, via the OpenAI SDK) with each question.

**Live:** https://mytodoapp.allisons.org

**Project pitch video:** https://www.loom.com/share/a7eca29181854d4ca26c16d2b6c39068

## Tech stack

- React
- TypeScript
- Express
- MongoDB
- Docker
- Caddy
- AWS EC2
- GitHub Actions

## Getting started

Prerequisites: Node.js 20+, Docker

1. Clone the repository and `cd` into it.
2. Install dependencies for the root, server, and client:
   `npm run install:all`
3. Set up environment variables:
   - **For local development (`npm run dev`):** create `server/.env` with `PORT`, `MONGO_URI` (e.g. `mongodb://127.0.0.1:27017/meshai`), `JWT_SECRET`, and `NEBIUS_API_KEY`. Requires MongoDB running locally.
   - **For Docker:** copy `.env.example` to `.env` in the project root and fill in the values. Use `MONGO_URI=mongodb://mongo:27017/meshai` and `SITE_ADDRESS=localhost`.
4. Start the app in development mode from the root directory:
   `npm run dev`
5. Or run the full production-like stack with Docker:
   `docker compose up --build`
   Then open https://localhost.

## Environment variables

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign authentication tokens |
| `NEBIUS_API_KEY` | API key for the Nebius AI service (embeddings and chat) |
| `SITE_ADDRESS` | Domain name Caddy serves and gets an HTTPS certificate for (Docker / production only) |
| `PORT` | Port the backend listens on (optional, defaults to `3000`; `server/.env` only) |
