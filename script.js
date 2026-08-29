const CONFIG = {
  name: "My Doctor wife M. Dharshini, MBBS.,",
  birthdayDate: "2026-08-30T10:00:00",

  birthdayWish: `En chellam pondatii Dharshini,

🫶 Un smile eppovume ippadiye irukkanum, adha paakumbodhu en manasukkum santhosham varudhu. 🥹
Unakku wish pannuradhu ennaku oru routine illa, ovvoru naalum unakkaga oru special feeling dhaan. ❤️

Happy Birthday diii en thangameee ! 🎂`,

  memories: [
    { title: "First Meet 💘", text: "25/05/2023 - Unna first time paartha naal en life-e maariduchu.", img: "photo1.jpg" },
    { title: "Love Anniversary 💕", text: "16/03/2023 - Namma kadhai start aana azhagana naal.", img: "photo2.jpg" },
    { title: "First Outing 🫶", text: "20/10/2024 - Un kooda velila ponna andha special naal.", img: "photo3.jpg" },
    { title: "Night Meet 🌙", text: "Un kooda irukkura sila nimishangal kooda precious.", img: "photo4.jpg" },
    { title: "Hostel & Home 🏠", text: "29/05/2025 - Namma love-a veetla sonna dhairiyamana naal.", img: "photo5.jpg" },
    { title: "29 Days of Love ❤️✨", text: "29 days, 29 wishes, but feelings mattum innum tired aagala.", img: "photo6.jpg" },
    { title: "First kiss💕", text: "Nium nanum first time outing pona appo ni kututha first kiss always special thangoo.", img: "photo1.jpg" },
    { title: "First Movie 🎬❤️", text: "26 July 2026 - Thalapathy Vijay movie Jana Nayagan - namma first movie together!", img: "photo2.jpg" },
    { title: "Next Best Day 💍", text: "07/09/2026 - Antha day ku than nan wait pannitu iruken thangoo.", img: "photo3.jpg" },
  ],

  question: "Will you create many more memories with me? Life full-a en kooda varuviya? ❤️",

  quiz: [
    { q: "1. நாம் first time பார்த்த நாள் எது?", options: ["25/05/2023","16/03/2023","29/08/2023","30/11/2023"], correct: 0 },
    { q: "2. நம்ம Love Anniversary எப்போது?", options: ["25 May","16 March","20 October","29 May"], correct: 1 },
    { q: "3. உன்னோட birthday date என்ன?", options: ["30 November","29 August","16 March","25 May"], correct: 1 },
    { q: "4. என்னோட birthday date என்ன?", options: ["29 August","20 October","30 November","26 March"], correct: 1 },
    { q: "5. நாம first time outing போன date எது?", options: ["20/10/2024","30/11/2024","26/03/2025","29/05/2025"], correct: 0 },
    { q: "6. நாம first time night meet பண்ணினது எப்போது?", options: ["20/10/2024","30/11/2024","25/05/2023","26/03/2025"], correct: 0 },
    { q: "7. நீ first time hostel போன date எது?", options: ["29/05/2025","26/03/2025","30/11/2024","16/03/2025"], correct: 0 },
    { q: "8. நீ first time உங்க வீட்டுல love-ஐ தெரிவிச்ச date?", options: ["25/05/2023","20/10/2024","29/05/2025","26/03/2025"], correct: 2 },
    { q: "9. Ni yenakku kututha first kiss date ?", options: ["20/10/2024","25/08/2026","22/03/2025","14/02/2025"], correct: 0 },
    { q: "10. Nampa first time onna pakka pona movie name ?", options: ["Amaran","Joe","Jana nayagan","Love with Love"], correct: 2 },
    { q: "11. நம்ம relationship-ல special?", options: ["First meet ❤️","Anniversary 💕","First outing 🫶","Night meet 🌙"], correct: 0 },
    { q: "12. Last question… story details-a nyabagam irukka? 😏❤️", options: ["Ellame irukku","Mostly irukku","Konjam maranthen 😂","Nee solli than theriyum 😜"], correct: 0 },
  ],

  quizResult: `Ayyo en chellam! 🥹\n\n12/12! Nee ellathayum nyabagam vechiruka. Idhu than un love. Ovvoru date-um namma heart-la permanent-a irukku.\n\nMy Doctor Wife ku oru periya kiss 😘\n\nI Love You So Much Dharshini ❤️`,

  loveLetter: `En Uyire clm pondati, My Doctor Wife Dharshini,

Un smile eppovume ippadiye irukkanum; adha paakumbodhu en manasukkum santhosham varudhu.

Unakku wish pannuradhu oru routine illa… ovvoru naalum unakkaga oru special feeling. Nee happy-ah irundha podhum, adhuve enakku oru periya happiness.

Sila per namma life-la vandha piragu, life-oda meaning-e maaridum… nee appadi oruthar.

Doctor aaga pora en thangam, un dreams ellam fulfill aaganum. Un kooda irukkura 07/09/2026 day ku naan romba wait pannuren.

29 days wishes mudinjiduchu but journey will always stay as beautiful memory.

Happy Birthday di en Doctor pondati! MBBS mudichu nee periya doctor aaganum, ana enaku eppovume en chellam than.

I Love You Forever da thangam ❤️

- Un Manikandan 🫶`
};

// ENGINE - DO NOT EDIT
let screens=["screen-countdown","screen-wish","screen-garden","screen-question","screen-quiz","screen-letter"],quizIndex=0,score=0;
function updateDots(i){document.querySelectorAll('.dot').forEach((d,idx)=>d.classList.toggle('active',idx===i))}
function showScreen(id){const n=document.getElementById(id),c=document.querySelector('.screen.active');if(c){gsap.to(c,{opacity:0,y:-30,duration:.5,onComplete:()=>{c.classList.remove('active');n.classList.add('active');gsap.fromTo(n,{opacity:0,y:30},{opacity:1,y:0,duration:.6})}})}else n.classList.add('active');updateDots(screens.indexOf(id));if(id==='screen-garden')gsap.utils.toArray('.memory-card').forEach((x,i)=>gsap.to(x,{y:0,opacity:1,duration:.6,delay:i*.12,ease:"back.out(1.7)"}))}
function initCountdown(){let t=new Date(CONFIG.birthdayDate).getTime();let tick=()=>{let d=t-Date.now();if(d<=0){showScreen('screen-wish');return}document.getElementById('cd-days').textContent=String(Math.floor(d/86400000)).padStart(2,'0');document.getElementById('cd-hours').textContent=String(Math.floor(d%86400000/3600000)).padStart(2,'0');document.getElementById('cd-mins').textContent=String(Math.floor(d%3600000/60000)).padStart(2,'0');document.getElementById('cd-secs').textContent=String(Math.floor(d%60000/1000)).padStart(2,'0')};tick();setInterval(tick,1000)}
document.getElementById('birthdayTitle').innerHTML=`Happy Birthday ${CONFIG.name} ❤️`;
document.getElementById('birthdayWishText').textContent=CONFIG.birthdayWish;
document.getElementById('questionText').textContent=CONFIG.question;
// PHOTO SUPPORT GARDEN
document.getElementById('gardenGrid').innerHTML=CONFIG.memories.map(m=>`
  <div class="glass-card memory-card">
    ${m.img ? `<img src="${m.img}" loading="lazy" onerror="this.style.display='none'">` : ''}
    <div class="memory-content"><h3>${m.title}</h3><p>${m.text}</p></div>
  </div>`).join('');
function loadQuiz(){if(quizIndex>=CONFIG.quiz.length){document.querySelector('.quiz-card').classList.add('hidden');document.getElementById('quizResultText').textContent=CONFIG.quizResult;document.getElementById('quizResult').classList.remove('hidden');launchConfetti();gsap.fromTo('#quizResult',{scale:.8,opacity:0},{scale:1,opacity:1,duration:.6});return}let q=CONFIG.quiz[quizIndex];document.getElementById('quizQuestion').textContent=q.q;document.getElementById('quizOptions').innerHTML=q.options.map((o,i)=>`<button class="quiz-opt" data-i="${i}">💗 ${o}</button>`).join('');document.getElementById('quizProgressBar').style.width=`${quizIndex/CONFIG.quiz.length*100}%`;document.getElementById('quizCount').textContent=`${quizIndex+1} / ${CONFIG.quiz.length}`;document.querySelectorAll('.quiz-opt').forEach(b=>b.addEventListener('click',()=>{if(+b.dataset.i===q.correct)score++;quizIndex++;gsap.to('.quiz-card',{x:-40,opacity:0,duration:.3,onComplete:()=>{gsap.set('.quiz-card',{x:40});loadQuiz();gsap.to('.quiz-card',{x:0,opacity:1,duration:.3})}})}))}
function typeWriter(t,e,s=22){e.textContent='';let i=0;let timer=setInterval(()=>{e.textContent+=t.charAt(i);i++;if(i>=t.length){clearInterval(timer);launchConfetti()}},s)}
function createStars(){let c=document.getElementById('stars');for(let i=0;i<80;i++){let s=document.createElement('div');s.className='star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';c.appendChild(s)}}
function createHearts(){setInterval(()=>{let h=document.createElement('div');h.className='heart';h.textContent=['💖','💗','💓','💞'][Math.floor(Math.random()*4)];h.style.left=Math.random()*100+'%';h.style.fontSize=12+Math.random()*18+'px';h.style.animationDuration=6+Math.random()*6+'s';document.getElementById('hearts-container').appendChild(h);setTimeout(()=>h.remove(),10000)},400)}
function createPetals(){setInterval(()=>{let p=document.createElement('div');p.className='petal';p.textContent='🌸';p.style.left=Math.random()*100+'%';p.style.animationDuration=8+Math.random()*8+'s';document.getElementById('petals-container').appendChild(p);setTimeout(()=>p.remove(),15000)},800)}
function launchConfetti(){let c=document.getElementById('confetti');for(let i=0;i<40;i++){let e=document.createElement('div');e.className='confetti-heart';e.textContent='❤️';e.style.left=Math.random()*100+'%';e.style.top='-20px';e.style.fontSize=14+Math.random()*18+'px';c.appendChild(e);setTimeout(()=>e.remove(),2000)}}
document.getElementById('skipCountdown').onclick=()=>showScreen('screen-wish');
document.getElementById('toGardenBtn').onclick=()=>showScreen('screen-garden');
document.getElementById('toQuestionBtn').onclick=()=>showScreen('screen-question');
document.getElementById('yesBtn').onclick=()=>{launchConfetti();showScreen('screen-quiz');loadQuiz()};
document.getElementById('noBtn').onmouseenter=e=>e.target.style.transform=`translate(${Math.random()*120-60}px,${Math.random()*80-40}px)`;
document.getElementById('noBtn').onclick=()=>{showScreen('screen-quiz');loadQuiz()};
document.getElementById('toLetterBtn').onclick=()=>showScreen('screen-letter');
document.getElementById('envelopeWrapper').onclick=()=>{document.getElementById('envelope').classList.add('open');setTimeout(()=>{document.getElementById('openedLetter').classList.remove('hidden');gsap.fromTo('#openedLetter',{y:50,opacity:0},{y:0,opacity:1,duration:.7});typeWriter(CONFIG.loveLetter,document.getElementById('typedLetter'))},900)};
document.getElementById('replayBtn').onclick=()=>location.reload();
let playing=false;document.getElementById('musicBtn').onclick=()=>{let a=document.getElementById('bgMusic');if(!playing){a.play();document.getElementById('musicBtn').textContent='⏸ Pause';playing=true}else{a.pause();document.getElementById('musicBtn').textContent='♫ Play Music';playing=false}};
createStars();createHearts();createPetals();initCountdown();