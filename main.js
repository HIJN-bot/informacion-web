  // Custom cursor
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .part-card, .tipo-card, .tech-card, .stat-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%, -50%) scale(2)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%, -50%) scale(1)');
  });

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.classList.contains('tl-item')) e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .tl-item').forEach(el => observer.observe(el));

  // Stagger reveal
  const allReveal = document.querySelectorAll('.reveal');
  allReveal.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });