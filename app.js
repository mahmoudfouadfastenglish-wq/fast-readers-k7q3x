(function(){
"use strict";
const DATA = window.FR_DATA;
const app = document.getElementById("app");
const starEl = document.getElementById("starCount");
const pop = document.getElementById("wordPop");
const GRADES = [3,4,5,6,7,8,9,10];
const MODES = [
  {id:"reading", icon:"📖", label:"Reading"},
  {id:"tf", icon:"✅", label:"True or False"},
  {id:"daily", icon:"🌟", label:"Daily Quiz"}
];
const LS_KEY = "fastReadersProgressV2";       // legacy single-student record (migrated, kept as backup)
const LS_PROFILES = "fastReadersProfilesV3";  // {active, profiles:[{id,name,progress}]}
const MAX_PROFILES = 4;
function blankProgress(){ return {stars:0, done:{}, tfDone:{}, daily:{}, last:null, bestWpm:{}, fontLarge:false}; }
function normProgress(p){ return Object.assign(blankProgress(), p || {}); }
function loadStore(){
  try{
    const raw = JSON.parse(localStorage.getItem(LS_PROFILES));
    if(raw && Array.isArray(raw.profiles) && raw.profiles.length){
      raw.profiles.forEach(pr => pr.progress = normProgress(pr.progress));
      if(!raw.profiles.some(pr => pr.id === raw.active)) raw.active = raw.profiles[0].id;
      return raw;
    }
  }catch(e){}
  let legacy = {};
  try{ legacy = JSON.parse(localStorage.getItem(LS_KEY)) || {}; }catch(e){}
  return {active:"p1", profiles:[{id:"p1", name:"Student 1", progress:normProgress(legacy)}]};
}
let store = loadStore();
let progress = store.profiles.find(pr => pr.id === store.active).progress;
function save(){ localStorage.setItem(LS_PROFILES, JSON.stringify(store)); renderStars(); }
function activeProfile(){ return store.profiles.find(pr => pr.id === store.active); }
const SAMPLE_BADGE = '<span class="badge sample" lang="ar">تجريبي · Sample</span>';
const CROSS_LINKS =
  '<a class="btn btn-secondary" href="https://mahmoudfouadfastenglish-wq.github.io/fast-talk/" target="_blank" rel="noopener">🎙️ Fast Talk — speaking</a>' +
  '<a class="btn btn-secondary" href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/" target="_blank" rel="noopener">🏠 Portal</a>' +
  '<a class="btn btn-secondary" href="https://www.youtube.com/@FastEnglishMahmoud" target="_blank" rel="noopener">▶️ YouTube @FastEnglishMahmoud</a>' +
  '<a class="btn btn-secondary" href="https://www.instagram.com/mahmoudfouadfastenglish" target="_blank" rel="noopener">Instagram @mahmoudfouadfastenglish</a>' +
  '<a class="btn btn-secondary" href="https://www.tiktok.com/@mahmoudfouad.fast" target="_blank" rel="noopener">TikTok @mahmoudfouad.fast</a>';
function renderStars(){ starEl.textContent = "⭐ " + progress.stars; }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function storyById(id){ return DATA.stories.find(s => s.id === id); }
function storiesForGrade(g){
  const exact = DATA.stories.filter(s => s.grade === g);
  if(exact.length) return exact;
  // nearest lower band sample so every grade is browsable in dev version
  const lower = DATA.stories.filter(s => s.grade < g).sort((a,b)=>b.grade-a.grade);
  return lower.length ? [lower[0]] : DATA.stories.slice(0,1);
}
function speak(text, rate){
  if(!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB"; u.rate = rate || 0.92;
  speechSynthesis.speak(u);
}
function showWord(word){
  const clean = word.toLowerCase().replace(/[^a-z'-]/g,"");
  const meaning = DATA.vocab[clean];
  pop.hidden = false;
  pop.innerHTML = '<div class="w">'+esc(clean)+'</div>' +
    (meaning ? '<div class="m">'+esc(meaning)+'</div>' : '<div>Tap 🔊 to hear it</div>') +
    '<button class="btn" id="popSpeak" type="button">🔊 Listen</button> ' +
    '<button class="btn btn-light" id="popClose" type="button">Close</button>';
  document.getElementById("popSpeak").onclick = () => speak(clean, 0.8);
  document.getElementById("popClose").onclick = () => { pop.hidden = true; };
  speak(clean, 0.8);
}
document.addEventListener("keydown", e => { if(e.key === "Escape") pop.hidden = true; });
document.addEventListener("click", e => {
  if(!pop.hidden && !pop.contains(e.target) && !e.target.classList.contains("word")) pop.hidden = true;
});

function gradeModeBar(grade, mode){
  return '<div class="context-bar" aria-label="Current selection">Grade '+grade+' · '+
    MODES.find(m=>m.id===mode).label+'</div>' +
    '<div class="grade-grid" role="group" aria-label="Choose your grade">' +
    GRADES.map(g => '<button type="button" class="grade-btn'+(g===grade?" active":"")+'" data-grade="'+g+'" aria-pressed="'+(g===grade)+'">Grade '+g+
      '<small>'+Object.keys(progress.done).filter(id=>{const s=storyById(id);return s&&s.grade===g;}).length+' done</small></button>').join("") +
    '</div><div class="mode-row" role="group" aria-label="Choose activity">' +
    MODES.map(m => '<button type="button" class="mode-btn'+(m.id===mode?" active":"")+'" data-mode="'+m.id+'" aria-pressed="'+(m.id===mode)+'"><span aria-hidden="true">'+m.icon+'</span>'+m.label+'</button>').join("") +
    '</div>';
}
function bindGradeMode(grade, mode){
  app.querySelectorAll("[data-grade]").forEach(b => b.onclick = () => {
    const g = b.dataset.grade;
    location.hash = mode === "daily" ? "#/daily" : "#/grade/"+g+"/"+mode;
  });
  app.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => {
    location.hash = b.dataset.mode === "daily" ? "#/daily" : "#/grade/"+grade+"/"+b.dataset.mode;
  });
}

function viewHome(){
  const last = progress.last ? storyById(progress.last) : null;
  app.innerHTML =
    '<section class="hero"><h1>Read fast. Understand more. ⚡</h1>' +
    '<p class="ar">اقرأ قصة قصيرة كل يوم، اضغط على أي كلمة لتعرف معناها ونطقها، ثم أجب واجمع النجوم.</p>' +
    '<p>Short graded stories for Grades 3–10, with listening, tap-a-word meanings, and quizzes that explain every answer.</p>' +
    '<p>'+SAMPLE_BADGE+' <span class="ar">'+esc(DATA.meta.sampleNoteAr)+'</span></p>' +
    '<a class="btn" href="#/grade/5/reading">Start reading</a> ' +
    '<a class="btn btn-light" href="#/daily">🌟 Daily Quiz</a></section>' +
    (last ? '<div class="continue-card"><div><strong>Continue where you left off</strong><br>'+esc(last.icon+" "+last.title)+' · Grade '+last.grade+'</div>' +
      '<a class="btn btn-secondary" href="#/story/'+last.id+'">Continue</a></div>' : "") +
    '<h2 class="section-title">Choose your grade</h2>' + gradeModeBar(5,"reading") +
    '<div class="panel"><h2>How it works</h2><ol>' +
    '<li>Pick your grade and a story.</li><li>Tap any word to hear it and see its Arabic meaning.</li>' +
    '<li>Answer the questions — you get a second chance and an explanation.</li><li>Earn stars and beat your own reading speed.</li></ol>' +
    '<button class="btn btn-secondary" id="resetBtn" type="button">Reset my progress</button></div>' +
    '<div class="panel"><h2>Who is reading? · من يقرأ؟</h2>' +
    '<p>Each student keeps their own stars and progress on this device.</p>' +
    '<div class="profile-row" role="group" aria-label="Choose student profile">' +
    store.profiles.map(pr => '<button type="button" class="chip'+(pr.id===store.active?" active":"")+'" data-profile="'+pr.id+'" aria-pressed="'+(pr.id===store.active)+'">'+esc(pr.name)+' · ⭐ '+pr.progress.stars+'</button>').join("") +
    (store.profiles.length < MAX_PROFILES ? '<button type="button" class="chip" id="addProfile">＋ Add student</button>' : "") +
    '</div></div>' +
    '<div class="panel"><h2>More Fast English ⚡</h2>' +
    '<p>Speaking practice, the main portal, and daily English videos:</p>' +
    '<div class="next-steps" style="justify-content:flex-start">'+CROSS_LINKS+'</div></div>';
  bindGradeMode(5,"reading");
  app.querySelectorAll("[data-profile]").forEach(b => b.onclick = () => {
    store.active = b.dataset.profile; progress = activeProfile().progress; save(); route();
  });
  const addBtn = document.getElementById("addProfile");
  if(addBtn) addBtn.onclick = () => {
    const name = (prompt("Student name:", "Student "+(store.profiles.length+1)) || "").trim().slice(0,24);
    if(!name) return;
    const id = "p"+Date.now();
    store.profiles.push({id:id, name:name, progress:blankProgress()});
    store.active = id; progress = activeProfile().progress; save(); route();
  };
  document.getElementById("resetBtn").onclick = () => {
    if(confirm("Reset all stars and progress on this device?")){
      progress = blankProgress(); activeProfile().progress = progress; save(); route();
    }
  };
}

function viewGrade(grade, mode){
  const topics = ["All"].concat([...new Set(storiesForGrade(grade).map(s=>s.topic))]);
  app.innerHTML = gradeModeBar(grade, mode) +
    '<div class="toolbar"><input class="search" id="search" type="search" placeholder="Search stories…" aria-label="Search stories">' +
    topics.map((t,i)=>'<button type="button" class="chip'+(i===0?" active":"")+'" data-topic="'+esc(t)+'">'+esc(t)+'</button>').join("") + '</div>' +
    '<div class="cards" id="cards"></div>';
  bindGradeMode(grade, mode);
  let topic = "All", query = "";
  function draw(){
    const list = storiesForGrade(grade).filter(s =>
      (topic==="All" || s.topic===topic) &&
      (s.title+" "+s.topic).toLowerCase().includes(query));
    document.getElementById("cards").innerHTML = list.length ? list.map(s => {
      const done = !!progress.done[s.id];
      const href = mode === "tf" ? "#/tf/"+s.id : "#/story/"+s.id;
      return '<a class="card" href="'+href+'"><span class="icon" aria-hidden="true">'+s.icon+'</span>' +
        '<h3>'+esc(s.title)+'</h3><div class="meta"><span class="badge">'+s.level+'</span>' +
        '<span>'+esc(s.topic)+'</span><span>⏱ '+s.minutes+' min</span>' +
        '<span class="badge '+(done?"done":"todo")+'">'+(done?"✓ Completed":"Not started")+'</span>'+SAMPLE_BADGE+'</div></a>';
    }).join("") : '<p class="empty">No stories match. Try another search.</p>';
  }
  draw();
  document.getElementById("search").oninput = e => { query = e.target.value.toLowerCase(); draw(); };
  app.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => {
    topic = b.dataset.topic;
    app.querySelectorAll("[data-topic]").forEach(x=>x.classList.toggle("active", x===b));
    draw();
  });
}

function tappableText(text){
  return text.split(/(\s+)/).map(part => {
    if(!/[A-Za-z]/.test(part)) return esc(part);
    const clean = part.toLowerCase().replace(/[^a-z'-]/g,"");
    const known = DATA.vocab[clean] ? " known" : "";
    return '<button type="button" class="word'+known+'" data-word="'+esc(part)+'" aria-label="Word: '+esc(clean)+'">'+esc(part)+'</button>';
  }).join("");
}

function viewStory(id){
  const s = storyById(id);
  if(!s){ app.innerHTML = '<p class="empty">Story not found. <a href="#/">Go home</a></p>'; return; }
  progress.last = id; save();
  const words = Object.keys(DATA.vocab).filter(w => new RegExp("\\b"+w+"\\b","i").test(s.text));
  const wordCount = s.text.split(/\s+/).length;
  let started = null, timerId = null;
  app.innerHTML =
    '<div class="context-bar">Grade '+s.grade+' · Reading · '+esc(s.level)+'</div>' +
    '<article class="reader"><span class="icon" style="font-size:2.2rem" aria-hidden="true">'+s.icon+'</span>' +
    '<h1>'+esc(s.title)+'</h1><div class="meta"><span>'+esc(s.topic)+'</span><span>⏱ about '+s.minutes+' min</span><span>'+wordCount+' words</span>'+SAMPLE_BADGE+
    (progress.bestWpm[s.id] ? '<span>🏆 Your best: '+progress.bestWpm[s.id]+' words/min</span>' : '')+'</div>' +
    '<div class="reader-tools">' +
    '<button class="btn btn-secondary" id="listenBtn" type="button">🔊 Listen to the story</button>' +
    '<button class="btn btn-secondary" id="stopBtn" type="button">⏹ Stop</button>' +
    '<button class="btn btn-secondary" id="fontBtn" type="button" aria-pressed="'+!!progress.fontLarge+'">A+ Bigger text</button>' +
    '<a class="btn btn-secondary" href="#/print/'+s.id+'">🖨️ Print worksheet</a>' +
    '<button class="btn btn-secondary" id="timerBtn" type="button">⏱ Start reading timer</button>' +
    '<span class="score-line" id="timerOut" aria-live="polite"></span></div>' +
    '<p>Tap any word to hear it and see its meaning. <span class="ar">اضغط على أي كلمة لمعرفة معناها ونطقها.</span></p>' +
    '<div class="story-text'+(progress.fontLarge?" large":"")+'" id="storyText">'+tappableText(s.text)+'</div>' +
    (words.length ? '<div class="vocab-box"><h2>Key words · كلمات مهمة</h2><div class="vocab-list">' +
      words.map(w=>'<span class="vocab-item">'+esc(w)+' · <span class="ar">'+esc(DATA.vocab[w])+'</span></span>').join("") + '</div></div>' : "") +
    '<div class="next-steps"><a class="btn" href="#/quiz/'+s.id+'">Answer questions ➜</a>' +
    '<a class="btn btn-secondary" href="#/tf/'+s.id+'">True or False</a>' +
    '<a class="btn btn-secondary" href="#/grade/'+s.grade+'/reading">More stories</a></div></article>';
  app.querySelectorAll(".word").forEach(b => b.onclick = () => showWord(b.dataset.word));
  document.getElementById("listenBtn").onclick = () => speak(s.text, 0.9);
  document.getElementById("stopBtn").onclick = () => { if("speechSynthesis" in window) speechSynthesis.cancel(); };
  document.getElementById("fontBtn").onclick = function(){
    progress.fontLarge = !progress.fontLarge; save();
    document.getElementById("storyText").classList.toggle("large", progress.fontLarge);
    this.setAttribute("aria-pressed", !!progress.fontLarge);
  };
  document.getElementById("timerBtn").onclick = function(){
    const out = document.getElementById("timerOut");
    if(!started){
      started = Date.now(); this.textContent = "⏱ Finish reading";
      timerId = setInterval(()=>{ out.textContent = Math.floor((Date.now()-started)/1000)+"s"; }, 500);
    } else {
      clearInterval(timerId);
      const secs = Math.max(1, Math.round((Date.now()-started)/1000));
      const wpm = Math.round(wordCount / (secs/60));
      const prevBest = progress.bestWpm[s.id] || 0;
      if(wpm > prevBest){ progress.bestWpm[s.id] = wpm; save(); }
      out.textContent = "You read "+wordCount+" words in "+secs+"s ≈ "+wpm+" words/min." +
        (prevBest && wpm > prevBest ? " 🏆 New personal best!" : prevBest ? " Your best is "+prevBest+". Beat yourself next time!" : " Beat your own score next time!");
      this.textContent = "⏱ Start reading timer"; started = null;
    }
  };
}

function runQuiz(title, context, items, onFinish){
  // items: {q, options[], answer, hint, evidence}
  let i = 0, correct = 0, attempts = 0;
  function draw(){
    if(i >= items.length){ onFinish(correct, items.length); return; }
    const item = items[i]; attempts = 0;
    app.innerHTML = '<div class="context-bar">'+esc(context)+'</div><section class="quiz-card">' +
      '<h1 style="margin:0 0 4px">'+esc(title)+'</h1>' +
      '<div class="score-line" aria-live="polite">Question '+(i+1)+' of '+items.length+' · ✓ Correct so far: '+correct+' · ⭐ '+progress.stars+'</div>' +
      '<div class="progress-line"><div class="progress-fill" style="width:'+Math.round(i/items.length*100)+'%"></div></div>' +
      '<h2>'+esc(item.q)+'</h2><div class="options">' +
      item.options.map((o,idx)=>'<button type="button" class="option" data-idx="'+idx+'">'+esc(o)+'</button>').join("") +
      '</div><div id="fb" aria-live="polite"></div></section>';
    app.querySelectorAll(".option").forEach(btn => btn.onclick = () => {
      const idx = Number(btn.dataset.idx);
      const fb = document.getElementById("fb");
      if(idx === item.answer){
        btn.classList.add("correct"); btn.textContent = "✓ " + btn.textContent;
        correct++;
        app.querySelector(".score-line").textContent =
          "Question "+(i+1)+" of "+items.length+" · ✓ Correct so far: "+correct+" · ⭐ "+progress.stars;
        fb.innerHTML = '<div class="feedback good">✓ Correct! Well done.<span class="evidence">“'+esc(item.evidence)+'”</span></div>' +
          '<button class="btn" id="nextBtn" type="button">'+(i+1<items.length?"Next question ➜":"See my result")+'</button>';
        app.querySelectorAll(".option").forEach(b=>b.disabled=true);
        document.getElementById("nextBtn").onclick = () => { i++; draw(); };
      } else {
        attempts++;
        btn.classList.add("wrong"); btn.textContent = "✗ " + btn.textContent; btn.disabled = true;
        if(attempts === 1 && item.hint){
          fb.innerHTML = '<div class="feedback bad">✗ Not quite — try again! Hint: '+esc(item.hint)+'</div>';
        } else {
          const right = app.querySelectorAll(".option")[item.answer];
          right.classList.add("correct"); right.textContent = "✓ " + right.textContent;
          fb.innerHTML = '<div class="feedback bad">✗ Not quite. The correct answer is highlighted.<span class="evidence">“'+esc(item.evidence)+'”</span></div>' +
            '<button class="btn" id="nextBtn" type="button">'+(i+1<items.length?"Next question ➜":"See my result")+'</button>';
          app.querySelectorAll(".option").forEach(b=>b.disabled=true);
          document.getElementById("nextBtn").onclick = () => { i++; draw(); };
        }
      }
    });
  }
  draw();
}

function resultView(title, correct, total, starsEarned, links){
  const stars = "⭐".repeat(Math.max(0, Math.min(3, Math.round(correct/total*3)))) || "☆";
  app.innerHTML = '<section class="quiz-card"><h1 style="text-align:center;margin:0">'+esc(title)+'</h1>' +
    '<div class="result-stars" aria-hidden="true">'+stars+'</div>' +
    '<div class="result-score">'+correct+' / '+total+' correct</div>' +
    '<p style="text-align:center;font-weight:700;color:var(--teal-dark)">'+
    (starsEarned>0 ? "You earned "+starsEarned+" ⭐ · Total stars: "+progress.stars : "Total stars: "+progress.stars) + '</p>' +
    '<div class="next-steps">'+links+'</div></section>';
}

function viewQuiz(id){
  const s = storyById(id);
  if(!s){ app.innerHTML = '<p class="empty">Story not found.</p>'; return; }
  runQuiz(s.title, "Grade "+s.grade+" · Reading Quiz", s.questions, (correct,total)=>{
    const prev = progress.done[s.id] ? progress.done[s.id].score : 0;
    const earned = Math.max(0, correct - prev);   // first try earns all; a better retry earns the difference
    progress.stars += earned;
    progress.done[s.id] = {score:Math.max(prev,correct), total:total};
    save();
    resultView("Quiz complete!", correct, total, earned,
      '<a class="btn" href="#/grade/'+s.grade+'/reading">Read another story</a>' +
      '<a class="btn btn-secondary" href="#/tf/'+s.id+'">True or False</a>' +
      '<a class="btn btn-secondary" href="#/daily">🌟 Daily Quiz</a>');
  });
}

function viewTF(id){
  const s = storyById(id);
  if(!s){ app.innerHTML = '<p class="empty">Story not found.</p>'; return; }
  const items = s.tf.map(t => ({q:t.s, options:["True ✓","False ✗"], answer:t.a?0:1,
    hint:"Check the story again in your mind.", evidence:t.evidence}));
  runQuiz("True or False — "+s.title, "Grade "+s.grade+" · True or False", items, (correct,total)=>{
    let earned = 0;
    if(!progress.tfDone[s.id]){ earned = 1; progress.stars += 1; progress.tfDone[s.id] = {score:correct,total:total}; }
    save();
    resultView("True or False complete!", correct, total, earned,
      '<a class="btn" href="#/story/'+s.id+'">Read the story again</a>' +
      '<a class="btn btn-secondary" href="#/grade/'+s.grade+'/tf">More True or False</a>');
  });
}

function viewDaily(){
  const now = new Date();
  const today = now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
  const seed = today.split("-").reduce((a,n)=>a+Number(n),0);
  const s = DATA.stories[seed % DATA.stories.length];
  const already = progress.daily[today];
  app.innerHTML = '<div class="context-bar">🌟 Daily Quiz · '+today+'</div>' +
    '<section class="reader"><h1>Today\'s story: '+esc(s.title)+'</h1><div class="meta">'+SAMPLE_BADGE+'</div>' +
    '<p>Read the story first, then answer 3 questions. You can earn stars once a day.</p>' +
    '<div class="story-text">'+tappableText(s.text)+'</div>' +
    (already
      ? '<div class="feedback good">✓ You already finished today\'s quiz: '+already.score+' / '+already.total+' correct. Come back tomorrow for a new one! You can review below without extra stars.</div>' +
        '<div class="next-steps"><button class="btn btn-secondary" id="reviewBtn" type="button">Review questions</button>' +
        '<a class="btn" href="#/grade/'+s.grade+'/reading">Read a story</a></div>'
      : '<div class="next-steps"><button class="btn" id="startDaily" type="button">Start Daily Quiz ➜</button></div>') +
    '</section>';
  app.querySelectorAll(".word").forEach(b => b.onclick = () => showWord(b.dataset.word));
  const start = document.getElementById("startDaily");
  const review = document.getElementById("reviewBtn");
  function play(counts){
    runQuiz("Daily Quiz", "🌟 Daily Quiz · "+today, s.questions, (correct,total)=>{
      let earned = 0;
      if(counts){ earned = correct; progress.stars += earned; progress.daily[today] = {score:correct,total:total}; }
      save();
      resultView("Daily Quiz result", correct, total, earned,
        '<a class="btn" href="#/grade/'+s.grade+'/reading">Read a story</a>' +
        '<a class="btn btn-secondary" href="#/grade/'+s.grade+'/tf">More practice</a>');
    });
  }
  if(start) start.onclick = () => play(true);
  if(review) review.onclick = () => play(false);
}

function viewParents(){
  app.innerHTML = '<div class="context-bar">For Parents & Teachers</div>' +
  '<section class="panel"><h2>What is Fast Readers?</h2>' +
  '<p>Short graded English stories for Grades 3–10, themed around school, talent, shopping, health, technology, travel and the environment. Students read, listen, tap words for Arabic meanings and pronunciation, then answer questions with explanations and earn stars.</p>' +
  '<h2>How to use it</h2><ol><li>Choose the student\'s grade.</li><li>Read one story a day (2–5 minutes).</li>' +
  '<li>Answer the quiz and the Daily Quiz.</li><li>Watch stars and completed stories grow.</li></ol>' +
  '<h2>Privacy</h2><p>No accounts and no personal data. Progress and stars are stored only on this device (browser local storage). ' +
  'Use “Reset my progress” on the home page to clear them. On a shared device, up to '+MAX_PROFILES+' student profiles can each keep their own stars and progress — switch profiles on the home page.</p>' +
  '<h2>About the content</h2><p>By Mr. Mahmoud Fouad, Fast English. <span class="ar">'+esc(DATA.meta.sampleNoteAr)+'</span> ' +
  esc(DATA.meta.sampleNoteEn)+' The launch version will use Mr Mahmoud\'s graded texts aligned to the Oman curriculum.</p>' +
  '<h2>More Fast English</h2><div class="next-steps" style="justify-content:flex-start">'+CROSS_LINKS+'</div>' +
  '<p style="margin-top:16px"><a class="btn btn-secondary" href="#/">Back to reading</a></p></section>';
}

function viewPrint(id){
  const s = storyById(id);
  if(!s){ app.innerHTML = '<p class="empty">Story not found. <a href="#/">Go home</a></p>'; return; }
  const words = Object.keys(DATA.vocab).filter(w => new RegExp("\\b"+w+"\\b","i").test(s.text));
  app.innerHTML = '<div class="context-bar no-print">🖨️ Print worksheet · Grade '+s.grade+'</div>' +
    '<article class="reader worksheet"><h1>'+esc(s.icon+" "+s.title)+'</h1>' +
    '<div class="meta"><span>Grade '+s.grade+' · '+esc(s.level)+' · '+esc(s.topic)+'</span>'+SAMPLE_BADGE+
    '<span>Name: ____________________</span><span>Date: ____________</span></div>' +
    '<p class="story-text">'+esc(s.text)+'</p>' +
    (words.length ? '<div class="vocab-box"><h2>Key words · كلمات مهمة</h2><div class="vocab-list">' +
      words.map(w=>'<span class="vocab-item">'+esc(w)+' · <span class="ar">'+esc(DATA.vocab[w])+'</span></span>').join("") + '</div></div>' : "") +
    '<h2>Answer the questions</h2><ol class="worksheet-q">' +
    s.questions.map(q => '<li><strong>'+esc(q.q)+'</strong><div class="ws-options">' +
      q.options.map((o,i)=>'<span>'+String.fromCharCode(65+i)+'. '+esc(o)+'</span>').join("") + '</div></li>').join("") +
    '</ol><h2>True or False?</h2><ol class="worksheet-q">' +
    s.tf.map(t => '<li>'+esc(t.s)+' &nbsp; <strong>True / False</strong></li>').join("") + '</ol>' +
    '<p class="sample-note">'+esc(DATA.meta.sampleNoteEn)+'</p>' +
    '<div class="next-steps no-print"><button class="btn" id="printBtn" type="button">🖨️ Print / Save as PDF</button>' +
    '<a class="btn btn-secondary" href="#/story/'+s.id+'">Back to the story</a></div></article>';
  document.getElementById("printBtn").onclick = () => window.print();
}

function route(){
  pop.hidden = true;
  if("speechSynthesis" in window) speechSynthesis.cancel();
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//,"").split("/");
  window.scrollTo(0,0);
  if(parts[0]==="" ) return viewHome();
  if(parts[0]==="grade") return viewGrade(Math.min(10,Math.max(3,Number(parts[1])||5)), parts[2]==="tf"?"tf":"reading");
  if(parts[0]==="story") return viewStory(parts[1]);
  if(parts[0]==="quiz") return viewQuiz(parts[1]);
  if(parts[0]==="tf") return viewTF(parts[1]);
  if(parts[0]==="daily") return viewDaily();
  if(parts[0]==="parents") return viewParents();
  if(parts[0]==="print") return viewPrint(parts[1]);
  viewHome();
}
window.addEventListener("hashchange", () => { route(); app.focus({preventScroll:true}); });
renderStars();
route();
if("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
})();
