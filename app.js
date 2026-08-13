"use strict";

document.addEventListener("DOMContentLoaded", () => {
  loadProgress();
  loadTopicProgress();

  initialiseTemporaryButtons();
  initialiseLearningLevels();
  initialiseLessonButtons();

  initialiseLessonModes();
  initialiseLessonLevels();
  initialiseGlossary();

  initialiseLessonOneQuickCheck();
  initialiseLessonOneCompletion();
  initialiseLessonOneTemporaryFeatures();

  initialiseLessonTwoQuickCheck();
  initialiseLessonTwoCompletion();
  initialiseLessonTwoTemporaryFeatures();

  initialiseMadaniExperience();
  initialiseRevealAnimations();
  initialiseMobileSidebar();
});

/* =====================================================
   GLOBAL PROGRESS
===================================================== */

function getCompletedLessonCount() {
  let completedLessons = 0;

  for (let lessonNumber = 1; lessonNumber <= 6; lessonNumber += 1) {
    const lessonStatus = localStorage.getItem(
      `historyverseLesson${lessonNumber}`
    );

    if (lessonStatus === "completed") {
      completedLessons += 1;
    }
  }

  return completedLessons;
}

function calculateOverallProgress() {
  const completedLessons = getCompletedLessonCount();

  return Math.round((completedLessons / 6) * 100);
}

function saveOverallProgress() {
  const progress = calculateOverallProgress();

  localStorage.setItem(
    "historyverseProgress",
    String(progress)
  );

  return progress;
}

function loadProgress() {
  const progress = saveOverallProgress();

  const progressText =
    document.getElementById("progress-text");

  const progressFill =
    document.getElementById("progress-fill");

  if (progressText) {
    progressText.textContent = `${progress}%`;
  }

  if (progressFill) {
    window.setTimeout(() => {
      progressFill.style.width = `${progress}%`;
    }, 300);
  }
}

function loadTopicProgress() {
  const progress = saveOverallProgress();

  const topicProgressText =
    document.getElementById("topic-progress-text");

  const topicProgressFill =
    document.getElementById("topic-progress-fill");

  if (topicProgressText) {
    topicProgressText.textContent = `${progress}%`;
  }

  if (topicProgressFill) {
    window.setTimeout(() => {
      topicProgressFill.style.width = `${progress}%`;
    }, 300);
  }

  updateLessonCount();
}

function updateLessonCount() {
  const completedLessons = getCompletedLessonCount();

  const lessonCount =
    document.querySelector(".lesson-count");

  if (lessonCount) {
    lessonCount.textContent =
      `${completedLessons} daripada 6 selesai`;
  }
}

/* =====================================================
   HOMEPAGE AND GENERAL BUTTONS
===================================================== */

function initialiseTemporaryButtons() {
  const buttons = document.querySelectorAll(".icon-button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      openHistoryVerseSearch();
    });
  });
}

function initialiseLessonButtons() {
  const temporaryLessons =
    document.querySelectorAll(".temporary-lesson");

  temporaryLessons.forEach((button) => {
    button.addEventListener("click", () => {
      alert(
        "Halaman subtopik ini akan dibangunkan dalam langkah seterusnya."
      );
    });
  });
}

/* =====================================================
   BELAJAR PAGE — RINGKAS / TERPERINCI
===================================================== */

function initialiseLearningLevels() {
  const levelButtons =
    document.querySelectorAll(".level-button");

  const ringkasContents =
    document.querySelectorAll(".ringkas-content");

  const terperinciContents =
    document.querySelectorAll(".terperinci-content");

  if (levelButtons.length === 0) {
    return;
  }

  const savedLevel =
    localStorage.getItem("historyverseLearningLevel") ||
    "ringkas";

  applyLearningLevel(
    savedLevel,
    levelButtons,
    ringkasContents,
    terperinciContents
  );

  levelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLevel =
        button.dataset.level || "ringkas";

      applyLearningLevel(
        selectedLevel,
        levelButtons,
        ringkasContents,
        terperinciContents
      );

      localStorage.setItem(
        "historyverseLearningLevel",
        selectedLevel
      );
    });
  });
}

function applyLearningLevel(
  selectedLevel,
  buttons,
  ringkasContents,
  terperinciContents
) {
  buttons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.level === selectedLevel
    );
  });

  if (selectedLevel === "terperinci") {
    ringkasContents.forEach((content) => {
      content.classList.add("hidden");
    });

    terperinciContents.forEach((content) => {
      content.classList.remove("hidden");
    });
  } else {
    ringkasContents.forEach((content) => {
      content.classList.remove("hidden");
    });

    terperinciContents.forEach((content) => {
      content.classList.add("hidden");
    });
  }
}

/* =====================================================
   INDIVIDUAL LESSON — BACA / DENGAR / LIHAT
===================================================== */

function initialiseLessonModes() {
  const modeButtons =
    document.querySelectorAll(".mode-button");

  const modeContents =
    document.querySelectorAll(".mode-content");

  if (
    modeButtons.length === 0 ||
    modeContents.length === 0
  ) {
    return;
  }

  const savedMode =
    localStorage.getItem("historyverseLearningMode") ||
    "baca";

  applyLessonMode(
    savedMode,
    modeButtons,
    modeContents
  );

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedMode =
        button.dataset.mode || "baca";

      applyLessonMode(
        selectedMode,
        modeButtons,
        modeContents
      );

      localStorage.setItem(
        "historyverseLearningMode",
        selectedMode
      );
    });
  });
}

function applyLessonMode(
  selectedMode,
  buttons,
  contents
) {
  buttons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.mode === selectedMode
    );
  });

  contents.forEach((content) => {
    const contentMode =
      content.dataset.contentMode;

    content.classList.toggle(
      "hidden",
      contentMode !== selectedMode
    );
  });
}

/* =====================================================
   INDIVIDUAL LESSON — RINGKAS / TERPERINCI
===================================================== */

function initialiseLessonLevels() {
  const levelButtons =
    document.querySelectorAll(
      ".lesson-level-button"
    );

  const ringkasContents =
    document.querySelectorAll(
      ".ringkas-lesson-content"
    );

  const terperinciContents =
    document.querySelectorAll(
      ".terperinci-lesson-content"
    );

  if (levelButtons.length === 0) {
    return;
  }

  const savedLevel =
    localStorage.getItem(
      "historyverseLessonLevel"
    ) || "ringkas";

  applyLessonLevel(
    savedLevel,
    levelButtons,
    ringkasContents,
    terperinciContents
  );

  levelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLevel =
        button.dataset.lessonLevel ||
        "ringkas";

      applyLessonLevel(
        selectedLevel,
        levelButtons,
        ringkasContents,
        terperinciContents
      );

      localStorage.setItem(
        "historyverseLessonLevel",
        selectedLevel
      );
    });
  });
}

function applyLessonLevel(
  selectedLevel,
  buttons,
  ringkasContents,
  terperinciContents
) {
  buttons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.lessonLevel ===
        selectedLevel
    );
  });

  if (selectedLevel === "terperinci") {
    ringkasContents.forEach((content) => {
      content.classList.add("hidden");
    });

    terperinciContents.forEach((content) => {
      content.classList.remove("hidden");
    });
  } else {
    ringkasContents.forEach((content) => {
      content.classList.remove("hidden");
    });

    terperinciContents.forEach((content) => {
      content.classList.add("hidden");
    });
  }
}

/* =====================================================
   KAMUS SEJARAH
===================================================== */

function initialiseGlossary() {
  const glossaryCards =
    document.querySelectorAll(".glossary-card");

  const definitionBox =
    document.getElementById(
      "glossary-definition"
    );

  const definitionTitle =
    document.getElementById(
      "glossary-title"
    );

  const definitionText =
    document.getElementById(
      "glossary-text"
    );

  if (glossaryCards.length === 0) {
    return;
  }

  const glossaryDefinitions = {
    persekutuan:
      "Gabungan beberapa negeri atau wilayah di bawah satu kerajaan pusat.",

    gagasan:
      "Idea atau rancangan utama yang dikemukakan untuk dipertimbangkan.",

    wilayah:
      "Kawasan yang berada di bawah pentadbiran atau pemerintahan tertentu.",

    komunis:
      "Fahaman politik yang pernah menjadi ancaman keselamatan di beberapa wilayah pada ketika itu.",

    keseimbangan:
      "Keadaan komposisi penduduk yang lebih seimbang antara kumpulan masyarakat dalam sesebuah negara.",

    pasaran:
      "Kawasan atau ruang ekonomi tempat barang dan perkhidmatan dijual serta diperdagangkan.",
  };

  glossaryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const term = card.dataset.term;

      if (
        !term ||
        !definitionBox ||
        !definitionTitle ||
        !definitionText
      ) {
        return;
      }

      const titleElement =
        card.querySelector("strong");

      definitionTitle.textContent =
        titleElement?.textContent || term;

      definitionText.textContent =
        glossaryDefinitions[term] ||
        "Definisi tidak ditemui.";

      definitionBox.classList.remove(
        "hidden"
      );

      glossaryCards.forEach((item) => {
        item.classList.remove("active");
      });

      card.classList.add("active");
    });
  });
}

/* =====================================================
   SUBTOPIK 1 — QUICK CHECK
===================================================== */

function initialiseLessonOneQuickCheck() {
  const answerOptions =
    document.querySelectorAll(
      ".answer-option:not(.lesson-two-answer)"
    );

  const feedback =
    document.getElementById(
      "answer-feedback"
    );

  if (answerOptions.length === 0) {
    return;
  }

  answerOptions.forEach((option) => {
    option.addEventListener("click", () => {
      answerOptions.forEach((item) => {
        item.classList.remove(
          "correct",
          "incorrect"
        );
      });

      const correct =
        option.dataset.correct === "true";

      option.classList.add(
        correct ? "correct" : "incorrect"
      );

      if (!feedback) {
        return;
      }

      feedback.classList.remove("hidden");

      if (correct) {
        feedback.innerHTML =
          "<strong>Tepat!</strong> Pada 27 Mei 1961, Tunku Abdul Rahman telah mengemukakan cadangan pembentukan Malaysia.";

        localStorage.setItem(
          "historyverseLesson1QuickCheck",
          "completed"
        );
      } else {
        feedback.innerHTML =
          "<strong>Belum tepat.</strong> Teliti semula tarikh cadangan pembentukan Malaysia dan bezakan dengan tarikh pemasyhuran.";
      }
    });
  });
}

/* =====================================================
   SUBTOPIK 1 — COMPLETION
===================================================== */

function initialiseLessonOneCompletion() {
  const completeButton =
    document.getElementById(
      "complete-lesson-button"
    );

  const progressPercentage =
    document.getElementById(
      "lesson-progress-percentage"
    );

  const progressStatus =
    document.getElementById(
      "lesson-progress-status"
    );

  if (!completeButton) {
    return;
  }

  const completed =
    localStorage.getItem(
      "historyverseLesson1"
    ) === "completed";

  updateLessonCompletionDisplay(
    completeButton,
    progressPercentage,
    progressStatus,
    completed
  );

  completeButton.addEventListener(
    "click",
    () => {
      const quickCheckCompleted =
        localStorage.getItem(
          "historyverseLesson1QuickCheck"
        ) === "completed";

      if (!quickCheckCompleted) {
        alert(
          "Sila jawab soalan Semak Kefahaman dengan betul terlebih dahulu."
        );

        return;
      }

      localStorage.setItem(
        "historyverseLesson1",
        "completed"
      );

      saveOverallProgress();

      updateLessonCompletionDisplay(
        completeButton,
        progressPercentage,
        progressStatus,
        true
      );

      alert(
        "Tahniah! Subtopik Idea Pembentukan Malaysia telah diselesaikan."
      );
    }
  );
}

function initialiseLessonOneTemporaryFeatures() {
  const audioButton =
    document.getElementById(
      "temporary-audio-button"
    );

  const nextLessonButton =
    document.getElementById(
      "next-lesson-button"
    );

  if (audioButton) {
    audioButton.addEventListener(
      "click",
      () => {
        alert(
          "Fail audio akan dimasukkan selepas rakaman penerangan disediakan."
        );
      }
    );
  }

  if (nextLessonButton) {
    nextLessonButton.addEventListener(
      "click",
      () => {
        window.location.href =
          "sebab-pembentukan.html";
      }
    );
  }
}

/* =====================================================
   SUBTOPIK 2 — QUICK CHECK
===================================================== */

function initialiseLessonTwoQuickCheck() {
  const answers =
    document.querySelectorAll(
      ".lesson-two-answer"
    );

  const feedback =
    document.getElementById(
      "lesson-two-feedback"
    );

  if (answers.length === 0) {
    return;
  }

  answers.forEach((answer) => {
    answer.addEventListener("click", () => {
      answers.forEach((item) => {
        item.classList.remove(
          "correct",
          "incorrect"
        );
      });

      const correct =
        answer.dataset.correct === "true";

      answer.classList.add(
        correct ? "correct" : "incorrect"
      );

      if (!feedback) {
        return;
      }

      feedback.classList.remove("hidden");

      if (correct) {
        feedback.innerHTML =
          "<strong>Tepat!</strong> Faktor keselamatan berkaitan dengan usaha membendung ancaman komunis.";

        localStorage.setItem(
          "historyverseLesson2QuickCheck",
          "completed"
        );
      } else {
        feedback.innerHTML =
          "<strong>Belum tepat.</strong> Fikirkan faktor yang berkaitan dengan ancaman komunis dan kestabilan negara.";
      }
    });
  });
}

/* =====================================================
   SUBTOPIK 2 — COMPLETION
===================================================== */

function initialiseLessonTwoCompletion() {
  const completeButton =
    document.getElementById(
      "complete-lesson-two-button"
    );

  const progressPercentage =
    document.getElementById(
      "lesson-two-progress-percentage"
    );

  const progressStatus =
    document.getElementById(
      "lesson-two-progress-status"
    );

  if (!completeButton) {
    return;
  }

  const completed =
    localStorage.getItem(
      "historyverseLesson2"
    ) === "completed";

  updateLessonCompletionDisplay(
    completeButton,
    progressPercentage,
    progressStatus,
    completed
  );

  completeButton.addEventListener(
    "click",
    () => {
      const quickCheckCompleted =
        localStorage.getItem(
          "historyverseLesson2QuickCheck"
        ) === "completed";

      if (!quickCheckCompleted) {
        alert(
          "Sila jawab Semak Kefahaman dengan betul terlebih dahulu."
        );

        return;
      }

      localStorage.setItem(
        "historyverseLesson2",
        "completed"
      );

      saveOverallProgress();

      updateLessonCompletionDisplay(
        completeButton,
        progressPercentage,
        progressStatus,
        true
      );

      alert(
        "Tahniah! Subtopik Sebab Pembentukan Malaysia telah diselesaikan."
      );
    }
  );
}

function initialiseLessonTwoTemporaryFeatures() {
  const nextButton =
    document.getElementById(
      "next-lesson-two-button"
    );

  const audioButtons =
    document.querySelectorAll(
      ".temporary-audio-button"
    );

  audioButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert(
        "Rakaman audio akan dimasukkan dalam pembangunan seterusnya."
      );
    });
  });

  if (nextButton) {
    nextButton.addEventListener(
      "click",
      () => {
        alert(
          "Subtopik 3: Langkah Pembentukan Malaysia akan dibangunkan seterusnya."
        );
      }
    );
  }
}

/* =====================================================
   SHARED COMPLETION DISPLAY
===================================================== */

function updateLessonCompletionDisplay(
  button,
  percentageElement,
  statusElement,
  isCompleted
) {
  if (percentageElement) {
    percentageElement.textContent =
      isCompleted ? "100%" : "0%";
  }

  if (statusElement) {
    statusElement.textContent =
      isCompleted
        ? "Pelajaran selesai"
        : "Belum selesai";
  }

  if (button) {
    button.classList.toggle(
      "completed",
      isCompleted
    );

    button.innerHTML = isCompleted
      ? '<i class="fa-solid fa-circle-check"></i> Pelajaran Selesai'
      : '<i class="fa-solid fa-circle-check"></i> Tandakan Selesai';
  }
}
/* ===== HISTORYVERSE 3.0 PACKAGE 1 ===== */
function initialiseMadaniExperience(){
  const cards=document.querySelectorAll(".madani-value-card");
  const panel=document.getElementById("madani-value-detail");
  const title=document.getElementById("madani-value-title");
  const description=document.getElementById("madani-value-description");
  cards.forEach(card=>card.addEventListener("click",()=>{
    cards.forEach(item=>item.classList.remove("active"));
    card.classList.add("active");
    if(panel&&title&&description){
      title.textContent=card.dataset.value||"Nilai MADANI";
      description.textContent=card.dataset.description||"";
      panel.hidden=false;
    }
  }));
}
function initialiseRevealAnimations(){
  const elements=document.querySelectorAll(".reveal-on-scroll");
  if(!("IntersectionObserver" in window)){elements.forEach(e=>e.classList.add("visible"));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  }),{threshold:.12});
  elements.forEach(e=>observer.observe(e));
}
function initialiseMobileSidebar(){
  const button=document.getElementById("mobile-menu-button");
  const sidebar=document.querySelector(".sidebar");
  if(button&&sidebar)button.addEventListener("click",()=>sidebar.classList.toggle("mobile-open"));
}


/* ===== HISTORYVERSE 3.0 PACKAGE 2 ===== */
function initPackage2Lessons(){
  document.querySelectorAll('[data-mode-chip]').forEach(btn=>btn.addEventListener('click',()=>{
    const root=btn.closest('[data-mode-root]'); if(!root)return;
    root.querySelectorAll('[data-mode-chip]').forEach(x=>x.classList.toggle('active',x===btn));
    root.querySelectorAll('[data-mode-panel]').forEach(p=>p.hidden=p.dataset.modePanel!==btn.dataset.modeChip);
  }));
  document.querySelectorAll('[data-difficulty-chip]').forEach(btn=>btn.addEventListener('click',()=>{
    const root=btn.closest('[data-difficulty-root]'); if(!root)return;
    localStorage.setItem('historyverseLessonLevel',btn.dataset.difficultyChip);
    root.querySelectorAll('[data-difficulty-chip]').forEach(x=>x.classList.toggle('active',x===btn));
    root.querySelectorAll('[data-difficulty-panel]').forEach(p=>p.hidden=p.dataset.difficultyPanel!==btn.dataset.difficultyChip);
  }));
  document.querySelectorAll('.kps-card').forEach(card=>card.addEventListener('click',()=>{
    document.querySelectorAll('.kps-card').forEach(x=>x.classList.remove('active')); card.classList.add('active');
    const out=document.getElementById('kps-output'); if(out){out.hidden=false;out.innerHTML='<strong>'+card.dataset.kpsTitle+'</strong><br>'+card.dataset.kpsText;}
  }));
  document.querySelectorAll('.timeline-node').forEach(node=>node.addEventListener('click',()=>node.classList.toggle('active')));
  document.querySelectorAll('[data-package2-quiz]').forEach(quiz=>{
    quiz.querySelectorAll('.lesson-quiz-option').forEach(opt=>opt.addEventListener('click',()=>{
      quiz.querySelectorAll('.lesson-quiz-option').forEach(x=>x.classList.remove('correct','wrong'));
      const ok=opt.dataset.correct==='true';opt.classList.add(ok?'correct':'wrong');
      const fb=quiz.querySelector('.lesson-feedback');fb.hidden=false;fb.innerHTML=ok?'<strong>Tepat!</strong> '+quiz.dataset.success:'<strong>Belum tepat.</strong> '+quiz.dataset.retry;
      if(ok){localStorage.setItem('historyverseLesson'+quiz.dataset.lesson+'QuickCheck','completed');if(!localStorage.getItem('historyverseLesson'+quiz.dataset.lesson+'QuizReward')){localStorage.setItem('historyverseLesson'+quiz.dataset.lesson+'QuizReward','1');awardXP(20);}}
    }));
  });
  document.querySelectorAll('.future-option').forEach(opt=>opt.addEventListener('click',()=>{
    const box=opt.closest('.future-challenge');box.querySelectorAll('.future-option').forEach(x=>x.classList.remove('correct','wrong'));
    const ok=opt.dataset.correct==='true';opt.classList.add(ok?'correct':'wrong');
    const fb=box.querySelector('.future-feedback');fb.hidden=false;fb.textContent=ok?'Pilihan yang baik. Sejarah digunakan untuk membuat keputusan yang bertanggungjawab.':'Cuba fikirkan penyelesaian yang melindungi fakta, perpaduan dan kesejahteraan masyarakat.';
  }));
  document.querySelectorAll('[data-package2-complete]').forEach(btn=>{
    const n=btn.dataset.package2Complete; const status=document.querySelector('[data-package2-status="'+n+'"]'); const bar=document.querySelector('[data-package2-bar="'+n+'"]');
    const paint=()=>{const done=localStorage.getItem('historyverseLesson'+n)==='completed';btn.classList.toggle('completed',done);btn.innerHTML=done?'<i class="fa-solid fa-circle-check"></i> Pelajaran Selesai':'<i class="fa-solid fa-circle-check"></i> Tandakan Selesai';if(status)status.textContent=done?'100% selesai':'Belum selesai';if(bar)bar.style.width=done?'100%':'0%';};paint();
    btn.addEventListener('click',()=>{if(localStorage.getItem('historyverseLesson'+n+'QuickCheck')!=='completed'){alert('Jawab Semak Kefahaman dengan betul terlebih dahulu.');return;}if(localStorage.getItem('historyverseLesson'+n)!=='completed'){localStorage.setItem('historyverseLesson'+n,'completed');awardXP(40);launchConfetti();}paint();updateDashboard();});
  });
}
function awardXP(points){const xp=Number(localStorage.getItem('historyverseXP')||0)+points;localStorage.setItem('historyverseXP',String(xp));document.querySelectorAll('[data-live-xp]').forEach(e=>e.textContent=xp);}
function launchConfetti(){const colors=['#d8aa3f','#276ea8','#24815f','#7557a7'];for(let i=0;i<42;i++){const c=document.createElement('span');c.style.cssText='position:fixed;z-index:9999;top:-15px;left:'+Math.random()*100+'vw;width:9px;height:15px;background:'+colors[i%colors.length]+';animation:package2Confetti 2.2s linear forwards;';document.body.appendChild(c);setTimeout(()=>c.remove(),2500);}}
const p2style=document.createElement('style');p2style.textContent='@keyframes package2Confetti{to{transform:translateY(110vh) rotate(700deg);opacity:.2}}';document.head.appendChild(p2style);
document.addEventListener('DOMContentLoaded',initPackage2Lessons);


/* =====================================================
   HISTORYVERSE 3.0 PACKAGE 3
===================================================== */
function initPackage3Loader(){
  const loader=document.getElementById('page-loader');
  if(loader) window.addEventListener('load',()=>setTimeout(()=>loader.classList.add('loaded'),420));
}
function initPackage3Particles(){
  const canvas=document.getElementById('history-particles');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');let particles=[];
  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;particles=Array.from({length:Math.min(48,Math.floor(innerWidth/28))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.7+.4,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22}))}
  function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='rgba(39,110,168,.34)';particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});requestAnimationFrame(draw)}
  resize();draw();addEventListener('resize',resize);
}
function initPackage3Cursor(){
  const glow=document.getElementById('cursor-glow');if(!glow)return;
  addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
}
function initPackage3Tilt(){
  document.querySelectorAll('.tilt-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(700px) rotateX(${-y*7}deg) rotateY(${x*8}deg) translateY(-5px)`});
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });
}
function initPackage3MindMap(){
  const nodes=document.querySelectorAll('.mind-node'),title=document.getElementById('mindmap-title'),text=document.getElementById('mindmap-text');
  nodes.forEach(node=>node.addEventListener('click',()=>{nodes.forEach(x=>x.classList.remove('active'));node.classList.add('active');if(title)title.textContent=node.dataset.mindTitle||'Pembentukan Malaysia';if(text)text.textContent=node.dataset.mindText||'';}));
}
function initPackage3Search(){
  const input=document.getElementById('resource-search');if(!input)return;
  input.addEventListener('input',()=>{const q=input.value.trim().toLowerCase();document.querySelectorAll('.resource-card').forEach(card=>card.classList.toggle('filtered-out',q&&!card.dataset.resourceTitle.includes(q)&&!card.textContent.toLowerCase().includes(q)))});
}
function initPackage3GameFilters(){
  document.querySelectorAll('.game-filter').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.game-filter').forEach(x=>x.classList.toggle('active',x===btn));
    const filter=btn.dataset.gameFilter;
    document.querySelectorAll('.game-resource-grid .game-resource').forEach(card=>card.classList.toggle('filtered-out',filter!=='all'&&!card.textContent.includes(filter)));
  }));
}
function initPackage3Magnetic(){
  document.querySelectorAll('.magnetic-link').forEach(link=>{
    link.addEventListener('pointermove',e=>{const r=link.getBoundingClientRect();link.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.07}px,${(e.clientY-r.top-r.height/2)*.09}px)`});
    link.addEventListener('pointerleave',()=>link.style.transform='');
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  initPackage3Loader();initPackage3Particles();initPackage3Cursor();initPackage3Tilt();
  initPackage3MindMap();initPackage3Search();initPackage3GameFilters();initPackage3Magnetic();
});

/* ==========================================================
   HISTORYVERSE PACKAGE 4 INTERACTIONS
========================================================== */
function hv4Confetti(){
 const colors=['#d8aa3f','#276ea8','#7557a7','#24815f','#d06d92'];
 for(let i=0;i<70;i++){const p=document.createElement('i');p.className='hv4-confetti';p.style.left=Math.random()*100+'vw';p.style.background=colors[i%colors.length];p.style.animationDelay=Math.random()*.55+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),2800);}
}
function initMegaGameFilters(){
 document.querySelectorAll('[data-mega-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-mega-filter]').forEach(x=>x.classList.toggle('active',x===btn));
  const f=btn.dataset.megaFilter;
  document.querySelectorAll('.mega-game-card').forEach(card=>card.classList.toggle('game-hidden',f!=='all'&&card.dataset.gameCategory!==f));
 }));
}
function initOrbitMindmaps(){
 const tabs=document.querySelectorAll('[data-map-tab]'),panels=document.querySelectorAll('[data-map-panel]');
 tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('active',x===tab));panels.forEach(p=>p.classList.toggle('active',p.dataset.mapPanel===tab.dataset.mapTab));}));
 const title=document.getElementById('orbit-detail-title'),text=document.getElementById('orbit-detail-text');
 document.querySelectorAll('[data-orbit-title]').forEach(node=>node.addEventListener('click',()=>{
  document.querySelectorAll('[data-orbit-title]').forEach(x=>x.classList.remove('selected'));node.classList.add('selected');
  if(title)title.textContent=node.dataset.orbitTitle;if(text)text.textContent=node.dataset.orbitText;
 }));
}
function initPromptCopy(){
 const hint=document.getElementById('copy-hint');
 document.querySelectorAll('[data-copy-prompt]').forEach(btn=>btn.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(btn.dataset.copyPrompt);if(hint)hint.textContent='Soalan telah disalin. Tampalkan dalam HistoryVerse AI.';}
  catch(e){if(hint)hint.textContent=btn.dataset.copyPrompt;}
 }));
}
function initMusicReward(){
 const btn=document.getElementById('music-confetti');if(btn)btn.addEventListener('click',()=>{hv4Confetti();btn.innerHTML='<i class="fa-solid fa-circle-check"></i> Hebat! Misi Selesai';});
}
document.addEventListener('DOMContentLoaded',()=>{initMegaGameFilters();initOrbitMindmaps();initPromptCopy();initMusicReward();});


/* ==========================================================
   HISTORYVERSE PACKAGE 5 INTERACTIONS
========================================================== */
function initTimelineMindMapV5(){
 const nodes=document.querySelectorAll('[data-tm-title]');
 const title=document.getElementById('tm-detail-title');
 const date=document.getElementById('tm-detail-date');
 const text=document.getElementById('tm-detail-text');
 nodes.forEach(node=>node.addEventListener('click',()=>{
  nodes.forEach(x=>x.classList.remove('selected'));node.classList.add('selected');
  if(title)title.textContent=node.dataset.tmTitle;
  if(date)date.textContent=node.dataset.tmDate;
  if(text)text.textContent=node.dataset.tmText;
 }));
}
function initMiniTimelineV5(){
 const output=document.getElementById('mini-tm-output');
 document.querySelectorAll('[data-mini-tm]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-mini-tm]').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');
  if(output)output.innerHTML='<i class="fa-solid fa-circle-info"></i><span>'+btn.dataset.miniTm+'</span>';
 }));
}
document.addEventListener('DOMContentLoaded',()=>{initTimelineMindMapV5();initMiniTimelineV5();});

/* ==========================================================
   HISTORYVERSE PACKAGE 6 INTERACTIONS
========================================================== */
function hv6Confetti(){
 const colors=['#d8aa3f','#276ea8','#7557a7','#24815f','#d06d92','#ffffff'];
 for(let i=0;i<90;i++){
  const p=document.createElement('span');
  p.className='hv6-confetti';
  p.style.left=Math.random()*100+'vw';
  p.style.background=colors[i%colors.length];
  p.style.animationDelay=Math.random()*.6+'s';
  p.style.transform='rotate('+(Math.random()*180)+'deg)';
  document.body.appendChild(p);
  setTimeout(()=>p.remove(),3200);
 }
}
function initPackage6Assessment(){
 const button=document.getElementById('assessment-complete-button');
 const modal=document.getElementById('completion-modal-v6');
 const close=document.getElementById('close-completion-modal');
 if(button){
  if(localStorage.getItem('hvAssessmentCompleted')==='yes'){
   button.innerHTML='<i class="fa-solid fa-circle-check"></i> Penilaian Telah Diselesaikan';
   button.classList.add('completed');
  }
  button.addEventListener('click',()=>{
   localStorage.setItem('hvAssessmentCompleted','yes');
   button.innerHTML='<i class="fa-solid fa-circle-check"></i> Penilaian Telah Diselesaikan';
   button.classList.add('completed');
   hv6Confetti();
   if(modal){modal.classList.add('show');modal.setAttribute('aria-hidden','false');}
   try{
    const xp=Number(localStorage.getItem('hvXP')||0)+50;
    localStorage.setItem('hvXP',String(xp));
    document.querySelectorAll('[data-live-xp]').forEach(el=>el.textContent=xp);
   }catch(e){}
  });
 }
 if(close&&modal)close.addEventListener('click',()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true');});
 if(modal)modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');}});
}
document.addEventListener('DOMContentLoaded',initPackage6Assessment);

/* HistoryVerse 4.4 — Global H-Verso guide and gentle interaction effects */
(() => {
  if (window.__historyVerse44) return;
  window.__historyVerse44 = true;
  const isInPages = /\/pages\//.test(location.pathname.replace(/\\/g,'/'));
  const prefix = isInPages ? '../' : '';

  const createGuide = () => {
    if (sessionStorage.getItem('hvGuideDismissed') === '1' || document.querySelector('.hv-floating-guide')) return;
    const guide = document.createElement('div');
    guide.className = 'hv-floating-guide';
    guide.innerHTML = `
      <button class="hv-guide-close" type="button" aria-label="Tutup H-Verso">×</button>
      <div class="hv-guide-bubble">Hai! Perlukan bantuan meneroka HistoryVerse?<br><a href="${prefix}pages/historyverse-ai.html">Tanya H-Verso <i class="fa-solid fa-arrow-right"></i></a></div>
      <span class="hv-guide-dot" aria-hidden="true"></span>
      <a href="${prefix}pages/historyverse-ai.html" aria-label="Buka H-Verso AI"><img src="${prefix}assets/branding/h-verso-full.png" alt="H-Verso"></a>`;
    document.body.appendChild(guide);
    guide.querySelector('.hv-guide-close')?.addEventListener('click', () => {
      guide.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(18px)'}],{duration:240,fill:'forwards'}).onfinish=()=>guide.remove();
      sessionStorage.setItem('hvGuideDismissed','1');
    });
  };

  const sparkle = (x,y) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for(let i=0;i<5;i++){
      const s=document.createElement('i'); s.className='hv-sparkle'; s.style.left=`${x}px`; s.style.top=`${y}px`;
      s.style.setProperty('--sx',`${(Math.random()-.5)*70}px`); s.style.setProperty('--sy',`${(Math.random()-.5)*70}px`);
      document.body.appendChild(s); setTimeout(()=>s.remove(),1050);
    }
  };

  document.addEventListener('click', e => {
    const target=e.target.closest('.feature-card,.primary-button,.secondary-button,.module-button,.menu-item,.ai-mode-card');
    if(target) sparkle(e.clientX,e.clientY);
  }, {passive:true});

  window.addEventListener('load',()=>setTimeout(createGuide,900),{once:true});
})();


/* ==========================================================
   HISTORYVERSE 4.5 — SEARCH, DELIGHT & STUDENT-FRIENDLY MOTION
========================================================== */
const HV_SEARCH_ITEMS = [
  {title:'Belajar Tajuk 1',desc:'Mulakan pembelajaran Pembentukan Malaysia.',icon:'fa-book-open',href:'pages/belajar.html',keywords:'belajar tajuk 1 pembentukan malaysia nota'},
  {title:'Nota Pembelajaran',desc:'Baca nota ringkas dan terperinci.',icon:'fa-folder-open',href:'pages/bahan-pembelajaran.html',keywords:'nota bahan pembelajaran sebab langkah tokoh'},
  {title:'Peta Minda',desc:'Lihat fakta dalam bentuk visual.',icon:'fa-diagram-project',href:'pages/peta-minda.html',keywords:'peta minda visual fakta'},
  {title:'Garis Masa',desc:'Susun peristiwa 1961 hingga 1963.',icon:'fa-timeline',href:'pages/garis-masa.html',keywords:'garis masa kronologi 1961 1962 1963'},
  {title:'Lagu Pembelajaran',desc:'Belajar sejarah melalui lagu.',icon:'fa-music',href:'pages/lagu-pembelajaran.html',keywords:'lagu muzik pembentukan malaysia lahirnya'},
  {title:'Komik Pembelajaran',desc:'Baca dan tonton komik sejarah.',icon:'fa-book-open-reader',href:'pages/komik-pembelajaran.html',keywords:'komik video buku digital'},
  {title:'Peta Interaktif',desc:'Teroka lokasi berkaitan Malaysia.',icon:'fa-map-location-dot',href:'pages/peta-interaktif.html',keywords:'peta interaktif negeri sabah sarawak singapura'},
  {title:'Permainan Gamifikasi',desc:'Uji kefahaman melalui permainan.',icon:'fa-gamepad',href:'pages/permainan-gamifikasi.html',keywords:'permainan gamifikasi kuiz'},
  {title:'Muzium Digital',desc:'Jelajah sumber dan artifak sejarah.',icon:'fa-landmark-dome',href:'pages/muzium.html',keywords:'muzium digital artifak sejarah'},
  {title:'HistoryVerse AI',desc:'Tanya H-Verso tentang Tajuk 1.',icon:'fa-robot',href:'pages/historyverse-ai.html',keywords:'ai h-verso tanya soalan kuiz'},
  {title:'Penilaian',desc:'Lengkapkan pentaksiran pembelajaran.',icon:'fa-clipboard-check',href:'pages/penilaian.html',keywords:'penilaian pentaksiran latihan'},
  {title:'Refleksi',desc:'Catat pengalaman pembelajaran.',icon:'fa-pen-to-square',href:'pages/refleksi.html',keywords:'refleksi pengalaman'},
  {title:'Kemajuan',desc:'Semak kemajuan pembelajaran anda.',icon:'fa-chart-line',href:'pages/kemajuan.html',keywords:'kemajuan markah pencapaian'}
];

function hvPagePrefix(){
  return /\/pages\//.test(location.pathname.replace(/\\/g,'/')) ? '../' : '';
}

function openHistoryVerseSearch(){
  let modal=document.getElementById('hv-search-modal');
  if(!modal){
    modal=document.createElement('div');
    modal.id='hv-search-modal';
    modal.className='hv-search-modal';
    modal.setAttribute('aria-hidden','true');
    modal.innerHTML=`
      <div class="hv-search-dialog" role="dialog" aria-modal="true" aria-labelledby="hv-search-title">
        <div class="hv-search-head">
          <div class="hv-search-mascot-wrap">
            <img src="${hvPagePrefix()}assets/branding/h-verso-full.png" alt="H-Verso" class="hv-search-mascot">
            <span class="hv-expression-badge" aria-hidden="true">🔎</span>
          </div>
          <div><p>CARI DALAM HISTORYVERSE</p><h2 id="hv-search-title">Apa yang ingin anda terokai?</h2></div>
          <button class="hv-search-close" type="button" aria-label="Tutup carian"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <label class="hv-search-box">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input id="hv-search-input" type="search" autocomplete="off" placeholder="Contoh: Suruhanjaya Cobbold, kuiz, komik...">
          <kbd>Esc</kbd>
        </label>
        <div class="hv-search-suggestions" id="hv-search-suggestions"></div>
        <div class="hv-search-results" id="hv-search-results"></div>
        <p class="hv-search-help"><i class="fa-solid fa-lightbulb"></i> Gunakan kata kunci ringkas. H-Verso akan membantu anda mencari halaman yang sesuai.</p>
      </div>`;
    document.body.appendChild(modal);
    const input=modal.querySelector('#hv-search-input');
    const render=(query='')=>renderHistoryVerseSearch(query,modal);
    input.addEventListener('input',()=>render(input.value));
    modal.querySelector('.hv-search-close').addEventListener('click',closeHistoryVerseSearch);
    modal.addEventListener('click',e=>{if(e.target===modal)closeHistoryVerseSearch();});
    modal.querySelector('#hv-search-suggestions').innerHTML=['Pembentukan Malaysia','Kuiz','Komik','Lagu','Garis Masa'].map(x=>`<button type="button">${x}</button>`).join('');
    modal.querySelectorAll('.hv-search-suggestions button').forEach(btn=>btn.addEventListener('click',()=>{input.value=btn.textContent;render(input.value);input.focus();}));
    render();
  }
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('hv-modal-open');
  setTimeout(()=>modal.querySelector('#hv-search-input')?.focus(),90);
}

function closeHistoryVerseSearch(){
  const modal=document.getElementById('hv-search-modal');
  if(!modal)return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('hv-modal-open');
}

function renderHistoryVerseSearch(query,modal){
  const normalized=(query||'').trim().toLowerCase();
  const prefix=hvPagePrefix();
  const matches=!normalized?HV_SEARCH_ITEMS.slice(0,8):HV_SEARCH_ITEMS.filter(item=>`${item.title} ${item.desc} ${item.keywords}`.toLowerCase().includes(normalized));
  const output=modal.querySelector('#hv-search-results');
  output.innerHTML=matches.length?matches.map((item,index)=>`
    <a class="hv-search-result" style="--delay:${index*35}ms" href="${prefix}${item.href}">
      <span class="hv-search-result-icon"><i class="fa-solid ${item.icon}"></i></span>
      <span><strong>${item.title}</strong><small>${item.desc}</small></span>
      <i class="fa-solid fa-arrow-right"></i>
    </a>`).join(''):`<div class="hv-search-empty"><img src="${prefix}assets/branding/h-verso-full.png" alt="H-Verso"><strong>Belum jumpa hasil yang sesuai.</strong><span>Cuba kata kunci lain atau tanya H-Verso AI.</span><a href="${prefix}pages/historyverse-ai.html">Tanya H-Verso</a></div>`;
}

document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeHistoryVerseSearch();
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openHistoryVerseSearch();}
});

function showHistoryVerseToast(message){
  let toast=document.getElementById('hv-global-toast');
  if(!toast){
    toast=document.createElement('div');toast.id='hv-global-toast';toast.className='hv-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
    toast.innerHTML=`<img src="${hvPagePrefix()}assets/branding/h-verso-full.png" alt="H-Verso"><span><strong>Pesanan H-Verso</strong><small></small></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector('small').textContent=String(message||'Maklumat belum tersedia.');
  toast.classList.remove('show');void toast.offsetWidth;toast.classList.add('show');
  clearTimeout(window.__hvToastTimer);window.__hvToastTimer=setTimeout(()=>toast.classList.remove('show'),3600);
}
window.alert=showHistoryVerseToast;

function attachGuideMood(){
  const guide=document.querySelector('.hv-floating-guide');
  if(!guide||guide.querySelector('.hv-guide-mood'))return false;
  const moods=[['✨','Sedia meneroka!'],['📚','Mari belajar!'],['🧠','Jom fikir!'],['🏆','Anda boleh!'],['🗺️','Teroka sejarah!']];
  const badge=document.createElement('span');badge.className='hv-guide-mood';guide.appendChild(badge);
  let i=0;const update=()=>{const m=moods[i++%moods.length];badge.textContent=m[0];badge.title=m[1];guide.dataset.mood=m[1];};update();setInterval(update,4200);return true;
}

function initHistoryVerse45Delight(){
  document.documentElement.classList.add('hv45-ready');

  // Smooth page entrance
  document.querySelectorAll('.hero,.featured-module,.feature-card,.learning-card,.resource-card,.museum-card,.game-card,.section-heading').forEach((el,index)=>{
    el.classList.add('hv45-reveal');
    el.style.setProperty('--hv-delay',`${Math.min(index*55,440)}ms`);
  });
  requestAnimationFrame(()=>document.documentElement.classList.add('hv45-visible'));

  // Gentle 3D tilt only for precise pointer devices
  if(matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.feature-card,.learning-card,.resource-card,.featured-module').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        const rx=((e.clientY-r.top)/r.height-.5)*-5;
        const ry=((e.clientX-r.left)/r.width-.5)*7;
        card.style.setProperty('--rx',`${rx}deg`);card.style.setProperty('--ry',`${ry}deg`);
      });
      card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});
    });
  }

  // Random friendly mascot expression badge after the floating guide is mounted
  if(!attachGuideMood()){
    const observer=new MutationObserver(()=>{if(attachGuideMood())observer.disconnect();});
    observer.observe(document.body,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),6000);
  }

  // Animated learning streak pill
  const topbar=document.querySelector('.topbar-actions');
  if(topbar&&!topbar.querySelector('.hv-streak-pill')){
    const streak=Number(localStorage.getItem('hvLearningStreak')||1);
    const pill=document.createElement('div');pill.className='hv-streak-pill';pill.innerHTML=`<i class="fa-solid fa-fire"></i><span><strong>${streak} hari</strong><small>Rentetan belajar</small></span>`;
    topbar.insertBefore(pill,topbar.lastElementChild);
  }
}
window.addEventListener('load',()=>setTimeout(initHistoryVerse45Delight,180),{once:true});

/* =====================================================
   HISTORYVERSE 4.6 — WHOLE-SITE IMMERSIVE UI
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initialiseHV46Experience();
});

function initialiseHV46Experience() {
  const body = document.body;
  if (!body || body.classList.contains("hv46-ready")) return;

  const pageName = location.pathname.split("/").pop().replace(/\.html$/i, "") || "utama";
  body.dataset.hvPage = pageName === "index" ? "utama" : pageName;
  body.classList.add("hv46-ready");

  createHV46ReadingProgress();
  createHV46Atmosphere();
  addHV46PageIdentity(pageName);
  enhanceHV46Sections();
  enhanceHV46Interactions();
  createHV46QuickDock();
  upgradeHV46Guide(pageName);
  initialiseHV46CountUps();
  initialiseHV46ScrollReveals();
  initialiseHV46CelebrationTriggers();
}

function hv46BasePath() {
  return location.pathname.includes("/pages/") ? "../" : "";
}

function createHV46ReadingProgress() {
  const bar = document.createElement("div");
  bar.className = "hv46-reading-progress";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<span></span>";
  document.body.appendChild(bar);
  const fill = bar.firstElementChild;
  const update = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    fill.style.width = `${Math.min(100, (scrollY / max) * 100)}%`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

function createHV46Atmosphere() {
  const layer = document.createElement("div");
  layer.className = "hv46-atmosphere";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = '<i class="hv46-orb"></i><i class="hv46-orb"></i><i class="hv46-orb"></i>';
  document.body.prepend(layer);
}

function hv46PageMeta(page) {
  const meta = {
    utama:["fa-compass","MULA PENGEMBARAAN"],
    belajar:["fa-book-open","MODUL PEMBELAJARAN AKTIF"],
    "bahan-pembelajaran":["fa-folder-open","PUSAT NOTA DIGITAL"],
    "peta-minda":["fa-diagram-project","HUBUNGKAN IDEA SEJARAH"],
    "garis-masa":["fa-timeline","JELAJAH MASA 1961–1963"],
    "lagu-pembelajaran":["fa-music","BELAJAR MELALUI IRAMA"],
    "komik-pembelajaran":["fa-book-open-reader","SEJARAH DALAM CERITA"],
    "peta-interaktif":["fa-map-location-dot","TEROKA WILAYAH MALAYSIA"],
    "permainan-gamifikasi":["fa-gamepad","CABARAN PENGEMBARA SEJARAH"],
    muzium:["fa-landmark-dome","GALERI WARISAN DIGITAL"],
    "historyverse-ai":["fa-robot","H-VERSO SEDIA MEMBANTU"],
    penilaian:["fa-clipboard-check","UJI PENGUASAAN ANDA"],
    refleksi:["fa-pen-to-square","RENUNG DAN HUBUNGKAN"],
    kemajuan:["fa-chart-line","JEJAK KEMAJUAN PEMBELAJARAN"],
    inovasi:["fa-lightbulb","INOVASI PENDIDIKAN MADANI"],
    guru:["fa-chalkboard-user","RUANG SOKONGAN PENDIDIK"],
    sumber:["fa-book-bookmark","SUMBER DAN RUJUKAN"],
    interaktif:["fa-wand-magic-sparkles","PENGALAMAN INTERAKTIF"]
  };
  return meta[page] || ["fa-star","TEROKA HISTORYVERSE"];
}

function addHV46PageIdentity(page) {
  const target = document.querySelector(".topbar > div:first-child");
  if (!target || target.querySelector(".hv46-page-pulse")) return;
  const [icon,label] = hv46PageMeta(page);
  const pill = document.createElement("span");
  pill.className = "hv46-page-pulse";
  pill.innerHTML = `<i class="fa-solid ${icon}"></i>${label}`;
  target.appendChild(pill);
}

function enhanceHV46Sections() {
  const selectors = [
    "main section", ".content-card", ".lesson-card", ".feature-card", ".comic-section",
    ".music-card", ".game-card", ".museum-card", ".map-card", ".timeline-card",
    ".mindmap-card", ".assessment-card", ".reflection-card", ".resource-card",
    ".objective-panel", ".learning-preference", ".topic-banner", ".voiceflow-embed-section"
  ];
  const nodes = [...new Set(selectors.flatMap(s => [...document.querySelectorAll(s)]))];
  nodes.forEach((node, index) => {
    if (node.closest(".sidebar") || node.classList.contains("hv46-quick-dock")) return;
    node.classList.add("hv46-section-reveal");
    node.style.transitionDelay = `${Math.min(index % 7, 5) * 45}ms`;
    if (getComputedStyle(node).position === "static") node.style.position = "relative";
    if (index % 3 === 0 && !node.querySelector(":scope > .hv46-section-marker")) {
      const marker = document.createElement("i");
      marker.className = "hv46-section-marker";
      marker.setAttribute("aria-hidden", "true");
      node.appendChild(marker);
    }
  });
}

function enhanceHV46Interactions() {
  const selector = [
    ".feature-card", ".lesson-card", ".content-card", ".game-card", ".music-card",
    ".museum-card", ".map-card", ".timeline-card", ".mindmap-card", ".assessment-card",
    ".reflection-card", ".resource-card", ".level-button", ".mode-button", ".student-profile"
  ].join(",");
  document.querySelectorAll(selector).forEach(card => {
    card.classList.add("hv46-interactive");
    card.addEventListener("pointermove", event => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--hv-x", `${event.clientX-r.left}px`);
      card.style.setProperty("--hv-y", `${event.clientY-r.top}px`);
    });
  });

  document.querySelectorAll("button,.primary-button,.secondary-button,.action-button,.menu-item").forEach(el => {
    el.addEventListener("click", event => {
      const r = el.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "hv46-ripple";
      const size = Math.max(r.width,r.height);
      Object.assign(ripple.style,{width:`${size}px`,height:`${size}px`,left:`${event.clientX-r.left-size/2}px`,top:`${event.clientY-r.top-size/2}px`});
      el.appendChild(ripple);
      setTimeout(()=>ripple.remove(),700);
    });
  });
}

function createHV46QuickDock() {
  if (document.querySelector(".hv46-quick-dock")) return;
  const base = hv46BasePath();
  const dock = document.createElement("nav");
  dock.className = "hv46-quick-dock";
  dock.setAttribute("aria-label","Pintasan pembelajaran");
  dock.innerHTML = `
    <span class="hv46-dock-label">Pintasan</span>
    <a href="${base}pages/belajar.html" title="Belajar"><i class="fa-solid fa-book-open"></i></a>
    <a href="${base}pages/garis-masa.html" title="Garis Masa"><i class="fa-solid fa-timeline"></i></a>
    <a href="${base}pages/permainan-gamifikasi.html" title="Permainan"><i class="fa-solid fa-gamepad"></i></a>
    <a href="${base}pages/historyverse-ai.html" title="Tanya H-Verso"><i class="fa-solid fa-robot"></i></a>
    <button type="button" title="Kembali ke atas" aria-label="Kembali ke atas"><i class="fa-solid fa-arrow-up"></i></button>`;
  document.body.appendChild(dock);
  dock.querySelector("button").addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
  setTimeout(()=>dock.classList.add("show"),900);
}

function hv46GuideMessage(page) {
  const messages = {
    utama:"Mari pilih satu pengembaraan pembelajaran hari ini!",
    belajar:"Mulakan dengan penerangan ringkas, kemudian cuba versi terperinci.",
    "bahan-pembelajaran":"Pilih nota yang paling sesuai dengan gaya pembelajaran anda.",
    "peta-minda":"Perhatikan hubungan antara idea, sebab, tokoh dan cabaran.",
    "garis-masa":"Ikuti setiap peristiwa mengikut urutan supaya kronologi lebih jelas.",
    "lagu-pembelajaran":"Dengar, ikut lirik dan ulang fakta penting bersama irama.",
    "komik-pembelajaran":"Baca komik dahulu, kemudian tonton versi video untuk pengukuhan.",
    "peta-interaktif":"Klik wilayah pada peta untuk meneroka peranannya.",
    "permainan-gamifikasi":"Cabar diri dan gunakan kesilapan sebagai peluang belajar.",
    muzium:"Teliti setiap bahan sejarah seperti seorang penyiasat muda.",
    "historyverse-ai":"Tanya saya apa-apa soalan tentang Pembentukan Malaysia.",
    penilaian:"Baca soalan dengan teliti sebelum memilih jawapan.",
    refleksi:"Hubungkan fakta sejarah dengan nilai dan kehidupan hari ini.",
    kemajuan:"Sedikit kemajuan setiap hari menghasilkan penguasaan yang besar.",
    inovasi:"Lihat bagaimana teknologi menjadikan sejarah lebih hidup.",
    guru:"Gunakan sumber ini untuk merancang pengalaman PdP yang bermakna."
  };
  return messages[page] || "Saya sedia membantu anda meneroka HistoryVerse.";
}

function upgradeHV46Guide(page) {
  const guide = document.querySelector(".hv-floating-guide");
  if (!guide) return;
  if (!guide.querySelector(".hv46-guide-spark")) guide.insertAdjacentHTML("beforeend",'<i class="hv46-guide-spark" aria-hidden="true"></i>');
  if (!guide.querySelector(".hv46-guide-message")) {
    const message = document.createElement("div");
    message.className = "hv46-guide-message";
    message.innerHTML = `<strong>Tip H-Verso</strong><br>${hv46GuideMessage(page)}`;
    guide.appendChild(message);
  }
  setTimeout(()=>guide.classList.add("hv46-speaking"),1450);
  setTimeout(()=>guide.classList.remove("hv46-speaking"),5200);
  guide.addEventListener("click",()=>{
    guide.classList.remove("hv46-celebrate");
    void guide.offsetWidth;
    guide.classList.add("hv46-celebrate","hv46-speaking");
    hv46BurstAt(guide.getBoundingClientRect().left+35,guide.getBoundingClientRect().top+20,9);
    setTimeout(()=>guide.classList.remove("hv46-speaking"),2600);
  });
}

function initialiseHV46ScrollReveals() {
  const items = document.querySelectorAll(".hv46-section-reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(i=>i.classList.add("hv46-visible")); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("hv46-visible"); observer.unobserve(entry.target); }
  }), { threshold:.08, rootMargin:"0px 0px -35px 0px" });
  items.forEach(i=>observer.observe(i));
}

function initialiseHV46CountUps() {
  const candidates = document.querySelectorAll(".stat-value,.progress-number,.score-number,[data-count]");
  candidates.forEach(el => {
    const match = el.textContent.trim().match(/^(\d+)(%?)$/);
    if (!match) return;
    const target = Number(match[1]);
    if (!target) return;
    el.classList.add("hv46-counting");
    let played = false;
    const run=()=>{if(played)return;played=true;const start=performance.now();const tick=now=>{const p=Math.min(1,(now-start)/750);el.textContent=`${Math.round(target*(1-Math.pow(1-p,3)))}${match[2]}`;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
    if ("IntersectionObserver" in window) new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){run();o.disconnect()}},{threshold:.4}).observe(el); else run();
  });
}

function initialiseHV46CelebrationTriggers() {
  document.querySelectorAll(".complete-button,.mark-complete,.quiz-submit,.submit-button").forEach(button => {
    button.addEventListener("click", event => hv46BurstAt(event.clientX,event.clientY,14));
  });
}

function hv46BurstAt(x,y,count=10) {
  const colors=["#ffd23f","#28c7e8","#ff6f61","#7c65dc","#4fc58b"];
  for(let i=0;i<count;i++){
    const dot=document.createElement("i");
    dot.className="hv46-burst";
    dot.style.left=`${x}px`;dot.style.top=`${y}px`;dot.style.setProperty("--burst",colors[i%colors.length]);
    const angle=(Math.PI*2*i/count)+Math.random()*.35;const d=35+Math.random()*55;
    dot.style.setProperty("--dx",`${Math.cos(angle)*d}px`);dot.style.setProperty("--dy",`${Math.sin(angle)*d}px`);
    document.body.appendChild(dot);setTimeout(()=>dot.remove(),850);
  }
}
