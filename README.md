# 📸 Memories — Full Stack Social Media App (MERN)

A full-stack social media app where users can create, read, update, and delete "memories" (posts with images, tags, and likes).

## 🛠 Tech Stack
- **MongoDB** — Database
- **Express.js** — REST API
- **React.js** — Frontend UI (with Redux for state management)
- **Node.js** — Backend runtime

## 📁 Project Structure
```
1_MERN_Social_Media_App/
├── backend/
│   ├── controllers/     # Business logic
│   ├── middleware/      # JWT auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── index.js         # Entry point
│   └── .env.example     # Environment variable template
└── frontend/
    ├── public/
    └── src/
        ├── api/         # Axios API calls
        ├── components/  # Navbar, PostCard, PostForm
        ├── pages/       # Home, Auth
        ├── actions.js   # Redux action creators
        ├── store.js     # Redux store + reducers
        └── App.js
```

## 🚀 Setup & Run

### Backend
```bash
cd backend
cp .env.example .env       # Fill in your MongoDB URI and JWT secret
npm install
npm run dev                # Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env       # Set REACT_APP_API_URL if needed
npm install
npm start                  # Runs on http://localhost:3000
```

## ✨ Features
- User signup / signin with JWT authentication
- Create, Read, Update, Delete posts
- Like / unlike posts (authenticated users only)
- Upload images as base64
- Tag posts and filter by tags
- Responsive Material UI design

## 🔑 API Endpoints
| Method | Endpoint                  | Description        | Auth |
|--------|---------------------------|--------------------|------|
| GET    | /api/posts                | Get all posts      | No   |
| POST   | /api/posts                | Create a post      | Yes  |
| PATCH  | /api/posts/:id            | Update a post      | Yes  |
| DELETE | /api/posts/:id            | Delete a post      | Yes  |
| PATCH  | /api/posts/:id/likePost   | Like / unlike      | Yes  |
| POST   | /api/users/signin         | Sign in            | No   |
| POST   | /api/users/signup         | Sign up            | No   |

## 💡 Extend This Project
- Add search & pagination
- Add Google OAuth
- Deploy backend on Render / Railway
- Deploy frontend on Vercel / Netlify
- Add comments to posts
