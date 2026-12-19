
const songs = [
    {
        title: "Nasheed - Salam Ala Ghaza",
        artist: "Abdullah Aljarallah",
        src: "songs/Nasheed - Salam Ala Ghaza.mp3",
        cover: "images/Nasheed - Salam Ala Ghaza.jpg"
    },
    {
        title: "Ummati Tashku Jurahan",
        artist: "Siraj AlQalb and Athar Abdulrahman",
        src: "songs/Ummati Tashku Jurahan.mp3",
        cover: "images/ummati.jpg"
    },
    {
        title: "Veezha Veera - Sing Along",
        artist: "Sai Abhyankkar",
        src: "songs/Veezha Veera - Sing Along.mp3 ",
        cover: "images/veezha.jpg"
    },
    {
        title: "O.M - FA FA FA",
        artist: "Sai Abhyankkar and Thamizh Aadhavan",
        src: "songs/O.M - FA FA FA.mp3",
        cover: "images/O.M - FA FA FA.jpg"
 
    },

    {
        title: "Aeroplane",
        artist: "Paal Dabba",
        src: "songs/Aeroplane.mp3",
        cover: "images/aeroplane.jpg"

    },
    
    
    {
        title: "Liyakun Yawmuka",
        artist: "Ahmed Bukhatir",
        src: "songs/Liyakun Yawmuka.mp3",
        cover: "images/Liyakun Yawmuka.jpg"

    },

     {
        title: "Nasheed - Darbuna Darbun",
        artist: "Hafez Mahmood",
        src: "songs/Nasheed - Darbuna Darbun.mp3",
        cover: "images/Nasheed - Darbuna Darbun.jpg"

    },

    {
        title: "Tabsirah Nasheed",
        artist: "Muhammad Al Muqit",
        src: "songs/Tabsirah Nasheed.mp3",
        cover: "images/Tabsirah Nasheed.jpg"

    },

    {
        title: "Wedding Nasheed",
        artist: "Muhammad Al Muqit",
        src: "songs/Wedding Nasheed.mp3",
        cover: "images/Wedding Nasheed.jpg"

    },

    {
        title: "Rahman Ya Rahman",
        artist: " Mishary Rashid Al Afasy",
        src: "songs/Rahman Ya Rahman.mp3",
        cover: "images/Rahman Ya Rahman.jpg"

    },
];

// AUDIO
const audio = document.getElementById("audio");

// ELEMENTS
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const songList = document.getElementById("songList");
const search = document.getElementById("search");

const autoplay = document.getElementById("autoplay");

let songIndex = 0;
let isShuffle = false;
let isRepeat = false;
let isLiked = false;

// LOAD SONG
function loadSong(index) {

    songIndex = index;

    const song = songs[songIndex];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    document.getElementById("miniCover").src = song.cover;
    document.getElementById("miniTitle").textContent = song.title;
    document.getElementById("miniArtist").textContent = song.artist;

    audio.src = song.src;

    progress.value = 0;

    renderPlaylist();
}

// PLAY
async function playSong() {
    try {
        await audio.play();
        playBtn.textContent = "Ⅱ";
        document.getElementById("bottomPlay").textContent = "Ⅱ";
    } catch (error) {
        console.error("Unable to play audio:", error);
        playBtn.textContent = "▶";
    }
}

// PAUSE
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
    document.getElementById("bottomPlay").textContent = "▶";
}

// PLAY / PAUSE
function togglePlay() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
}

playBtn.addEventListener("click", togglePlay);
document.getElementById("bottomPlay").addEventListener("click", togglePlay);

// NEXT SONG
function nextSong() {

    if (isShuffle && songs.length > 1) {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === songIndex);

        songIndex = randomIndex;

    } else {
        songIndex = (songIndex + 1) % songs.length;
    }

    loadSong(songIndex);
    playSong();
}

// PREVIOUS SONG
function previousSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    songIndex = (songIndex - 1 + songs.length) % songs.length;

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

document.getElementById("bottomNext").addEventListener("click", nextSong);
document.getElementById("bottomPrev").addEventListener("click", previousSong);

// FORMAT TIME
function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// DURATION
audio.addEventListener("loadedmetadata", () => {
    document.getElementById("duration").textContent =
        formatTime(audio.duration);

    document.getElementById("bottomDuration").textContent =
        formatTime(audio.duration);
});

// PROGRESS BAR
audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const percent = (audio.currentTime / audio.duration) * 100;

    progress.value = percent;
    document.getElementById("bottomProgress").value = percent;

    document.getElementById("currentTime").textContent =
        formatTime(audio.currentTime);

    document.getElementById("bottomCurrent").textContent =
        formatTime(audio.currentTime);
});

// SEEK MUSIC
function seekMusic(value) {
    if (audio.duration) {
        audio.currentTime = (value / 100) * audio.duration;
    }
}

progress.addEventListener("input", () => {
    seekMusic(progress.value);
});

document.getElementById("bottomProgress").addEventListener("input", e => {
    seekMusic(e.target.value);
});

// VOLUME CONTROL
audio.volume = 0.7;

volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);

    document.getElementById("volumeValue").textContent =
        Math.round(volume.value * 100) + "%";
});

// SHUFFLE
document.getElementById("shuffleBtn").addEventListener("click", e => {
    isShuffle = !isShuffle;
    e.currentTarget.style.color = isShuffle ? "#1ed760" : "white";
});

// REPEAT
document.getElementById("repeatBtn").addEventListener("click", e => {
    isRepeat = !isRepeat;
    e.currentTarget.style.color = isRepeat ? "#1ed760" : "white";
});

// AUTOPLAY AND REPEAT
audio.addEventListener("ended", () => {

    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else if (autoplay.checked) {
        nextSong();
    } else {
        pauseSong();
    }
});

// PLAYLIST
function renderPlaylist(filter = "") {

    songList.innerHTML = "";

    const filteredSongs = songs
        .map((song, index) => ({ ...song, index }))
        .filter(song =>
            song.title.toLowerCase().includes(filter.toLowerCase()) ||
            song.artist.toLowerCase().includes(filter.toLowerCase())
        );

    document.getElementById("songCount").textContent =
        `${filteredSongs.length} Songs`;

    filteredSongs.forEach(song => {

        const item = document.createElement("div");

        item.className = "song-item";

        if (song.index === songIndex) {
            item.classList.add("active");
        }

        const image = document.createElement("img");
        image.src = song.cover;
        image.alt = song.title;

        const text = document.createElement("div");
        text.className = "song-text";

        const songTitle = document.createElement("h4");
        songTitle.textContent = song.title;

        const songArtist = document.createElement("p");
        songArtist.textContent = song.artist;

        text.append(songTitle, songArtist);

        const number = document.createElement("span");
        number.className = "song-number";
        number.textContent = song.index === songIndex ? "♫" : "▶";

        item.append(image, text, number);

        item.addEventListener("click", () => {
            loadSong(song.index);
            playSong();
        });

        songList.appendChild(item);
    });
}

// SEARCH
search.addEventListener("input", () => {
    renderPlaylist(search.value);
});

// LIKE BUTTON
document.getElementById("likeBtn").addEventListener("click", e => {
    isLiked = !isLiked;
    e.currentTarget.textContent = isLiked ? "♥" : "♡";
});

// INITIALIZE
loadSong(songIndex);
