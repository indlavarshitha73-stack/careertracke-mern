# CareerTrack – Job Application Tracking System

CareerTrack is a full-stack MERN application that helps students and job seekers record job applications, monitor interview progress, and organize career opportunities in one place.

## Problem statement
Applicants often lose track of companies, roles, application dates, and interview outcomes. CareerTrack provides a central dashboard and searchable application list to make that process easier.

## Features
- Dashboard statistics for total, interview, selected, and rejected applications.
- Create, view, edit, and delete application records.
- Track statuses: Applied, Interview, Selected, Rejected, and On Hold.
- Search by company or job role.
- Filter by status and job type; sort by application date.
- Form validation on the client and server.
- MongoDB persistence with timestamps.
- Loading, empty, success, and error states.
- Responsive layout for desktop and mobile.

## Technology stack
- React 18 and Vite
- Node.js and Express
- MongoDB Atlas and Mongoose
- Axios, React Router, Recharts, Lucide React
- Helmet, CORS, express-rate-limit, Morgan
- Code0 VS Code extension is required by the assessment and must be used/documented by the developer.

## Architecture
React client → HTTP/JSON API → Express controllers and routes → Mongoose model → MongoDB.

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm
- MongoDB Atlas account or a reachable MongoDB instance
- VS Code
- Git
- Postman (recommended for API testing)
- Frigga Code0 VS Code extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

> The ZIP contains project source and configuration templates. It does not bundle installers for Node.js, VS Code, MongoDB Atlas, Git, Postman, or the Code0 extension. Install those separately from their official websites.

## Setup
1. Create a MongoDB Atlas cluster, database user, and network access rule for your development IP.
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
3. Copy `client/.env.example` to `client/.env`.
4. From the project root, install all workspace dependencies:

   ```bash
   npm install
   ```

5. Start both applications:

   ```bash
   npm run dev
   ```

6. Open the Vite URL printed in the terminal (normally http://localhost:5173).
7. Backend health check: http://localhost:5000/api/health

You can also run the workspaces separately:
```bash
npm run dev:server
npm run dev:client
```

## Environment variables
### `server/.env`
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/careertrack?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### `client/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

Never commit real `.env` files or credentials.

## API endpoints
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| POST | `/applications` | Create an application |
| GET | `/applications` | List applications; supports `search`, `status`, `jobType`, `sort` query parameters |
| GET | `/applications/stats/summary` | Dashboard counts |
| GET | `/applications/:id` | Get one application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

### Application fields
Required: `companyName`, `jobRole`, `location`, `jobType`, `appliedDate`.
Optional: `salary`, `status`, `jobLink`, `notes`.

Allowed job types: Internship, Full-time, Part-time, Contract.
Allowed statuses: Applied, Interview, Selected, Rejected, On Hold.

## Testing
Use Postman or another HTTP client to test all endpoints and validation cases. Follow `TESTING.md` and record actual outcomes after running the app. Also verify that created/updated/deleted records are reflected in MongoDB Atlas.

## Code0 AI development experience
The assessment requires use of the Frigga Code0 VS Code extension. Record 3–5 real development activities, prompts, suggestions, independent verification steps, and outcomes in `CODE0_USAGE.md`. Do not claim activities until they have actually been performed.

## Screenshots / demonstration
Add actual screenshots of your running application to the `screenshots/` directory. A short screen recording and a deployed demo link can also be added here after they are created. Reference images are not substitutes for screenshots of the working project.

## Known limitations
- This starter assessment implementation has no user authentication; the app is intended for a single-user local/demo workflow.
- No automatic job-board integration, reminders, email notifications, or file uploads.
- No automated test suite is included yet; the manual test plan is in `TESTING.md`.

## Future enhancements
- User registration and authentication with user-owned records.
- Interview reminders and calendar integration.
- CSV export and job-board integrations.
- Automated API and component tests.

## License
For assessment and learning use. Add a license if you intend to distribute the project publicly.
