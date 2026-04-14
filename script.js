const musics = [
  {
    title: "Lo-fi Chill",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/300?1",
  },
  {
    title: "Hip Hop Beat",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/300?2",
  },
  {
    title: "Relax Music",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/300?3",
  },
];

const cards = document.getElementById("cards");
const audio = document.getElementById("audio");
const progressBar = document.getElementById("progressBar");
const currentMusic = document.getElementById("currentMusic");

let currentIndex = 0;
let isPlaying = false;

musics.forEach((music, index) => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
        <img src="${music.cover}">
        <h4>${music.title}</h4>
    `;

  div.onclick = () => {
    currentIndex = index;
    playMusic();
  };

  cards.appendChild(div);
});

function playMusic() {
  audio.src = musics[currentIndex].src;
  audio.play();
  currentMusic.innerText = musics[currentIndex].title;
  isPlaying = true;
}

function playPause() {
  if (!audio.src) return;

  if (isPlaying) {
    audio.pause();
  } else {
    audio.play();
  }

  isPlaying = !isPlaying;
}

function next() {
  currentIndex = (currentIndex + 1) % musics.length;
  playMusic();
}

function prev() {
  currentIndex = (currentIndex - 1 + musics.length) % musics.length;
  playMusic();
}

audio.ontimeupdate = () => {
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = progress + "%";
};

function seek(e) {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}
