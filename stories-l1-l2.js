/* Fast Readers — new stories for Levels 1-2 (added 31 Dec 2026, Mr. Mahmoud Fouad's request).
   Loaded after app.js: pushes the stories onto window.STORIES, then re-renders the home
   screen if that is what is showing, so the new cards appear straight away. */
(function(){
  var add=[
  {g:1,t:"Sounds: g o u l f b",e:"🔠",tts:1,ph:[["g","gap"],["o","ox"],["u","up"],["l","leg"],["f","fan"],["b","bed"]],
  p:["Listen and say the sounds. g is for gap. o is for ox. u is for up.",
  "l is for leg. f is for fan. b is for bed.",
  "Now blend the sounds. b-u-g, bug. l-e-g, leg. f-u-n, fun.",
  "A bug is on my leg. Get off, bug! The bug is up and off. Fun!"],
  q:[["Which word starts with the sound g?",["gap","ox","fan"],0,"Gap begins with the g sound.","g is for gap."],
  ["Which word starts with the sound b?",["leg","bed","up"],1,"Bed begins with the b sound.","b is for bed."],
  ["Blend the sounds: b-u-g. What is the word?",["bug","bed","gap"],0,"b-u-g blends to bug.","b-u-g, bug."],
  ["Where is the bug?",["On my bed","On my leg","On my fan"],1,"The bug is on the leg.","A bug is on my leg."],
  ["Which word starts with the sound l?",["gap","ox","leg"],2,"Leg begins with the l sound.","l is for leg."],
  ["Blend the sounds: l-e-g. What is the word?",["bed","fun","leg"],2,"l-e-g blends to leg.","l-e-g, leg."]]},

  {g:1,t:"The Big Red Bus",e:"🚌",tts:1,ph:[["b","bus"],["d","dad"],["s","sun"],["h","hot"],["g","good"]],
  p:["My dad has a big red bus. I sit in the bus with my dad.",
  "A dog gets on. The dog sits next to me. The bus goes up a hill.",
  "The sun is hot. We stop at the shop. Dad gets bread.",
  "The dog and I wait. It is a good day!"],
  q:[["What colour is the bus?",["Blue","Red","Green"],1,"The bus is red.","My dad has a big red bus."],
  ["Who has the bus?",["My dad","My mum","My teacher"],0,"Dad has the bus.","My dad has a big red bus."],
  ["Who sits next to me?",["A cat","A dog","A man"],1,"The dog sits next to me.","The dog sits next to me."],
  ["What does Dad get?",["Bread","Milk","A ball"],0,"Dad gets bread at the shop.","Dad gets bread."],
  ["What does the bus go up?",["A shop","A tree","A hill"],2,"The bus goes up a hill.","The bus goes up a hill."],
  ["How is the day at the end?",["Sad","Long","Good"],2,"The story ends with a good day.","It is a good day!"]]},

  {g:1,t:"Max the Dog",e:"🐕",tts:1,ph:[["m","Max"],["d","dog"],["b","big"],["m","mud"],["w","water"]],
  p:["My dog is Max. Max is big and black. Max likes mud.",
  "Max runs in the mud. Now Max is dirty! Mum is not happy.",
  "Max gets in the water. Now Max is clean.",
  "Max is sad. He likes mud! Mum gives Max a big hug. Max is happy again."],
  q:[["What is the dog's name?",["Max","Sam","Mum"],0,"The dog is Max.","My dog is Max."],
  ["What colour is Max?",["White","Black","Red"],1,"Max is black.","Max is big and black."],
  ["What does Max like?",["Mud","Milk","Water"],0,"Max likes mud.","Max likes mud."],
  ["How does Max feel at the end?",["Sad","Angry","Happy"],2,"Mum hugs Max, so he is happy again.","Max is happy again."],
  ["Where does Max go to get clean?",["In the mud","In the water","In the bed"],1,"Max gets in the water.","Max gets in the water."],
  ["Why does Mum give Max a big hug?",["Because he is big","Because he is black","Because he is sad"],2,"Max is sad, so Mum hugs him.","Max is sad."]]},

  {g:2,t:"Sounds: z w ng v oo",e:"🔡",tts:1,ph:[["z","zip"],["w","wet"],["ng","ring"],["v","van"],["oo","book"],["oo","moon"]],
  p:["Listen to the new sounds. z is in zip. w is in wet. ng is in ring.",
  "v is in van. oo is in book and moon. Say them slowly: z, w, ng, v, oo.",
  "Blend the sounds. z-i-p, zip. r-i-ng, ring. m-oo-n, moon.",
  "I have a red van. I put my book in the van. The moon is up. I can see a ring of stars. Time for bed!"],
  q:[["Which word has the ng sound?",["zip","ring","van"],1,"Ring ends with the ng sound.","ng is in ring."],
  ["Which word has the v sound?",["moon","wet","van"],2,"Van starts with the v sound.","v is in van."],
  ["Blend the sounds: z-i-p. What is the word?",["zip","ring","book"],0,"z-i-p blends to zip.","z-i-p, zip."],
  ["What is in the van?",["A ring","A book","A moon"],1,"The book is in the van.","I put my book in the van."],
  ["Which word has the oo sound?",["zip","wet","moon"],2,"Moon has the oo sound.","oo is in book and moon."],
  ["What is up in the sky?",["The moon","The van","The book"],0,"The moon is up in the sky.","The moon is up."]]},

  {g:2,t:"Salim's New Bike",e:"🚲",tts:1,ph:[["b","bike"],["sl","slowly"],["sh","shop"],["br","bread"]],
  p:["Salim got a new bike from his father. It was blue and shiny.",
  "He wanted to ride to the shop, but the road was busy. His sister Aisha said, “Use the small path near the park.”",
  "Salim rode slowly and bought bread for his mother.",
  "At home, Aisha said, “Well done!” Salim smiled. It was a good day."],
  q:[["Who gave Salim the bike?",["His father","His sister","His teacher"],0,"His father gave him the bike.","Salim got a new bike from his father."],
  ["Why did Salim not ride on the road?",["It was long","It was busy","It was dark"],1,"The road was busy.","but the road was busy"],
  ["Which way did Aisha tell him to use?",["The small path","The big road","The beach"],0,"She told him to use the small path.","Use the small path near the park."],
  ["What did Salim buy?",["Milk","Bread","A ball"],1,"He bought bread for his mother.","bought bread for his mother."],
  ["How did Salim ride on the path?",["Quickly","Fast","Slowly"],2,"He rode slowly on the small path.","Salim rode slowly"],
  ["How did Salim feel at the end?",["Angry","Tired","Happy"],2,"Salim smiled, so he was happy.","Salim smiled."]]},

  {g:2,t:"The Little Seed",e:"🌱",tts:1,ph:[["s","seed"],["pl","plant"],["w","water"],["l","leaves"]],
  p:["Nasser planted a small seed in a pot. Every morning, he gave it water.",
  "After one week, he saw two green leaves. After two weeks, the plant was tall.",
  "His mother put the pot near the window. “Plants need water and sun,” she said.",
  "Nasser was proud of his little plant. He showed it to his friends at school."],
  q:[["What did Nasser plant?",["A tree","A flower","A seed"],2,"He planted a small seed.","Nasser planted a small seed in a pot."],
  ["What did he give it every morning?",["Bread","Milk","Water"],2,"He gave the seed water.","Every morning, he gave it water."],
  ["What did he see after one week?",["A big flower","Two green leaves","A tall tree"],1,"He saw two green leaves.","After one week, he saw two green leaves."],
  ["What do plants need?",["Water and sun","Milk and bread","Water and mud"],0,"Plants need water and sun.","Plants need water and sun"],
  ["Where did his mother put the pot?",["Near the window","Near the door","In the garden"],0,"She put the pot near the window.","His mother put the pot near the window."],
  ["Who did Nasser show the plant to?",["His teacher","His friends","His mother"],1,"He showed it to his friends at school.","He showed it to his friends at school."]]}
  ];
  add.forEach(function(s){window.STORIES.push(s)});
  var want=window.__frHash||'';
  var m=want.match(/^#\/g(\d+)\/story\/(.+)$/);
  if(m){
    var g=+m[1], t=decodeURIComponent(m[2]), s=null;
    try{s=byGrade(g).filter(function(x){return x.t===t})[0]}catch(e){}
    if(s){try{CUR='';history.replaceState(null,'',want);route()}catch(e){}}
    else{try{home()}catch(e){}}
  } else {
    var h=location.hash||'';
    if(!h||/^#\/g\d+(\/read)?$/.test(h)){try{home()}catch(e){}}
  }
})();
