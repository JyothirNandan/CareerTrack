# CareerTrack – Job Application Tracker

CareerTrack is a MERN stack web application designed to help job seekers organize, manage, and track their job applications in one place.

## Features

- **Dashboard:** View an overview of job applications.
- **Application Management:** Add, edit, view, and delete applications.
- **Status Tracking:** Track application progress through different statuses.
- **Search and Filtering:** Find applications and filter them by status.
- **Persistent Storage:** Store application data in MongoDB.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- REST API
- Mongoose

**Database**
- MongoDB

## Project Structure

```text
CareerTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB database (MongoDB Atlas or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/JyothirNandan/CareerTrack.git
cd CareerTrack
```

### 2. Configure the backend

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` and configure:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173
```

Replace the MongoDB placeholder with your own connection string. Keep this file private and never commit it.

### 3. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on port 5000.

### 4. Install frontend dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 5. Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173/

## Testing

Run backend API tests from the `server` directory:

```bash
npm test
```

Build the frontend for production from the `client` directory:

```bash
npm run build
```

## Environment Variables

The backend configuration is provided in `server/.env.example`.

The frontend uses the Vite development proxy for local API requests, so a frontend `.env` file is not required for standard local development.

Never commit real credentials or secrets to GitHub.

## GitHub Repository

https://github.com/JyothirNandan/CareerTrack

## Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### Applications
![Applications List](screenshots/applications.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

### Status Filtering
![Application Status Filtering](screenshots/status-filtering.png)

## Author

Jyothir Nandan

---

Built using the MERN stack.