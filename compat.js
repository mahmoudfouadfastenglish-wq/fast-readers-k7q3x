/* Bridge: the current app shell reads window.FR_DATA; data.js defines STORIES / TFQ / GLOSS. */
(function(){
  if (window.FR_DATA || !window.STORIES) return;
  var byg = {};
  window.STORIES.forEach(function(s){ (byg[s.g] = byg[s.g] || []).push(s); });
  var stories = [];
  Object.keys(byg).map(Number).sort(function(a,b){ return a-b; }).forEach(function(g){
    byg[g].forEach(function(s, i){
      var text = s.p.join('\n\n');
      var words = text.split(/\s+/).filter(Boolean).length;
      var tf = ((window.TFQ && window.TFQ[String(g)]) || []).slice(0, 6).map(function(t){
        return { s: t[0], a: !!t[1], evidence: '' };
      });
      var qs = (s.q || []).map(function(q){
        return { q: q[0], options: q[1], answer: q[2], hint: q[3], evidence: q[4] };
      });
      stories.push({
        id: 'g' + g + '-s' + (i + 1), grade: g, level: 'Grade ' + g, topic: 'Story',
        icon: s.e || '\u{1F4D6}', minutes: Math.max(1, Math.round(words / 100)),
        title: s.t, text: text, questions: qs, tf: tf
      });
    });
  });
  window.FR_DATA = {
    meta: { sample: false,
      sampleNoteAr: '\u0642\u0635\u0635 \u062a\u062f\u0631\u064a\u0628\u064a\u0629 \u0644\u0644\u062a\u062f\u0631\u064a\u0628 \u0639\u0644\u0649 \u0627\u0644\u0642\u0631\u0627\u0621\u0629.',
      sampleNoteEn: 'Reading practice stories.' },
    vocab: window.GLOSS || {},
    stories: stories
  };
})();
