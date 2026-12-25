(() => {
  const LAST_DAY = '2027-01-01'; // switches itself off after this date
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Nairobi' }).format(new Date());
  if (today > LAST_DAY || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2000;transition:opacity 3s';
  document.body.append(c);
  console.log('Snow started');
  const x = c.getContext('2d');
  const resize = () => { c.width = innerWidth; c.height = innerHeight; };
  resize();
  addEventListener('resize', resize);

  const flakes = Array.from({ length: innerWidth < 640 ? 35 : 80 }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * -innerHeight,
    r: 1.5 + Math.random() * 2.5, speed: 40 + Math.random() * 50, sway: Math.random() * 6
  }));

  let last = performance.now(), run = true;
  const draw = now => {
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = '#fff';
    x.shadowColor = '#5b84c4'; // keeps flakes visible on white sections
    x.shadowBlur = 4;
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.x += Math.sin(now / 1000 + f.sway) * 20 * dt;
      if (f.y > c.height + 5) { f.y = -5; f.x = Math.random() * c.width; }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    }
    if (run) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();