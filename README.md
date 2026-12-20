# TaskFlow

A small task manager built with the MERN stack (MongoDB, Express.js, React, Node.js). Users can create, view, edit, filter and delete tasks, and move them between "To do", "In progress" and "Done".

**Problem it solves:** keeping a simple, organised list of tasks with priorities and due dates, without a heavy tool.

## Features
- Create a task with title, description, priority (low / medium / high) and due date
- Edit and delete tasks
- Change status: To do, In progress, Done
- Search by title, filter by status and priority
- Live count of tasks per status
- Validation on both the form and the API, with clear error messages

## Technologies
- Frontend: React 18 + Vite
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose (a temporary in-memory MongoDB is used by default, so no database install is needed)

## Architecture
```
taskflow/
  server/                 Express API
    src/
      index.js            starts MongoDB and the server
      app.js              Express app (middleware, routes)
      models/Task.js      Mongoose schema and validation
      routes/tasks.js     REST routes for tasks
      middleware/errorHandler.js   404 and error responses
  client/                 React app
    src/
      App.jsx             page, filters, state
      TaskForm.jsx        add / edit form
      TaskItem.jsx        one task row
      api.js              fetch wrapper with error handling
```
The React dev server proxies `/api` requests to the Express server on port 5001.

## API
| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tasks?status=&priority=&search=` | List tasks (filters optional) |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Errors return JSON such as `{ "error": "Validation failed", "details": ["Title is required"] }` with status 400 (bad input), 404 (not found) or 500 (server error).

## Setup and installation
You need Node.js 18 or newer. You do not need to install MongoDB.

```bash
git clone https://github.com/PriyankaLanka28/taskflow.git
cd taskflow

cd server
npm install
cp .env.example .env
cd ../client
npm install
```
By default the server starts a temporary in-memory MongoDB. To use your own database (local or MongoDB Atlas), add `MONGO_URI=<your connection string>` to `server/.env`.

## Run the application
Open two terminals.

```bash
# terminal 1 - API on http://localhost:5001
cd server && npm run dev

# terminal 2 - React app on http://localhost:5173
cd client && npm run dev
```
Open http://localhost:5173 in your browser.

## Testing
I tested the main workflows manually in the browser and checked API errors with curl:
- Create a task (an empty title shows an error)
- Edit a task, change its status, delete it
- Filter by status and priority, search by title
- API: invalid id returns 400, invalid JSON returns 400, unknown route returns 404

## Known limitations
- With the default in-memory database, data is lost when the server stops (use `MONGO_URI` for permanent storage)
- No user accounts: all tasks are shared
- No pagination
- No automated test suite yet

## Screenshots
![Home](screenshots/home.png)
![Filters](screenshots/filters.png)

## AI development experience: how I used Code0
The first version of this project was generated with an AI assistant (Claude). I then used the Code0 VS Code extension to understand, review and check the code, because I need to be able to explain every part of it. These are 3 real examples:

**1. Understanding the API routes (`server/src/routes/tasks.js`)**
- *What I asked:* "Explain what server/src/routes/tasks.js does".
- *How Code0 helped:* It first could not find the file, because its workspace pointed to an empty scratch folder and it did not see my open project. I pasted the code into the chat instead. It then explained the router, the id check in `router.param`, each CRUD route, and the `try/catch` plus `next(err)` pattern.
- *What I verified myself:* I compared the explanation with the file and it matched the code.
- *Outcome:* I understood how each route validates input and passes errors to the error handler.

**2. Reviewing the Task model (`server/src/models/Task.js`)**
- *What I asked:* "Is this validation good? What is missing?"
- *How Code0 helped:* It listed points about required fields, enums and timestamps. The answer was messy: it corrected itself in the middle and said my pasted code looked cut off.
- *What I verified myself:* I checked each suggestion against the schema and only trusted the points I could confirm in the code.
- *Outcome:* A useful second opinion, but it needed careful checking.

**3. Understanding error handling (`server/src/middleware/errorHandler.js`)**
- *What I asked:* "Explain how this handles errors".
- *How Code0 helped:* It explained that `notFound` returns 404, and that `errorHandler` returns 400 for validation errors, bad ids and invalid JSON, and 500 (with logging) for everything else.
- *What I verified myself:* I tested it with curl: `/api/tasks/123` returned "Invalid task id" and invalid JSON returned "Request body is not valid JSON".
- *Outcome:* The behaviour matched the explanation.

**Limitation I noticed:** Code0 could not see my open project folder, so I had to paste code into the chat.
