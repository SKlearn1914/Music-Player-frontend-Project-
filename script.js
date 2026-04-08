const songs = [
    {
        title: "Song 1",
        artist: "Artist A",
        src: "aud/mus (1).mp3"
    },
    {
        title: "Song 2",
        artist: "Artist B",
        src: "aud/mus (2).mp3"
    },
    {
        title: "Song 3",
        artist: "Artist C",
        src: "aud/mus (3).mp3"
    }
];

let currentSong = 0;
const audio = new Audio();
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const playlist = document.getElementById("playlist");
const playBtn = document.getElementById("playBtn");

// Load Playlist
songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.onclick = () => loadSong(index, true);
    playlist.appendChild(li);
});

function loadSong(index, play = false) {
    currentSong = index;
    audio.src = songs[index].src;
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;

    highlightSong();

    if (play) {
        audio.play();
        playBtn.textContent = "⏸";
    }
}

function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong, true);
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong, true);
}

// Progress Bar
audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";
});

// Click to seek
function setProgress(e) {
    const width = e.currentTarget.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
}

// Volume
function setVolume(value) {
    audio.volume = value;
}

// Highlight active song
function highlightSong() {
    const items = document.querySelectorAll("li");
    items.forEach((li, i) => {
        li.classList.toggle("active", i === currentSong);
    });
}

// Auto next
audio.addEventListener("ended", nextSong);

// Load first song
loadSong(0);

// File Input
const fileInput = document.getElementById("fileInput");

// Handle user music upload
fileInput.addEventListener("change", function () {
    const files = Array.from(this.files);

    files.forEach(file => {
        const url = URL.createObjectURL(file);

        const newSong = {
            title: file.name,
            artist: "Local File",
            src: url
        };

        songs.push(newSong);

        const index = songs.length - 1;

        const li = document.createElement("li");
        li.textContent = `${newSong.title}`;
        li.onclick = () => loadSong(index, true);

        playlist.appendChild(li);
    });
});
// Theme Toggle Button
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme on start
window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.classList.add(savedTheme);
    toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
});

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
    if (document.body.classList.contains("light")) {
        document.body.classList.replace("light", "dark");
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.replace("dark", "light");
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});