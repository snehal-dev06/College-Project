/**
 * STUDYNEST — server.js
 * Node.js + Express backend
 * Run: npm install && node server.js
 */

const express  = require('express');
const multer   = require('multer');
const cors     = require('cors');
const path     = require('path');
const fs       = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARE ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve frontend files

// ── FILE UPLOAD (Multer) ─────────────────────────────────────
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const safe = file.originalname.replace(/[^a-z0-9._-]/gi, '_');
    cb(null, `${Date.now()}_${safe}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['.pdf','.docx','.txt','.png','.jpg','.jpeg'];
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, allowed.includes(ext));
  }
});

// ── IN-MEMORY DB (replace with MongoDB/SQLite in production) ─
let notes = [
  { id:1, title:"Data Structures & Algorithms", subject:"CSE", sem:"3", type:"pdf", author:"Arjun Mehta", desc:"Complete notes covering trees, graphs, dynamic programming.", date:"2025-03-10", fileName:"DSA_Complete.pdf", downloads:12 },
  { id:2, title:"Linear Algebra — Full Notes", subject:"Mathematics", sem:"2", type:"notes", author:"Priya Sharma", desc:"Eigenvalues, matrix transformations and vector spaces.", date:"2025-03-08", fileName:"LinearAlgebra.txt", downloads:8 },
  { id:3, title:"Chemistry Lab Manual", subject:"Chemistry", sem:"1", type:"pdf", author:"Rohan Patel", desc:"All 12 experiments with observations and viva questions.", date:"2025-03-05", fileName:"ChemLab.pdf", downloads:21 },
  { id:4, title:"Operating Systems Assignment 3", subject:"CSE", sem:"5", type:"assignment", author:"Sneha Verma", desc:"Deadlock detection and banker's algorithm solutions.", date:"2025-03-12", fileName:"OS_Assign3.pdf", downloads:5 },
  { id:5, title:"Engineering Thermodynamics", subject:"Mechanical", sem:"4", type:"notes", author:"Vivek Nair", desc:"First and second law, Carnot cycle and entropy.", date:"2025-03-01", fileName:"Thermo.txt", downloads:9 },
  { id:6, title:"Digital Electronics — Unit 4", subject:"ECE", sem:"3", type:"pdf", author:"Ananya Singh", desc:"Sequential circuits, flip-flops and counters.", date:"2025-02-28", fileName:"DE_Unit4.pdf", downloads:14 },
];
let nextId = 7;

// ── ROUTES ───────────────────────────────────────────────────

/** GET /api/notes
 *  Query: ?q=search&sem=3&type=pdf
 */
app.get('/api/notes', (req, res) => {
  const { q='', sem='', type='' } = req.query;
  let result = notes.filter(n => {
    const matchQ   = !q   || [n.title,n.author,n.subject,n.desc].some(v => v.toLowerCase().includes(q.toLowerCase()));
    const matchSem = !sem  || n.sem === sem;
    const matchType= !type || n.type === type;
    return matchQ && matchSem && matchType;
  });
  result = result.sort((a,b) => new Date(b.date) - new Date(a.date));
  res.json({ success:true, count:result.length, data:result });
});

/** GET /api/notes/:id */
app.get('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === +req.params.id);
  if (!note) return res.status(404).json({ success:false, message:'Note not found' });
  res.json({ success:true, data:note });
});

/** POST /api/notes  (with file upload) */
app.post('/api/notes', upload.single('file'), (req, res) => {
  const { name, sem, subject, type, desc } = req.body;
  if (!name || !sem || !subject || !type) {
    return res.status(400).json({ success:false, message:'name, sem, subject, type are required' });
  }
  const note = {
    id: nextId++,
    title: `${subject}${desc ? ' — ' + desc.slice(0,40) : ''}`,
    subject, sem, type,
    author: name,
    desc: desc || `Shared by ${name}`,
    date: new Date().toISOString().split('T')[0],
    fileName: req.file ? req.file.filename : 'no_file',
    filePath: req.file ? req.file.path : null,
    downloads: 0,
  };
  notes.unshift(note);
  res.status(201).json({ success:true, data:note });
});

/** DELETE /api/notes/:id */
app.delete('/api/notes/:id', (req, res) => {
  const idx = notes.findIndex(n => n.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ success:false, message:'Note not found' });
  const [removed] = notes.splice(idx, 1);
  if (removed.filePath && fs.existsSync(removed.filePath)) fs.unlinkSync(removed.filePath);
  res.json({ success:true, message:'Deleted', data:removed });
});

/** GET /api/notes/:id/download */
app.get('/api/notes/:id/download', (req, res) => {
  const note = notes.find(n => n.id === +req.params.id);
  if (!note) return res.status(404).json({ success:false, message:'Note not found' });
  if (!note.filePath || !fs.existsSync(note.filePath)) {
    return res.status(404).json({ success:false, message:'File not found on server' });
  }
  note.downloads++;
  res.download(note.filePath, note.fileName);
});

/** GET /api/stats */
app.get('/api/stats', (_req, res) => {
  const students = [...new Set(notes.map(n => n.author))].length;
  const sems     = [...new Set(notes.map(n => n.sem))].length;
  res.json({ success:true, data:{ notes:notes.length, students, sems } });
});

// ── START ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🎓 StudyNest server running at http://localhost:${PORT}`);
  console.log(`  📁 Uploads stored in: ${UPLOAD_DIR}`);
  console.log(`  🔌 API endpoints:`);
  console.log(`     GET    /api/notes`);
  console.log(`     GET    /api/notes/:id`);
  console.log(`     POST   /api/notes   (multipart/form-data)`);
  console.log(`     DELETE /api/notes/:id`);
  console.log(`     GET    /api/notes/:id/download`);
  console.log(`     GET    /api/stats\n`);
});
