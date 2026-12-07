
const song = new Audio('assets/audio/alex-morgan-lofi-coffee-shop-568150.mp3');
song.loop = true;
song.volume = 0.4;


async function toggleMusic() {
  const btn = $('#musicBtn');
  try {
    
    if (song.paused) {
      await song.play();
      btn.innerHTML = '<i data-icon="pause"></i> pause';
    } else {
      song.pause();
      btn.innerHTML = '<i data-icon="play"></i> play';
    }
    btn.classList.toggle('on', !song.paused);
    btn.setAttribute('aria-pressed', !song.paused);
    drawIcons();
      } catch (err) {
    toast('music is taking a nap');
  }
}
function initMusic() {
    $('#musicBtn').title = 'music from Pixabay ♪';
    $('#musicBtn').addEventListener('click', toggleMusic);
 
}