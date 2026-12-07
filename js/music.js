const JAMENDO_ID = 'fcfbf0d9';
const song= new Audio();
song.loop = true;
song.volume = 0.4;

async function loadSong() {
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_ID}&format=json&limit=20&fuzzytags=lofi+chillout&audioformat=mp32`;
    const res = await fetch(url);
    const data = await res.json();
    const list = data.results;
    const track = list[Math.floor(Math.random() * list.length)];
    song.src = track.audio;
    $('#musicBtn').title = `${track.name} by ${track.artist_name}, via Jamendo (CC licence)`;
}
async function toggleMusic() {
  const btn = $('#musicBtn');
  try {
    if (!song.src) await loadSong();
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
  $('#musicBtn').addEventListener('click', toggleMusic);
}