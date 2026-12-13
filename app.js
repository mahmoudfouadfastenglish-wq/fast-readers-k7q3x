/* ===== Fast Readers — app ===== */
const $=s=>document.querySelector(s), app=$('#app');
const S=window.STORIES||[], TFQ=window.TFQ||{}, GLOSS=window.GLOSS||{};
const KEY='fr_v3';
let st=JSON.parse(localStorage.getItem(KEY)||'null')||{grade:3,tab:'read',voice:'M',fs:21,best:{},name:'',seen:{}};
if(!st.best)st.best={}; if(!st.voice)st.voice='M'; if(!st.fs||st.fs===19)st.fs=21; if(!st.seen)st.seen={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byGrade=g=>S.filter(x=>x.g===g);
/* Privacy-friendly aggregate counters (Abacus): no signup, no cookies, no personal data.
   Only a counter name (pageview / level-N) is sent; failures are silent. */
const COUNT_NS='fast-english-readers-mahmoud';
const countHit=key=>{try{
  if(location.hostname!=='mahmoudfouadfastenglish-wq.github.io')return;
  fetch('https://abacus.jasoncameron.dev/hit/'+COUNT_NS+'/'+key,{mode:'cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
}catch(e){}};
try{if(!sessionStorage.getItem('fr_pv')){sessionStorage.setItem('fr_pv','1');countHit('pageview')}}catch(e){countHit('pageview')}
/* Levels (approved 2026-12-13): label + approximate age in one place */
const GRADE=g=>'Level '+g;
const AGE={1:'حوالي 6 سنوات',2:'حوالي 7–8 سنوات',3:'حوالي 9 سنوات',4:'حوالي 10 سنوات',5:'حوالي 11 سنة',6:'حوالي 12 سنة',7:'حوالي 13 سنة',8:'حوالي 14 سنة',9:'حوالي 15 سنة',10:'حوالي 16 سنة',11:'حوالي 17 سنة',12:'17+ سنة'};
/* ===== Levels 1-2 (Jolly Phonics) and 11-12 (advanced) — original content ===== */
const NEW_STORIES=[
{g:1,t:"Sounds: s a t i p n",e:"🔤",tts:1,ph:[["s","sun"],["a","ant"],["t","top"],["i","ink"],["p","pan"],["n","net"]],
p:["Listen and say the sounds. s is for sun. a is for ant. t is for top.",
"i is for ink. p is for pan. n is for net.",
"Now blend the sounds. s-a-t, sat. p-i-n, pin. t-a-p, tap. n-a-p, nap.",
"Sam sat on a mat. Pat had a pin. Tap, tap, tap!"],
q:[["Which word starts with the sound s?",["sun","top","net"],0,"Sun begins with the s sound.","s is for sun."],
["Which word starts with the sound a?",["pan","ant","ink"],1,"Ant begins with the a sound.","a is for ant."],
["Blend the sounds: p-i-n. What is the word?",["pan","pin","nap"],1,"p-i-n blends to pin.","p-i-n, pin."],
["Blend the sounds: s-a-t. What is the word?",["sat","tap","sit"],0,"s-a-t blends to sat.","s-a-t, sat."],
["Who sat on a mat?",["Pat","Sam","Tom"],1,"The text says Sam sat on a mat.","Sam sat on a mat."],
["What did Pat have?",["a net","a top","a pin"],2,"Pat had a pin.","Pat had a pin."]]},
{g:1,t:"Sounds: c k e h r m d",e:"🐱",tts:1,ph:[["c","cat"],["k","kit"],["e","egg"],["h","hen"],["r","red"],["m","map"],["d","dog"]],
p:["Listen and say the sounds. c is for cat. k is for kit. e is for egg.",
"h is for hen. r is for red. m is for map. d is for dog.",
"Blend the sounds. c-a-t, cat. h-e-n, hen. r-e-d, red. m-a-p, map.",
"The red hen ran. The cat hid in a box. The dog had a map."],
q:[["Which word starts with the sound c?",["hen","cat","egg"],1,"Cat begins with the c sound.","c is for cat."],
["Which word starts with the sound h?",["hen","red","dog"],0,"Hen begins with the h sound.","h is for hen."],
["Blend the sounds: c-a-t. What is the word?",["kit","cat","map"],1,"c-a-t blends to cat.","c-a-t, cat."],
["Blend the sounds: r-e-d. What is the word?",["hen","red","dog"],1,"r-e-d blends to red.","r-e-d, red."],
["What colour was the hen?",["red","black","white"],0,"The hen was red.","The red hen ran."],
["Where did the cat hide?",["in a box","on a map","in a kit"],0,"The cat hid in a box.","The cat hid in a box."]]},
{g:1,t:"Sam and the Cat",e:"🐈",tts:1,ph:[["s","Sam"],["c","cat"],["m","milk"],["f","fish"],["b","bed"]],
p:["Sam has a cat. The cat is fat and black.",
"The cat sat on a mat. Sam gave the cat some milk.",
"The cat ran to the bed. Sam ran to the bed too.",
"Sam and the cat had a nap. What a happy cat!"],
q:[["What pet does Sam have?",["a dog","a cat","a hen"],1,"Sam has a cat.","Sam has a cat."],
["What colour is the cat?",["red","white","black"],2,"The cat is black.","The cat is fat and black."],
["Where did the cat sit?",["on a mat","on a bed","in a box"],0,"The cat sat on a mat.","The cat sat on a mat."],
["What did Sam give the cat?",["a fish","some milk","an egg"],1,"Sam gave the cat some milk.","Sam gave the cat some milk."],
["Where did the cat run?",["to the mat","to the bed","to the box"],1,"The cat ran to the bed.","The cat ran to the bed."],
["How does the cat feel at the end?",["sad","happy","angry"],1,"The story ends with a happy cat.","What a happy cat!"]]},
{g:2,t:"Sounds: sh ch th",e:"🚢",tts:1,ph:[["sh","ship"],["sh","shop"],["ch","chin"],["ch","chip"],["th","thin"],["th","bath"]],
p:["Two letters can make one sound. sh is in ship and shop. ch is in chin and chip.",
"th is in thin and bath. Say the sounds slowly: sh, ch, th.",
"A big ship went to the shop. A thin man had a chip.",
"He had a bath, then he went to bed. Splash, splash, splash!"],
q:[["Which word has the sh sound?",["chin","ship","bath"],1,"Ship starts with sh.","sh is in ship and shop."],
["Which word has the ch sound?",["shop","thin","chip"],2,"Chip starts with ch.","ch is in chin and chip."],
["Which word has the th sound?",["bath","ship","chin"],0,"Bath ends with th.","th is in thin and bath."],
["Where did the big ship go?",["to bed","to the shop","to the bath"],1,"The ship went to the shop.","A big ship went to the shop."],
["Who had a chip?",["a thin man","a fat cat","a big ship"],0,"A thin man had a chip.","A thin man had a chip."],
["What did the man do before bed?",["He had a bath.","He went to a shop.","He ate a chip."],0,"He had a bath, then went to bed.","He had a bath, then he went to bed."]]},
{g:2,t:"Sounds: ai ee oa",e:"🌧️",tts:1,ph:[["ai","rain"],["ai","train"],["ee","see"],["ee","tree"],["oa","boat"],["oa","coat"]],
p:["Listen to the long vowel sounds. ai is in rain and train. ee is in see and tree.",
"oa is in boat and coat. Say the sounds: ai, ee, oa.",
"It began to rain. We ran to the train. I can see a green tree.",
"Put on your coat. The boat is waiting for us!"],
q:[["Which word has the ai sound?",["tree","rain","boat"],1,"Rain has the ai sound.","ai is in rain and train."],
["Which word has the ee sound?",["coat","train","see"],2,"See has the ee sound.","ee is in see and tree."],
["Which word has the oa sound?",["boat","rain","tree"],0,"Boat has the oa sound.","oa is in boat and coat."],
["Why did they run to the train?",["It began to rain.","The boat was waiting.","They saw a tree."],0,"It began to rain, so they ran.","It began to rain. We ran to the train."],
["What colour is the tree?",["red","green","black"],1,"The tree is green.","I can see a green tree."],
["What must you put on?",["your coat","your hat","your shoes"],0,"Put on your coat.","Put on your coat."]]},
{g:2,t:"The Fish Shop",e:"🐟",tts:1,ph:[["sh","fish"],["sh","shop"],["ch","lunch"],["th","three"]],
p:["Tom went to the fish shop with his mum. The shop was near the beach.",
"“Three fish, please,” said Mum. The man put the fish in a bag.",
"At home, Tom helped Mum cook lunch. The fish smelled fresh and good.",
"“This is the best lunch,” said Tom. Mum smiled and gave him a big hug."],
q:[["Where did Tom go with his mum?",["to the beach","to the fish shop","to school"],1,"They went to the fish shop.","Tom went to the fish shop with his mum."],
["Where was the shop?",["near the beach","near the school","in the town"],0,"The shop was near the beach.","The shop was near the beach."],
["How many fish did Mum ask for?",["two","three","four"],1,"Mum asked for three fish.","Three fish, please"],
["Where did the man put the fish?",["in a box","in a bag","in a boat"],1,"He put the fish in a bag.","The man put the fish in a bag."],
["What did Tom help Mum cook?",["breakfast","dinner","lunch"],2,"They cooked lunch.","Tom helped Mum cook lunch."],
["How did Mum feel at the end?",["happy","angry","tired"],0,"Mum smiled and hugged Tom, so she was happy.","Mum smiled and gave him a big hug."]]},
{g:11,t:"The City That Planted Its Roofs",e:"🌆",tts:1,
p:["When the summer heat in the coastal city became unbearable, the mayor did not order more air conditioners. Instead, she invited every school to plant a garden on its roof. Many residents laughed at first. Roofs, they said, were for water tanks and satellite dishes, not for tomatoes and herbs.",
"Within a year, however, the change was visible from the harbour. Green patches covered the grey skyline, and the temperature inside the top-floor classrooms dropped by almost four degrees. Students measured the difference themselves and presented their data to the city council, which surprised even the engineers.",
"The gardens produced more than shade. Families began exchanging seeds, elderly neighbours taught children how to save water, and a small market appeared where schools sold their extra vegetables. What began as an experiment in cooling became a lesson in cooperation.",
"Not every roof succeeded. Some plants died in the salty wind, and one school gave up after its pipes leaked. Yet the mayor refused to call these failures. “A city that experiments,” she said, “is a city that is still learning.”"],
q:[["Why did the mayor invite schools to plant roof gardens?",["To sell vegetables","To reduce the summer heat","To replace water tanks"],1,"The heat was unbearable, so she sought a cooling solution.","When the summer heat in the coastal city became unbearable, the mayor did not order more air conditioners."],
["How did residents first react to the idea?",["They laughed at it","They demanded more gardens","They asked for engineers"],0,"Many residents laughed at first.","Many residents laughed at first."],
["What evidence showed the gardens worked?",["The harbour became greener","Classrooms became cooler","Markets sold more food"],1,"Top-floor classrooms dropped by almost four degrees.","the temperature inside the top-floor classrooms dropped by almost four degrees"],
["What can we infer about the students' role?",["They only watered plants","They acted as young researchers","They opposed the project"],1,"They measured data and presented it to the council.","Students measured the difference themselves and presented their data to the city council"],
["Which statement best describes the gardens' wider effect?",["They divided neighbours","They encouraged cooperation","They replaced all markets"],1,"Seed exchange and teaching show cooperation.","What began as an experiment in cooling became a lesson in cooperation."],
["What does the mayor's final comment suggest?",["Failure should be hidden","Experiments are wasteful","Learning matters more than perfection"],2,"She values learning over perfect success.","A city that experiments,” she said, “is a city that is still learning."]]},
{g:11,t:"A Letter Never Sent",e:"✉️",tts:1,
p:["In the drawer of his grandfather's desk, Yusuf found an envelope with no stamp. Inside was a letter written fifty years earlier, addressed to a brother who had moved abroad. The handwriting was careful, almost shy, as if the writer feared his own words.",
"“I was angry when you left,” the letter began, “but anger is a poor reason to lose a brother.” It described the house, the old olive tree, and a wedding the brother had missed. Every sentence seemed to ask for forgiveness without ever using the word.",
"Yusuf's grandfather, now eighty, stared at the envelope for a long time. “I wrote it the year your great-uncle died,” he said quietly. “By the time I found the courage to send it, there was no one left to receive it.”",
"That evening, Yusuf telephoned his own sister, with whom he had not spoken for months over a trivial argument. He did not mention the letter. He simply said, “I was thinking of you today,” and listened to the surprise soften into laughter."],
q:[["Where did Yusuf find the envelope?",["In a post office","In his grandfather's desk","Under an olive tree"],1,"It was in the desk drawer.","In the drawer of his grandfather's desk, Yusuf found an envelope with no stamp."],
["Why was there no stamp on the envelope?",["It was never sent","It was too old","It was delivered by hand"],0,"The letter was written but never sent.","Inside was a letter written fifty years earlier"],
["What was the writer really asking for?",["Money","Forgiveness","A visit"],1,"Every sentence asked for forgiveness indirectly.","Every sentence seemed to ask for forgiveness without ever using the word."],
["Why did the grandfather not send the letter in time?",["He lost the address","He lacked courage until too late","His brother refused it"],1,"By the time he found courage, his brother had died.","By the time I found the courage to send it, there was no one left to receive it."],
["What can we infer about Yusuf's argument with his sister?",["It was serious","It was unimportant","It was about money"],1,"The argument is described as trivial.","with whom he had not spoken for months over a trivial argument"],
["What is the main theme of the story?",["Travel abroad","Reconcile before it is too late","Writing careful letters"],1,"The letter teaches Yusuf to reconnect now.","He simply said, “I was thinking of you today,”"]]},
{g:11,t:"The Night Train",e:"🚆",tts:1,
p:["The night train left the capital at midnight, carrying students, soldiers, and an old woman with a cage of pigeons. Layla, travelling alone for the first time, kept her ticket folded tightly in her hand, afraid of losing it.",
"Across from her sat a retired teacher who noticed her nervousness. Instead of asking questions, he offered her dates and began telling stories about the towns they passed, each one darker and quieter than the last.",
"By dawn, the train was crossing a plain covered in mist. Layla realised she had not checked her ticket for hours. The fear that had filled the carriage at midnight had quietly been replaced by curiosity about the journey ahead.",
"When the train stopped at her station, the old teacher waved from the window. Layla waved back, understanding that courage sometimes arrives disguised as a stranger's kindness."],
q:[["When did the train leave the capital?",["At dawn","At midnight","In the evening"],1,"It left at midnight.","The night train left the capital at midnight"],
["Why did Layla hold her ticket tightly?",["She feared losing it","It was expensive","The teacher asked for it"],0,"She was afraid of losing it.","afraid of losing it"],
["How did the retired teacher help Layla?",["He bought her ticket","He told her stories","He checked her ticket"],1,"He told stories about the towns.","he offered her dates and began telling stories about the towns they passed"],
["What changed in Layla during the journey?",["Her fear became curiosity","She fell asleep","She lost her ticket"],0,"Fear was replaced by curiosity.","The fear that had filled the carriage at midnight had quietly been replaced by curiosity"],
["What does the misty plain suggest?",["Danger ahead","A new beginning","The end of travel"],1,"Dawn and mist mark a fresh start.","By dawn, the train was crossing a plain covered in mist."],
["What is the story's final message?",["Travel alone is dangerous","Kindness can give courage","Tickets are important"],1,"Courage arrived as a stranger's kindness.","courage sometimes arrives disguised as a stranger's kindness"]]},
{g:12,t:"The Map Maker's Dilemma",e:"🗺️",tts:1,
p:["For thirty years, cartographer Salim Al-Rashdi drew maps of a coastline that refused to stay still. Every spring, the river shifted its mouth, swallowing a field here and building a sandbank there. His maps were accurate for a season, then quietly became history.",
"A young engineer from the capital arrived with satellite images and a confident smile. “Your maps are out of date before the ink dries,” she said. Salim nodded. “And yours,” he replied, “show the river as it was yesterday, but not as the fishermen know it.”",
"She stayed for a month. Together they walked the banks at dawn, marking where the water ran deep and where old men remembered floods from their childhood. The satellite saw shapes; the fishermen remembered behaviour. Neither, alone, told the whole truth.",
"The final map they produced together carried two dates and a note in the corner: “This river moves. Ask before you trust.” It was, the engineer admitted, the most honest map she had ever helped to draw."],
q:[["Why did Salim's maps become inaccurate?",["He drew carelessly","The river kept changing","The ink faded"],1,"The river shifted every spring.","Every spring, the river shifted its mouth"],
["What was the engineer's criticism?",["His maps were too detailed","His maps aged too quickly","His maps lacked colour"],1,"She said they were out of date before the ink dried.","Your maps are out of date before the ink dries"],
["What did fishermen know that satellites did not?",["The river's behaviour","The river's shape","The river's name"],0,"Fishermen remembered behaviour, not just shapes.","The satellite saw shapes; the fishermen remembered behaviour."],
["What can we infer about Salim's attitude?",["He rejected new technology","He valued both knowledge types","He wanted to retire"],1,"He worked with the engineer and combined knowledge.","Together they walked the banks at dawn"],
["Why did the final map carry a warning note?",["The map was unfinished","The river changes, so caution is needed","The engineer distrusted Salim"],1,"The note warns that the river moves.","This river moves. Ask before you trust."],
["What is the central idea of the text?",["Technology replaces experience","Honest knowledge admits its limits","Rivers cannot be mapped"],1,"The honest map admits the river moves.","the most honest map she had ever helped to draw"]]},
{g:12,t:"What the River Remembers",e:"🏞️",tts:1,
p:["Every village along the valley kept a different story about the flood of 1962. In one, the water rose to the mosque steps; in another, it carried away a wedding tent; in a third, an old woman claimed she had rowed to market in a wooden door.",
"Historian Dr. Hana Qureshi spent three summers recording these accounts. Colleagues warned her that memory exaggerates. “Of course it does,” she replied. “That is precisely why it is valuable. Exaggeration shows us what people feared and what they were proud to survive.”",
"When she compared the stories with rainfall records, a pattern emerged. Villages that had cooperated during the flood remembered heroes; villages that had quarrelled over relief supplies remembered villains. The water had been the same. The memory was not.",
"Her book, published to quiet acclaim, ended with a sentence her students now quote: “A river remembers nothing. It is we who do the remembering, and we must choose how.”"],
q:[["How did villages remember the flood?",["In exactly the same way","Each with a different story","Only through records"],1,"Every village kept a different story.","Every village along the valley kept a different story about the flood of 1962."],
["Why did Dr. Qureshi value exaggerated memories?",["They are always accurate","They reveal fears and pride","They entertain readers"],1,"Exaggeration shows fear and pride in surviving.","Exaggeration shows us what people feared and what they were proud to survive."],
["What pattern did she discover?",["Cooperation shaped heroic memories","Rainfall differed by village","Heroes lived near mosques"],0,"Cooperating villages remembered heroes.","Villages that had cooperated during the flood remembered heroes"],
["What does “The water had been the same. The memory was not.” imply?",["Floods differ each year","People interpret events differently","Records are unreliable"],1,"Same event, different interpretations.","The water had been the same. The memory was not."],
["What can we infer about Dr. Qureshi's method?",["She trusted only documents","She combined stories with records","She avoided villages"],1,"She compared stories with rainfall records.","When she compared the stories with rainfall records, a pattern emerged."],
["What is the meaning of the final quotation?",["Rivers have memories","We are responsible for how we remember","History should be forgotten"],1,"We choose how to remember.","It is we who do the remembering, and we must choose how."]]},
{g:12,t:"The Last Lighthouse Keeper",e:"🗼",tts:1,
p:["When the lighthouse was automated, keeper Ibrahim was given a medal, a pension, and a final evening to climb the 112 steps he had climbed for four decades. Ships no longer needed his lamp; satellites guided them now, silent and precise.",
"He polished the great lens one last time, although no one would check. Below, the town prepared a celebration. Ibrahim, however, kept looking at the horizon, where a small fishing boat was returning late, its engine coughing in the dusk.",
"Automation, he reflected, was excellent at answers but poor at questions. It could tell a ship where it was, but not whether the crew was frightened, or whether an old man on the rocks still felt useful.",
"That night, for the last time, he lit the lamp an hour early. The fishing boat blinked its lights twice in reply, an old signal meaning “we see you.” Ibrahim smiled. Some messages, he decided, were never really about navigation."],
q:[["Why was Ibrahim's job ending?",["He was ill","The lighthouse was automated","Ships stopped sailing"],1,"The lighthouse was automated.","When the lighthouse was automated, keeper Ibrahim was given a medal"],
["How long had Ibrahim worked at the lighthouse?",["Four years","Forty years","112 years"],1,"He climbed the steps for four decades.","the 112 steps he had climbed for four decades"],
["Why did he polish the lens although no one would check?",["Habit and pride in his work","The town ordered it","The lens was broken"],0,"It shows pride and habit despite automation.","He polished the great lens one last time, although no one would check."],
["What limitation of automation does Ibrahim identify?",["It is imprecise","It cannot understand human feelings","It is too expensive"],1,"It cannot tell if a crew is frightened.","It could tell a ship where it was, but not whether the crew was frightened"],
["What did the boat's two blinks mean?",["Danger","We see you","Goodbye forever"],1,"The old signal meant “we see you.”","an old signal meaning “we see you.”"],
["What is the story's deeper theme?",["Technology and human connection","Fishing at dusk","Climbing steps"],0,"It contrasts automation with human messages.","Some messages, he decided, were never really about navigation."]]}
];
NEW_STORIES.forEach(s=>S.push(s));
const NEW_TFQ={
1:[["The word sun starts with the s sound.",1],["The word cat starts with the h sound.",0],["Sam sat on a mat.",1],["Pat had a pin.",1],["The hen was red.",1],["The cat hid in a box.",1],["Sam gave the cat some milk.",1],["The cat is white.",0]],
2:[["Ship has the sh sound.",1],["Chip has the th sound.",0],["Bath ends with the th sound.",1],["Rain has the ai sound.",1],["Boat has the ee sound.",0],["Tom went to the fish shop with his mum.",1],["Mum asked for three fish.",1],["The shop was near the school.",0]],
11:[["The mayor ordered more air conditioners.",0],["Roof gardens cooled some classrooms.",1],["Students presented data to the city council.",1],["Every roof garden succeeded.",0],["Yusuf's grandfather sent the letter in time.",0],["The night train left at midnight.",1],["Layla travelled with her sister.",0],["A stranger's kindness can give courage.",1]],
12:[["The river stayed in exactly the same place.",0],["Fishermen remembered the river's behaviour.",1],["The final map warned that the river moves.",1],["Every village remembered the flood in the same way.",0],["Dr. Qureshi compared stories with rainfall records.",1],["Ibrahim worked at the lighthouse for four decades.",1],["The lighthouse still needed a keeper every night.",0],["The boat's signal meant “we see you.”",1]]
};
Object.keys(NEW_TFQ).forEach(k=>{TFQ[k]=NEW_TFQ[k]});

const readerName=i=>esc((PR.list[i]&&PR.list[i].name)||(i===PR.cur&&st.name)||('القارئ '+(i+1)));
const idOf=(()=>{const c={},m=new Map();S.forEach(s=>{c[s.g]=(c[s.g]||0)+1;m.set(s,'read-g'+s.g+'-s'+c[s.g])});return m})();
const keyOf=s=>s.g+'|'+s.t;
const starsFor=n=>n>=6?3:n>=5?2:n>=3?1:0;
const words=s=>s.p.join(' ').split(/\s+/).length;
const hash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const shuffle=(a,r)=>{a=a.slice();r=r||Math.random;for(let i=a.length-1;i>0;i--){const j=(r()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* True/False answers */
let TFS={};try{TFS=JSON.parse(localStorage.getItem('fr_tf_v3')||'{}')}catch(e){}
const saveTF=()=>{try{localStorage.setItem('fr_tf_v3',JSON.stringify(TFS))}catch(e){}};
const tfStat=g=>{const q=TFQ[g]||[],a=TFS[g]||{};let n=0,c=0;q.forEach((x,i)=>{if(a[i]!==undefined){n++;if(a[i]===x[1])c++}});return{n,c,t:q.length}};
const tfPts=()=>Object.keys(TFQ).reduce((s,g)=>s+tfStat(+g).c,0);

/* Daily quiz */
const DQK='fr_daily_v2';let DQ={};try{DQ=JSON.parse(localStorage.getItem(DQK)||'{}')}catch(e){}
const saveDQ=()=>{try{localStorage.setItem(DQK,JSON.stringify(DQ))}catch(e){}};
const dayStr=(o=0)=>{const d=new Date(Date.now()-(o||0)*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dailyQs(g,day){
  const pool=[];byGrade(g).forEach(s=>s.q.forEach((q,k)=>pool.push({s,q,id:s.t+'|'+k})));
  const r=rng(hash(day+'|'+g)),out=[],used=new Set(),usedS=new Set();let t=0;const distinct=new Set(pool.map(c=>c.s.t)).size;
  while(out.length<5&&t++<600){const c=pool[(r()*pool.length)|0];if(used.has(c.id)||(distinct>=5&&usedS.has(c.s.t)))continue;used.add(c.id);usedS.add(c.s.t);out.push(c)}
  return out.map(c=>({q:c.q,s:c.s,o:shuffle(c.q[1].map((x,i)=>({t:x,c:i===c.q[2]})),r)}));
}
const dailyInfo=g=>{const v=(DQ[dayStr()]||{})[g];return v===undefined?{done:false,score:0}:{done:true,score:v}};
function dailyStreak(){let n=0,o=0;const any=d=>Object.keys(DQ[d]||{}).length>0;if(!any(dayStr()))o=1;while(any(dayStr(o))&&n<400){n++;o++}return n}

/* Weekly challenge */
const WK='fr_week_v1';let WKQ={};try{WKQ=JSON.parse(localStorage.getItem(WK)||'{}')}catch(e){}
const saveWK=()=>{try{localStorage.setItem(WK,JSON.stringify(WKQ))}catch(e){}};
function weekKey(d){d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil((((t-Date.UTC(y,0,1))/864e5)+1)/7);return y+'-W'+String(w).padStart(2,'0')}
function weeklyStory(g,wk){const list=byGrade(g);if(!list.length)return null;return list[hash(wk+'|'+g)%list.length]}
const weeklyInfo=g=>{const wk=weekKey();const v=(WKQ[wk]||{})[g];return{wk,story:weeklyStory(g,wk),done:v!==undefined,score:v||0}};
function weekStreak(){let n=0;const now=new Date();for(let i=0;i<52;i++){const d=new Date(now.getTime()-i*7*864e5);const k=weekKey(d);if(Object.keys(WKQ[k]||{}).length)n++;else if(i>0)break;else break}return n}

function home(){
  const tab=st.tab||'read';
  const list=tab==='read'?byGrade(st.grade):[];
  const wi=weeklyInfo(st.grade), di=dailyInfo(st.grade);
  const profOpen=!!st.profOpen, chalOpen=!!st.chalOpen||tab!=='read';
  app.innerHTML=`<div class="hello"><div><b>مرحباً أيها القارئ! 👋</b><br><small>${st.name?'أهلاً بعودتك، '+esc(st.name):'اختر مستواك وابدأ القراءة'}</small></div><span class="stars" aria-label="نجومك">⭐ ${totalPts()}</span></div>
  <div class="togglebar"><span class="cur">👤 ${readerName(PR.cur)}</span><button type="button" class="tgl" id="profTgl" aria-expanded="${profOpen}" aria-controls="profPanel">تغيير القارئ <span class="chev" aria-hidden="true">▾</span></button></div>
  <div class="prof ${profOpen?'open':''}" id="profPanel" aria-label="ملفات القرّاء">${[0,1,2,3].map(i=>`<button data-pr="${i}" class="${i===PR.cur?'on':''}" aria-pressed="${i===PR.cur}">${i===PR.cur?'✓ ':''}${readerName(i)}</button>`).join('')}</div>
  <div class="rowscroll grades" role="group" aria-label="اختر المستوى">${[1,2,3,4,5,6,7,8,9,10,11,12].map(g=>`<button class="chip lvl ${g===st.grade?'on':''}" data-g="${g}" aria-pressed="${g===st.grade}"><span dir="ltr">${GRADE(g)}</span><small>${AGE[g]}</small></button>`).join('')}</div>
  <div class="rowscroll actrow">
    <button class="chip ${tab==='read'?'on':''}" data-t="read">📖 القصص</button>
    <button type="button" class="tgl" id="chalTgl" aria-expanded="${chalOpen}" aria-controls="chalPanel">🏅 تحديات <span class="chev" aria-hidden="true">▾</span></button>
    <div class="chalpanel ${chalOpen?'open':''}" id="chalPanel">
    <button class="chip ${tab==='week'?'on':''}" data-t="week">🏅 تحدي الأسبوع</button>
    <button class="chip ${tab==='tf'?'on':''}" data-t="tf">✅ صح أم خطأ</button>
    <button class="chip ${tab==='daily'?'on':''}" data-t="daily">📅 الاختبار اليومي</button>
    </div>
  </div>
  ${tab==='week'?`<div class="tfcard" id="wkgo"><div class="emo">🏅</div><div><h3>تحدي الأسبوع · <span dir="ltr">${GRADE(st.grade)}</span></h3>
     <small dir="ltr" style="text-align:right">${wi.story?esc(wi.story.t):''}</small><small>${wi.done?'انتهيت هذا الأسبوع: '+wi.score+'/5 ✅':'جديد هذا الأسبوع · 5 أسئلة'}</small>
     <small>🔥 سلسلة الأسابيع: ${weekStreak()}</small></div></div>
     <div class="story" style="text-align:center"><div style="font-size:40px">🎓</div><b>شهادة تقدير</b>
     <div class="meta">اكتب اسمك بالإنجليزية، ثم أكمل تحدي الأسبوع لتفتح الشهادة.</div>
     <input id="nm" value="${esc(st.name||'')}" placeholder="Your name in English" aria-label="اسمك بالإنجليزية" style="width:100%;padding:12px;border-radius:12px;border:2px solid var(--line);background:var(--card2);color:var(--ink);font-size:16px">
     <button class="btn alt" id="saveName">احفظ اسمي</button></div>`:''}
  ${tab==='tf'?(()=>{const s=tfStat(st.grade);return `<div class="tfcard" id="tfgo"><div class="emo">✅</div><div><h3>صح أم خطأ؟ · <span dir="ltr">${GRADE(st.grade)}</span></h3><small>${s.t} جملة سريعة · أجبت عن ${s.n}/${s.t} · ${s.c} صحيحة</small><small>كل إجابة صحيحة = +1 ⭐</small></div></div>`})():''}
  ${tab==='daily'?`<div class="tfcard" id="dqgo"><div class="emo">📅</div><div><h3>الاختبار اليومي · <span dir="ltr">${GRADE(st.grade)}</span></h3><small>5 أسئلة جديدة كل يوم · ${di.done?'انتهيت اليوم: '+di.score+'/5 ✅':'جاهز لليوم'}</small><small>🔥 سلسلة الأيام: ${dailyStreak()}</small></div></div>`:''}
  ${tab==='read'?list.map(s=>{const b=st.best[keyOf(s)];const w=words(s);const nw=!st.seen[keyOf(s)];return `<div class="card" data-k="${esc(keyOf(s))}" role="button" tabindex="0" aria-label="${esc(s.t)}"><div class="emo">${s.e||'📖'}</div><div><h3>${esc(s.t)}</h3><small><span dir="ltr">${GRADE(s.g)}</span> · <span dir="rtl">${w} كلمة</span> · <span dir="rtl">${s.q.length} أسئلة</span></small></div><div class="done">${nw?'<span class="badge">جديد</span>':(b!==undefined?`<span class="badge">${'★'.repeat(starsFor(b))||'☆'}</span>${b}/${s.q.length}`:'')}</div></div>`}).join(''):''}
  `;
  const pt=$('#profTgl'); if(pt)pt.onclick=()=>{st.profOpen=!st.profOpen;save();home()};
  const ct=$('#chalTgl'); if(ct)ct.onclick=()=>{st.chalOpen=!chalOpen;save();home()};
  app.querySelectorAll('[data-pr]').forEach(c=>c.onclick=()=>switchProfile(+c.dataset.pr));
  app.querySelectorAll('.chip[data-g]').forEach(c=>c.onclick=()=>{const g=+c.dataset.g;if(g!==st.grade)countHit('level-'+g);st.grade=g;save();home()});
  app.querySelectorAll('.chip[data-t]').forEach(c=>c.onclick=()=>{st.tab=c.dataset.t;save();if(c.dataset.t==='tf')return setHash('#/g'+st.grade+'/tf');if(c.dataset.t==='daily')return setHash('#/g'+st.grade+'/daily');if(c.dataset.t==='week')return setHash('#/g'+st.grade+'/week');setHash(homeHash(st.grade,st.tab));home()});
  if($('#tfgo'))$('#tfgo').onclick=()=>setHash('#/g'+st.grade+'/tf');
  if($('#dqgo'))$('#dqgo').onclick=()=>setHash('#/g'+st.grade+'/daily');
  if($('#wkgo'))$('#wkgo').onclick=()=>setHash('#/g'+st.grade+'/week');
  if($('#saveName'))$('#saveName').onclick=()=>{st.name=($('#nm').value||'').trim();save();home()};
  app.querySelectorAll('.card').forEach(c=>{const go=()=>{const s=byGrade(st.grade).find(x=>keyOf(x)===c.dataset.k);if(s)read(s)};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
  setHash(homeHash(st.grade,tab));
  scrollTo(0,0);
}
/* ===== profiles (Fast English edit): up to 4 readers per device ===== */
const PRK='fr_profiles_v1';let PR={cur:0,list:[null,null,null,null]};
try{const v=JSON.parse(localStorage.getItem(PRK)||'null');if(v&&Array.isArray(v.list))PR=v}catch(e){}
const savePR=()=>{try{localStorage.setItem(PRK,JSON.stringify(PR))}catch(e){}};
function snapshot(){return{name:st.name||'',best:st.best,seen:st.seen,grade:st.grade}}
function switchProfile(i){
  PR.list[PR.cur]=snapshot();PR.cur=i;
  const t=PR.list[i];
  if(t){st.name=t.name||'';st.best=t.best||{};st.seen=t.seen||{};if(t.grade)st.grade=t.grade}
  else{st.name='';st.best={};st.seen={}}
  save();savePR();home();
}
const totalPts=()=>Object.values(st.best).reduce((a,n)=>a+starsFor(n),0)+tfPts()+Object.keys(WKQ).reduce((a,k)=>a+Object.keys(WKQ[k]||{}).length,0);

/* ===== audio + timings ===== */
const AUD=()=>(window.AUDIO_BASE||'audio/');
let TIM=null, TIMP=null;
function loadTimings(){
  if(window.__TIM){TIM=window.__TIM;return Promise.resolve(TIM)}
  if(TIMP)return TIMP;
  TIMP=fetch('timings.json').then(r=>r.ok?r.json():{}).then(j=>{TIM=j||{};return TIM}).catch(()=>{TIM={};return TIM});
  return TIMP;
}

/* ===== audio source: repo mp3, or a base64 bundle for the newest stories ===== */
const B64URL={};
function b64ToUrl(key){
  if(B64URL[key])return B64URL[key];
  const bin=atob(window.AUDIO_B64[key]); const len=bin.length; const bytes=new Uint8Array(len);
  for(let i=0;i<len;i++)bytes[i]=bin.charCodeAt(i);
  const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  B64URL[key]=url; return url;
}
function loadScriptOnce(src){
  return new Promise(res=>{
    if(document.querySelector('script[data-aud="'+src+'"]'))return res(true);
    const s=document.createElement('script'); s.src=src; s.dataset.aud=src;
    s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s);
  });
}
async function srcFor(id){
  const v=st.voice==='F'?'F':'M';
  const key=(v==='F'?'f-':'')+id;
  if(window.AUDIO_B64&&window.AUDIO_B64[key])return b64ToUrl(key);
  const m=id.match(/^read-g(\d+)-/);
  if(m){ await loadScriptOnce('aud/g'+m[1]+'.js'); if(window.AUDIO_B64&&window.AUDIO_B64[key])return b64ToUrl(key); }
  return AUD()+(v==='F'?'f-':'')+id+'.mp3';
}

let AU=null, curWords=[], curSpans=[], playMode='normal', curStory=null, stopAt=null, wbTimer=null;
const RATE_DEFAULT=0.92, RATE_SLOW=0.72;

function stopAudio(){
  if(AU){AU.onerror=null;AU.onended=null;try{AU.pause()}catch(e){}AU=null}
  stopAt=null; if(wbTimer){clearTimeout(wbTimer);wbTimer=null}
  try{speechSynthesis.cancel()}catch(e){}
  curSpans.forEach(x=>x.classList.remove('on','say'));
}
function sentenceSplit(p){return p.match(/[^.!?]+[.!?]+["'”’]*|[^.!?]+$/g)||[p]}

function read(s){
  curStory=s; st.seen[keyOf(s)]=1; save(); setHash('#/g'+s.g+'/story/'+encodeURIComponent(s.t));
  const id=idOf.get(s);
  const toks=[];
  let html='',wIdx=0,senIdx=0;
  s.p.forEach((par,pi)=>{
    const sents=sentenceSplit(par);
    let inner='';
    sents.forEach(sen=>{
      const words=sen.split(/(\s+)/);
      words.forEach(t=>{
        if(!t)return;
        if(/^\s+$/.test(t)){inner+=t;return}
        inner+=`<span class="w" data-w="${wIdx}" data-s="${senIdx}" data-p="${pi}">${esc(t)}</span>`;
        toks.push({w:t.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g,''),s:senIdx,p:pi});wIdx++;
      });
      senIdx++;
    });
    html+=`<p data-p="${pi}">${inner}</p>`;
  });
  curWords=toks;
  app.innerHTML=`<button class="back" id="b">رجوع →</button>
  <div class="story"><h2>${s.e||'📖'} ${esc(s.t)}</h2><div class="meta"><span dir="ltr">${GRADE(s.g)}</span> · <span dir="rtl">${words(s)} كلمة</span> · اضغط أي كلمة لسماعها ومعرفة معناها</div>
  <div class="tools">
    <button id="lis">🔊 استمع</button>
    <button id="spd">السرعة: عادية</button>
    <button id="wb">🐢 كلمة كلمة</button>
    <button id="vw">الصوت: ${st.voice==='F'?'👩 امرأة':'👨 رجل'}</button>
    <button id="m">A−</button><button id="pl">A+</button><button id="ws">🖨 ورقة عمل</button>
  </div>
  ${s.ph?`<div class="phrow" dir="ltr">${s.ph.map(x=>`<button type="button" class="phbtn" data-ph="${esc(x[0])}" data-pw="${esc(x[1])}"><b>${esc(x[0])}</b><small>${esc(x[1])} 🔊</small></button>`).join('')}</div><div class="meta">اضغط الصوت لسماعه مع الكلمة</div>`:''}
  <div id="txt" style="--fs:${st.fs}px">${html}</div>
  <button class="btn" id="go">${PROG[keyOf(s)]?'تابع الأسئلة ✏️':'ابدأ الأسئلة ✏️'}</button></div>`;
  curSpans=[...app.querySelectorAll('#txt .w')];
  const lis=$('#lis'),spd=$('#spd'),wb=$('#wb');
  const setSpd=()=>{spd.textContent='السرعة: '+(playMode==='slow'?'بطيئة 🐢':'عادية')};
  lis.onclick=()=>{ if(AU){ if(AU.paused){AU.play();lis.textContent='⏸ إيقاف مؤقت'}else{AU.pause();lis.textContent='🔊 تابع'} return } playAudio(s) };
  spd.onclick=()=>{playMode=playMode==='slow'?'normal':'slow';setSpd();if(AU)AU.playbackRate=playMode==='slow'?RATE_SLOW:RATE_DEFAULT;if(stopAt)wordByWord(s,false)};
  wb.onclick=()=>{const on=!wb.classList.contains('on');wb.classList.toggle('on',on);if(on){wordByWord(s,true)}else{stopAudio();lis.textContent='🔊 استمع'}};
  $('#vw').onclick=()=>{st.voice=st.voice==='F'?'M':'F';save();$('#vw').textContent='الصوت: '+(st.voice==='F'?'👩 امرأة':'👨 رجل');stopAudio();lis.textContent='🔊 استمع';loadTimings().then(()=>{})};
  const fs=d=>{st.fs=Math.max(15,Math.min(28,st.fs+d));save();$('#txt').style.setProperty('--fs',st.fs+'px')};
  $('#m').onclick=()=>fs(-2);$('#pl').onclick=()=>fs(2);
  $('#b').onclick=()=>{stopAudio();home()};
  $('#go').onclick=()=>{stopAudio();quiz(s)};
  $('#ws').onclick=()=>worksheet(s);
  app.querySelectorAll('#txt .w').forEach(sp=>sp.onclick=()=>sayWord(s,sp));
  app.querySelectorAll('.phbtn').forEach(b=>b.onclick=()=>{stopAudio();const u=new SpeechSynthesisUtterance(b.dataset.ph+'. '+b.dataset.pw+'. '+b.dataset.pw);u.lang='en-GB';u.rate=0.7;speechSynthesis.speak(u)});
  loadTimings();
  scrollTo(0,0);
}

/* ===== printable worksheet, no answers (Fast English edit) ===== */
function worksheet(s){
  stopAudio();
  app.innerHTML=`<button class="back" id="b">القصة →</button><div class="story">
   <h2>${esc(s.t)}</h2><div class="meta"><span dir="ltr">${GRADE(s.g)}</span> · الاسم: ____________ · التاريخ: ____________</div>
   ${s.p.map(par=>`<p class="ws-p" style="font-size:18px;line-height:1.8">${esc(par)}</p>`).join('')}
   <h2 dir="rtl" style="text-align:right">الأسئلة</h2>
   ${s.q.map((q,i)=>`<p class="ws-p" style="font-size:17px"><b>${i+1}. ${esc(q[0])}</b><br>${q[1].map(o=>'○ '+esc(o)).join('&nbsp;&nbsp;&nbsp;')}</p>`).join('')}
   <button class="btn" id="pr">🖨 اطبع ورقة العمل</button></div>`;
  $('#b').onclick=()=>read(s);$('#pr').onclick=()=>window.print();scrollTo(0,0);
}
function timingsFor(s){ if(!TIM)return null; const id=idOf.get(s); const v=st.voice==='F'?'F':'M'; return (TIM[v]&&TIM[v][id])||null }

async function playAudio(s){
  stopAudio(); if(s.tts){ttsRead(s);return} const id=idOf.get(s); if(!id)return;
  const url=await srcFor(id);
  const a=new Audio(url); AU=a; a.preservesPitch=true; a.playbackRate=playMode==='slow'?RATE_SLOW:RATE_DEFAULT;
  const lis=$('#lis');
  a.onended=()=>{AU=null;lis.textContent='🔊 استمع مرة أخرى';curSpans.forEach(x=>x.classList.remove('on'))};
  a.onerror=()=>{AU=null;ttsRead(s);};
  a.ontimeupdate=()=>highlight(a.currentTime);
  const p=a.play(); if(p&&p.catch)p.catch(()=>{if(AU===a){AU=null;ttsRead(s)}});
  lis.textContent='⏸ إيقاف مؤقت';
}
function ttsRead(s){
  stopAudio(); const lis=$('#lis'); lis.textContent='⏸ إيقاف مؤقت';
  const ps=[...app.querySelectorAll('#txt p')]; let i=0;
  const v=(st.voice==='F')?1.12:0.95;
  (function next(){
    if(i>=ps.length){lis.textContent='🔊 استمع مرة أخرى';app.querySelectorAll('#txt p').forEach(p=>p.classList.remove('now'));return}
    app.querySelectorAll('#txt p').forEach(p=>p.classList.remove('now'));ps[i].classList.add('now');ps[i].scrollIntoView({block:'center',behavior:'smooth'});
    const sents=ps[i].textContent.match(/[^.!?]+[.!?]+["'”’]*|[^.!?]+$/g)||[ps[i].textContent];let k=0;
    (function one(){
      if(k>=sents.length){i++;setTimeout(next,120);return}
      const u=new SpeechSynthesisUtterance(sents[k].trim());u.lang='en-GB';u.rate=(playMode==='slow'?0.7:0.88);u.pitch=v;
      u.onend=()=>{k++;one()};u.onerror=()=>{k++;one()};speechSynthesis.speak(u);
    })();
  })();
}
function highlight(t){
  const tm=timingsFor(curStory);
  if(!tm||!tm.length)return;
  let lo=0,hi=tm.length-1,idx=0;
  while(lo<=hi){const m=(lo+hi)>>1;if(tm[m][1]<=t){idx=m;lo=m+1}else hi=m-1}
  if(tm.length!==curWords.length&&curWords.length)idx=Math.min(curWords.length-1,Math.round(idx*curWords.length/tm.length));
  const w=curWords[idx]; if(!w)return;
  app.querySelectorAll('#txt p').forEach(p=>p.classList.toggle('now',+p.dataset.p===w.p));
  curSpans.forEach((sp,i)=>sp.classList.toggle('on',i===idx));
}
async function wordByWord(s,startNow){
  stopAudio(); if(startNow){const lis=$('#lis');lis.textContent='🐢 كلمة كلمة'}
  if(s.tts){let i=0;const speakNext=()=>{if(i>=curWords.length)return;const sp=curSpans[i];if(sp)sp.classList.add('say');const u=new SpeechSynthesisUtterance(curWords[i].w);u.lang='en-GB';u.rate=0.75;u.onend=()=>{if(sp)sp.classList.remove('say');i++;wbTimer=setTimeout(speakNext,180)};u.onerror=u.onend;speechSynthesis.speak(u)};speakNext();return}
  const id=idOf.get(s);
  const tm=timingsFor(s);
  const rate=playMode==='slow'?RATE_SLOW:RATE_DEFAULT;
  const src=await srcFor(id);
  const a=new Audio(src); AU=a; a.preservesPitch=true; a.playbackRate=rate;
  if(!tm||!tm.length){ // no timings: fall back to speaking each word
    let i=0; const speakNext=()=>{ if(i>=curWords.length){AU=null;return} const sp=curSpans[i];sp.classList.add('say');
      const u=new SpeechSynthesisUtterance(curWords[i].w);u.lang='en-GB';u.rate=0.75;
      u.onend=()=>{sp.classList.remove('say');i++;wbTimer=setTimeout(speakNext,180)};u.onerror=()=>{sp.classList.remove('say');i++;wbTimer=setTimeout(speakNext,180)};
      speechSynthesis.speak(u)}; speakNext(); return;
  }
  let i=0;
  const step=()=>{
    if(i>=tm.length){AU=null;return}
    const [w,t0,d]=tm[i]; const sp=curSpans[Math.min(curSpans.length-1,Math.round(i*curSpans.length/tm.length))];
    curSpans.forEach(x=>x.classList.remove('say')); if(sp)sp.classList.add('say');
    a.currentTime=Math.max(0,t0-0.02);
    const dur=Math.max(0.35,d/rate+0.15); stopAt=t0+dur;
    a.play().catch(()=>{});
    const tick=()=>{ if(!AU)return; if(a.currentTime>=stopAt){a.pause();curSpans.forEach(x=>x.classList.remove('say'));i++;wbTimer=setTimeout(step,220)} else wbTimer=setTimeout(tick,60) };
    wbTimer=setTimeout(tick,60);
  };
  step();
}
async function sayWord(s,sp){
  const i=+sp.dataset.w; const word=curWords[i]?curWords[i].w:sp.textContent;
  const tm=s.tts?null:timingsFor(s);
  stopAudio(); sp.classList.add('say'); setTimeout(()=>sp.classList.remove('say'),900);
  if(tm&&tm[i]){ const a=new Audio(await srcFor(idOf.get(s))); a.preservesPitch=true;
    a.currentTime=Math.max(0,tm[i][1]-0.03); const end=tm[i][1]+Math.max(0.4,tm[i][2]+0.12); AU=a;
    a.ontimeupdate=()=>{if(a.currentTime>=end){a.pause();AU=null}}; a.play().catch(()=>{});
  } else { const u=new SpeechSynthesisUtterance(word); u.lang='en-GB'; u.rate=0.8; speechSynthesis.speak(u) }
  showMeaning(word);
}
function showMeaning(word){
  const w=word.toLowerCase().replace(/[^a-z']/g,''); if(!w)return;
  document.querySelectorAll('.pop').forEach(x=>x.remove());
  const pop=document.createElement('div'); pop.className='pop';
  pop.innerHTML=`<b>${esc(word)}</b><small>جارٍ البحث عن المعنى…</small>`; document.body.appendChild(pop);
  const done=(txt)=>{pop.innerHTML=`<b>${esc(word)}</b><small>${esc(txt)}</small>`; setTimeout(()=>{if(pop.parentNode)pop.remove()},7000)};
  if(GLOSS[w])return done(GLOSS[w]);
  fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(r=>r.json()).then(j=>{
    const m=j&&j[0]&&j[0].meanings&&j[0].meanings[0]&&j[0].meanings[0].definitions&&j[0].meanings[0].definitions[0];
    done(m?m.definition:'لم نجد معنى — استمع واسأل معلمك.');
  }).catch(()=>done('لم نجد معنى — استمع واسأل معلمك.'));
  pop.onclick=()=>pop.remove();
}

/* ===== quiz ===== */
const PK='fr_prog_v2';let PROG={};try{PROG=JSON.parse(localStorage.getItem(PK)||'{}')}catch(e){}
const saveProg=()=>{try{localStorage.setItem(PK,JSON.stringify(PROG))}catch(e){}};

function qView(s,q,chosen,onPick){
  const opts=q.o.map((o,k)=>{
    let cls='opt';
    if(chosen!==undefined){ if(o.c)cls+=' ok'; else if(k===chosen)cls+=' no' }
    return `<button class="${cls}" data-k="${k}" ${chosen!==undefined?'disabled':''}>${esc(o.t)}</button>`;
  }).join('');
  return opts;
}
function feedback(q,chosen){
  if(chosen===undefined)return '';
  const right=q.o[chosen].c;
  return `<div class="fb"><b>${right?'✅ صحيح':'❌ ليس تماماً'}</b>
    <div class="why">${esc(q.q[3]||'')}</div>
    <div class="ref">“${esc(q.q[4]||'')}”</div>
    ${right?'':'<button class="btn alt" id="showMe">أرني في القصة 📖</button>'}</div>`;
}

function quiz(s,fresh){
  const k=keyOf(s);
  if(fresh||!PROG[k]||!PROG[k].qs||PROG[k].qs.length!==s.q.length){
    PROG[k]={qs:s.q.map(q=>({q:q,o:shuffle(q[1].map((t,i)=>({t,c:i===q[2]}))),})),i:0,score:0,ans:[]};saveProg();
  }
  const P=PROG[k];
  if(P.i<0||P.i>=P.qs.length)P.i=0;
  (function show(){
    const i=P.i,q=P.qs[i];
    app.innerHTML=`<button class="back" id="b">القصة →</button><div class="story">
      <div class="bar"><i style="width:${(i/P.qs.length)*100}%"></i></div>
      <div class="ar">السؤال ${i+1} من ${P.qs.length} · اختر الإجابة الصحيحة</div>
      <div class="q">${i+1}. ${esc(q.q[0])}</div>
      ${P.ans[i]===undefined&&q.q[3]?'<button class="btn alt" id="hint">💡 تلميح</button><div id="hintbox"></div>':''}
      <div id="opts">${qView(s,q,P.ans[i])}</div>
      <div id="fb">${feedback(q,P.ans[i])}</div>
      <button class="btn hide" id="nx">${i<P.qs.length-1?'التالي ←':'اعرض نتيجتي ⭐'}</button></div>`;
    $('#b').onclick=()=>read(s);
    if($('#nx')&&P.ans[i]!==undefined)$('#nx').classList.remove('hide');
    app.querySelectorAll('#opts .opt').forEach(b=>b.onclick=()=>{
      if(P.ans[i]!==undefined)return;
      const kk=+b.dataset.k;P.ans[i]=kk;if(q.o[kk].c)P.score++;saveProg();
      $('#opts').innerHTML=qView(s,q,kk);$('#fb').innerHTML=feedback(q,kk);$('#nx').classList.remove('hide');
      bindShow(s,q);
    });
    bindShow(s,q);
    if($('#hint'))$('#hint').onclick=()=>{$('#hintbox').innerHTML='<div class="hintbox">💡 '+esc(q.q[3])+'</div>';$('#hint').remove()};
    $('#nx').onclick=()=>{P.i++;saveProg();P.i<P.qs.length?show():finish()};
  })();
  function bindShow(s,q){const b=$('#showMe');if(b)b.onclick=()=>{stopAudio();read(s);setTimeout(()=>jumpTo(s,q.q[4]),60)}}
  function finish(){
    const score=P.score,tot=P.qs.length;delete PROG[k];saveProg();
    if(st.best[k]===undefined||score>st.best[k])st.best[k]=score;save();
    const n=starsFor(score);
    app.innerHTML=`<div class="story res"><div class="big">${n===3?'🏆':n>=1?'🌟':'📘'}</div>
      <h2 dir="rtl" style="text-align:center">${score===tot?'ممتاز! قراءة رائعة!':score>=tot-1?'أحسنت!':score>=Math.ceil(tot/2)?'محاولة جيدة! اقرأ مرة أخرى وتقدّم.':'واصل! اقرأ القصة مرة أخرى.'}</h2>
      <div class="sc">${score} / ${tot}</div><div style="font-size:30px;color:var(--gold)">${'★'.repeat(n)}${'☆'.repeat(3-n)}</div>
      <button class="btn" id="r">حاول مرة أخرى 🔁</button><button class="btn alt" id="h">قصص أخرى</button></div>`;
    $('#r').onclick=()=>quiz(s,true);$('#h').onclick=home;scrollTo(0,0);
  }
}

/* jump to the sentence that answers a question */
function jumpTo(s,ref){
  if(!ref)return;
  const spans=[...app.querySelectorAll('#txt .w')];
  if(!spans.length)return;
  const norm=t=>t.toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
  const target=norm(ref);
  // find span index where the joined sentence matches
  let bestIdx=-1,bestScore=0;
  const senIdx=[...new Set(spans.map(x=>x.dataset.s))];
  senIdx.forEach(si=>{
    const group=spans.filter(x=>x.dataset.s===si);
    const txt=norm(group.map(x=>x.textContent).join(' '));
    if(!txt)return;
    if(target.includes(txt)||txt.includes(target)){bestIdx=+group[0].dataset.w;bestScore=999;return}
    const tw=new Set(target.split(' '));const c=txt.split(' ').filter(w=>tw.has(w)).length;
    if(c>bestScore){bestScore=c;bestIdx=+group[0].dataset.w}
  });
  if(bestIdx>=0){
    const el=app.querySelector(`#txt .w[data-w="${bestIdx}"]`);
    if(el){el.scrollIntoView({block:'center',behavior:'smooth'});const p=el.closest('p');app.querySelectorAll('#txt p').forEach(x=>x.classList.remove('now'));p.classList.add('now');
      el.classList.add('say');setTimeout(()=>el.classList.remove('say'),1600)}
  }
}

/* ===== True / False ===== */
function tfPlay(g){
  const q=TFQ[g]||[],a=TFS[g]=TFS[g]||{};
  const i=q.findIndex((x,k)=>a[k]===undefined);
  if(i<0)return tfEnd(g);
  const s=tfStat(g);
  app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story"><h2 dir="rtl" style="text-align:right">✅ صح أم خطأ؟ · <span dir="ltr">${GRADE(g)}</span></h2>
    <div class="meta">السؤال ${i+1} من ${q.length} · ${s.c} صحيحة · ⭐ ${totalPts()}</div>
    <div class="bar"><i style="width:${(s.n/q.length)*100}%"></i></div>
    <div class="ar">اختر صح أو خطأ</div><div class="tfs">${esc(q[i][0])}</div>
    <div class="tfb"><button id="t1">✔ صح</button><button id="t0">✘ خطأ</button></div><div id="fb"></div></div>`;
  $('#b').onclick=home;
  [1,0].forEach(v=>$('#t'+v).onclick=()=>{
    a[i]=v;saveTF();const right=v===q[i][1];
    const mm=app.querySelector('.meta'); if(mm)mm.textContent='السؤال '+(i+1)+' من '+q.length+' · '+tfStat(g).c+' صحيحة · ⭐ '+totalPts();
    $('#t1').disabled=$('#t0').disabled=true;
    $('#t'+q[i][1]).classList.add('ok');if(!right)$('#t'+v).classList.add('no');
    $('#fb').innerHTML=`<div class="tfm">${right?'✅ صحيح! +1 ⭐':'❌ ليس تماماً. الإجابة الصحيحة: '+(q[i][1]?'صح':'خطأ')+'.'}</div><button class="btn" id="nx">${i+1<q.length?'التالي ←':'اعرض النتيجة'}</button>`;
    $('#nx').onclick=()=>tfPlay(g);
  });
  scrollTo(0,0);
}
function tfEnd(g){
  const s=tfStat(g);
  app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story res"><div class="big">🏆</div><h2 dir="rtl" style="text-align:center"><span dir="ltr">${GRADE(g)}</span> · انتهيت!</h2>
    <div class="sc">${s.c} / ${s.t} صحيحة</div><div class="meta">${s.c} ⭐ أُضيفت إلى مجموعك. كل سؤال يُحسب مرة واحدة.</div>
    <button class="btn" id="rs">ابدأ من جديد</button></div>`;
  $('#b').onclick=home;$('#rs').onclick=()=>{TFS[g]={};saveTF();tfPlay(g)};scrollTo(0,0);
}

/* ===== Daily quiz ===== */
function dailyPlay(g,p,sc){
  const day=dayStr(),qs=dailyQs(g,day);p=p||0;sc=sc||0;
  if(p>=qs.length){DQ[day]=DQ[day]||{};if(DQ[day][g]===undefined)DQ[day][g]=sc;saveDQ();
    app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story res"><div class="big">${sc>=4?'🏆':'👏'}</div><h2 dir="rtl" style="text-align:center">الاختبار اليومي · انتهيت!</h2>
      <div class="sc">${sc} / ${qs.length} correct</div><div class="meta">🔥 سلسلة الأيام: ${dailyStreak()}. عد غداً!</div></div>`;
    $('#b').onclick=home;scrollTo(0,0);return}
  const q=qs[p];
  app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story">
    <div class="bar"><i style="width:${(p/qs.length)*100}%"></i></div>
    <div class="ar">السؤال ${p+1} من ${qs.length} · الاختبار اليومي</div>
    <div class="meta">من قصة: <span dir="ltr">${esc(q.s.t)}</span></div>
    <div class="q">${p+1}. ${esc(q.q[0])}</div><div id="opts">${qView(null,q,undefined)}</div><div id="fb"></div>
    <button class="btn hide" id="nx">${p<qs.length-1?'التالي ←':'اعرض نتيجتي ⭐'}</button></div>`;
  $('#b').onclick=home;let got=sc;
  app.querySelectorAll('#opts .opt').forEach(b=>b.onclick=()=>{
    const kk=+b.dataset.k;if(q.o[kk].c)got++;
    $('#opts').innerHTML=qView(null,q,kk);$('#fb').innerHTML=feedback(q,kk);$('#nx').classList.remove('hide');
  });
  $('#nx').onclick=()=>dailyPlay(g,p+1,got);scrollTo(0,0);
}

/* ===== Weekly challenge + certificate ===== */
function weeklyPlay(g){
  const wi=weeklyInfo(g); const s=wi.story; if(!s)return;
  const r=rng(hash(wi.wk+'|'+g));
  const qs=shuffle(s.q.map(q=>({q,o:shuffle(q[1].map((t,i)=>({t,c:i===q[2]})),r)})),r).slice(0,5);
  (function show(i,score){
    if(i>=qs.length){
      const prev=WKQ[wi.wk]&&WKQ[wi.wk][g]; if(prev===undefined||score>prev){WKQ[wi.wk]=WKQ[wi.wk]||{};WKQ[wi.wk][g]=score;saveWK()}
      app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story res"><div class="big">🏅</div>
        <h2 dir="rtl" style="text-align:center">تحدي الأسبوع · انتهيت!</h2><div class="sc">${score} / ${qs.length}</div>
        <div class="meta">🔥 سلسلة الأسابيع: ${weekStreak()}</div>
        <button class="btn" id="cert">🎓 شهادتي</button><button class="btn alt" id="b2">العودة إلى القصص</button></div>`;
      $('#b').onclick=home;$('#b2').onclick=home;$('#cert').onclick=()=>certificate(g,score,qs.length);
      scrollTo(0,0);return;
    }
    const q=qs[i];
    app.innerHTML=`<button class="back" id="b">رجوع →</button><div class="story">
      <div class="bar"><i style="width:${(i/qs.length)*100}%"></i></div>
      <div class="ar">سؤال ${i+1} من ${qs.length} · تحدي الأسبوع</div>
      <div class="meta"><span dir="ltr">${esc(s.t)}</span> · الأسبوع <span dir="ltr">${esc(wi.wk)}</span></div>
      <div class="q">${i+1}. ${esc(q.q[0])}</div><div id="opts">${qView(null,q,undefined)}</div><div id="fb"></div>
      <button class="btn hide" id="nx">${i<qs.length-1?'التالي ←':'إنهاء'}</button></div>`;
    $('#b').onclick=home;let got=score;
    app.querySelectorAll('#opts .opt').forEach(b=>b.onclick=()=>{
      const kk=+b.dataset.k;if(q.o[kk].c)got++;
      $('#opts').innerHTML=qView(null,q,kk);$('#fb').innerHTML=feedback(q,kk);$('#nx').classList.remove('hide');
    });
    $('#nx').onclick=()=>show(i+1,got);scrollTo(0,0);
  })(0,0);
}
function certificate(g,score,total){
  const name=(st.name||'').trim();
  if(!name){app.querySelector('.res').insertAdjacentHTML('beforeend','<div class="fb"><b>اكتب اسمك أولاً</b><div class="why" dir="rtl" style="text-align:right">ارجع واكتب اسمك بالإنجليزية، ثم أكمل تحدي الأسبوع.</div></div>');return}
  const c=document.createElement('canvas');c.id='cert';c.width=1200;c.height=820;
  const x=c.getContext('2d');
  const grd=x.createLinearGradient(0,0,1200,820);grd.addColorStop(0,'#0b1f3a');grd.addColorStop(1,'#153b64');
  x.fillStyle=grd;x.fillRect(0,0,1200,820);
  x.strokeStyle='#e8c777';x.lineWidth=6;x.strokeRect(34,34,1132,752);
  x.strokeStyle='#e8c77788';x.lineWidth=2;x.strokeRect(54,54,1092,712);
  x.textAlign='center';x.fillStyle='#e8c777';x.font='bold 30px Trebuchet MS, Arial';
  x.fillText('FAST  READERS',600,140);
  x.fillStyle='#eaf2ff';x.font='bold 58px Trebuchet MS, Arial';x.fillText('Certificate of Achievement',600,215);
  x.font='24px Trebuchet MS, Arial';x.fillStyle='#a9c1de';x.fillText('This certificate is proudly presented to',600,300);
  x.fillStyle='#ffffff';x.font='bold 72px Trebuchet MS, Arial';x.fillText(name,600,395);
  x.fillStyle='#a9c1de';x.font='24px Trebuchet MS, Arial';
  x.fillText('for completing the Weekly Reading Challenge',600,455);
  x.fillText(GRADE(g)+'  ·  '+score+' / '+total+' correct',600,495);
  x.fillStyle='#e8c777';x.font='bold 26px Trebuchet MS, Arial';
  x.fillText('Weekly streak: '+weekStreak()+' week'+(weekStreak()===1?'':'s'),600,555);
  x.fillStyle='#a9c1de';x.font='20px Trebuchet MS, Arial';
  x.fillText(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),600,640);
  x.strokeStyle='#e8c777';x.beginPath();x.moveTo(420,700);x.lineTo(780,700);x.stroke();
  x.fillStyle='#eaf2ff';x.font='bold 26px Trebuchet MS, Arial';x.fillText('Mr. Mahmoud Fouad',600,740);
  x.fillStyle='#a9c1de';x.font='18px Trebuchet MS, Arial';x.fillText('Fast English',600,772);
  const holder=document.createElement('div');holder.style.textAlign='center';
  holder.appendChild(c);
  const a=document.createElement('a');a.textContent='⬇️ احفظ الشهادة صورة';a.className='btn';
  a.download='Fast-Readers-Certificate-'+name.replace(/\s+/g,'-')+'.png';
  a.href=c.toDataURL('image/png');a.style.textAlign='center';
  const res=app.querySelector('.res');res.appendChild(holder);res.appendChild(a);
  holder.scrollIntoView({block:'center',behavior:'smooth'});
}

/* ===== router: every screen has its own link, the back button works ===== */
let CUR='';
function setHash(h){CUR=h;if(location.hash!==h){try{history.pushState(null,'',h)}catch(e){location.hash=h}}}
function homeHash(g,tab){return '#/g'+g+'/'+(tab||'read')}
function route(){
  const h=location.hash||'';
  if(h===CUR)return;
  const m=h.match(/^#\/g(\d+)(?:\/(read|tf|daily|week|story))?(?:\/(.+))?$/);
  if(!m){CUR=h;st.grade=st.grade||3;home();return}
  CUR=h;
  const g=+m[1],view=m[2]||'read',arg=m[3]?decodeURIComponent(m[3]):'';
  st.grade=g;
  if(view==='tf'){save();tfPlay(g);return}
  if(view==='daily'){save();dailyPlay(g);return}
  if(view==='week'){save();weeklyPlay(g);return}
  if(view==='story'&&arg){const s=byGrade(g).find(x=>x.t===arg);if(s){save();read(s);return}}
  st.tab='read';save();home();
}
window.addEventListener('hashchange',route);
window.addEventListener('popstate',route);
window.addEventListener('pagehide',stopAudio);
if(location.hash)route();else home();
