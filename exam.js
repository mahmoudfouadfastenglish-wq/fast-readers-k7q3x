/* ===== Fast Readers — exam mode + mistake review + printable story sheet =====
   Added 2026-12-21. Loads after app.js. Only adds screens; it never changes the
   stories, the questions, the True/False list or any existing screen. */
(function(){
'use strict';

var EXK='fr_exam_v1', MINS=20, MAXS=5, MAXS_LOW=3;
function maxFor(g){return g<=2?MAXS_LOW:MAXS}
var EX=null;
try{EX=JSON.parse(localStorage.getItem(EXK)||'null')}catch(e){EX=null}
function saveEX(){try{localStorage.setItem(EXK,JSON.stringify(EX))}catch(e){}}
var TMR=null;
function clearTimer(){if(TMR){clearInterval(TMR);TMR=null}}
function pad(n){n=String(n);return n.length<2?'0'+n:n}
function clock(ms){if(ms<0)ms=0;var s=Math.floor(ms/1000);return pad(Math.floor(s/60))+':'+pad(s%60)}
function storyOf(g,t){var l=byGrade(g);for(var i=0;i<l.length;i++)if(l[i].t===t)return l[i];return null}
function letter(k){return String.fromCharCode(65+k)}

var CSS=[
'.exbar{position:sticky;top:6px;z-index:30;display:flex;justify-content:space-between;align-items:center;gap:8px;',
'background:var(--card2);border:2px solid var(--gold);border-radius:14px;padding:10px 12px;margin:-4px 0 12px;',
'font-weight:900;font-size:15.5px;box-shadow:0 6px 18px #0006}',
'.exbar .clk{color:var(--gold2);font-size:19px;letter-spacing:1px}',
'.exbar.low{border-color:var(--bad)}.exbar.low .clk{color:var(--bad)}',
'.exbar .cnt{color:var(--dim);font-size:14px;font-weight:800}',
'.extxt{direction:ltr;text-align:left;font-size:19px;line-height:1.75;background:#0f2b48;border:2px solid var(--line);',
'border-radius:16px;padding:14px 16px;margin:8px 0 14px}',
'.extxt p{margin:0 0 12px}.extxt p:last-child{margin:0}',
'.exq{border-top:2px dashed var(--line);padding-top:12px;margin-top:16px}',
'.exq .qq{direction:ltr;text-align:left;font-weight:900;font-size:18.5px;margin:0 0 8px;line-height:1.4}',
'.exopt{display:block;width:100%;direction:ltr;text-align:left;background:var(--card2);border:2px solid var(--line);',
'border-radius:13px;padding:12px 14px;min-height:48px;margin:8px 0;font-size:16.5px;color:var(--ink);cursor:pointer;font-family:inherit}',
'.exopt.sel{background:var(--gold);color:#12233c;border-color:var(--gold);font-weight:900}',
'.exnav{display:flex;gap:10px;margin-top:16px}',
'.exnav button{flex:1;border:2px solid var(--line);background:var(--card2);color:var(--ink);border-radius:14px;',
'padding:14px 8px;min-height:50px;font-weight:900;font-size:16.5px;font-family:inherit;cursor:pointer}',
'.exnav button:disabled{opacity:.4}',
'.exnav button.on{background:var(--gold);color:#12233c;border-color:var(--gold)}',
'.exgo{width:100%;text-align:start;font-family:inherit}',
'.exgo h3{color:var(--gold2)}',
'.pct{font-size:46px;font-weight:900;color:var(--gold);line-height:1.1;margin:4px 0}',
'.pct small{font-size:17px;color:var(--dim);font-weight:800}',
'.exsum{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0 2px}',
'.exsum span{border:2px solid var(--line);background:var(--card2);border-radius:999px;padding:6px 12px;font-size:14.5px;font-weight:800;color:var(--dim)}',
'.exwrong{border:2px solid var(--bad);background:#3a1620;border-radius:16px;padding:13px 15px;margin:12px 0;text-align:start}',
'.exwrong .wt{color:var(--gold2);font-weight:900;font-size:15px;margin:0 0 6px}',
'.exwrong .wq{direction:ltr;text-align:left;font-weight:900;font-size:17px;margin:0 0 8px;line-height:1.4}',
'.exwrong .wa{direction:ltr;text-align:left;font-size:15.5px;color:var(--bad);margin:2px 0}',
'.exwrong .wc{direction:ltr;text-align:left;font-size:15.5px;color:var(--ok);margin:2px 0}',
'.exwrong .we{direction:ltr;text-align:left;font-size:15px;color:var(--ink);margin:8px 0 0;background:#0f2b48;border-inline-start:4px solid var(--gold);border-radius:10px;padding:8px 10px}',
'.exwrong .wx{direction:ltr;text-align:left;font-size:14.5px;color:var(--dim);margin:6px 0 0}',
'.exwrong button{margin-top:10px;border:2px solid var(--gold);background:var(--card2);color:var(--gold2);border-radius:12px;padding:9px 14px;min-height:44px;font-weight:900;font-size:15px;font-family:inherit;cursor:pointer}',
'.sh-head{color:var(--gold);font-weight:900;letter-spacing:1px;font-size:13.5px;margin-bottom:4px}',
'.sh-body{direction:ltr;text-align:left;font-size:17px;line-height:1.7;margin:10px 0 14px}',
'.sh-body p{margin:0 0 10px}',
'.sh-q1{page-break-inside:avoid;break-inside:avoid;margin:0 0 12px}',
'.sh-q1 b{direction:ltr;display:block;text-align:left;font-size:16.5px}',
'.sh-opts{display:flex;flex-wrap:wrap;gap:6px 18px;direction:ltr;text-align:left;margin:4px 0 0}',
'.sh-opts span{font-size:16px}',
'.pbreak{page-break-before:always;break-before:page;height:0;margin:0}',
'.sh-key{color:var(--gold2)}',
'.sh-keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px 16px;direction:ltr;text-align:left;font-size:16px}',
'@media(min-width:900px){.exgo{grid-column:1/-1;justify-self:center;width:100%;max-width:820px}}',
'.sh-meta{display:flex;flex-wrap:wrap;gap:6px 18px;direction:ltr;text-align:left;color:var(--dim);font-size:15.5px;margin:6px 0 12px;border-bottom:1px dashed var(--line);padding-bottom:8px}',
'.sh-meta span{white-space:nowrap}',
'.sh-tgl{display:flex;align-items:center;gap:8px;justify-content:center;margin:10px 0 0;color:var(--dim);font-size:15px;font-weight:800;cursor:pointer}',
'.sh-tgl input{width:20px;height:20px;accent-color:var(--gold)}',
'@media print{.sh-tgl{display:none!important}}',
'@media print{',
'  .exbar,.exnav,.exwrong button{display:none!important}',
'  .extxt,.exwrong,.exsum span{background:#fff!important;color:#000!important;border-color:#999!important}',
'  .extxt,.exopt,.exq .qq,.exwrong .wq{color:#000!important}',
'  .exwrong{border:1px solid #999!important}',
'  .sh-head{color:#000!important}',
'  .sh-meta{color:#333!important;border-bottom-color:#999!important}',
'  body.nokeysep .pbreak{display:none!important}',
'  .sh-body,.sh-opts span,.sh-q1 b,.sh-keys{font-size:12.5pt!important;line-height:1.55}',
'  .sh-q1{margin:0 0 10pt}',
'  .pct{color:#000!important}',
'  @page{size:A4;margin:14mm}',
'}'
].join('\n');

function styleOnce(){
  if(document.getElementById('excss'))return;
  var el=document.createElement('style');el.id='excss';el.textContent=CSS;
  document.head.appendChild(el);
}

/* ================= exam: intro ================= */
function intro(g){
  styleOnce();clearTimer();
  st.grade=g;save();
  var running=EX&&!EX.done&&EX.g===g&&Date.now()<EX.ends;
  var last=(EX&&EX.done&&EX.g===g)?EX:null;
  var list=byGrade(g),n=Math.min(maxFor(g),list.length);
  var chips=[1,2,3,4,5,6,7,8,9,10,11,12].map(function(x){
    return '<button class="chip lvl '+(x===g?'on':'')+'" data-g="'+x+'" aria-pressed="'+(x===g)+'"><span dir="ltr">'+GRADE(x)+'</span><small>'+AGE[x]+'</small></button>';
  }).join('');
  app.innerHTML='<button class="back" id="b">رجوع →</button><div class="story">'+
    '<h2 dir="rtl" style="text-align:right">🎯 وضع الامتحان</h2>'+
    '<div class="meta" dir="rtl">امتحان قصير زي الحصة: '+(n===5?'٥ قصص':n===3?'٣ قصص':n+' قصص')+' عشوائية من مستواك · '+MINS+' دقيقة · نتيجة من كام ونسبة في الآخر، وبعدها شرح كل غلط بجملة من القصة.</div>'+
    '<div class="rowscroll grades" role="group" aria-label="اختر المستوى">'+chips+'</div>'+
    '<div class="meta" dir="rtl">المستوى المختار: <b dir="ltr">'+GRADE(g)+'</b> · '+list.length+' قصة متاحة · '+(running?'فيه امتحان شغّال لسه بوقته':'')+'</div>'+
    (running?'<button class="btn" id="go">كمّل الامتحان ⏱</button>':'<button class="btn" id="go">ابدأ الامتحان ▶</button>')+
    (last?'<div class="fb" dir="rtl" style="text-align:right"><b>آخر نتيجة · '+GRADE(g)+'</b><div class="why">'+last.score+' من '+last.tot+' · '+Math.round(last.score/last.tot*100)+'%</div><div class="ref">'+new Date(last.ts).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</div></div>':'')+
    '</div>';
  app.querySelectorAll('.chip[data-g]').forEach(function(c){
    c.onclick=function(){intro(+c.dataset.g)};
  });
  document.getElementById('b').onclick=function(){home()};
  document.getElementById('go').onclick=function(){
    if(running&&EX.g===g){setHash('#/g'+g+'/exam');renderExam()}
    else startExam(g);
  };
  scrollTo(0,0);
}

/* ================= exam: start ================= */
function startExam(g){
  styleOnce();
  var pool=byGrade(g).slice(),n=Math.min(maxFor(g),pool.length);
  if(!n){alert('مفيش قصص لهذا المستوى');return}
  var picked=shuffle(pool).slice(0,n);
  var now=Date.now();
  EX={g:g,start:now,ends:now+MINS*60000,i:0,ans:{},done:false,score:0,tot:0,ts:0,
      items:picked.map(function(s){
        return {t:s.t,e:s.e||'📖',qs:s.q.map(function(q,qi){
          return {qi:qi,order:shuffle(q[1].map(function(_,k){return k}))};
        })};
      })};
  saveEX();
  st.grade=g;save();
  setHash('#/g'+g+'/exam');
  renderExam();
}

/* ================= exam: running ================= */
function renderExam(){
  styleOnce();clearTimer();
  if(!EX){home();return}
  if(EX.done){resultScreen();return}
  if(Date.now()>=EX.ends){finishExam(true);return}
  var g=EX.g,it=EX.items[EX.i],s=storyOf(g,it.t);
  if(!s){home();return}
  var totalQ=EX.items.reduce(function(a,x){return a+x.qs.length},0);
  var answered=Object.keys(EX.ans).length;
  var qs=it.qs.map(function(qq,ix){
    var q=s.q[qq.qi];
    var opts=qq.order.map(function(k,pos){
      var sel=EX.ans[EX.i+'-'+qq.qi]===k;
      return '<button type="button" class="exopt'+(sel?' sel':'')+'" data-q="'+qq.qi+'" data-k="'+k+'">'+letter(pos)+'. '+esc(q[1][k])+'</button>';
    }).join('');
    return '<div class="exq"><div class="qq">'+(ix+1)+'. '+esc(q[0])+'</div>'+opts+'</div>';
  }).join('');
  var paras=s.p.map(function(p){return '<p>'+esc(p)+'</p>'}).join('');
  var pct=Math.round((EX.i/EX.items.length)*100);
  app.innerHTML='<div class="story">'+
    '<div class="exbar" id="exbar"><span>⏱ <b class="clk" id="exclock">'+clock(EX.ends-Date.now())+'</b></span>'+
    '<span class="cnt">قصة '+(EX.i+1)+' من '+EX.items.length+'</span><span class="cnt" id="excnt">'+answered+'/'+totalQ+' سؤال</span></div>'+
    '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
    '<h2>'+esc(s.e||'📖')+' '+esc(s.t)+'</h2>'+
    '<div class="meta"><span dir="ltr">'+GRADE(g)+'</span> · اقرأ القصة وأجب عن أسئلتها · ممنوع ترجع للقصة بعد التسليم</div>'+
    '<div class="extxt">'+paras+'</div>'+
    '<div class="meta" dir="rtl">أسئلة القصة</div>'+qs+
    '<div class="exnav"><button type="button" id="prev"'+(EX.i===0?' disabled':'')+'>→ السابقة</button>'+
    '<button type="button" id="next"'+(EX.i===EX.items.length-1?' disabled':'')+'>التالية ←</button></div>'+
    '<button class="btn" id="submit">تسليم الامتحان ✅</button>'+
    '<button class="btn alt" id="quit">خروج من غير تسليم</button></div>';
  app.querySelectorAll('.exopt').forEach(function(b){
    b.onclick=function(){
      var qi=b.dataset.q,k=+b.dataset.k;
      EX.ans[EX.i+'-'+qi]=k;saveEX();
      app.querySelectorAll('.exopt[data-q="'+qi+'"]').forEach(function(x){x.classList.toggle('sel',x===b)});
      document.getElementById('excnt').textContent=Object.keys(EX.ans).length+'/'+totalQ+' سؤال';
    };
  });
  document.getElementById('prev').onclick=function(){if(EX.i>0){EX.i--;saveEX();renderExam()}};
  document.getElementById('next').onclick=function(){if(EX.i<EX.items.length-1){EX.i++;saveEX();renderExam()}};
  document.getElementById('submit').onclick=function(){
    var left=totalQ-Object.keys(EX.ans).length;
    if(left>0&&!confirm('فيه '+left+' سؤال من غير إجابة. تسلّم برضه؟'))return;
    finishExam(false);
  };
  document.getElementById('quit').onclick=function(){
    if(confirm('تخرج من الامتحان؟ الوقت هيفضل ماشي.')){home()}
  };
  TMR=setInterval(function(){
    if(!EX||EX.done){clearTimer();return}
    if(!document.getElementById('exclock')){clearTimer();return}
    var left=EX.ends-Date.now();
    var el=document.getElementById('exclock');
    if(el)el.textContent=clock(left);
    var bar=document.getElementById('exbar');
    if(bar)bar.classList.toggle('low',left<120000);
    if(left<=0){clearTimer();finishExam(true)}
  },1000);
  scrollTo(0,0);
}

/* ================= exam: finish + mistake review ================= */
function finishExam(auto){
  clearTimer();
  if(!EX||EX.done)return;
  var g=EX.g,score=0,total=0,wrong=[],per=[];
  EX.items.forEach(function(it,si){
    var s=storyOf(g,it.t),c=0;
    it.qs.forEach(function(qq){
      var q=s.q[qq.qi],chosen=EX.ans[si+'-'+qq.qi];
      total++;
      if(chosen===q[2]){score++;c++}
      else wrong.push({s:s,q:q,chosen:chosen,si:si});
    });
    per.push({t:it.t,c:c,n:it.qs.length});
  });
  EX.done=true;EX.score=score;EX.tot=total;EX.ts=Date.now();EX.per=per;saveEX();
  resultScreen(auto);
}

function resultScreen(auto){
  styleOnce();clearTimer();
  if(!EX||!EX.done){home();return}
  var score=EX.score,tot=EX.tot,pc=tot?Math.round(score/tot*100):0;
  var g=EX.g,per=EX.per||[];
  var wrongs=[];
  EX.items.forEach(function(it,si){
    var s=storyOf(g,it.t);if(!s)return;
    it.qs.forEach(function(qq){
      var q=s.q[qq.qi],chosen=EX.ans[si+'-'+qq.qi];
      if(chosen===q[2])return;
      var yourTxt='لم تجب';
      if(chosen!==undefined)yourTxt=letter(Math.max(0,qq.order.indexOf(chosen)))+'. '+q[1][chosen];
      wrongs.push('<div class="exwrong">'+
        '<div class="wt" dir="rtl">'+esc(s.e||'📖')+' '+esc(s.t)+' · سؤال '+(qq.qi+1)+'</div>'+
        '<div class="wq">'+esc(q[0])+'</div>'+
        '<div class="wa">✗ إجابتك: '+esc(yourTxt)+'</div>'+
        '<div class="wc">✓ الصح: '+letter(Math.max(0,qq.order.indexOf(q[2])))+'. '+esc(q[1][q[2]])+'</div>'+
        '<div class="we">“'+esc(q[4]||q[3]||'')+'”</div>'+
        '<div class="wx" dir="ltr">'+esc(q[3]||'')+'</div>'+
        '<button type="button" data-open="'+esc(s.t)+'" data-ref="'+esc(q[4]||'')+'">📖 وريني مكانها في القصة</button>'+
        '</div>');
    });
  });
  var msg=pc===100?'كامل! قراءة ممتازة 🏆':pc>=80?'ممتاز 🌟':pc>=60?'كويس، ولسه فيه مجال 👏':pc>=40?'محتاج تقرا أهدى وتاني مرة 📘':'واصل — اقرا القصص تاني وجرب 💪';
  app.innerHTML='<div class="story res"><div class="big">'+(pc>=80?'🏆':pc>=50?'🌟':'📘')+'</div>'+
    '<h2 dir="rtl" style="text-align:center">نتيجة الامتحان · <span dir="ltr">'+GRADE(g)+'</span></h2>'+
    (auto?'<div class="meta" dir="rtl">انتهى الوقت — الامتحان اتسلّم لوحده ⏱</div>':'')+
    '<div class="sc" dir="ltr">'+score+' / '+tot+'</div>'+
    '<div class="pct">'+pc+'% <small>من '+tot+' سؤال</small></div>'+
    '<div class="meta" dir="rtl">'+msg+'</div>'+
    '<div class="exsum">'+per.map(function(p){return '<span dir="rtl">'+esc(p.t)+': '+p.c+'/'+p.n+'</span>'}).join('')+'</div>'+
    '<div style="text-align:right;margin-top:16px"><h2 dir="rtl" style="font-size:20px;margin:0 0 4px">شرح الغلط</h2>'+
    '<div class="meta" dir="rtl">'+(wrongs.length?wrongs.length+' سؤال غلط — وكل واحد معاه الجملة اللي في القصة اللي تثبت الإجابة الصح.':'مفيش ولا غلطة. عاش 👏')+'</div></div>'+
    (wrongs.length?'<div>'+wrongs.join('')+'</div>':'')+
    '<button class="btn" id="again">امتحان جديد 🔁</button><button class="btn alt" id="hm">العودة للقصص</button></div>';
  app.querySelectorAll('[data-open]').forEach(function(b){
    b.onclick=function(){
      var s=storyOf(g,b.dataset.open);if(!s)return;
      read(s);
      if(b.dataset.ref)setTimeout(function(){try{jumpTo(s,b.dataset.ref)}catch(e){}},120);
    };
  });
  document.getElementById('again').onclick=function(){startExam(g)};
  document.getElementById('hm').onclick=function(){home()};
  scrollTo(0,0);
}

/* ================= printable story sheet (story + questions + key) ================= */
function sheet(s){
  styleOnce();clearTimer();
  setHash('#/g'+s.g+'/sheet/'+encodeURIComponent(s.t));
  renderSheet(s);
}
function renderSheet(s){
  styleOnce();
  var qs=s.q.map(function(q,i){
    return '<div class="sh-q1"><b>'+(i+1)+'. '+esc(q[0])+'</b><div class="sh-opts">'+
      q[1].map(function(o,k){return '<span>'+letter(k)+'. '+esc(o)+'</span>'}).join('')+'</div></div>';
  }).join('');
  var keys=s.q.map(function(q,i){
    return '<div><b>'+(i+1)+'.</b> '+letter(q[2])+' — '+esc(q[1][q[2]])+'</div>';
  }).join('');
  app.innerHTML='<button class="back" id="b">القصة →</button><div class="story" id="prsheet">'+
    '<div class="sh-head">FAST READERS · '+GRADE(s.g)+' · FAST ENGLISH — MR. MAHMOUD FOUAD</div>'+
    '<h2>'+esc(s.e||'📖')+' '+esc(s.t)+'</h2>'+
    '<div class="sh-meta" dir="ltr"><span>Name: ______________</span><span>Date: __________</span><span>Score: ______ / '+s.q.length+'</span></div>'+
    '<div class="sh-body">'+s.p.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div>'+
    '<h2 dir="rtl" style="text-align:right;font-size:20px">الأسئلة</h2>'+qs+
    '<div class="pbreak"></div>'+
    '<div class="sh-head" style="margin-bottom:2px">FAST READERS · '+GRADE(s.g)+'</div>'+
    '<h2 class="sh-key" dir="rtl" style="text-align:right;font-size:20px;margin:0">Answer key — المفتاح</h2>'+
    '<div class="sh-meta" dir="ltr" style="border-bottom:0;padding-bottom:2px"><span>'+esc(s.t)+'</span><span>'+s.q.length+' questions</span></div>'+
    '<div class="sh-keys">'+keys+'</div>'+
    '<div class="meta" dir="rtl" style="margin-top:10px">Fast Readers · '+GRADE(s.g)+' · Mr. Mahmoud Fouad</div></div>'+
    '<label class="sh-tgl"><input type="checkbox" id="keysep" checked> المفتاح في صفحة منفصلة</label>'+
    '<button class="btn" id="pr"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-inline-end:6px" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg>اطبع / احفظ PDF</button>'+
    '<button class="btn alt" id="back2">رجوع للقصة</button>';
  document.getElementById('b').onclick=function(){read(s)};
  document.getElementById('back2').onclick=function(){read(s)};
  document.getElementById('pr').onclick=function(){window.print()};
  var ks=document.getElementById('keysep');
  ks.checked=!document.body.classList.contains('nokeysep');
  ks.onchange=function(){document.body.classList.toggle('nokeysep',!ks.checked)};
  scrollTo(0,0);
}

/* ================= hooks into the app (no edits to app.js) ================= */
var _home=home;
home=function(){
  _home();
  clearTimer();
  try{addExamCard()}catch(e){}
};
function addExamCard(){
  if(!app)return;
  var act=app.querySelector('.actrow');
  if(!act||document.getElementById('exgo'))return;
  var g=st.grade;
  var running=EX&&!EX.done&&EX.g===g&&Date.now()<EX.ends;
  var last=(EX&&EX.done&&EX.g===g)?EX:null;
  var d=document.createElement('button');
  d.type='button';d.className='tfcard exgo';d.id='exgo';
  d.setAttribute('aria-label','وضع الامتحان');
  d.innerHTML='<div class="emo">🎯</div><div><h3>وضع الامتحان · <span dir="ltr">'+GRADE(g)+'</span></h3>'+
    '<small>'+(running?'امتحان شغّال دلوقتي — اضغط تكمّل الوقت':(maxFor(g)===3?'٣ قصص':'٥ قصص')+' عشوائية · '+MINS+' دقيقة · نتيجة من كام ونسبة')+'</small>'+
    '<small>'+(last?('آخر نتيجة: '+last.score+'/'+last.tot+' · '+Math.round(last.score/last.tot*100)+'%'):'وبعد النتيجة: شرح كل غلط بجملة من القصة')+'</small></div>';
  d.onclick=function(){
    if(running&&EX.g===g){setHash('#/g'+g+'/exam');renderExam()}
    else intro(g);
  };
  act.parentNode.insertBefore(d,act.nextSibling);
}

var _read=read;
read=function(s){
  _read(s);
  clearTimer();
  try{addSheetBtn(s)}catch(e){}
};
function addSheetBtn(s){
  var tools=app.querySelector('.tools');
  if(!tools||document.getElementById('pdfb'))return;
  var b=document.createElement('button');
  b.type='button';b.id='pdfb';b.textContent='📄 ورقة القصة PDF';
  b.onclick=function(){sheet(s)};
  tools.appendChild(b);
}

/* The challenge tabs (True/False, daily, weekly) only changed the address in
   app.js and never drew their screen, so those buttons did nothing. Finish the
   job here, after the app's own handler has run. */
document.addEventListener('click',function(e){
  var el=e.target&&e.target.closest?e.target.closest('[data-t],#tfgo,#dqgo,#wkgo'):null;
  if(!el)return;
  var tab=el.getAttribute?el.getAttribute('data-t'):null;
  setTimeout(function(){
    try{
      if(tab==='tf'||el.id==='tfgo')tfPlay(st.grade);
      else if(tab==='daily'||el.id==='dqgo')dailyPlay(st.grade);
      else if(tab==='week'||el.id==='wkgo')weeklyPlay(st.grade);
    }catch(err){}
  },0);
});

/* hash routes for the two new screens (back/forward + shared links) */
function myRoute(){
  var h=location.hash||'';
  var m=h.match(/^#\/g(\d+)\/exam$/);
  if(m){
    var g=+m[1];st.grade=g;save();
    if(EX&&EX.g===g&&!EX.done&&Date.now()<EX.ends)renderExam();
    else if(EX&&EX.g===g&&EX.done)resultScreen();
    else intro(g);
    return true;
  }
  m=h.match(/^#\/g(\d+)\/sheet\/(.+)$/);
  if(m){
    var s=storyOf(+m[1],decodeURIComponent(m[2]));
    if(s){renderSheet(s);return true}
  }
  return false;
}
window.addEventListener('hashchange',function(){myRoute()});
window.addEventListener('popstate',function(){myRoute()});

/* first paint: app.js already rendered home before this file loaded */
try{
  styleOnce();
  if(app&&app.querySelector('.actrow'))home();
}catch(e){}

/* small hook so the page can be tested without the UI (used by local checks) */
window.FR_EXAM={intro:intro,start:startExam,finish:finishExam,sheet:sheet,state:function(){return EX}};
})();
