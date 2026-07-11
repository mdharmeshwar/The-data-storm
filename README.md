# The Data Storm

A REST API built with Node.js, Express, and MongoDB Atlas. Supports full CRUD for blog posts with author relationships.

## Stack

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv

## Setup

Clone the repo and install dependencies:

```bash
npm install
```

Create a `.env` file in the root:

```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

Run the server:

```bash
npm start
```

## API Endpoints

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /posts | Get all posts |
| GET | /posts/recent | Get latest 3 posts |
| POST | /posts | Create a post |
| PUT | /posts/:id | Update a post |
| DELETE | /posts/:id | Delete a post |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | Get all users |
| POST | /users | Create a user |
| DELETE | /users/:id | Delete a user |

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /login | Mock login |

## Request Examples

**Create a post**
```json
POST /posts
{
  "title": "My Post",
  "content": "Post content here",
  "authorId": "optional_user_id"
}
```

**Create a user**
```json
POST /users
{
  "name": "Alice",
  "email": "alice@example.com"
}
```

## Project Structure

```
├── config/
│   └── db.js
├── controllers/
│   ├── postController.js
│   └── userController.js
├── middleware/
│   └── logger.js
├── models/
│   ├── Post.js
│   └── User.js
├── routes/
│   ├── auth.js
│   ├── postRoutes.js
│   └── userRoutes.js
├── .env
├── .gitignore
├── server.js
└── package.json
```

## Deployment on Render

1. Push your code to GitHub (make sure `.env` is in `.gitignore`)
2. Go to [render.com](https://render.com) and create a new **Web Service**
3. Connect your GitHub repository
4. Set the following:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables:
   - `MONGO_URI` → your Atlas connection string
   - `PORT` → `5000` (Render sets this automatically too)
6. Deploy

Your API will be live at `https://your-service-name.onrender.com`
