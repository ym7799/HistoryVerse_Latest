(() => {
  const form = document.getElementById('hverso-form');
  if (!form) return;

  const messagesEl = document.getElementById('hverso-messages');
  const input = document.getElementById('hverso-question');
  const send = document.getElementById('hverso-send');
  const status = document.getElementById('ai-status');
  const chat = document.getElementById('hverso-chat');
  const avatar = '../assets/branding/h-verso-full.png';
  const STORAGE_KEY = 'historyverse_hverso_v44';
  let history = [];
  let activeQuiz = null;
  let mode = 'learn';

  const QUIZ_BANK = [
    {q:'Siapakah yang mengemukakan gagasan Malaysia pada 27 Mei 1961?',options:['Tun Abdul Razak','Tunku Abdul Rahman','Lee Kuan Yew','Lord Cobbold'],answer:'B',explain:'Tunku Abdul Rahman mengemukakan gagasan Malaysia dalam ucapan di Hotel Adelphi, Singapura pada 27 Mei 1961.',topic:'Idea'},
    {q:'Apakah tujuan utama Suruhanjaya Cobbold?',options:['Menggubal lagu kebangsaan','Meninjau pandangan penduduk Sabah dan Sarawak','Menentukan sempadan negeri','Mengurus pilihan raya umum'],answer:'B',explain:'Suruhanjaya Cobbold meninjau pandangan penduduk Sabah dan Sarawak terhadap gagasan Malaysia.',topic:'Cobbold'},
    {q:'Bilakah Perjanjian Malaysia 1963 ditandatangani?',options:['31 Ogos 1957','27 Mei 1961','9 Julai 1963','16 September 1963'],answer:'C',explain:'Perjanjian Malaysia ditandatangani pada 9 Julai 1963 di London.',topic:'MA63'},
    {q:'Bilakah Malaysia diisytiharkan?',options:['31 Ogos 1957','16 September 1963','9 Ogos 1965','27 Mei 1961'],answer:'B',explain:'Malaysia diisytiharkan pada 16 September 1963.',topic:'Tarikh'},
    {q:'Yang manakah cabaran pembentukan Malaysia?',options:['Konfrontasi Indonesia','Pembukaan Melaka','Penubuhan ASEAN','Darurat 1948'],answer:'A',explain:'Konfrontasi Indonesia ialah antara cabaran utama pembentukan Malaysia.',topic:'Cabaran'},
    {q:'Apakah fungsi Jawatankuasa Antara Kerajaan?',options:['Menyusun lagu patriotik','Membincangkan perlindungan hak Sabah dan Sarawak','Membina bangunan Parlimen','Menentukan mata wang'],answer:'B',explain:'JAK membincangkan perlindungan hak dan kepentingan Sabah serta Sarawak.',topic:'JAK'},
    {q:'Bagaimanakah pandangan rakyat Singapura diperoleh?',options:['Referendum','Bancian penduduk','Pilihan raya negeri','Temu bual radio'],answer:'A',explain:'Referendum Singapura 1962 digunakan untuk mendapatkan pandangan rakyat tentang penggabungan.',topic:'Referendum'},
    {q:'Wilayah manakah tidak menyertai Malaysia pada 16 September 1963?',options:['Sabah','Sarawak','Brunei','Singapura'],answer:'C',explain:'Brunei tidak menyertai Malaysia.',topic:'Wilayah'},
    {q:'Apakah perbezaan 31 Ogos 1957 dan 16 September 1963?',options:['Kedua-duanya tarikh sama','31 Ogos kemerdekaan Tanah Melayu; 16 September pembentukan Malaysia','31 Ogos pembentukan Malaysia; 16 September kemerdekaan','Tiada perbezaan'],answer:'B',explain:'31 Ogos memperingati kemerdekaan Persekutuan Tanah Melayu, manakala 16 September ialah pembentukan Malaysia.',topic:'Tarikh'},
    {q:'Nilai utama yang dapat dipelajari daripada pembentukan Malaysia ialah...',options:['Mementingkan diri','Kerjasama dan toleransi','Mengelakkan rundingan','Menolak kepelbagaian'],answer:'B',explain:'Kerjasama, toleransi dan rundingan sangat penting dalam membina persetujuan.',topic:'Nilai'}
  ];

  const KNOWLEDGE = [
    {k:['idea','gagasan','27 mei','adelphi'],a:'Idea pembentukan Malaysia dikemukakan oleh Tunku Abdul Rahman Putra Al-Haj pada 27 Mei 1961 di Hotel Adelphi, Singapura. Cadangan itu melibatkan Persekutuan Tanah Melayu, Singapura, Sabah, Sarawak dan Brunei.'},
    {k:['sebab','mengapa','kenapa','tujuan','dibentuk'],a:'Malaysia dibentuk untuk mempercepat kemerdekaan Sabah, Sarawak dan Singapura, mengukuhkan keselamatan, membendung ancaman komunis, meningkatkan kerjasama ekonomi serta mewujudkan kestabilan politik dan keseimbangan penduduk.'},
    {k:['langkah','proses','kronologi','urutan'],a:'Urutan utama ialah: 1) gagasan Malaysia, 2) Jawatankuasa Perundingan Perpaduan Malaysia, 3) Suruhanjaya Cobbold, 4) referendum Singapura, 5) Jawatankuasa Antara Kerajaan, 6) Perjanjian Malaysia pada 9 Julai 1963, dan 7) pengisytiharan Malaysia pada 16 September 1963.'},
    {k:['jppm','jawatankuasa perundingan'],a:'Jawatankuasa Perundingan Perpaduan Malaysia menerangkan gagasan Malaysia, mengadakan perbincangan dan membina persefahaman antara wilayah yang terlibat.'},
    {k:['cobbold','suruhanjaya'],a:'Suruhanjaya Cobbold ditubuhkan pada tahun 1962 untuk meninjau pandangan penduduk Sabah dan Sarawak. Laporannya menunjukkan majoriti penduduk menyokong pembentukan Malaysia, sama ada secara terus atau dengan syarat tertentu.'},
    {k:['referendum','singapura'],a:'Referendum Singapura diadakan pada tahun 1962 untuk mendapatkan pandangan rakyat tentang bentuk penggabungan dengan Malaysia. Majoriti pengundi menyokong penyertaan Singapura.'},
    {k:['jak','jawatankuasa antara kerajaan','hak sabah','hak sarawak'],a:'Jawatankuasa Antara Kerajaan membincangkan perlindungan kepentingan Sabah dan Sarawak dalam perkara seperti agama, bahasa, imigresen, pendidikan dan pentadbiran.'},
    {k:['ma63','perjanjian malaysia','9 julai'],a:'Perjanjian Malaysia 1963 ditandatangani pada 9 Julai 1963 di London dan menjadi asas undang-undang pembentukan Malaysia.'},
    {k:['tokoh','pemimpin','tunku','donald stephens','mustapha','jugah','lee kuan yew'],a:'Tokoh penting termasuk Tunku Abdul Rahman, Tun Abdul Razak, Tun Muhammad Ghazali Shafie, Donald Stephens, Datu Mustapha Datu Harun, Temenggung Jugah anak Barieng dan Lee Kuan Yew.'},
    {k:['cabaran','tentangan','konfrontasi','indonesia','filipina','brunei'],a:'Cabaran utama termasuk Konfrontasi Indonesia, tuntutan Filipina terhadap Sabah, tentangan Parti Rakyat Brunei dan keraguan sebahagian penduduk. Cabaran ditangani melalui rundingan, diplomasi, penerangan dan jaminan hak wilayah.'},
    {k:['16 september','hari malaysia','diisytiharkan'],a:'Malaysia diisytiharkan pada 16 September 1963 dan ketika itu terdiri daripada Persekutuan Tanah Melayu, Sabah, Sarawak dan Singapura.'},
    {k:['31 ogos','hari merdeka','perbezaan'],a:'31 Ogos 1957 ialah tarikh kemerdekaan Persekutuan Tanah Melayu, manakala 16 September 1963 ialah tarikh pembentukan Malaysia.'},
    {k:['nilai','iktibar','pengajaran'],a:'Nilai utama ialah kerjasama, toleransi, kebijaksanaan dalam rundingan, patriotisme, menghormati pandangan rakyat dan memelihara perpaduan.'}
  ];

  const normalize = (t='') => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s,]/g,' ').replace(/\s+/g,' ').trim();
  const shuffle = arr => [...arr].sort(() => Math.random() - .5);
  const escapeHTML = value => { const d=document.createElement('div'); d.textContent=value; return d.innerHTML; };
  const formatText = value => escapeHTML(value).replace(/\n/g,'<br>');

  function saveState(){
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({history:history.slice(-12),activeQuiz,mode})); } catch(_) {}
  }
  function loadState(){
    try { const s=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null'); if(s){history=Array.isArray(s.history)?s.history:[];activeQuiz=s.activeQuiz||null;mode=s.mode||'learn';} } catch(_) {}
  }

  function addMessage(role,text,{loading=false,meta=''}={}){
    const wrap=document.createElement('div');
    wrap.className=`message ${role}${loading?' loading':''}`;
    if(role==='assistant') wrap.innerHTML=`<img src="${avatar}" alt="H-Verso"><div>${meta?`<span class="message-meta">${meta}</span>`:''}<p>${loading?'<span class="typing"><i></i><i></i><i></i></span>':formatText(text)}</p></div>`;
    else wrap.innerHTML=`<div><p>${formatText(text)}</p></div>`;
    messagesEl.appendChild(wrap); requestAnimationFrame(()=>wrap.classList.add('message-enter'));
    messagesEl.scrollTo({top:messagesEl.scrollHeight,behavior:'smooth'}); return wrap;
  }

  function setBusy(b){ send.disabled=b; input.disabled=b; chat?.classList.toggle('is-thinking',b); status.innerHTML=b?'<i class="fa-solid fa-circle-notch fa-spin"></i> Sedang berfikir':'<i class="fa-solid fa-circle"></i> Sedia'; }
  function setModeBadge(type){ status.innerHTML=type==='ai'?'<i class="fa-solid fa-sparkles"></i> AI aktif':'<i class="fa-solid fa-shield-halved"></i> Mod stabil'; }
  function animateMascot(kind='talk'){ document.querySelectorAll('.hverso-showcase img,.hverso-chat-header img,.message.assistant>img,.hv-floating-guide img').forEach(el=>{el.classList.remove('hv-mascot-talk','hv-mascot-celebrate','hv-mascot-think');void el.offsetWidth;el.classList.add(kind==='celebrate'?'hv-mascot-celebrate':kind==='think'?'hv-mascot-think':'hv-mascot-talk');setTimeout(()=>el.classList.remove('hv-mascot-talk','hv-mascot-celebrate','hv-mascot-think'),1300);});}
  function celebrate(){ for(let i=0;i<45;i++){const c=document.createElement('span');c.className='hv-quiz-confetti';c.style.left=`${Math.random()*100}vw`;c.style.setProperty('--drift',`${(Math.random()-.5)*260}px`);document.body.appendChild(c);setTimeout(()=>c.remove(),2700);} }

  function buildQuiz(count=5){
    const n=Math.max(1,Math.min(Number(count)||5,10));
    activeQuiz={questions:shuffle(QUIZ_BANK).slice(0,n),answers:{},createdAt:Date.now()}; saveState();
    return `Baik! Berikut ialah ${n} soalan kuiz.\n\n${activeQuiz.questions.map((x,i)=>`${i+1}. ${x.q}\nA. ${x.options[0]}\nB. ${x.options[1]}\nC. ${x.options[2]}\nD. ${x.options[3]}`).join('\n\n')}\n\nJawab sekali gus seperti 1B, 2A, 3C atau jawab satu demi satu seperti 1B.`;
  }

  function parseAnswers(text=''){
    const map=new Map();
    for(const m of text.toUpperCase().matchAll(/(?:^|[\s,;])([1-9]\d*)\s*[-:.]?\s*([ABCD])(?=$|[\s,;])/g)) map.set(Number(m[1]),m[2]);
    if(!map.size && /^[ABCD]$/i.test(text.trim()) && activeQuiz){ const next=activeQuiz.questions.findIndex((_,i)=>!activeQuiz.answers?.[i+1])+1; if(next>0) map.set(next,text.trim().toUpperCase()); }
    return map.size?map:null;
  }

  function markQuiz(submitted){
    if(!activeQuiz) return 'Belum ada kuiz aktif. Taip “Bina kuiz 5 soalan” dahulu.';
    activeQuiz.answers ||= {};
    submitted.forEach((v,k)=>{if(k>=1&&k<=activeQuiz.questions.length)activeQuiz.answers[k]=v;}); saveState();
    const answered=Object.keys(activeQuiz.answers).length, total=activeQuiz.questions.length;
    if(answered<total){ const remaining=[]; for(let i=1;i<=total;i++) if(!activeQuiz.answers[i]) remaining.push(i); return `Jawapan diterima: ${answered}/${total}. Sila jawab soalan ${remaining.join(', ')}. Anda boleh hantar seperti ${remaining[0]}B.`; }
    let score=0; const wrongTopics=[];
    const details=activeQuiz.questions.map((x,i)=>{const no=i+1,s=activeQuiz.answers[no],ok=s===x.answer;if(ok)score++;else wrongTopics.push(x.topic);return `${ok?'✅':'❌'} ${no}. ${s} ${ok?'— Betul':'— Jawapan betul: '+x.answer}\n${x.explain}`;});
    const pct=Math.round(score/total*100); const verdict=pct===100?'Cemerlang! Semua jawapan tepat.':pct>=80?'Sangat baik! Hanya sedikit pengukuhan diperlukan.':pct>=60?'Baik, tetapi beberapa konsep perlu diulang kaji.':'Mari ulang kaji dahulu sebelum mencuba lagi.';
    const recommendation=wrongTopics.length?`\n\nCadangan ulang kaji: ${[...new Set(wrongTopics)].join(', ')}.`:'';
    if(pct===100){celebrate();animateMascot('celebrate');}
    return `Keputusan kuiz: ${score}/${total} (${pct}%)\n${verdict}\n\n${details.join('\n\n')}${recommendation}\n\nTaip “Bina kuiz baharu” untuk set lain.`;
  }

  function localAnswer(message=''){
    const q=normalize(message), submitted=parseAnswers(message);
    if(submitted) return markQuiz(submitted);
    if(/bina kuiz baharu|kuiz baru/.test(q)) return buildQuiz(5);
    const qm=q.match(/(?:bina|buat|hasilkan|beri)?\s*(?:kuiz|soalan)(?:\s*sebanyak)?\s*(\d+)?/); if(qm) return buildQuiz(qm[1]||5);
    if(q.includes('semak jawapan')) return activeQuiz?'Hantar jawapan anda seperti 1B, 2A, 3C. Saya akan menyemaknya serta-merta.':'Belum ada kuiz aktif. Taip “Bina kuiz 5 soalan” dahulu.';
    if(q.includes('kbat')) return 'Soalan KBAT: Mengapakah rundingan dan tinjauan pandangan rakyat penting sebelum Malaysia dibentuk?\n\nPanduan: kaitkan jawapan dengan perlindungan hak wilayah, persetujuan rakyat dan kestabilan negara.';
    let best=null,score=0; for(const item of KNOWLEDGE){let s=0;for(const k of item.k)if(q.includes(normalize(k)))s+=k.split(' ').length+1;if(s>score){best=item;score=s;}}
    return best?best.a:'Saya belum dapat mengenal pasti fokus soalan itu. Cuba nyatakan kata kunci seperti sebab, langkah, tokoh, Suruhanjaya Cobbold, referendum, JAK, MA63, cabaran atau nilai. Anda juga boleh meminta saya membina kuiz.';
  }

  async function ask(question){
    const clean=question.trim(); if(!clean)return;
    addMessage('user',clean); input.value=''; input.style.height='auto'; setBusy(true); animateMascot('think'); const pending=addMessage('assistant','',{loading:true});
    try{
      const forceLocal = parseAnswers(clean) || /kuiz|semak jawapan|kbat/i.test(clean);
      if(forceLocal){ const reply=localAnswer(clean); pending.remove(); addMessage('assistant',reply,{meta:'H-Verso • Mod pembelajaran'}); setModeBadge('local'); history.push({role:'user',content:clean},{role:'assistant',content:reply}); saveState(); animateMascot('talk'); return; }
      const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:clean,history:history.slice(-10)})});
      const data=await response.json().catch(()=>({})); if(!response.ok||!data.reply) throw new Error(data.error||'API unavailable');
      pending.remove(); addMessage('assistant',data.reply,{meta:'H-Verso • AI'}); setModeBadge('ai'); history.push({role:'user',content:clean},{role:'assistant',content:data.reply}); history=history.slice(-12); saveState(); animateMascot('talk');
    }catch(err){ const reply=localAnswer(clean); pending.remove(); addMessage('assistant',reply,{meta:'H-Verso • Mod stabil'}); setModeBadge('local'); history.push({role:'user',content:clean},{role:'assistant',content:reply}); history=history.slice(-12); saveState(); animateMascot('talk'); console.warn(err); }
    finally{setBusy(false);input.focus();}
  }

  loadState();
  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
  input.addEventListener('input',()=>{input.style.height='auto';input.style.height=`${Math.min(input.scrollHeight,130)}px`;document.getElementById('char-count')?.replaceChildren(document.createTextNode(`${input.value.length}/600`));});
  document.querySelectorAll('[data-ai-prompt],#quick-prompts button').forEach(btn=>btn.addEventListener('click',()=>ask(btn.dataset.aiPrompt||btn.textContent.trim())));
  document.querySelectorAll('[data-ai-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.aiMode;document.querySelectorAll('[data-ai-mode]').forEach(x=>x.classList.toggle('active',x===btn));input.placeholder=mode==='quiz'?'Minta kuiz atau hantar jawapan...':mode==='revision'?'Apakah bahagian yang ingin diulang kaji?':'Tanya H-Verso tentang Pembentukan Malaysia...';saveState();animateMascot('talk');}));
  document.getElementById('clear-chat')?.addEventListener('click',()=>{history=[];activeQuiz=null;localStorage.removeItem(STORAGE_KEY);messagesEl.innerHTML=`<div class="message assistant message-enter"><img src="${avatar}" alt="H-Verso"><div><span class="message-meta">H-Verso • Sedia membantu</span><p>Perbualan baharu dimulakan. Pilih mod Belajar, Kuiz atau Ulang Kaji.</p></div></div>`;setModeBadge('local');input.focus();animateMascot('talk');});
})();
