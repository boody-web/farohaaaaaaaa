
  // ---------- floating hearts background ----------
  const field = document.getElementById('heart-field');
  const HEART_PATH = 'M16 28s-11-7.1-11-15.1C5 8.6 8.1 5.5 12 5.5c2.1 0 4 1 5 2.6 1-1.6 2.9-2.6 5-2.6 3.9 0 7 3.1 7 7.4C27 20.9 16 28 16 28z';
  const N = window.innerWidth < 600 ? 14 : 22;
  for(let i=0;i<N;i++){
    const h = document.createElement('div');
    h.className = 'heart';
    const size = 14 + Math.random()*26;
    h.style.left = Math.random()*100 + 'vw';
    h.style.width = size+'px';
    h.style.height = size+'px';
    const dur = 9 + Math.random()*10;
    h.style.animationDuration = dur+'s';
    h.style.animationDelay = (-Math.random()*dur)+'s';
    h.innerHTML = `<svg viewBox="0 0 32 32"><path fill="#ffffff" fill-opacity="${0.35+Math.random()*0.35}" d="${HEART_PATH}"/></svg>`;
    field.appendChild(h);
  }

  // ---------- envelope open ----------
  const wrap = document.getElementById('envelope-wrap');
  const hero = document.getElementById('hero');
  const feedWrap = document.getElementById('feed-wrap');

  wrap.addEventListener('click', () => {
    if(wrap.classList.contains('opening')) return;
    wrap.classList.add('opening');
    setTimeout(()=> wrap.classList.add('launch'), 500);
    setTimeout(()=>{
      hero.classList.add('hidden');
      feedWrap.classList.add('visible');
      buildProgress();
      observeSlides();
      cycleCaptions();
    }, 950);
  });

  // ---------- progress dots ----------
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressEl = document.getElementById('progress');
  function buildProgress(){
    progressEl.innerHTML = '';
    slides.forEach((_,i)=>{
      const dot = document.createElement('i');
      if(i===0) dot.classList.add('active');
      progressEl.appendChild(dot);
    });
    const hint = document.getElementById('swipe-hint');
    const feedEl = document.getElementById('feed');
    let dismissed = false;
    feedEl.addEventListener('scroll', ()=>{
      if(!dismissed){ dismissed = true; hint.style.transition = 'opacity 0.6s ease'; hint.style.opacity = '0'; }
    }, { passive:true });
  }

  // ---------- in-view state for the "side view" tilt ----------
  function observeSlides(){
    const dots = () => Array.from(progressEl.children);
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting && e.intersectionRatio > 0.6){
          e.target.classList.add('in-view');
          const idx = slides.indexOf(e.target);
          const d = dots();
          d.forEach(x=>x.classList.remove('active'));
          if(d[idx]) d[idx].classList.add('active');
        } else {
          e.target.classList.remove('in-view');
        }
      });
    }, { root: document.getElementById('feed'), threshold: [0,0.6,1] });
    slides.forEach(s=> io.observe(s));
  }

  // ---------- romantic captions that "vibrate" between phrases ----------
  const phraseSets = [
    ["you had me at hello", "still my favorite hello", "the beginning of everything"],
    ["this smile undoes me", "keep smiling like that", "trouble, in the best way"],
    ["home looks like you", "my favorite view", "i could look all day"],
    ["yours, completely", "written all over my face", "no filter needed"],
    ["replay this one forever", "my heart skips right here", "watch this part again"],
    ["last one, not really", "to be continued...", "there's always more of you"]
  ];

  function cycleCaptions(){
    document.querySelectorAll('.caption').forEach((el, i)=>{
      const phrases = phraseSets[i] || ["for you"];
      let n = 0;
      el.textContent = phrases[0];
      setInterval(()=>{
        n = (n+1) % phrases.length;
        el.textContent = phrases[n];
        el.classList.remove('shift');
        void el.offsetWidth; // restart animation
        el.classList.add('shift');
      }, 2600 + i*300);
    });
  }
