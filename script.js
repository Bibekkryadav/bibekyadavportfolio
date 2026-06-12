/* ============================================================
   BIBEK KUMAR YADAV — ECE PORTFOLIO | script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Preloader ─────────────────────────────────────────── */
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const pct = document.getElementById('preloader-percent');
  const msgs = [
    'Booting system...','Loading ECE modules...','Initializing circuits...',
    'Rendering schematics...','Calibrating signals...','Almost online...'
  ];
  let prog = 0, msgIdx = 0;
  document.body.style.overflow = 'hidden';

  const iv = setInterval(() => {
    prog += Math.random() * 14 + 4;
    if (prog >= 100) { prog = 100; clearInterval(iv); }
    bar.style.width = prog + '%';
    if (msgIdx < msgs.length) pct.textContent = msgs[msgIdx++];
    if (prog === 100) {
      setTimeout(() => { preloader.classList.add('hidden'); document.body.style.overflow = ''; }, 500);
    }
  }, 120);

  window.addEventListener('load', () => {
    prog = 100; bar.style.width = '100%'; clearInterval(iv);
    setTimeout(() => { preloader.classList.add('hidden'); document.body.style.overflow = ''; }, 600);
  });

  /* ─── Scroll Progress ───────────────────────────────────── */
  const scrollBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const p = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    scrollBar.style.width = p + '%';
  });

  /* ─── Theme Toggle ──────────────────────────────────────── */
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeIcon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
    themeIcon.className = 'fas fa-moon';
  }

  /* ─── Custom Cursor ─────────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursor-trail');
  if (cursor && trail) {
    let mx=0,my=0,tx=0,ty=0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx+'px'; cursor.style.top = my+'px';
    });
    (function animTrail() {
      tx += (mx-tx)*0.14; ty += (my-ty)*0.14;
      trail.style.left = tx+'px'; trail.style.top = ty+'px';
      requestAnimationFrame(animTrail);
    })();
    document.querySelectorAll('a,button,.comp-chip,.tech-card,.filter-btn').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '22px'; cursor.style.height = '22px';
        cursor.style.background = 'transparent';
        cursor.style.border = '2px solid var(--cyan)';
        trail.style.opacity = '0';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px'; cursor.style.height = '10px';
        cursor.style.background = 'var(--cyan)';
        cursor.style.border = 'none';
        trail.style.opacity = '0.4';
      });
    });
  }

  /* ─── Navbar ─────────────────────────────────────────────── */
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  window.toggleMenu = () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
  };
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('open');
    });
  });

  /* Active nav on scroll */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 130;
    sections.forEach(sec => {
      const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
      if (!link) return;
      if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  /* ─── Typing Animation ──────────────────────────────────── */
  const roles = [
    'ECE Engineer 🔌',
    'Web Developer 💻',
    'IoT Builder 📡',
    'Python Developer 🐍',
    'Circuit Designer ⚡',
    'UI/UX Designer 🎨',
    'IT Head @ CCRC 🌿'
  ];
  let rIdx=0,cIdx=0,deleting=false;
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    function type() {
      const cur = roles[rIdx];
      typedEl.textContent = deleting ? cur.slice(0,--cIdx) : cur.slice(0,++cIdx);
      if (!deleting && cIdx===cur.length) { deleting=true; setTimeout(type,2000); return; }
      if (deleting && cIdx===0) { deleting=false; rIdx=(rIdx+1)%roles.length; }
      setTimeout(type, deleting ? 40 : 90);
    }
    setTimeout(type, 1200);
  }

  /* ─── Particle Canvas ───────────────────────────────────── */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, pts = [];
    const resize = () => { W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; };
    resize(); window.addEventListener('resize', resize);

    class P {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random()*W; this.y = Math.random()*H;
        this.sz = Math.random()*1.4+0.3;
        this.vx = (Math.random()-.5)*.35; this.vy = (Math.random()-.5)*.35;
        this.a  = Math.random()*.45+.1;
        this.col = Math.random()>.8 ? '#00d4ff' : Math.random()>.9 ? '#00ff88' : 'rgba(255,255,255,.7)';
      }
      update() {
        this.x+=this.vx; this.y+=this.vy;
        if(this.x<0||this.x>W||this.y<0||this.y>H) this.reset();
      }
      draw() {
        ctx.save(); ctx.globalAlpha=this.a; ctx.fillStyle=this.col;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.sz,0,Math.PI*2); ctx.fill();
        ctx.restore();
      }
    }
    for(let i=0;i<140;i++) pts.push(new P());

    function connect() {
      for(let i=0;i<pts.length;i++) {
        for(let j=i+1;j<pts.length;j++) {
          const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
          const d=Math.sqrt(dx*dx+dy*dy);
          if(d<95) {
            ctx.save(); ctx.globalAlpha=(1-d/95)*.06;
            ctx.strokeStyle='#00d4ff'; ctx.lineWidth=.5;
            ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y);
            ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke();
            ctx.restore();
          }
        }
      }
    }
    (function anim() {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p=>{p.update();p.draw();});
      connect();
      requestAnimationFrame(anim);
    })();
  }

  /* ─── Scroll Reveal ─────────────────────────────────────── */
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('active');ro.unobserve(e.target);} });
  }, {threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  /* Timeline staggered */
  const tlObs = new IntersectionObserver(entries => {
    entries.forEach((e,i) => {
      if(e.isIntersecting){
        setTimeout(()=>e.target.classList.add('active'), i*160);
        tlObs.unobserve(e.target);
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal-tl').forEach(el => tlObs.observe(el));

  /* ─── Skill Bars ────────────────────────────────────────── */
  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.querySelectorAll('.skill-fill').forEach(f=>{ f.style.width=f.dataset.width+'%'; });
        skillObs.unobserve(e.target);
      }
    });
  }, {threshold:0.3});
  document.querySelectorAll('.skills-list').forEach(el => skillObs.observe(el));

  /* ─── Counter Animation ─────────────────────────────────── */
  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.querySelectorAll('.num[data-count]').forEach(el => {
          const target=+el.dataset.count, dur=1800, start=performance.now();
          (function step(now){
            const t=Math.min((now-start)/dur,1);
            el.textContent=Math.floor((1-Math.pow(1-t,3))*target);
            if(t<1) requestAnimationFrame(step);
            else el.textContent=target;
          })(performance.now());
        });
        cntObs.unobserve(e.target);
      }
    });
  }, {threshold:0.5});
  document.querySelectorAll('.hero-stats').forEach(el => cntObs.observe(el));

  /* ─── Tech Card Glow on Hover ───────────────────────────── */
  document.querySelectorAll('.tech-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 0 30px var(--cyan-glow), 0 12px 36px rgba(0,0,0,0.4)';
      card.style.borderColor = 'var(--border-c)';
      card.style.background = 'var(--card2)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
      card.style.borderColor = '';
      card.style.background = '';
    });
  });

  /* ─── Portfolio Filter ──────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter==='all' || card.dataset.cat===filter;
        card.style.opacity = '0';
        card.style.transform = 'scale(0.92)';
        setTimeout(() => {
          card.style.display = match ? 'flex' : 'none';
          if(match) setTimeout(()=>{card.style.opacity='1';card.style.transform='scale(1)';},20);
        }, 200);
      });
    });
  });
  projectCards.forEach(c => { c.style.transition='opacity .3s ease, transform .3s ease'; });

  /* ─── Testimonials Slider ───────────────────────────────── */
  const track = document.getElementById('testimonials-track');
  const dotsEl = document.getElementById('testi-dots');
  const cards = track ? track.querySelectorAll('.testimonial-card') : [];
  let current = 0;

  if (track && cards.length) {
    cards.forEach((_,i) => {
      const d = document.createElement('span');
      d.className = 'testi-dot' + (i===0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(d);
    });

    function goTo(n) {
      current = (n+cards.length)%cards.length;
      const cardW = cards[0].offsetWidth + 22;
      track.style.transform = `translateX(-${current*cardW}px)`;
      dotsEl.querySelectorAll('.testi-dot').forEach((d,i)=>d.classList.toggle('active',i===current));
    }
    document.getElementById('testi-prev').addEventListener('click', () => goTo(current-1));
    document.getElementById('testi-next').addEventListener('click', () => goTo(current+1));
    window.addEventListener('resize', () => goTo(current));

    let autoSlide = setInterval(() => goTo(current+1), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => { autoSlide=setInterval(()=>goTo(current+1),5000); });
  }

  /* ─── Contact Form ──────────────────────────────────────── */
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Transmitting...</span>';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i><span>Transmit Message</span>';
        btn.disabled = false;
        success.style.display = 'block';
        form.reset();
        setTimeout(() => { success.style.display='none'; }, 5000);
      }, 1800);
    });
  }

});
