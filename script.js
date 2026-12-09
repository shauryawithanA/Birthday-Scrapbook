const memories = [
  {
    title: "Our first date",
    caption: "One of the most awkward moments of my life, but also one I'll never forget because of how sweet it was. <3",
    image: "images/memory-1-first-date.jpg",
    alt: "A photograph from our first date",
    note: "a moment to keep"
  },
  {
    title: "Our first kiss",
    caption: "Your lips, my lips, Nani's stairs, and nobody else. A moment I'll always remember. 🤎",
    image: "images/memory-2-first-kiss.jpg",
    alt: "A photograph remembering our first kiss",
    note: "one for the memory books"
  },
  {
    title: "My 17th birthday",
    caption: "The day I wish I could replay again and again. One of the BEST days of my life, just you and me, the whole day.",
    image: "images/memory-3-17th-birthday.jpg",
    alt: "A photograph from my seventeenth birthday",
    note: "one of the best days"
  },
  {
    title: "My first day at your university",
    caption: "Starting somewhere new felt so much easier with a familiar face there to support me. I'm glad I had you there. 💛",
    image: "images/memory-4-first-day-university.jpg",
    alt: "A photograph from my first day at your university",
    note: "thank you for being there"
  }
];

const $ = (id) => document.getElementById(id);
const welcome = $("welcome");
const bookScene = $("book-scene");
const cover = $("book-cover");
const memoriesSection = $("memories");
const cakeStage = $("cake-stage");
const backgroundMusic = $("background-music");
const musicToggle = $("music-toggle");
const musicVolume = $("music-volume");

backgroundMusic.volume = Number(musicVolume.value);
function updateMusicButton() {
  const playing = !backgroundMusic.paused;
  musicToggle.innerHTML = playing ? "♫ <span>pause music</span>" : "♫ <span>play music</span>";
  musicToggle.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
}
async function startMusic() {
  try {
    await backgroundMusic.play();
    updateMusicButton();
  } catch (error) {
    updateMusicButton();
    console.info("Background music could not start. The audio file may not be available yet.", error);
  }
}
musicToggle.addEventListener("click", async () => {
  if (backgroundMusic.paused) await startMusic();
  else { backgroundMusic.pause(); updateMusicButton(); }
});
musicVolume.addEventListener("input", () => {
  backgroundMusic.volume = Number(musicVolume.value);
});
backgroundMusic.addEventListener("play", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);
backgroundMusic.addEventListener("error", updateMusicButton);
let current = 0;
const collected = new Set();

function show(element) {
  element.classList.remove("hidden");
}

function openBook() {
  // No timer or artificial wait: the book appears and begins opening on this click.
  welcome.classList.add("hidden");
  show(bookScene);
  requestAnimationFrame(() => cover.classList.add("open"));
  // The cover animation is the only transition; the memory pages are already underneath it.
  setTimeout(() => {
    bookScene.classList.add("hidden");
    show(memoriesSection);
    renderMemory(0);
  }, 800);
}

function renderMemory(index) {
  current = index;
  const item = memories[index];
  $("memory-image").src = item.image;
  $("memory-image").alt = item.alt;
  $("photo-caption").textContent = item.note;
  $("memory-kicker").textContent = `MEMORY NO. 0${index + 1}`;
  $("memory-title").textContent = item.title;
  $("memory-text").textContent = item.caption;
  $("page-count").textContent = `0${index + 1} / 04`;
  $("prev-button").disabled = index === 0;
  $("next-button").textContent = index === memories.length - 1 ? "the last surprise →" : "next memory →";
  $("page-dots").textContent = memories.map((_, i) => i === index ? "●" : "○").join(" ");
  collected.add(index);
  document.querySelectorAll(".progress-flower").forEach((flower, i) => {
    flower.classList.toggle("active", i === index);
    flower.classList.toggle("collected", collected.has(i));
  });
}

function next() {
  if (current < memories.length - 1) {
    renderMemory(current + 1);
  } else {
    memoriesSection.classList.add("hidden");
    show(cakeStage);
  }
}

$("start-button").addEventListener("click", openBook);
cover.addEventListener("click", () => {
  // Also allow opening directly from the cover if the user taps it.
  if (!cover.classList.contains("open")) cover.classList.add("open");
});
$("prev-button").addEventListener("click", () => {
  if (current > 0) renderMemory(current - 1);
});
$("next-button").addEventListener("click", next);

$("cake-button").addEventListener("click", () => {
  const button = $("cake-button");
  if (button.classList.contains("cut")) return;
  button.classList.add("cut");
  $("final-message").classList.remove("hidden");
  button.querySelector(".cake-tap").textContent = "wish made ♡";
  launchConfetti();
});

function launchConfetti() {
  const symbols = ["✿", "✦", "♡", "🌻"];
  for (let i = 0; i < 34; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[i % symbols.length];
    bit.className = "confetti-bit";
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.animationDelay = `${Math.random() * .5}s`;
    bit.style.fontSize = `${12 + Math.random() * 16}px`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 2300);
  }
}
