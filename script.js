console.log("Spotify-style player loaded");

// Elements
const masterPlay = document.getElementById('masterPlay');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const myProgressBar = document.getElementById('myProgressBar');
const gif = document.getElementById('gif');
const masterSongName = document.getElementById('masterSongName');
const coverImg = document.getElementById('coverImg');
const nowTitle = document.getElementById('nowTitle');
const nowTime = document.getElementById('nowTime');
const songListContainer = document.getElementById('songListContainer');

let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let isPlaying = false;

// Songs array — adjust files if needed
let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg", duration: "05:34"},
    {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg", duration: "03:20"},
    {songName: "DEAF KEV - Invincible", filePath: "songs/3.mp3", coverPath: "covers/3.jpg", duration: "03:45"},
    {songName: "Different Heaven - My Heart", filePath: "songs/4.mp3", coverPath: "covers/4.jpg", duration: "04:12"},
    {songName: "Janji - Heroes Tonight", filePath: "songs/5.mp3", coverPath: "covers/5.jpg", duration: "03:30"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "songs/6.mp3", coverPath: "covers/6.jpg", duration: "04:05"},
    {songName: "Sakhiyaan", filePath: "songs/7.mp3", coverPath: "covers/7.jpg", duration: "03:55"},
    {songName: "Bhula Dena", filePath: "songs/8.mp3", coverPath: "covers/8.jpg", duration: "04:20"},
    {songName: "Tumhari Kasam", filePath: "songs/9.mp3", coverPath: "covers/9.jpg", duration: "04:02"},
    {songName: "Na Jaana", filePath: "songs/10.mp3", coverPath: "covers/10.jpg", duration: "03:50"}
];

// populate song list UI
function populateSongs(){
    songListContainer.innerHTML = '';
    songs.forEach((s, i) => {
        const div = document.createElement('div');
        div.classList.add('songItem');

        div.innerHTML = `
            <img src="${s.coverPath}" alt="cover">
            <div style="min-width:0">
              <div class="songName">${s.songName}</div>
              <div class="muted">NCS • Single</div>
            </div>
            <div class="songMeta">
              <div class="timestamp">${s.duration}</div>
              <div class="songlistplay">
                  <i id="${i}" class="far songItemPlay fa-play-circle"></i>
              </div>
            </div>
        `;
        songListContainer.appendChild(div);
    });
}
populateSongs();

// helpers
function makeAllPlays(){
    Array.from(document.getElementsByClassName('songItemPlay')).forEach(el=>{
        el.classList.remove('fa-pause-circle');
        el.classList.add('fa-play-circle');
        el.classList.remove('playing');
    });
}

function formatTime(seconds){
    if(!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds/60);
    const s = Math.floor(seconds%60);
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function loadSong(index){
    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    nowTitle.innerText = songs[index].songName;
    coverImg.src = songs[index].coverPath;
    // set displayed duration from file metadata if available, else from list
    audioElement.onloadedmetadata = ()=> {
        nowTime.innerText = `${formatTime(audioElement.currentTime)} / ${formatTime(audioElement.duration)}`;
    };
    // fallback if metadata not available quickly
    nowTime.innerText = `00:00 / ${songs[index].duration || '00:00'}`;
}

// play/pause
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        isPlaying = true;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        const small = document.getElementById(String(songIndex));
        if(small){ small.classList.remove('fa-play-circle'); small.classList.add('fa-pause-circle'); small.classList.add('playing'); }
    } else {
        audioElement.pause();
        isPlaying = false;
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
        makeAllPlays();
    }
});

// progress updates
audioElement.addEventListener('timeupdate', ()=>{
    if(audioElement.duration){
        const progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
        nowTime.innerText = `${formatTime(audioElement.currentTime)} / ${formatTime(audioElement.duration)}`;
    }
});

// seek
myProgressBar.addEventListener('input', ()=>{
    if(!audioElement.duration) return;
    audioElement.currentTime = (myProgressBar.value/100) * audioElement.duration;
});

// small play buttons
document.addEventListener('click', function(e){
    if(e.target && e.target.classList.contains('songItemPlay')){
        const id = parseInt(e.target.id);
        makeAllPlays();
        songIndex = id;
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        e.target.classList.add('playing');

        loadSong(songIndex);
        audioElement.currentTime = 0;
        audioElement.play();
        isPlaying = true;
        masterPlay.classList.remove('fa-play-circle'); masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    }
});

// next / previous
next.addEventListener('click', ()=>{
    songIndex = (songIndex + 1) % songs.length;
    makeAllPlays();
    loadSong(songIndex);
    audioElement.currentTime = 0; audioElement.play(); isPlaying=true;
    masterPlay.classList.remove('fa-play-circle'); masterPlay.classList.add('fa-pause-circle');
    const curSmall = document.getElementById(String(songIndex)); if(curSmall){ curSmall.classList.remove('fa-play-circle'); curSmall.classList.add('fa-pause-circle'); curSmall.classList.add('playing'); }
});
previous.addEventListener('click', ()=>{
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    makeAllPlays();
    loadSong(songIndex);
    audioElement.currentTime = 0; audioElement.play(); isPlaying=true;
    masterPlay.classList.remove('fa-play-circle'); masterPlay.classList.add('fa-pause-circle');
    const curSmall = document.getElementById(String(songIndex)); if(curSmall){ curSmall.classList.remove('fa-play-circle'); curSmall.classList.add('fa-pause-circle'); curSmall.classList.add('playing'); }
});

// auto next
audioElement.addEventListener('ended', ()=> next.click());

// init
loadSong(songIndex);
makeAllPlays();
