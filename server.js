const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

// Serve HTML pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));
app.get('/scores', (req, res) => res.sendFile(path.join(__dirname, 'views', 'scores.html')));
app.get('/matches', (req, res) => res.sendFile(path.join(__dirname, 'views', 'matches.html')));
app.get('/players', (req, res) => res.sendFile(path.join(__dirname, 'views', 'players.html')));
app.get('/news', (req, res) => res.sendFile(path.join(__dirname, 'views', 'news.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'views', 'contact.html')));

// Simple mock API endpoints (replace with real API integrations later)
app.get('/api/live-scores', (req, res) => {
  res.json({
    updated: new Date(),
    matches: [
      { id: 1, teams: "India vs Australia", score: "245/6 (47.3)", status: "India 5 overs left" },
      { id: 2, teams: "England vs Pakistan", score: "180/4 (35.0)", status: "England batting" }
    ]
  });
});

app.get('/api/upcoming', (req, res) => {
  res.json({
    upcoming: [
      { id: 101, teams: "India vs Sri Lanka", date: "2025-11-10", venue: "Mumbai" },
      { id: 102, teams: "Australia vs South Africa", date: "2025-11-12", venue: "Sydney" }
    ]
  });
});

app.get('/api/players', (req, res) => {
  res.json({
    players: [
      { id: 1, name: "Virat Kohli", role: "Batsman", country: "India" },
      { id: 2, name: "Jasprit Bumrah", role: "Bowler", country: "India" },
      { id: 3, name: "Steve Smith", role: "Batsman", country: "Australia" }
    ]
  });
});

app.get('/api/news', (req, res) => {
  res.json({
    news: [
      { id: 1, title: "Team India announces squad for upcoming series", excerpt: "Key players included..." },
      { id: 2, title: "T20 league schedule released", excerpt: "Exciting matches to follow..." }
    ]
  });
});

// Contact form handling (simple, no email)
app.use(express.urlencoded({ extended: true }));
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  console.log('Contact message received:', { name, email, message });
  res.send(`<html><body><h2>Thanks, ${name || 'Guest'}! We received your message.</h2><p><a href="/">Go back home</a></p></body></html>`);
});

function startServer(port, attemptsLeft = 5) {
  const url = `http://localhost:${port}`;
  const server = app.listen(port, () => {
    console.log(`Server running at ${url}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is already in use.`);
      if (attemptsLeft > 0) {
        const next = port + 1;
        console.log(`Trying port ${next} (${attemptsLeft} retries left)...`);
        setTimeout(() => startServer(next, attemptsLeft - 1), 1000);
      } else {
        console.error(`No available ports found after retries. Exiting.`);
        process.exit(1);
      }
    } else {
      // Unexpected error - rethrow so it surfaces
      throw err;
    }
  });
}

startServer(PORT);
