# IssueTrack – Issue Tracking System

## 1. Project Overview

IssueTrack is a web-based issue tracking and management application developed using the MERN stack. It helps organizations manage reported issues, assign tasks to team members, track progress, and communicate through comments.

## 2. Features

- User registration and login.
- Secure password hashing.
- Admin authentication and role-based access.
- Create, edit, and delete issues.
- Assign issues to registered users.
- Track issue status: Open, In Progress, and Closed.
- Comment and discussion functionality.
- Dashboard displaying issue statistics.
- Responsive user interface.

## 3. Technology Stack

- **Frontend:** React.js, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT and bcryptjs
- **Deployment:** Vercel
- **Version Control:** Git and GitHub

## 4. Project Architecture

The application follows a client-server architecture.

- React provides the user interface.
- Express.js provides REST API endpoints.
- Node.js handles backend operations.
- MongoDB stores users, issues, and comments.
- JWT manages authenticated requests.

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/sowjanyasshettigar0-cloud/IssueTrackerSystem.git
cd IssueTrackerSystem
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

## 6. Environment Variables

Configure the following environment variables before running the application.

### Backend `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=your_frontend_url
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

### Frontend `.env`

```env
REACT_APP_API_URL=your_backend_api_url
```

**Note:** Replace the example values with your actual configuration. Never expose private credentials or `.env` files in the public GitHub repository.

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/issues` | Fetch issues |
| POST | `/api/issues` | Create issue |
| PUT | `/api/issues/:id` | Update issue |
| DELETE | `/api/issues/:id` | Delete issue |
| GET | `/api/issues/dashboard` | Dashboard counts |
| GET | `/api/issues/users/list` | List users |
| POST | `/api/issues/:id/comments` | Add comment |
| GET | `/api/issues/:id/comments` | Fetch comments |

Protected endpoints require a valid JWT Bearer token.

## 8. Deployment

The frontend and backend are deployed using Vercel, with MongoDB Atlas as the cloud database.

### Deployment Architecture

- **Frontend:** React application hosted on Vercel.
- **Backend:** Express.js API hosted on Vercel.
- **Database:** MongoDB Atlas.

### Deployment Steps

1. Push the project source code to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the frontend root directory as `frontend`.
4. Configure the backend deployment using its `backend` directory and serverless entry point.
5. Add the required environment variables in Vercel.
6. Configure the frontend API URL with the deployed backend URL.
7. Configure backend CORS with the deployed frontend URL.
8. Deploy both frontend and backend applications.
9. Test registration, login, issue creation, updating, deletion, and comments using the live application.

### Updating the Application

1. Make the required code changes.
2. Test the application locally.
3. Commit and push changes to GitHub.
4. Vercel automatically rebuilds and deploys changes when GitHub integration is enabled.

## 9. Live Deployment

**Frontend URL:**

https://issue-tracker-system-sigma.vercel.app

**Backend URL:**

Add your actual deployed backend API URL here.

**GitHub Repository:**

https://github.com/sowjanyasshettigar0-cloud/IssueTrackerSystem

**Database:** MongoDB Atlas

## 10. Conclusion

IssueTrack provides a centralized platform for reporting, assigning, and tracking issues. It improves communication, transparency, and task management through secure authentication, role-based permissions, and database integration.

