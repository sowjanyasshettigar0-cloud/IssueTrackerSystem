# IssueTrack – Issue Tracking System

## 1. Project Overview

IssueTrack is a web-based issue tracking and management application developed using the MERN stack. It helps organizations manage reported issues, assign tasks to team members, track progress, and communicate through comments.

## 2. Features

- User registration and login.
- Secure password hashing.
- Admin authentication and role-based access.
- Create, edit and delete issues.
- Assign issues to registered users.
- Track issue status: Open, In Progress and Closed.
- Comment and discussion functionality.
- Dashboard displaying issue statistics.
- Responsive user interface.

## 3. Technology Stack

**Frontend:** React.js, JavaScript, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas

**Authentication:** JWT and bcryptjs

**Deployment:** Vercel

**Version Control:** Git and GitHub

## 4. Project Architecture

The application follows a client-server architecture.

- React provides the user interface.
- Express.js provides REST API endpoints.
- Node.js handles backend operations.
- MongoDB stores users, issues and comments.
- JWT manages authenticated requests.

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

## 6. Environment Variables

Backend `.env`:

- PORT
- MONGO_URI
- JWT_SECRET
- CLIENT_URL
- ADMIN_EMAIL
- ADMIN_PASSWORD

Frontend `.env`:

- REACT_APP_API_URL

Never expose private credentials in the repository.

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/issues | Fetch issues |
| POST | /api/issues | Create issue |
| PUT | /api/issues/:id | Update issue |
| DELETE | /api/issues/:id | Delete issue |
| GET | /api/issues/dashboard | Dashboard counts |
| GET | /api/issues/users/list | List users |
| POST | /api/issues/:id/comments | Add comment |
| GET | /api/issues/:id/comments | Fetch comments |

Protected endpoints require a valid JWT bearer token.

## 8. Deployment

The frontend and backend are hosted separately using Vercel.

- Frontend: React application deployed through Vercel.
- Backend: Express API deployed as a Vercel serverless application.
- Database: MongoDB Atlas.

### Deployment Steps

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the frontend root directory as `frontend`.
4. Configure the backend deployment using its `backend` directory and serverless entry point.
5. Add the required environment variables.
6. Configure the frontend API URL with the deployed backend URL.
7. Configure backend CORS with the deployed frontend URL.
8. Deploy both applications.
9. Test registration, login and issue operations using the live URLs.

### Updating the Application

1. Make the required code changes.
2. Test the application locally.
3. Commit and push changes to GitHub.
4. Vercel automatically rebuilds and deploys connected GitHub changes.

## 9. Live Deployment

Frontend URL: To be added after successful deployment.

Backend URL: To be added after successful deployment.

## 10. Conclusion

IssueTrack provides a centralized platform for reporting, assigning and tracking issues. It improves communication, transparency and task management through secure authentication, role-based permissions and real-time database operations.