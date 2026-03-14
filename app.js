/* ============================================================
   STUDYNEST — app.js  (Frontend Logic + Mock Backend)
   ============================================================ */

// ── INITIAL DATA ─────────────────────────────────────────────
let notes = [
  { id:1, title:"Data Structures & Algorithms", subject:"CSE", sem:"3", type:"pdf", author:"Arjun Mehta", desc:"Complete notes covering trees, graphs, dynamic programming and sorting algorithms with examples.", date:"2025-03-10", fileName:"DSA_Complete.pdf" },
  { id:2, title:"Linear Algebra — Full Notes", subject:"Mathematics", sem:"2", type:"notes", author:"Priya Sharma", desc:"Eigenvalues, eigenvectors, matrix transformations and vector spaces. Exam-ready summary.", date:"2025-03-08", fileName:"LinearAlgebra.txt" },
  { id:3, title:"Chemistry Lab Manual", subject:"Chemistry", sem:"1", type:"pdf", author:"Rohan Patel", desc:"All 12 experiments with observations, results and viva preparation questions.", date:"2025-03-05", fileName:"ChemLab_Manual.pdf" },
  { id:4, title:"Operating Systems Assignment 3", subject:"CSE", sem:"5", type:"assignment", author:"Sneha Verma", desc:"Deadlock detection, banker's algorithm and process scheduling assignment solutions.", date:"2025-03-12", fileName:"OS_Assign3.pdf" },
  { id:5, title:"Engineering Thermodynamics", subject:"Mechanical", sem:"4", type:"notes", author:"Vivek Nair", desc:"First and second law, Carnot cycle, entropy and refrigeration cycles.", date:"2025-03-01", fileName:"Thermo_Notes.txt" },
  { id:6, title:"Digital Electronics — Unit 4", subject:"ECE", sem:"3", type:"pdf", author:"Ananya Singh", desc:"Sequential circuits, flip-flops, counters and register design notes.", date:"2025-02-28", fileName:"DE_Unit4.pdf" },
  { id:7, title:"Database Management Systems", subject:"CSE", sem:"5", type:"notes", author:"Karan Joshi", desc:"ER diagrams, normalisation (up to BCNF), SQL queries and transaction management.", date:"2025-03-11", fileName:"DBMS_Notes.txt" },
  { id:8, title:"Signals & Systems Assignment 2", subject:"ECE", sem:"4", type:"assignment", author:"Meera Iyer", desc:"Fourier transforms, convolution and system stability analysis.", date:"2025-03-07", fileName:"SS_Assign2.pdf" },
  { id:9, title:"Fluid Mechanics Chapter 5-8", subject:"Civil", sem:"4", type:"pdf", author:"Rahul Das", desc:"Bernoulli's theorem, pipe flow, hydraulic machines and turbines.", date:"2025-02-25", fileName:"FluidMech.pdf" },
  { id:10, title:"Machine Learning Basics", subject:"CSE", sem:"7", type:"notes", author:"Ishaan Roy", desc:"Supervised learning, regression, SVM, decision trees and intro to neural networks.", date:"2025-03-13", fileName:"ML_Basics.txt" },
  { id:11, title:"Structural Analysis Notes", subject:"Civil", sem:"6", type:"notes", author:"Pooja Jain", desc:"Beams, frames, trusses and influence lines for indeterminate structures.", date:"2025-03-09", fileName:"StructAna.txt" },
  { id:12, title:"Embedded Systems Lab Manual", subject:"ECE", sem:"6", type:"assignment", author:"Dev Sharma", desc:"ARM programming, GPIO interfaces, UART/SPI/I2C protocols and RTOS basics.", date:"2025-03-06", fileName:"Embedded_Lab.pdf" },
];

let activeSemFilter = 'all';
let activeTypeFilter = 'all';

// ── NAVIGATION ───────────────────────────────────────────────
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) { target.classList.add('active'); target.scrollIntoView({behavior:'smooth'}); }
  const link = document.querySelector(`.nav-link[href="#${id}"]`);
  if (link) link.classList.add('active');
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href').replace('#','');
    showSection(id);
  });
});

// ── HERO STATS COUNTER ────────────────────────────────────────
function animateCounter(el, target, dur=1500) {
  let start = 0, step = target / (dur/16);
  const run = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + (start >= target ? '+' : '');
    if (start < target) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
}

window.addEventListener('DOMContentLoaded', () => {
  animateCounter(document.getElementById('stat-notes'), notes.length, 1800);
  animateCounter(document.getElementById('stat-students'), 342, 2200);
  animateCounter(document.getElementById('stat-sems'), 8, 1200);

  renderNotes(notes);
  initSliding();
  initMemory();
  initMath();
});

// ── RENDER NOTES ─────────────────────────────────────────────
function renderNotes(data) {
  const grid = document.getElementById('notesGrid');
  const empty = document.getElementById('emptyState');
  grid.innerHTML = '';
  if (!data.length) { empty.style.display='block'; return; }
  empty.style.display='none';
  data.forEach((n,i) => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.style.animationDelay = `${i*0.05}s`;
    card.innerHTML = `
      <span class="note-type-badge badge-${n.type}">${n.type === 'pdf' ? '📄 PDF' : n.type === 'assignment' ? '📝 Assignment' : '📒 Notes'}</span>
      <div class="note-title">${n.title}</div>
      <div class="note-desc">${n.desc}</div>
      <div class="note-meta">
        <div class="note-author">
          <div class="note-avatar">${n.author.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
          ${n.author}
        </div>
        <span class="note-sem">Sem ${n.sem}</span>
      </div>`;
    card.onclick = () => openModal(n);
    grid.appendChild(card);
  });
}

// ── FILTERS ──────────────────────────────────────────────────
function filterNotes() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  let filtered = notes.filter(n =>
    (activeSemFilter === 'all' || n.sem === activeSemFilter) &&
    (activeTypeFilter === 'all' || n.type === activeTypeFilter) &&
    (!q || n.title.toLowerCase().includes(q) || n.author.toLowerCase().includes(q) ||
          n.subject.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q))
  );
  renderNotes(filtered);
}

function filterBySem(sem, el) {
  activeSemFilter = sem;
  document.querySelectorAll('.chip:not(.type-chip)').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  filterNotes();
}

function filterByType(type, el) {
  activeTypeFilter = type;
  document.querySelectorAll('.type-chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  filterNotes();
}

// ── MODAL ────────────────────────────────────────────────────
function openModal(n) {
  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalContent').innerHTML = `
    <span class="note-type-badge modal-type-badge badge-${n.type}">${n.type === 'pdf' ? '📄 PDF' : n.type === 'assignment' ? '📝 Assignment' : '📒 Notes'}</span>
    <div class="modal-title">${n.title}</div>
    <div class="modal-desc">${n.desc}</div>
    <div class="modal-info-row">
      <div class="modal-info-item"><strong>Semester ${n.sem}</strong>Semester</div>
      <div class="modal-info-item"><strong>${n.subject}</strong>Subject</div>
      <div class="modal-info-item"><strong>${n.date}</strong>Uploaded</div>
    </div>
    <div class="modal-info-row">
      <div class="modal-info-item"><strong>${n.author}</strong>Uploaded by</div>
      <div class="modal-info-item"><strong>${n.fileName}</strong>File</div>
    </div>
    <div style="display:flex;gap:0.75rem;margin-top:0.5rem">
      <button class="btn-primary" onclick="mockDownload('${n.fileName}')">⬇ Download</button>
      <button class="btn-ghost" onclick="closeModal()">Close</button>
    </div>`;
  overlay.classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function mockDownload(name) {
  const a = document.createElement('a');
  a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`StudyNest — Mock file: ${name}\n\nThis is a placeholder. In production, the actual file would download here.`);
  a.download = name; a.click();
}

// ── UPLOAD FORM ───────────────────────────────────────────────
let selectedFile = null;

document.getElementById('dropZone').addEventListener('dragover', e => {
  e.preventDefault(); document.getElementById('dropZone').classList.add('drag-over');
});
document.getElementById('dropZone').addEventListener('dragleave', () => {
  document.getElementById('dropZone').classList.remove('drag-over');
});
document.getElementById('dropZone').addEventListener('drop', e => {
  e.preventDefault(); document.getElementById('dropZone').classList.remove('drag-over');
  if (e.dataTransfer.files.length) processFile(e.dataTransfer.files[0]);
});

function handleFile(input) { if (input.files.length) processFile(input.files[0]); }
function processFile(file) {
  selectedFile = file;
  const maxMB = 20;
  if (file.size > maxMB * 1024 * 1024) { alert('File too large (max 20MB)'); selectedFile = null; return; }
  document.getElementById('dzPreview').textContent = `✓ ${file.name} (${(file.size/1024).toFixed(1)} KB)`;
}

function handleUpload(e) {
  e.preventDefault();
  const name    = document.getElementById('uploaderName').value.trim();
  const sem     = document.getElementById('uploaderSem').value;
  const subject = document.getElementById('uploaderSubject').value.trim();
  const type    = document.getElementById('uploaderType').value;
  const desc    = document.getElementById('uploaderDesc').value.trim();
  if (!name||!sem||!subject||!type) return;

  // Simulate backend call (POST /api/notes)
  const newNote = {
    id: notes.length + 1,
    title: subject + (desc ? ' — ' + desc.slice(0,30) : ''),
    subject, sem, type, author: name,
    desc: desc || 'Shared by ' + name,
    date: new Date().toISOString().split('T')[0],
    fileName: selectedFile ? selectedFile.name : 'note.txt'
  };
  notes.unshift(newNote);

  // Animate stat counter up
  const el = document.getElementById('stat-notes');
  el.textContent = notes.length + '+';

  document.getElementById('uploadForm').style.display = 'none';
  document.getElementById('uploadSuccess').style.display = 'block';
  renderNotes(notes);
}

function resetUpload() {
  document.getElementById('uploadForm').reset();
  document.getElementById('dzPreview').textContent = '';
  document.getElementById('uploadForm').style.display = 'flex';
  document.getElementById('uploadSuccess').style.display = 'none';
  selectedFile = null;
}

// ── PUZZLE: SLIDING TILES ─────────────────────────────────────
let slidingState = [], slidingMoves = 0, slidingSolved = false;
const SOLVED = [1,2,3,4,5,6,7,8,0];

function initSliding() {
  slidingMoves = 0; slidingSolved = false;
  document.getElementById('slidingMoves').textContent = 'Moves: 0';
  document.getElementById('slidingWin').style.display = 'none';
  do { slidingState = shuffle([...SOLVED]); } while (!isSolvable(slidingState));
  renderSliding();
}

function shuffle(arr) {
  for (let i=arr.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]; }
  return arr;
}

function isSolvable(arr) {
  let inv = 0;
  for(let i=0;i<arr.length-1;i++) for(let j=i+1;j<arr.length;j++) if(arr[i]&&arr[j]&&arr[i]>arr[j]) inv++;
  return inv%2===0;
}

function renderSliding() {
  const board = document.getElementById('slidingBoard'); board.innerHTML='';
  slidingState.forEach((val,idx) => {
    const tile = document.createElement('div');
    tile.className = 'slide-tile' + (val===0?' empty':'');
    tile.textContent = val===0?'':val;
    if(val!==0) tile.onclick = () => moveTile(idx);
    board.appendChild(tile);
  });
}

function moveTile(idx) {
  if(slidingSolved) return;
  const empty = slidingState.indexOf(0);
  const valid = [empty-1, empty+1, empty-3, empty+3];
  const sameRow = Math.floor(idx/3)===Math.floor(empty/3);
  if ((idx===empty-1||idx===empty+1) && !sameRow) return;
  if (!valid.includes(idx)) return;
  [slidingState[empty], slidingState[idx]] = [slidingState[idx], slidingState[empty]];
  slidingMoves++;
  document.getElementById('slidingMoves').textContent = `Moves: ${slidingMoves}`;
  renderSliding();
  if(JSON.stringify(slidingState)===JSON.stringify(SOLVED)) {
    slidingSolved = true;
    document.getElementById('slidingWin').style.display='flex';
  }
}

// ── PUZZLE: MEMORY MATCH ──────────────────────────────────────
const EMOJIS = ['🎯','🚀','💡','🔥','⚡','🎓','📚','🧠'];
let memCards = [], memFlipped = [], memMatched = 0, memLock = false;

function initMemory() {
  memMatched = 0; memFlipped = []; memLock = false;
  document.getElementById('memoryPairs').textContent='Pairs: 0/8';
  document.getElementById('memoryWin').style.display='none';
  const deck = shuffle([...EMOJIS,...EMOJIS]);
  memCards = deck;
  renderMemory();
}

function renderMemory() {
  const board = document.getElementById('memoryBoard'); board.innerHTML='';
  memCards.forEach((emoji,i) => {
    const card = document.createElement('div');
    card.className = 'mem-card';
    card.innerHTML = `<div class="mem-inner"><div class="mem-front">?</div><div class="mem-back">${emoji}</div></div>`;
    card.dataset.idx = i; card.dataset.emoji = emoji;
    card.onclick = () => flipMem(card,i);
    board.appendChild(card);
  });
}

function flipMem(card,i) {
  if(memLock||card.classList.contains('flipped')||card.classList.contains('matched')) return;
  card.classList.add('flipped');
  memFlipped.push({card,i,emoji:memCards[i]});
  if(memFlipped.length===2) {
    memLock=true;
    const [a,b]=memFlipped;
    if(a.emoji===b.emoji) {
      a.card.classList.add('matched'); b.card.classList.add('matched');
      memMatched++; memFlipped=[]; memLock=false;
      document.getElementById('memoryPairs').textContent=`Pairs: ${memMatched}/8`;
      if(memMatched===8) document.getElementById('memoryWin').style.display='flex';
    } else {
      setTimeout(()=>{
        a.card.classList.remove('flipped'); b.card.classList.remove('flipped');
        memFlipped=[]; memLock=false;
      },900);
    }
  }
}

// ── PUZZLE: MATH SPRINT ───────────────────────────────────────
let mathQ=[], mathIdx=0, mathScore=0;

function genMath() {
  const ops = ['+','-','×'];
  const op = ops[Math.floor(Math.random()*ops.length)];
  let a,b,ans;
  if(op==='+'){a=Math.floor(Math.random()*50)+1;b=Math.floor(Math.random()*50)+1;ans=a+b;}
  else if(op==='-'){a=Math.floor(Math.random()*50)+10;b=Math.floor(Math.random()*a)+1;ans=a-b;}
  else{a=Math.floor(Math.random()*12)+1;b=Math.floor(Math.random()*12)+1;ans=a*b;}
  const wrongs=new Set();
  while(wrongs.size<3){const w=ans+Math.floor(Math.random()*20)-10;if(w!==ans)wrongs.add(w);}
  return {q:`${a} ${op} ${b}`,ans,opts:shuffle([ans,...wrongs])};
}

function initMath() {
  mathIdx=0; mathScore=0;
  mathQ=Array.from({length:5},genMath);
  document.getElementById('mathScore').textContent='Score: 0/5';
  document.getElementById('mathWin').style.display='none';
  renderMath();
}

function renderMath() {
  if(mathIdx>=mathQ.length) return;
  const q=mathQ[mathIdx];
  document.getElementById('mathQuestion').innerHTML=`<div class="q-label">Question ${mathIdx+1} of ${mathQ.length}</div><div class="q-text">${q.q} = ?</div>`;
  const opts=document.getElementById('mathOptions'); opts.innerHTML='';
  q.opts.forEach(opt=>{
    const btn=document.createElement('button');
    btn.className='math-opt'; btn.textContent=opt;
    btn.onclick=()=>answerMath(btn,opt,q.ans);
    opts.appendChild(btn);
  });
}

function answerMath(btn,chosen,ans) {
  document.querySelectorAll('.math-opt').forEach(b=>b.onclick=null);
  if(chosen===ans){btn.classList.add('correct');mathScore++;}
  else{btn.classList.add('wrong');document.querySelectorAll('.math-opt').forEach(b=>{if(+b.textContent===ans)b.classList.add('correct');});}
  document.getElementById('mathScore').textContent=`Score: ${mathScore}/${mathQ.length}`;
  setTimeout(()=>{
    mathIdx++;
    if(mathIdx<mathQ.length) renderMath();
    else if(mathScore===mathQ.length) document.getElementById('mathWin').style.display='flex';
    else { document.getElementById('mathQuestion').innerHTML='<div class="q-label">Try again for a perfect score!</div><div class="q-text">'+mathScore+'/'+mathQ.length+' correct</div>'; document.getElementById('mathOptions').innerHTML=''; }
  },1000);
}

// ── PUZZLE TAB SWITCH ─────────────────────────────────────────
function switchPuzzle(name, el) {
  document.querySelectorAll('.puzzle-game').forEach(g=>g.style.display='none');
  document.querySelectorAll('.ptab').forEach(t=>t.classList.remove('active'));
  document.getElementById(`game-${name}`).style.display='block';
  el.classList.add('active');
}

// ── STUDY TIPS ────────────────────────────────────────────────
const TIPS = {
  sliding: { icon:'🧠', label:'Memory Tip', text:"Use the spaced repetition technique — review notes after 1 day, 3 days, 7 days, then 30 days. Your retention will jump from ~10% to over 80%." },
  memory:  { icon:'⏱️', label:'Focus Tip', text:"The Pomodoro Technique: 25 minutes deep focus, 5 minute break. After 4 rounds, take a 20-minute break. Beats marathon studying every time." },
  math:    { icon:'✍️', label:'Learning Tip', text:"Feynman Technique: explain any concept as if you're teaching a 10-year-old. If you get stuck, you've found your knowledge gap. Go fix it." }
};

function revealTip(key) {
  const tip = TIPS[key];
  const card = document.getElementById('tipCard');
  card.classList.remove('locked'); card.classList.add('unlocked');
  card.innerHTML = `
    <div class="tip-lock">${tip.icon}</div>
    <div class="tip-label">🔓 ${tip.label} Unlocked</div>
    <p class="tip-text">"${tip.text}"</p>`;
}

// ── KEYBOARD SHORTCUT ─────────────────────────────────────────
document.addEventListener('keydown', e => {
  if(e.key==='Escape') closeModal();
});
