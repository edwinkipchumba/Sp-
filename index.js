{/* <script> */}
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    const page = document.getElementById('page-' + id);
    if (page) page.classList.add('active');
    const tabs = document.querySelectorAll('.nav-tab');
    const map = {home:0, admin:1, debrief:2, maintenance:3, management:4};
    if (map[id] !== undefined && tabs[map[id]]) tabs[map[id]].classList.add('active');
  }

  // Stars
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({length: 120}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      o: Math.random(),
      d: (Math.random() - 0.5) * 0.008
    }));
  }
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.o += s.d;
      if (s.o > 1 || s.o < 0) s.d *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(100,170,220,${s.o.toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  window.addEventListener('resize', resize);
  resize();
  drawStars();
// </script>