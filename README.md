# 🎓 StudyNest — Student Notes Sharing Platform

A beautiful, full-stack web app for students to share and discover notes, PDFs, and assignments.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Upload Notes** | Drag-and-drop upload with PDF/DOCX/TXT/image support |
| **Search & Filter** | Search by student name, subject, or keyword |
| **Filter by Semester** | Quick filter chips (Sem 1–8) |
| **Filter by Type** | PDF / Notes / Assignment |
| **Note Details Modal** | View full details & download |
| **Puzzle Games** | Sliding Tiles, Memory Match, Math Sprint |
| **Study Tips** | Unlock spaced tips by solving puzzles |
| **Animated Hero** | Floating cards, morphing blob, counter animations |
| **REST API** | Full Express backend with file storage |

---

## 🚀 Quick Start

### Frontend Only (open in browser)
```bash
# Just open index.html in any browser
open index.html
```

### Full Stack (with Node.js backend)
```bash
# Install dependencies
npm install

# Start server
npm start
# → http://localhost:3000

# Development mode (auto-reload)
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/notes` | List all notes (supports `?q=`, `?sem=`, `?type=`) |
| `GET` | `/api/notes/:id` | Get a single note |
| `POST` | `/api/notes` | Upload new note (multipart/form-data) |
| `DELETE` | `/api/notes/:id` | Delete a note |
| `GET` | `/api/notes/:id/download` | Download the file |
| `GET` | `/api/stats` | Get platform stats |

### POST /api/notes — Form Fields
| Field | Type | Required |
|---|---|---|
| `name` | string | ✅ |
| `sem` | string (1–8) | ✅ |
| `subject` | string | ✅ |
| `type` | notes/pdf/assignment | ✅ |
| `desc` | string | Optional |
| `file` | File | Optional |

---

## 🗂 Project Structure

```
studynest/
├── index.html      # Main frontend
├── style.css       # Styling (CSS custom properties, animations)
├── app.js          # Frontend JavaScript (search, upload, puzzles)
├── server.js       # Node.js Express backend
├── package.json    # Dependencies
├── uploads/        # Uploaded files (created automatically)
└── README.md
```

---

## 🎨 Design System

- **Colors**: Deep Navy (#0d1b2a) + Golden Amber (#f5a623) + Teal (#2dd4bf)
- **Fonts**: Syne (headings, 800 weight) + DM Sans (body)
- **Aesthetic**: Warm Academic Maximalism — rich, dark, editorial

---

## 🧩 Puzzle Games

1. **Sliding Tiles** — Classic 3×3 tile puzzle. Solve to unlock Study Tip #1
2. **Memory Match** — Flip emoji pairs. Match all 8 to unlock Study Tip #2  
3. **Math Sprint** — Answer 5/5 math questions correctly for Study Tip #3

---

## 📦 Production Notes

- Replace the in-memory `notes` array in `server.js` with a real database (MongoDB, SQLite, PostgreSQL)
- Add authentication (JWT) for user accounts
- Add rate limiting (`express-rate-limit`) for the upload endpoint
- Use cloud storage (AWS S3 / Cloudflare R2) for files instead of local disk
