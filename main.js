<!--
Love Page — single-file HTML/CSS/JS (UPDATED)
Added: heart animation, typing message reveal, confetti burst, auto-play and manual trigger, customizable name and message.
Save as `love-page.html` and open in browser. Edit `targetName` and `customMessage` in the script to personalize.
-->

<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Love Page — Siz va Men</title>
  <style>
    :root{
      --bg:#fff;
      --card:#fff;
      --muted:#6b7280;
      --accent:#ef4444; /* red */
      --glass: rgba(255,255,255,0.6);
    }
    [data-theme="dark"]{
      --bg:#0b1020;
      --card:#0f1724;
      --muted:#9ca3af;
      --accent:#fb7185;
      --glass: rgba(255,255,255,0.04);
    }
    *{box-sizing:border-box}
    body{margin:0;font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; background:linear-gradient(180deg,var(--bg), #f8fafc); color:var(--muted); min-height:100vh}
    .container{max-width:980px;margin:28px auto;padding:20px}
    header{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .brand{display:flex;align-items:center;gap:12px}
    .logo{width:56px;height:56px;border-radius:12px;background:linear-gradient(135deg,var(--accent),#f97316);display:flex;align-items:center;justify-content:center;color:white;font-weight:700}
    h1{margin:0;color:var(--card);font-size:20px}
    p.lead{margin:6px 0 0;color:var(--muted)}

    .hero{margin-top:18px;background:var(--card);border-radius:16px;padding:22px;box-shadow:0 6px 20px rgba(2,6,23,0.08);display:grid;grid-template-columns:1fr 320px;gap:18px}
    .hero-left{display:flex;flex-direction:column;gap:12px}
    .names{font-size:26px;color:var(--accent);font-weight:700}
    .note{color:var(--muted)}
    .controls{display:flex;gap:8px;flex-wrap:wrap}
    .btn{background:transparent;border:1px solid rgba(0,0,0,0.06);padding:8px 12px;border-radius:10px;cursor:pointer}
    .btn.primary{background:var(--accent);color:white;border:0}
    .card{background:var(--glass);padding:12px;border-radius:12px}

    .countdown{display:flex;gap:8px;align-items:center;justify-content:space-between}
    .countdown .item{text-align:center}
    .countdown .num{font-size:20px;font-weight:700;color:var(--card)}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .grid img{width:100%;height:90px;object-fit:cover;border-radius:8px;cursor:pointer}

    .letter{margin-top:16px}
    textarea{width:100%;min-height:120px;border-radius:10px;padding:12px;border:1px solid rgba(0,0,0,0.06);resize:vertical}

    footer{margin-top:18px;text-align:center;color:var(--muted)}

    /* modal */
    .modal{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.5);padding:24px}
    .modal.open{display:flex}
    .modal .panel{max-width:860px;width:100%;background:var(--card);padding:18px;border-radius:12px}
    .modal .panel img{width:100%;height:360px;object-fit:cover;border-radius:8px}

    /* Heart animation + reveal */
    .heart-wrap{display:flex;align-items:center;gap:12px}
    .big-heart{width:110px;height:110px;border-radius:50%;position:relative;transform:scale(1);transition:transform .3s}
    .big-heart::before, .big-heart::after{content:'';position:absolute;left:50%;top:20%;width:60px;height:96px;background:var(--accent);border-radius:60px 60px 0 0;transform-origin:center bottom;}
    .big-heart::before{transform:translateX(-50%) rotate(-45deg)}
    .big-heart::after{transform:translateX(-50%) rotate(45deg)}

    /* pulse */
    @keyframes pulseHeart{
      0%{transform:scale(1)}
      50%{transform:scale(1.12)}
      100%{transform:scale(1)}
    }

    .pulse{animation:pulseHeart 900ms ease-in-out infinite}

    /* floating hearts */
    .float-container{position:relative;height:140px}
    .float-heart{position:absolute;width:28px;height:28px;background:var(--accent);clip-path:polygon(50% 0, 85% 20%, 100% 50%, 75% 80%, 50% 100%, 25% 80%, 0 50%, 15% 20%);opacity:0;transform:translateY(0) scale(0.7)}
    @keyframes floatUp{0%{opacity:0;transform:translateY(0) scale(.6)}50%{opacity:1}100%{opacity:0;transform:translateY(-140px) scale(1.1)}}

    /* typing */
    .message-box{background:transparent;border-radius:10px;padding:14px;border:1px dashed rgba(0,0,0,0.06);min-height:80px;color:var(--card);font-weight:600}
    .typed{white-space:pre-wrap;font-size:18px}

    /* confetti */
    .confetti-piece{position:fixed;z-index:9999;width:10px;height:14px;opacity:0;transform:translateY(0) rotate(0)}

    /* responsive */
    @media (max-width:880px){
      .hero{grid-template-columns:1fr;}
      .grid{grid-template-columns:repeat(2,1fr)}
    }
    @media (max-width:480px){
      .grid img{height:80px}
      .logo{width:44px;height:44px}
      h1{font-size:18px}
      .big-heart{width:86px;height:86px}
    }
  </style>
</head>
<body data-theme="light">
  <div class="container">
    <header>
      <div class="brand">
        <div class="logo">❤</div>
        <div>
          <h1>Siz va Men — Love Page</h1>
          <p class="lead">Shaxsiy sahifa — xotiralar, hisoblagich va sevgi xati generatori</p>
        </div>
      </div>
      <div class="controls">
        <button class="btn" id="themeToggle">Dark / Light</button>
        <button class="btn" id="revealBtn">Yurak yubor</button>
        <button class="btn primary" id="copyLink">Havolani nusxalash</button>
      </div>
    </header>

    <section class="hero">
      <div class="hero-left">
        <div class="card">
          <div class="heart-wrap">
            <div class="big-heart" id="bigHeart" title="❤"></div>
            <div>
              <div class="names" id="namesDisplay">Ali ❤️ Dilbar</div>
              <div class="note">Boshlangan sana: <span id="startDate">2024-02-14</span></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 8px 0; color:var(--card)">Maxsus xabaringiz</h3>
          <div class="message-box">
            <div class="typed" id="typedMsg">Bu yerda Ruxshona uchun maxsus gap chiqadi...</div>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <input id="targetNameInput" placeholder="Ism (masalan: Ruxshona)" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(0,0,0,0.06)" />
            <button class="btn primary" id="manualReveal">Ko'rsat</button>
          </div>
        </div>

        <div class="card letter">
          <h3 style="margin:0 0 8px 0; color:var(--card)">Sevgi xati generatori</h3>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input id="loverName" placeholder="Sevgilining ismi (masalan: Dilbar)" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(0,0,0,0.06)" />
            <button class="btn primary" id="genBtn">Xat yoz</button>
          </div>
          <textarea id="letterOut" readonly placeholder="Sevgi xatini shu yerda ko'rasiz..."></textarea>
        </div>

      </div>

      <aside style="display:flex;flex-direction:column;gap:12px">
        <div class="card" style="padding:10px;position:relative">
          <div style="font-weight:700;color:var(--card);margin-bottom:8px">Galereya</div>
          <div class="grid" id="gallery">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" alt="photo1" data-large="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" />
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" alt="photo2" data-large="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" />
            <img src="https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" alt="photo3" data-large="https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" />
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:700;color:var(--card)">Quick notes</div>
              <div style="font-size:13px;color:var(--muted)">Kichik eslatmalar va ligalar</div>
            </div>
            <div style="font-size:12px;color:var(--muted)">❤</div>
          </div>
        </div>

      </aside>
    </section>

    <footer>
      <div>Bu sahifa shaxsiy foydalanish uchun — o'zgartirish mumkin.</div>
      <div style="margin-top:8px"><small>Made with ♥ by you</small></div>
    </footer>
  </div>

  <!-- modal for image -->
  <div class="modal" id="modal">
    <div class="panel">
      <button id="closeModal" style="float:right;background:transparent;border:0;font-size:20px;cursor:pointer">✕</button>
      <img id="modalImg" src="" alt="big" />
    </div>
  </div>

  <script>
    // --- CONFIG: edit these to personalize ---
    const targetName = 'Ruxshona';
    const customMessage = 'Ruxshona, men seni juda yaxshi ko\'raman. Sen mening hayotimning eng go\'zal qismi.';
    // ----------------------------------------

    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    const namesDisplay = document.getElementById('namesDisplay');
    const startDate = document.getElementById('startDate');
    const genBtn = document.getElementById('genBtn');
    const loverName = document.getElementById('loverName');
    const letterOut = document.getElementById('letterOut');
    const gallery = document.getElementById('gallery');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const closeModal = document.getElementById('closeModal');
    const copyLink = document.getElementById('copyLink');
    const revealBtn = document.getElementById('revealBtn');
    const bigHeart = document.getElementById('bigHeart');
    const typedMsg = document.getElementById('typedMsg');
    const manualReveal = document.getElementById('manualReveal');
    const targetNameInput = document.getElementById('targetNameInput');

    // Initialize
    namesDisplay.textContent = 'Siz ❤️ ' + targetName;
    startDate.textContent = (new Date()).toISOString().slice(0,10);
    targetNameInput.value = targetName;

    // Theme toggle
    function toggleTheme(){
      const cur = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      body.setAttribute('data-theme', cur);
      localStorage.setItem('love_theme', cur);
    }
    themeToggle.addEventListener('click', toggleTheme);
    const savedTheme = localStorage.getItem('love_theme');
    if(savedTheme) body.setAttribute('data-theme', savedTheme);

    // Gallery click
    gallery.addEventListener('click', e =>{
      const img = e.target.closest('img');
      if(!img) return;
      modalImg.src = img.dataset.large || img.src;
      modal.classList.add('open');
    });
    closeModal.addEventListener('click', ()=> modal.classList.remove('open'));
    modal.addEventListener('click', e => { if(e.target === modal) modal.classList.remove('open') });

    // Love letters
    const templates = [
      name => `Aziz ${name},\n\nSening bilan har bir kun — uzluksiz bayram. Sen mening eng yaxshi do‘stim, sirlarim va hayotimning eng go‘zal sahifasisan. Seni sevaman.\n\nSening uchun, har doim.`,
      name => `Qalbingdagi mehr bilan, ${name},\n\nBu xat orqali ismimni eslatib qo‘ymoqchi edim: men seni topganim uchun dunyodagi eng baxtliman. Har nafasda seni o‘ylayman.\n\nHar doim senga,`,
      name => `Sevgilim ${name},\n\nSening ko‘zlaringda uyni topdim, tabassumingda er bo‘ldim. Bugun va har doim senga sodiqman.\n\nSevgi bilan,`
    ];

    genBtn.addEventListener('click', ()=>{
      const n = loverName.value.trim() || 'azizim';
      const pick = templates[Math.floor(Math.random()*templates.length)];
      letterOut.value = pick(n);
    });

    // TYPING effect
    function typeText(text, el, speed=50, cb){
      el.textContent = '';
      let i = 0;
      const id = setInterval(()=>{
        el.textContent += text[i] || '';
        i++;
        if(i > text.length){ clearInterval(id); if(cb) cb(); }
      }, speed);
    }

    // floating hearts + pulse + confetti
    function launchHearts(){
      bigHeart.classList.add('pulse');
      const container = document.createElement('div');
      container.className = 'float-container';
      document.querySelector('.hero-left').appendChild(container);
      for(let i=0;i<8;i++){
        const h = document.createElement('div');
        h.className = 'float-heart';
        h.style.left = (10 + i*11) + '%';
        h.style.background = `linear-gradient(45deg, var(--accent), #fb7185)`;
        h.style.animation = `floatUp ${1200 + i*200}ms ease-out forwards`;
        h.style.animationDelay = (i*120) + 'ms';
        container.appendChild(h);
      }
      // confetti
      for(let i=0;i<30;i++){
        const c = document.createElement('div');
        c.className = 'confetti-piece';
        c.style.left = (10 + Math.random()*80) + '%';
        c.style.top = (30 + Math.random()*40) + '%';
        c.style.background = ['#f43f5e','#fb7185','#f97316','#f59e0b','#60a5fa'][Math.floor(Math.random()*5)];
        c.style.opacity = 1;
        c.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
        document.body.appendChild(c);
        // animate
        const dur = 1000 + Math.random()*900;
        c.animate([
          {transform: `translateY(0) rotate(0deg)`, opacity:1},
          {transform: `translateY(${200 + Math.random()*200}px) rotate(${360 + Math.random()*360}deg)`, opacity:0}
        ],{duration: dur, easing: 'cubic-bezier(.2,.7,.2,1)'});
        setTimeout(()=> c.remove(), dur+50);
      }
      // remove hearts after animation
      setTimeout(()=>{
        bigHeart.classList.remove('pulse');
        const cont = document.querySelector('.float-container');
        if(cont) cont.remove();
      }, 2200);
    }

    // Reveal sequence (typing + hearts + confetti)
    async function revealName(name){
      const text = `${name}, ` + customMessage.replace(targetName, name);
      typeText(text, typedMsg, 45, ()=>{});
      launchHearts();
    }

    // Auto-play a small reveal when page opens
    window.addEventListener('load', ()=>{
      setTimeout(()=> revealName(targetName), 900);
    });

    // Manual reveal button
    revealBtn.addEventListener('click', ()=>{
      const name = targetNameInput.value.trim() || targetName;
      revealName(name);
    });
    manualReveal.addEventListener('click', ()=>{
      const name = targetNameInput.value.trim() || targetName;
      revealName(name);
    });

    // Copy link
    copyLink.addEventListener('click', async ()=>{
      try{
        await navigator.clipboard.writeText(location.href);
        alert('Havola nusxalandi!');
      }catch(e){
        alert('Brauzeringiz nusxalashni qo\'llamaydi.');
      }
    });

  </script>
</body>
</html>
