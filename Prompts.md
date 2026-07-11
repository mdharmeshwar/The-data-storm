# Prompts.md

## Sprint 10 — Track B Engineering Log

### Objective

Migrate the Data Storm API from in-memory arrays to persistent cloud storage using MongoDB Atlas and Mongoose.

### What Changed from Sprint 09

- Removed all in-memory array logic from routes
- Added Mongoose ODM and connected to MongoDB Atlas via environment variable
- Created Post and User schemas with timestamps
- Refactored routes into a controller/route separation pattern
- Added `.populate()` to hydrate author data when fetching posts

### Endpoints Built

- `POST /posts` — creates a post using `Post.create()`
- `GET /posts` — fetches all posts using `Post.find()` with populate
- `GET /posts/recent` — returns latest 3 posts sorted by `createdAt` descending
- `PUT /posts/:id` — updates a post using `Post.findByIdAndUpdate()`
- `DELETE /posts/:id` — deletes a post using `Post.findByIdAndDelete()`
- `POST /users` — creates a user
- `GET /users` — fetches all users

### Challenges & Fixes

- Mongoose threw "Schema not registered for User" when using `.populate()` without importing the User model in the controller — fixed by requiring it explicitly
- Route ordering: `/posts/recent` had to be declared before `/posts/:id` to prevent Express treating "recent" as an ID param
- Server now waits for MongoDB connection before binding routes and starting the listener

### Deployment

Deployed to Render. `MONGO_URI` is set as an environment variable in the Render dashboard, never committed to the repo.
