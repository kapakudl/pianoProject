const keys = document.querySelectorAll('.key');

keys.forEach((key) => {
  key.addEventListener('click', () => playNote(key));
});

function playNote(key) {
  const noteAudio = document.getElementById(key.dataset.note);
  noteAudio.currentTime = 0;
  noteAudio.play();
  key.classList.add('active'); 
  noteAudio.addEventListener('ended', () => {
    key.classList.remove('active');
  });
}
const WHITE_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
const BLACK_KEYS = ['s', 'd', 'g', 'h', 'j'];

const whiteKeys = document.querySelectorAll('.key.white');
const blackKeys = document.querySelectorAll('.key.black');

document.addEventListener('keydown', (e) => {
  if (e.repeat) {
    return;
  }

  const key = e.key;

  const whiteKeyIndex = WHITE_KEYS.indexOf(key);
  const blackKeyIndex = BLACK_KEYS.indexOf(key);

  if (whiteKeyIndex > -1) {
    playNote(whiteKeys[whiteKeyIndex]);
  }

  if (blackKeyIndex > -1) {
    playNote(blackKeys[blackKeyIndex]);
  }
});
;
const SONGS={
      odeToJoy: [
    'E', 'E', 'F', 'G',
    'G', 'F', 'E', 'D',
    'C', 'C', 'D', 'E',
    'E', 'D', 'D'
  ],
}
function playSong(song) {
  let index = 0;

  const interval = setInterval(() => {
    const note = song[index];

    const key = document.querySelector(
      `[data-note="${note}"]`
    );
    playNote(key);
    setTimeout(() => {
      key.classList.remove('active');
    }, 300);

    index++;
    if (index >= song.length) {
      clearInterval(interval);
    }

  }, 500);
}
if (note !== null) {
  const key = document.querySelector(
    `[data-note="${note}"]`
  );

  playNote(key);

  setTimeout(() => {
    key.classList.remove('active');
  }, duration * 0.8);
}