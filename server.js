// server.js - Main entry point for the Express application
// Serves a simple, responsive page showing name, class, and a quote.

const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the "public" directory (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Root route - serves a small HTML document
app.get('/', (req, res) => {
  // A minimal HTML page that links the external stylesheet in /public
  res.send(`<!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Ashley May A. Garcia — IT 412 Final</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <main class="container">
      <section class="card">
        <h1 class="name">Ashley May A. Garcia</h1>
        <p class="section">Class section: <strong>BA4101</strong></p>
        <blockquote class="quote">“Believe you can and you're halfway there.” — Theodore Roosevelt</blockquote>
        <p class="note">Thank you for viewing my IT 412 final project.</p>
      </section>
    </main>
  </body>
  </html>`);
});

// Use the PORT environment variable provided by hosting services (e.g., Render)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
