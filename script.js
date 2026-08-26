// Get all piano keys
const keys = document.querySelectorAll('.key');


// -----------------------
// Mouse Controls
// -----------------------

keys.forEach((key) => {

    key.addEventListener('click', () => {
        playNote(key);
    });

});


// -----------------------
// Play Note
// -----------------------

function playNote(key) {

    const noteAudio = document.getElementById(
        key.dataset.note
    );
    noteAudio.currentTime = 0;

    noteAudio.play();

    // Show key as pressed
    key.classList.add('active');
    setTimeout(() => {
        key.classList.remove('active');
    }, 300);
}


// -----------------------
// Keyboard Controls
// -----------------------

const WHITE_KEYS = [
    'z',
    'x',
    'c',
    'v',
    'b',
    'n',
    'm'
];

const BLACK_KEYS = [
    's',
    'd',
    'g',
    'h',
    'j'
];

const whiteKeys = document.querySelectorAll('.key.white');
const blackKeys = document.querySelectorAll('.key.black');


document.addEventListener('keydown', (e) => {

    // Prevent holding key from rapidly repeating
    if (e.repeat) {
        return;
    }

    const key = e.key.toLowerCase();

    const whiteKeyIndex = WHITE_KEYS.indexOf(key);
    const blackKeyIndex = BLACK_KEYS.indexOf(key);



    if (whiteKeyIndex > -1) {

        playNote(
            whiteKeys[whiteKeyIndex]
        );

    }


    if (blackKeyIndex > -1) {

        playNote(
            blackKeys[blackKeyIndex]
        );

    }

});

// Song


const SONGS = {

    odeToJoy: [

        'E',
        'E',
        'F',
        'G',

        'G',
        'F',
        'E',
        'D',

        'C',
        'C',
        'D',
        'E',

        'E',
        'D',
        'D'

    ]

};

function playSong(song) {

    let index = 0;

    const interval = setInterval(() => {

        const note = song[index];

        const key = document.querySelector(
            `[data-note="${note}"]`
        );

        playNote(key);

        index++;

        if (index >= song.length) {
            clearInterval(interval);
        }

    }, 500);

}