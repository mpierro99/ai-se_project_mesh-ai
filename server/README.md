# Mesh AI — Server

Express + TypeScript API for Mesh AI, a knowledge-base chat app. Users upload PDF documents, which are chunked and embedded, then ask questions that are answered by an LLM using the most relevant chunks (retrieval-augmented generation).

## Tech stack

- Node.js, Express, TypeScript
- MongoDB with Mongoose
- JWT authentication with bcrypt password hashing
- Multer for PDF uploads
- OpenAI-compatible client (Nebius) for embeddings and chat completions

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in this folder:

   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/mesh-ai
   JWT_SECRET=your-long-random-secret
   NEBIUS_API_KEY=your-nebius-api-key
   ```

3. Make sure MongoDB is running, then start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Script          | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server with auto-reload |
| `npm run build` | Compile TypeScript to `dist/`         |
| `npm start`     | Run the compiled server from `dist/`  |
| `npm run lint`  | Lint the source code                  |

## API

All responses use the shape `{ success, data, error }`. Routes marked 🔒 require an `Authorization: Bearer <token>` header.

### Auth

- `POST /auth/register` — create an account (`name`, `email`, `password`)
- `POST /auth/login` — log in and receive a token

### Users

- 🔒 `GET /users/me` — get the current user

### Documents

- 🔒 `GET /documents` — list your documents
- 🔒 `POST /documents` — upload a PDF (`multipart/form-data`, field `file`)
- 🔒 `GET /documents/:id` — get one document
- 🔒 `DELETE /documents/:id` — delete a document

### Chats

- 🔒 `GET /chats` — list your chats
- 🔒 `POST /chats` — create a chat (`title`)
- 🔒 `GET /chats/:id` — get a chat and its messages
- 🔒 `DELETE /chats/:id` — delete a chat
- 🔒 `POST /chats/:id/messages` — ask a question (`question`) and get back the saved user message plus the assistant's answer

### Query

- 🔒 `POST /query` — ask a one-off question against your documents
