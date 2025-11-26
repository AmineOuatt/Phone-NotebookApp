# Phone Notebook App

A simple, full-stack contact management application built with Docker for easy deployment. Store and manage contacts (name, phone, email, address) via a clean web UI. Backend powered by Node.js/Express and MongoDB; frontend is a static single-page app served by Nginx.


## Features
- **CRUD Operations**: Create, read, update, and delete contacts.
- **Validation**: Ensures name and phone are required; phone numbers must be unique.
- **Searchable List**: Contacts sorted by creation date (newest first).
- **Responsive UI**: Simple, mobile-friendly design.
- **Dockerized**: One-command setup with MongoDB, backend API, and frontend server.

## Tech Stack
- **Backend**: Node.js (18+), Express.js, Mongoose (MongoDB ODM)
- **Database**: MongoDB (latest)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3 (no frameworks)
- **Containerization**: Docker, Docker Compose
- **Other**: CORS enabled, dotenv for env vars

## Prerequisites
- Docker and Docker Compose installed ([Docker Docs](https://docs.docker.com/get-docker/)).
- Git for cloning (optional).
- Basic terminal/command-line knowledge.

## Installation
1. **Clone the Repo** (if not already local):
   ```
   git clone <your-repo-url> my-docker-prj
   cd my-docker-prj
   ```

2. **Environment Setup** (Backend `.env`):
   Create `./backend/.env` with:
   ```
   PORT=3000
   MONGO_URI=mongodb://admin:password123@mongodb:27017/phone-notebook?authSource=admin
   ```
   - Defaults to the above; adjust credentials if needed.

3. **Build and Run**:
   ```
   docker-compose up --build
   ```
   - First run builds images; subsequent: `docker-compose up`.
   - Background mode: `docker-compose up -d`.
   - Stop: `docker-compose down` (add `-v` to clear volumes/DB).

4. **Access the App**:
   - **Frontend UI**: http://localhost:8080
   - **Backend API**: http://localhost:3000 (e.g., http://localhost:3000/api/contacts)
   - **MongoDB**: localhost:27017 (admin/password123)

## Usage
1. Open http://localhost:8080 in your browser.
2. **Add Contact**: Fill the form (name/phone required) and submit.
3. **View List**: Contacts appear below, sorted newest first.
4. **Edit**: Click "Edit" on a contact → Form populates → Update.
5. **Delete**: Click "Delete" → Confirm dialog.
- Data persists in MongoDB volume (`mongo-data`).

Example: Add a contact like "John Doe" / "123-456-7890" / "john@example.com" / "123 Main St".

## API Endpoints
Base: `http://localhost:3000/api/contacts`

| Method | Endpoint       | Description                  | Body/Params                  | Response                  |
|--------|----------------|------------------------------|------------------------------|---------------------------|
| GET    | `/`            | Get all contacts             | None                         | `{ success: true, data: [] }` |
| GET    | `/:id`         | Get single contact           | `id` (path)                  | `{ success: true, data: {} }` |
| POST   | `/`            | Create new contact           | `{ name, phone, email?, address? }` | `{ success: true, data: {} }` (201) |
| PUT    | `/:id`         | Update contact               | `id` (path), body as above   | `{ success: true, data: {} }` |
| DELETE | `/:id`         | Delete contact               | `id` (path)                  | `{ success: true, message: "Deleted" }` |

- Errors: `{ success: false, message: "Error details" }` (e.g., 400 for validation, 404 not found).
- Test with curl: `curl -X POST http://localhost:3000/api/contacts -H "Content-Type: application/json" -d '{"name":"Test","phone":"999"}'`.

## Project Structure
```
MYDOCKERPRJ/
├── backend/
│   ├── config/database.js     # MongoDB connection
│   ├── models/Contacts.js     # Mongoose schema
│   ├── routes/contacts.js     # API routes
│   ├── server.js              # Express app
│   ├── .env                   # Env vars
│   ├── Dockerfile             # Node build
│   └── package.json
├── frontend/
│   ├── app.js                 # Frontend logic & API calls
│   ├── index.html             # Main page
│   ├── style.css              # Styles
│   └── Dockerfile             # Nginx static serve
├── docker-compose.yml         # Services orchestration
├── .gitignore                 # Git ignores
└── .dockerignore              # Docker build ignores
```

## Development
- **Hot Reload (Backend)**: Edit `./backend` files—changes reflect live (volume mount).
- **Frontend Changes**: Edit `./frontend` → Rebuild: `docker-compose build --no-cache frontend && docker-compose up`.
- **Logs**: `docker-compose logs -f backend` (or `frontend`, `mongodb`).
- **DB Access**: Use MongoDB Compass or `docker exec -it mongodb mongosh -u admin -p password123`.

## Troubleshooting
- **Port Conflict (3000/8080)**: Kill processes: `lsof -ti:3000 | xargs kill -9` (Mac/Linux).
- **Build Cache Issues**: `docker-compose build --no-cache`.
- **Mongo Connection Fail**: Check logs: `docker-compose logs mongodb`. Ensure `MONGO_URI` matches env.
- **CORS/Frontend Errors**: Verify `API_URL = 'http://localhost:3000/api/contacts'` in `app.js`.
- **No Data Persists**: Add `-v` to `down` only if resetting DB.
- **Clean Rebuild**: `docker-compose down -v && docker system prune -f && docker-compose up --build`.

## Contributing
1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit changes (`git commit -m 'Add some AmazingFeature'`).
4. Push (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

*Built with ❤️ using Docker, Node.js, and MongoDB. Questions? Open an issue!*

