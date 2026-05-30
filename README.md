# K.Yamini - Personal Portfolio Website

A full-stack personal portfolio built with Node.js, Express, MongoDB, and HTML/CSS/JavaScript. This project showcases Yamini's skills as a Full Stack Development Intern and Computer Science student.

## Features

- Frontend: Responsive portfolio UI in `public/index.html`
- Backend: Express API serving project data from MongoDB
- Database: MongoDB with a project model and seed script
- Deployment ready: configure `MONGODB_URI` and deploy to Heroku, Vercel, or another host

## Contact

- Email: 2400032415@kluniversity.in
- LinkedIn: https://www.linkedin.com/in/yamini-kotapati
- GitHub: https://github.com/Yamini262006

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
PORT=5000
```

3. Seed sample projects

```bash
node seed.js
```

4. Start the server

```bash
npm run dev
```

5. Open your browser at `http://localhost:5000`

## Deployment

- For Heroku: push the repo and set `MONGODB_URI` in Heroku config vars.
- For Vercel: use the Express server as a backend API with `vercel.json`, or deploy the backend separately and point the frontend fetch to the hosted API.

## Project Structure

- `server.js` - Express server setup
- `config/db.js` - MongoDB connection logic
- `models/Project.js` - Mongoose schema for projects
- `routes/projects.js` - API route to return project data
- `public/` - frontend HTML, CSS, and JavaScript
- `seed.js` - seed script to populate example projects

## Next Steps

- Add a contact form and email endpoint
- Add admin/project management routes
- Replace static frontend with React for richer interactivity
