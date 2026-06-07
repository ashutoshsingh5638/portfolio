// Custom cursor
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });
  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx - 20 + 'px';
    cursorRing.style.top = ry - 20 + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();
  document.querySelectorAll('a, button, .skill-card, .project-card, .edu-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursorRing.style.transform = 'scale(1.5)';
      cursorRing.style.borderColor = 'var(--accent)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursorRing.style.transform = 'scale(1)';
      cursorRing.style.borderColor = 'rgba(0,229,160,0.5)';
    });
  });

  // Progress bar
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    document.getElementById('progressBar').style.width = pct + '%';
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  function closeMobile() {
    ham.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  // Copy email
  function copyEmail(e) {
    e.preventDefault();
    navigator.clipboard.writeText('ashutoshsingh50390@gmail.com').then(() => {
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    });
    // Also open mail after tiny delay
    setTimeout(() => { window.location.href = 'mailto:ashutoshsingh50390@gmail.com'; }, 300);
  }

  // Typed effect in hero tag
  const tag = document.querySelector('.hero-tag');
  const msgs = ['Available for Opportunities', 'Open to Internships', 'Let\'s Collaborate'];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % msgs.length;
    tag.style.opacity = 0;
    setTimeout(() => {
      tag.lastChild.textContent = ' ' + msgs[i];
      tag.style.opacity = 1;
    }, 300);
    tag.style.transition = 'opacity 0.3s';
  }, 3000);