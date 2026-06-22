const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const highEl = document.getElementById('high');
const startBtn = document.getElementById('startBtn');
const target = document.getElementById('target');
const board = document.getElementById('board');

let score = 0;
let timeLeft = 30;
let timer = null;

function loadHigh(){
  const v = localStorage.getItem('joebest_high')||'0';
  highEl.textContent = v;
}

function saveHigh(){
  const cur = Number(localStorage.getItem('joebest_high')||'0');
  if(score>cur) localStorage.setItem('joebest_high', String(score));
  loadHigh();
}

function randomPos(){
  const pad = 40;
  const w = board.clientWidth;
  const h = board.clientHeight;
  const x = Math.random()*(w - pad*2) + pad;
  const y = Math.random()*(h - pad*2) + pad;
  target.style.left = x + 'px';
  target.style.top = y + 'px';
}

function showTarget(){
  target.style.display = 'block';
  randomPos();
}

function hideTarget(){
  target.style.display = 'none';
}

function tick(){
  timeLeft -= 1;
  timeEl.textContent = timeLeft;
  if(timeLeft<=0){
    clearInterval(timer);
    endGame();
  }
}

function startGame(){
  score = 0; timeLeft = 30;
  scoreEl.textContent = score; timeEl.textContent = timeLeft;
  startBtn.disabled = true;
  showTarget();
  timer = setInterval(()=>{
    tick();
    // move target occasionally
    if(Math.random()<0.35) randomPos();
  },1000);
}

function endGame(){
  hideTarget();
  startBtn.disabled = false;
  saveHigh();
  alert('Time! Your score: '+score);
}

target.addEventListener('click', ()=>{
  score += 1;
  scoreEl.textContent = score;
  // small flash move
  randomPos();
});

startBtn.addEventListener('click', ()=>{
  startGame();
});

window.addEventListener('load', ()=>{
  loadHigh();
  // hide target until game starts
  hideTarget();
  // resize-safe reposition
  window.addEventListener('resize', ()=>{
    if(target.style.display!=='none') randomPos();
  });
});
