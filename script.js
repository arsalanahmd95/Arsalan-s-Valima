const stage = document.getElementById('stage');
const openButton = document.getElementById('openButton');
const replayButton = document.getElementById('replayButton');
const invitation = document.getElementById('invitation');
const particleLayer = document.querySelector('.particles');
for (let i = 0; i < 42; i++) {
  const p = document.createElement('i'); p.className = 'particle';
  p.style.left = `${Math.random()*100}%`; p.style.top = `${Math.random()*100}%`;
  p.style.setProperty('--duration', `${3+Math.random()*6}s`); p.style.animationDelay = `${Math.random()*-8}s`;
  particleLayer.appendChild(p);
}
let revealTimer;
function playInvitation() {
  clearTimeout(revealTimer); stage.classList.remove('started','revealed'); void stage.offsetWidth;
  stage.classList.add('started'); revealTimer = setTimeout(() => stage.classList.add('revealed'), 3900);
}
openButton.addEventListener('click', playInvitation);
replayButton.addEventListener('click', playInvitation);
invitation.addEventListener('error', () => { invitation.alt = 'Invitation image could not be loaded. Check the assets folder upload.'; });
