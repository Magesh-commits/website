// Floating SVG wave animation
const wave = document.getElementById('wave');
let up = true;
let y = 0;

setInterval(() => {
  wave.style.transform = `translateY(${y}px)`;
  y += up ? 1 : -1;
  if (y > 18 || y < 0) up = !up;
}, 40);
