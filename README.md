# ANUJ DM - FILMMAKER PORTFOLIO

A cinematic portfolio website with a **Netflix Theme** featuring dark design, red accents, parallax effects, and smooth animations.

## Features

- **Netflix-inspired dark theme** with red (#E50914) accents
- **Cinematic loader** with progress bar on page load
- **Parallax depth layers** on the hero section
- **Glitch text effect** on hero title
- **Scroll progress bar** at the top
- **Certificate modal gallery** with hover overlays
- **Video gallery** with horizontal scroll (portrait 9:16 format)
- **Contact form** connected to Flask backend with SQLite
- **Admin panel** at `/admin` to view contact messages
- **Visitor counter** API
- **Fully responsive** for desktop, tablet, and mobile

## File Structure

```
Desktop/PORTFOLIO/          (Frontend)
  index.html                Home page
  about.html                About page
  skills.html               Skills page
  awards.html               Awards & certificates
  studio.html               Trinetra Studios
  works.html                Featured video works
  contact.html              Contact form & socials
  style.css                 All styling
  script.js                 All interactivity
  images/                   Certificate images
  videos/                   Video works

Documents/                  (Backend)
  server.py                 Flask server (serves frontend + API)
  database.py               SQLite database functions
  portfolio.db              SQLite database file
```

## Running the Backend

```
py Documents\server.py
```

The server runs on `http://localhost:5000` and serves:
- `/` - Portfolio frontend
- `/api/contact` (POST) - Submit contact form
- `/api/stats` (GET) - Visitor counter
- `/api/health` (GET) - Health check
- `/admin` - View contact messages

## Color Scheme

- **Netflix Black**: #141414 (background)
- **Netflix Red**: #E50914 (accents, buttons)
- **Dark**: #000000 (alternate sections)
- **Gray**: #808080 (secondary text)
- **Light**: #f3f3f3 (primary text)

## Typography

- **Bebas Neue**: Headlines
- **Inter**: Body text

## Pages

1. **Home** - Hero with parallax and glitch effect
2. **About** - Bio and journey
3. **Skills** - Technical, Editing, Videography
4. **Awards** - Certificate gallery with modal viewer
5. **Studio** - Trinetra Studios showcase
6. **Works** - Featured video gallery
7. **Contact** - Social links + contact form

## License

(c) 2026 Anuj DM. All rights reserved.
