/* =====================================================================
   MEHU'S BIRTHDAY SURPRISE  -  script.js
 
   PART A is yours to edit: the letter and the photos.
   PART B makes everything move. You can leave it alone.
   ===================================================================== */
"use strict";
 
 
/* #####################################################################
   PART A  -  EDIT ME
   ##################################################################### */
 
/* ---------- THE LETTER ----------
   Write between the two ` marks. Leave an empty line between paragraphs.
   (Please don't use the ` character inside the letter.)                 */
 
const LETTER = `
My Mehu,
 
Happy Birthday, my KuchuPuchu! 💗
 
It's funny how someone can enter your life as just a flatmate and slowly become such a special part of your everyday life. Since we met last February, we've made so many beautiful memories together.
 
From sharing meals and exploring places to random outings, endless conversations, silly laughs, and all those little everyday moments, I'm so glad we got to share them.
 
I may not say it often, but I'm genuinely happy to have you around. Life becomes a little more fun when there's someone to share food with, make spontaneous plans with, and laugh about the most random things.
 
I hope this year brings you endless happiness, success, beautiful opportunities, and everything your heart wishes for.
 
Let's make more memories, go on more random adventures, eat lots of good food, and keep laughing together.
 
Stay happy, stay amazing, and never stop being you.
 
I'm really glad February brought us together.
 
Forever grateful for this lovely friendship,
Your 💗
`;
 
/* ---------- THE PHOTOS ----------
   Each line is one photo. 6 to 10 photos look best.
     file     the picture's name inside the "images" folder
     caption  the handwritten words under it
     alt      what the picture shows, for people who use a screen reader
 
   EASIEST WAY: name your pictures photo1.jpg, photo2.jpg ... and drop
   them into the "images" folder, replacing the drawings. Then change
   the words here. To add a photo, copy a whole line and edit it.
   The first three photos also hang on the string on the welcome page.   */
 
const PHOTOS = [
  { file: "photo7.jpg", caption: "Ethereal ✨" },
  { file: "photo8.jpg", caption: "Sunshine ☀️" },
  { file: "photo2.jpg", caption: "Mesmerizing 🦢" },
  { file: "photo6.jpg", caption: "Jellybean" },
  { file: "photo3.jpg", caption: "Dreamyyy 💗" },
  { file: "photo4.jpg", caption: "Adorable 🎀" },
  { file: "photo5.jpg", caption: "Enchanting 🦋" },
  { file: "photo1.jpg", caption: "Divine 💌" },
];
 
/* ---------- THE LOCKED COUNTER ----------
   The website opens at midnight at the start of this day, and stays open
   afterwards. Write it as year-month-day.
 
   To look inside before then, use the pass below.                       */
const OPENS_ON = "2027-01-22";
 
/* The secret pass that opens the website early. Type it on the locked
   page, or add ?pass=purnoja to the end of the address.
   Capital letters don't matter.                                         */
const EARLY_PASS = "purnoja";
 
/* What the bunny on guard says, one after another */
const BUNNY_SAYS = [
  "Nice try! It's still locked.",
  "I can't be bribed. Well... maybe with a carrot. 🥕",
  "Good things are worth the wait. 💗",
  "Come back when the counter says zero!",
];
 
/* When you two met. "2026-02" counts the months. If you remember the
   exact day, write it like "2026-02-14" and it counts the days instead. */
const FRIENDS_SINCE = "2026-02";
 
/* ---------- WHAT THE KITTY SAYS ----------
   Tap the kitty on the first page to see these, one after another.      */
const KITTY_SAYS = [
  "Meow! Happy birthday, Mehu! 🎀",
  "Someone very lucky lives with you.",
  "Birthday rule: you get the biggest slice of cake. 🍰",
  "You make our home a happier place. 💗",
  "Psst... there's a letter waiting for you!",
];
 
/* ---------- THE MEMORY GIFTS ----------
   Each line is one gift box. Four to eight look best.
     title  the name of the memory
     words  what you want to say about it
     photo  a picture from the "images" folder, or "" for no picture      */
const MEMORY_GIFTS = [
  { title: "February", words: "I got a flatmate that month. I didn't know I was getting one of my favourite people too." },
  { title: "Thanks", words: "Thank you for helping me remove toxic and unhealthy people from my life" },
  { title: "The random plans", words: "The ones we didn't plan are the ones I remember most."},
  { title: "The endless talks", words: "\"Five more minutes\" has never once meant five minutes with us." },
  { title: "The silly laughs", words: "Nobody else would understand why it was so funny. That's the best part." },
  { title: "The next adventure", words: "This box is empty on purpose. We'll fill it together this year.", photo: "" },
];
 
/* The golden gift that unlocks after all the others */
const AWARD_TITLE = "Best Flatmate Ever";
const AWARD_WORDS = "for sharing food, saying yes to random plans, and making every ordinary day more fun.";
 
/* ---------- THE SCRATCH CARDS ----------
   These are promises to Mehu, so only keep the ones you'll really do!   */
const COUPONS = [
  { picture: "🍜", title: "One food date", words: "You pick the place. It's my treat." },
  { picture: "🗺️", title: "One random adventure", words: "You say when, and I'll say yes." },
  { picture: "🌙", title: "One late-night talk", words: "Snacks included. No sleepy excuses." },
];
 
/* ---------- WISHES AND FORTUNES ----------
   Tap the candles in the first picture to make a wish, and the big gift
   to open a birthday fortune.                                           */
const WISH_WORDS = "Wish made! It's flying up to the stars. ✨";
const FORTUNES = [
  "Your fortune: a food date very soon. 🍜",
  "Your fortune: a random plan will become your favourite day.",
  "Your fortune: so much laughing that your cheeks hurt. 😄",
  "Your fortune: good news is on its way to you. 💌",
  "Your fortune: a year full of soft days and big wins. 🌸",
];
 
/* How loud the music is: 0 is silent, 1 is full volume.
   (iPhones ignore this and use the phone's own volume buttons.)         */
const MUSIC_VOLUME = 0.5;
 
 
/* #####################################################################
   PART B  -  THE MAGIC
   1 Helpers   2 Drawings   3 Confetti   4 Decorations   5 Calm mode
   6 Music   7 Locked counter, menu, page 1   8 Page 2   9 Letter   10 Gallery   11 Memory gifts   12 Scratch cards
   13 Cake
   ##################################################################### */
 
/* ---------- 1. HELPERS ---------- */
 
const $ = (id) => document.getElementById(id);                        // find by id
const random = (min, max) => min + Math.random() * (max - min);       // random number
const pick = (list) => list[Math.floor(Math.random() * list.length)]; // random item
const photoPath = (file) => "images/" + file;                          // where photos live
const root = document.documentElement;
const isCalm = () => root.classList.contains("calm");                 // less motion?
 
 
// Show a hidden page, glide to it, and tell screen readers where we are
function openPage(id, focusOn) {
  const page = $(id);
  page.classList.add("is-open");
  requestAnimationFrame(() => {
    page.scrollIntoView({ behavior: isCalm() ? "auto" : "smooth" });
    focusOn.focus({ preventScroll: true });
  });
}
 
// Do something once, the first time an element is on screen
function whenSeen(element, action, amount = 0.2) {
  const watcher = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      watcher.disconnect();
      action();
    }
  }, { threshold: amount });
  watcher.observe(element);
}
 
// Confetti from the middle of an element
function burstFrom(element, amount) {
  const box = element.getBoundingClientRect();
  burst(box.left + box.width / 2, box.top + box.height / 2, amount);
}
 
 
/* ---------- 2. DRAWINGS ---------- */
 
// The little 3D pictures that float around
const PICTURES = {
  heart: "images/heart.webp",
  petal: "images/petal.webp",
  bow: "images/bow.webp",
  balloonPink: "images/balloon-pink.webp",
  balloonPearl: "images/balloon-pearl.webp",
  butterfly1: "images/butterfly1.webp",
  butterfly2: "images/butterfly2.webp",
};
function picture(name, className) {
  const image = document.createElement("img");
  image.src = PICTURES[name];
  image.alt = "";
  image.className = className;
  image.draggable = false;
  return image;
}
 
// A four-pointed twinkle
function sparkle(className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("class", className);
  svg.innerHTML = '<path d="M50 0Q55 45 100 50 55 55 50 100 45 55 0 50 45 45 50 0z"/>';
  return svg;
}
 
 
/* ---------- 3. CONFETTI ---------- */
 
const canvas = $("confetti");
const paint = canvas.getContext("2d");
const petalShape = new Path2D("M0 -7 C7 -3 6 5 0 7 C-6 5 -7 -3 0 -7Z");
const heartShape = new Path2D("M0 7 C-10 0 -7 -8 -2 -7 Q0 -6 0 -3 Q0 -6 2 -7 C7 -8 10 0 0 7Z");
const starShape = new Path2D("M0 -9 Q1 -1 9 0 Q1 1 0 9 Q-1 1 -9 0 Q-1 -1 0 -9Z");
const shapes = { petal: petalShape, heart: heartShape, star: starShape };
let pieces = [];
let confettiRunning = false;
let lastFrame = 0;
 
function fitConfetti() {
  const sharpness = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * sharpness;
  canvas.height = window.innerHeight * sharpness;
  paint.setTransform(sharpness, 0, 0, sharpness, 0, 0);
}
window.addEventListener("resize", fitConfetti);
fitConfetti();
 
function addPiece(x, y, speedX, speedY, special = {}) {
  pieces.push({
    x, y, speedX, speedY,
    size: random(0.8, 1.5), angle: random(0, 6), spin: random(-6, 6), flip: random(0, 6),
    shape: pick(["paper", "petal", "heart"]),
    colour: pick(["#e0337a", "#f58db4", "#ffd9e4", "#ffffff", "#ffd98a", "#d9b8f5"]),
    life: random(2.5, 4.5),                    // seconds
    gravity: 420,
    ...special,
  });
  if (!confettiRunning) {
    confettiRunning = true;
    lastFrame = performance.now();
    requestAnimationFrame(drawConfetti);
  }
}
 
// An explosion from one point
function burst(x, y, amount = 60, power = 520) {
  if (isCalm()) return;
  for (let i = 0; i < amount; i++) {
    const direction = random(0, Math.PI * 2);
    const speed = random(0.2, 1) * power;
    addPiece(x, y, Math.cos(direction) * speed, Math.sin(direction) * speed - power * 0.4);
  }
}
 
// A puff of gold and white sparkles that drifts upwards
function sparkleBurst(x, y, amount = 10, power = 190) {
  if (isCalm()) return;
  for (let i = 0; i < amount; i++) {
    const direction = random(0, Math.PI * 2);
    const speed = random(0.3, 1) * power;
    addPiece(x, y, Math.cos(direction) * speed, Math.sin(direction) * speed, {
      shape: "star", gravity: -40, life: random(0.6, 1.5), size: random(0.5, 1.5),
      colour: pick(["#ffffff", "#ffe08a", "#ffd0e0", "#fff3c9"]),
    });
  }
}
// Every tap or click sparkles
document.addEventListener("pointerdown", (event) => sparkleBurst(event.clientX, event.clientY));
 
// Confetti falling from the top
let rainTimer = 0;
function confettiRain(seconds) {
  if (isCalm()) return;
  clearInterval(rainTimer);
  const end = performance.now() + seconds * 1000;
  rainTimer = setInterval(() => {
    const perDrop = window.innerWidth < 700 ? 4 : 9;
    for (let i = 0; i < perDrop; i++) addPiece(random(0, window.innerWidth), -15, random(-60, 60), random(60, 200));
    if (performance.now() > end || isCalm()) clearInterval(rainTimer);
  }, 90);
}
 
function drawConfetti(now) {
  const time = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  paint.clearRect(0, 0, window.innerWidth, window.innerHeight);
 
  for (const p of pieces) {
    p.speedY = (p.speedY + p.gravity * time) * (1 - 1.6 * time);   // gravity, then air
    p.speedX *= 1 - 1.4 * time;
    p.x += p.speedX * time;
    p.y += p.speedY * time;
    p.angle += p.spin * time;
    p.flip += 7 * time;
    p.life -= time;
 
    paint.save();
    paint.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
    paint.translate(p.x, p.y);
    paint.rotate(p.angle);
    paint.fillStyle = p.colour;
    if (p.shape === "paper") {
      paint.scale(p.size, p.size * Math.cos(p.flip));        // paper turning over
      paint.fillRect(-4, -6, 8, 12);
    } else {
      paint.scale(p.size, p.size);
      paint.fill(shapes[p.shape]);
    }
    paint.restore();
  }
 
  pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 30);
  confettiRunning = pieces.length > 0;                       // rest when it's over
  if (confettiRunning) requestAnimationFrame(drawConfetti);
  else paint.clearRect(0, 0, window.innerWidth, window.innerHeight);
}
 
 
/* ---------- 4. DECORATIONS ---------- */
 
// Adds floating things to a page. "setup" can change each one a little.
function scatter(pageId, amount, makeOne, sizes, times, setup = () => {}) {
  const sky = document.querySelector(`#${pageId} .sky`);
  for (let i = 0; i < amount; i++) {
    const item = makeOne(i);
    const time = random(...times);
    item.style.setProperty("--size", random(...sizes) + "px");
    item.style.setProperty("--time", time + "s");
    item.style.setProperty("--delay", -random(0, time) + "s");
    item.style.setProperty("--rest", random(5, 90) + "%");
    item.style.left = random(0, 95) + "%";
    setup(item, i);
    sky.append(item);
  }
}
 
// Some hearts are far away and small, some are close, big and a little blurry
const addHearts = (page, n) => scatter(page, n, () => picture("heart", "heart"), [20, 44], [14, 24], (item, i) => {
  if (i % 5 === 4) { item.classList.add("is-close"); item.style.setProperty("--size", random(60, 84) + "px"); }
});
const addPetals = (page, n) => scatter(page, n, () => picture("petal", "petal"), [18, 34], [14, 26]);
// White and gold twinkles. Phones get fewer, so they stay smooth.
const addSparkles = (page, n) => scatter(page, window.innerWidth < 700 ? Math.round(n * 0.6) : n, (i) => sparkle(i % 3 ? "sparkle" : "sparkle is-gold"), [9, 28], [1, 2.8], (item) => { item.style.top = random(3, 94) + "%"; });
// Now and then a shooting star flies past
const addShootingStars = (page, n) => scatter(page, n, () => {
  const star = document.createElement("i");
  star.className = "shooting-star";
  return star;
}, [90, 150], [8, 13], (item, i) => {
  item.style.left = random(25, 95) + "%";
  item.style.top = (i * 14 + random(2, 12)) + "%";
});
const addButterflies = (page, n) => scatter(page, n, (i) => {
  const butterfly = document.createElement("span");
  butterfly.append(picture(i % 2 ? "butterfly1" : "butterfly2", ""));
  butterfly.className = "butterfly";
  return butterfly;
}, [64, 104], [10, 17], (item) => {
  item.style.left = random(4, 60) + "%";
  item.style.top = random(14, 70) + "%";
});
// Balloons rise along the sides. Tap one to pop it!
const addBalloons = (page, n) => scatter(page, n, (i) => picture(i % 2 ? "balloonPearl" : "balloonPink", "balloon"), [74, 120], [18, 28], (item, i) => {
  item.style.left = i % 2 ? "auto" : random(-3, 7) + "%";
  item.style.right = i % 2 ? random(-3, 7) + "%" : "auto";
  item.addEventListener("click", (event) => {
    burst(event.clientX, event.clientY, 35, 380);
    item.style.visibility = "hidden";
    setTimeout(() => { item.style.visibility = ""; }, 5000);
  });
});
 
addHearts("lock", 9);     addPetals("lock", 7);     addSparkles("lock", 30);    addButterflies("lock", 3);
addHearts("welcome", 8);  addPetals("welcome", 8);  addSparkles("welcome", 30); addButterflies("welcome", 3);
addHearts("surprise", 8); addPetals("surprise", 5); addSparkles("surprise", 24); addBalloons("surprise", 2);
addHearts("letter", 9);   addPetals("letter", 9);   addSparkles("letter", 18);   addButterflies("letter", 2);
addHearts("gallery", 7);  addPetals("gallery", 9);  addSparkles("gallery", 24); addButterflies("gallery", 2);
addHearts("gifts", 7);    addPetals("gifts", 6);     addSparkles("gifts", 26);   addButterflies("gifts", 2);
addHearts("coupons", 7);  addPetals("coupons", 7);  addSparkles("coupons", 22); addButterflies("coupons", 2);
addHearts("wish", 8);     addPetals("wish", 6);     addSparkles("wish", 30);    addButterflies("wish", 2);
 
addShootingStars("lock", 3); addShootingStars("welcome", 2); addShootingStars("surprise", 2); addShootingStars("letter", 2); addShootingStars("gifts", 2); addShootingStars("coupons", 2); addShootingStars("wish", 3);
 
// Glints on the birthday title
[[6, 34, 26], [34, 6, 18], [52, 44, 30], [71, 12, 20], [93, 38, 28], [28, 82, 20], [84, 86, 18]].forEach(([x, y, size], i) => {
  const glint = sparkle(i % 2 ? "sparkle is-gold" : "sparkle");
  glint.setAttribute("aria-hidden", "true");
  glint.style.cssText = `position: absolute; left: ${x}%; top: ${y}%; width: ${size}px; --time: ${random(0.9, 1.9)}s; --delay: ${-random(0, 2)}s`;
  $("welcomeTitle").append(glint);
});
 
// The welcome picture comes alive: glowing candles and fairy lights.
// Numbers are "across, down, size" inside the 1672 x 941 picture.
const scene = $("scene");
const percent = (x, y) => `left: ${(x / 1672) * 100}%; top: ${(y / 941) * 100}%;`;
[[440, 278, 120], [469, 291, 90], [518, 260, 150], [578, 280, 120], [623, 294, 100],
 [98, 775, 210], [90, 66, 70], [366, 851, 80], [649, 859, 70], [983, 824, 60], [1303, 833, 80]].forEach(([x, y, size]) => {
  const light = document.createElement("span");
  light.className = "light";
  light.style.cssText = percent(x, y) + `width: ${(size / 1672) * 100}%; --time: ${random(0.7, 1.8)}s; --delay: ${-random(0, 2)}s`;
  scene.append(light);
});
// The first three photos hang on the string
[[428, 86, 64, 72, 16], [514, 126, 64, 74, 10], [612, 170, 61, 68, 2]].forEach(([x, y, w, h, turn], i) => {
  if (!PHOTOS[i]) return;
  const photo = document.createElement("img");
  photo.className = "hanging-photo";
  photo.alt = "";
  photo.onerror = () => photo.remove();
  photo.src = photoPath(PHOTOS[i].file);
  photo.style.cssText = percent(x, y) + `width: ${(w / 1672) * 100}%; height: ${(h / 941) * 100}%; transform: translate(-50%, -50%) rotate(${turn}deg)`;
  scene.append(photo);
});
 
// Soft 3D depth: near things follow the mouse more than far things.
// This only runs with a mouse, so phones stay light and smooth.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const layers = [
    [scene, (x, y) => `scale(1.03) translate(${x * -9}px, ${y * -6}px)`],
    [document.querySelector("#welcome .sky"), (x, y) => `translate(${x * 20}px, ${y * 13}px)`],
    [$("welcomeTitle"), (x, y) => `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -6}deg)`],
    [$("giftStage"), (x, y) => `perspective(900px) rotateY(${x * 9}deg) rotateX(${y * -5}deg)`],
    [$("cakeStage"), (x, y) => `perspective(1200px) rotateY(${x * 7}deg)`],
  ];
  let waiting = false;
  window.addEventListener("pointermove", (event) => {
    if (isCalm() || waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      const x = (event.clientX / window.innerWidth) * 2 - 1;      // -1 left, 1 right
      const y = (event.clientY / window.innerHeight) * 2 - 1;     // -1 top, 1 bottom
      layers.forEach(([element, move]) => { element.style.transform = move(x, y); });
    });
  }, { passive: true });
}
 
// Decorations rest when their page is off screen
const sleepWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle("is-asleep", !entry.isIntersecting));
});
document.querySelectorAll(".page").forEach((page) => sleepWatcher.observe(page));
 
// Sparkles follow the mouse or finger
let lastDust = 0;
document.addEventListener("pointermove", (event) => {
  if (isCalm() || event.timeStamp - lastDust < 45) return;
  lastDust = event.timeStamp;
  const dust = sparkle("dust");
  dust.style.cssText = `left: ${event.clientX}px; top: ${event.clientY}px; fill: ${pick(["#fff", "#ffe3a8", "#ffd0e0"])}; --size: ${random(10, 22)}px; --x: ${random(-24, 24)}px`;
  document.body.append(dust);
  setTimeout(() => dust.remove(), 900);
}, { passive: true });
 
 
/* ---------- 5. CALM MODE ---------- */
 
function showMotionState() {
  $("motionButton").textContent = isCalm() ? "Play motion" : "Pause motion";
}
function setCalm(calm) {
  root.classList.toggle("calm", calm);
  if (calm) {
    pieces = [];                               // clear any confetti
    if (typing) finishLetter();                // show the rest of the letter
  }
  showMotionState();
}
$("motionButton").addEventListener("click", () => setCalm(!isCalm()));
// React if the device setting changes while the page is open
const motionSetting = window.matchMedia("(prefers-reduced-motion: reduce)");
if (motionSetting.addEventListener) motionSetting.addEventListener("change", (event) => setCalm(event.matches));
showMotionState();
 
 
/* ---------- 6. MUSIC ---------- */
 
const music = $("music");
let musicChosen = false;                       // has Mehu used the music button?
 
function playMusic() {
  music.volume = MUSIC_VOLUME;
  const start = music.play();
  if (start) start.catch(showMusicState);      // missing or blocked: stay quiet
}
function showMusicState() {
  $("musicButton").classList.toggle("is-playing", !music.paused);
  $("musicLabel").textContent = music.paused ? "Play music" : "Pause music";
}
music.addEventListener("play", showMusicState);
music.addEventListener("pause", showMusicState);
$("musicButton").addEventListener("click", () => {
  musicChosen = true;
  if (music.paused) playMusic(); else music.pause();
});
 
// Pause when she switches to another tab or app, and carry on afterwards
let resumeMusic = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    resumeMusic = !music.paused;
    music.pause();
  } else if (resumeMusic) {
    playMusic();
  }
});
 
 
/* ---------- 7. THE LOCKED COUNTER, THE MENU AND PAGE 1 ---------- */
 
const address = new URLSearchParams(location.search);
const isRightPass = (words) => EARLY_PASS.trim() !== "" &&
  (words || "").trim().toLowerCase() === EARLY_PASS.trim().toLowerCase();
const [openYear, openMonth, openDay] = OPENS_ON.split("-").map(Number);
let opensAt = new Date(openYear, openMonth - 1, openDay);
if (isRightPass(address.get("pass"))) {
  // The pass opens it now. Adding &open=soon counts down from 10 seconds
  // instead, so you can watch the lock open.
  opensAt = new Date(Date.now() + (address.get("open") === "soon" ? 10500 : 0));
}
if (Number.isNaN(opensAt.getTime())) {
  console.warn("OPENS_ON in script.js should look like 2027-01-22");
  opensAt = new Date();                        // never lock Mehu out by mistake
}
 
const twoDigits = (number) => String(number).padStart(2, "0");
function setTile(id, value) {
  const tile = $(id);
  if (tile.textContent === value) return;
  tile.textContent = value;
  tile.classList.remove("tick");
  void tile.offsetWidth;                       // lets the little hop play again
  tile.classList.add("tick");
}
 
let isUnlocked = false;
let countdownTimer = 0;
function updateCountdown() {
  const left = Math.max(0, Math.ceil((opensAt - Date.now()) / 1000));   // seconds to go
  setTile("days", String(Math.floor(left / 86400)));
  setTile("hours", twoDigits(Math.floor(left / 3600) % 24));
  setTile("minutes", twoDigits(Math.floor(left / 60) % 60));
  setTile("seconds", twoDigits(left % 60));
  if (left === 0) unlock();
}
 
// The counter reached zero: the heart lock opens and the button wakes up
function unlock() {
  if (isUnlocked) return;
  isUnlocked = true;
  clearInterval(countdownTimer);
  $("lock").classList.add("is-unlocked");
  $("lockTitle").textContent = "It's time, Mehu!";
  $("lockWords").textContent = "The wait is over. Come in!";
  $("guardWords").textContent = "You may enter now. 💗";
  $("openButton").textContent = "Open it 💗";
  $("openButton").classList.remove("is-waiting");
  $("openButton").removeAttribute("aria-disabled");
  $("passToggle").hidden = true;
  $("passForm").hidden = true;
  burstFrom($("heartLock"), 70);
  confettiRain(2);
}
countdownTimer = setInterval(updateCountdown, 1000);
updateCountdown();
 
let bunnyLine = 0;
function bunnyTalks(words) {
  if (isUnlocked) return;
  $("guardWords").textContent = words || BUNNY_SAYS[bunnyLine++ % BUNNY_SAYS.length];
  $("guardWords").classList.remove("is-new");
  void $("guardWords").offsetWidth;
  $("guardWords").classList.add("is-new");
}
$("bunnyButton").addEventListener("click", () => bunnyTalks());
 
function shakeLock() {
  $("heartLock").classList.remove("is-shaking");
  void $("heartLock").offsetWidth;
  $("heartLock").classList.add("is-shaking");
}
 
// Opening early with the secret pass
$("passToggle").addEventListener("click", () => {
  $("passToggle").hidden = true;
  $("passForm").hidden = false;
  $("passBox").focus();
});
$("passForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (isRightPass($("passBox").value)) {
    unlock();
    $("openButton").focus();
  } else {
    shakeLock();
    bunnyTalks("Hmm, that's not the pass. Try again!");
    $("passBox").select();
  }
});
 
$("openButton").addEventListener("click", () => {
  if (!isUnlocked) {                           // still locked: the lock wiggles
    shakeLock();
    bunnyTalks();
    return;
  }
  document.title = "Happy Birthday, Mehu! 🎀";
  $("menu").hidden = false;
  $("musicButton").hidden = false;
  $("lock").classList.remove("is-open");       // the counter's job is done
  $("welcome").classList.add("is-open");
  window.scrollTo(0, 0);
  $("welcomeTitle").focus({ preventScroll: true });
  showFriendship();
  setTimeout(() => confettiRain(1.6), 900);
});
 
function openSurprise() {
  openPage("surprise", $("surpriseTitle"));
  whenSeen($("giftStage"), () => setTimeout(unwrapGift, isCalm() ? 0 : 1100), 0.6);
}
$("startButton").addEventListener("click", () => {
  burstFrom($("startButton"), 80);
  if (!musicChosen) playMusic();               // a tap is what lets music start
  openSurprise();
});
$("downButton").addEventListener("click", () => $("startButton").click());
 
// ----- How long you have been friends -----
function showFriendship() {
  const [year, month, day] = FRIENDS_SINCE.split("-").map(Number);
  const now = new Date();
  let amount;
  let unit;
  if (day) {
    amount = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(year, month - 1, day)) / 86400000);
    unit = "day";
  } else {
    amount = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month;
    unit = "month";
  }
  if (!(amount > 0)) { $("friendship").hidden = true; return; }
  const words = (count) => `${count} ${unit}${count === 1 ? "" : "s"} of friendship, and counting 💗`;
  $("friendship").textContent = words(amount);
  if (isCalm()) return;
  const start = performance.now() + 700;       // count up from zero
  (function countUp(time) {
    const part = Math.min(1, Math.max(0, (time - start) / 1600));
    $("friendship").textContent = words(Math.round(amount * (1 - (1 - part) ** 3)));
    if (part < 1) requestAnimationFrame(countUp);
  })(performance.now());
}
 
// ----- Three little surprises in the picture -----
const bubble = $("bubble");
let bubbleTimer = 0;
 
// Shows words in a speech bubble just above a button
function say(words, button) {
  const box = button.getBoundingClientRect();
  const page = $("welcome").getBoundingClientRect();
  bubble.textContent = words;
  bubble.classList.remove("is-shown");
  const half = bubble.offsetWidth / 2;
  const middle = box.left + box.width / 2 - page.left;
  const left = Math.max(half + 10, Math.min(page.width - half - 10, middle));   // stay on screen
  bubble.style.left = left + "px";
  bubble.style.bottom = page.bottom - box.top + 12 + "px";
  bubble.style.setProperty("--tail", middle - left + "px");
  bubble.classList.add("is-shown");
  button.classList.add("is-found");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("is-shown"), 6000);
}
 
let kittyLine = 0;
$("kittyButton").addEventListener("click", () => {
  say(KITTY_SAYS[kittyLine++ % KITTY_SAYS.length], $("kittyButton"));
  burstFrom($("kittyButton"), 16);
});
 
$("candlesButton").addEventListener("click", () => {
  say(WISH_WORDS, $("candlesButton"));
  const box = $("candlesButton").getBoundingClientRect();
  for (let i = 0; i < 5; i++) {
    setTimeout(() => sparkleBurst(box.left + box.width * (0.1 + i * 0.2), box.top + box.height * 0.3, 16, 260), i * 110);
  }
});
 
let lastFortune = "";
$("fortuneButton").addEventListener("click", () => {
  const choices = FORTUNES.filter((words) => words !== lastFortune);
  lastFortune = pick(choices.length ? choices : FORTUNES);
  say(lastFortune, $("fortuneButton"));
  burstFrom($("fortuneButton"), 30);
});
 
// The menu: Home, Message, Memories, Gifts, Wish
const menuButtons = document.querySelectorAll("[data-visit]");
const visits = {
  home: () => openPage("welcome", $("welcomeTitle")),
  message: () => { if (letterOpened) openPage("letter", $("paper")); else openSurprise(); },
  memories: () => openPage("gallery", $("galleryTitle")),
  gifts: () => openPage("gifts", $("giftsTitle")),
  wish: () => openWish(),
};
menuButtons.forEach((button) => button.addEventListener("click", () => {
  followTyping = false;                        // don't pull her back to the letter
  visits[button.dataset.visit]();
}));
// Light up the menu button for the page in the middle of the screen
const pageNames = { welcome: "home", surprise: "message", letter: "message", gallery: "memories", gifts: "gifts", coupons: "gifts", wish: "wish" };
const menuWatcher = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    menuButtons.forEach((button) => {
      if (button.dataset.visit === pageNames[entry.target.id]) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll(".page").forEach((page) => menuWatcher.observe(page));
 
 
/* ---------- 8. PAGE 2: THE GIFT ---------- */
 
const gift = $("giftStage");
 
function unwrapGift() {
  if (gift.classList.contains("is-unwrapped")) return;
  gift.classList.add("is-unwrapped");
  burstFrom(gift, 60);
}
 
let letterOpened = false;
function openLetter() {
  const needsUnwrapping = !gift.classList.contains("is-unwrapped");
  unwrapGift();
  // Give the lid, then the envelope, a moment to open
  const wait = isCalm() || letterOpened ? 0 : needsUnwrapping ? 1100 : 0;
  setTimeout(() => {
    gift.classList.add("is-reading");
    setTimeout(() => {
      openPage("letter", $("paper"));
      if (!letterOpened) whenSeen($("paper"), typeLetter, 0.1);
      letterOpened = true;
    }, isCalm() || letterOpened ? 0 : 1200);
  }, wait);
}
$("letterButton").addEventListener("click", openLetter);
gift.addEventListener("click", () => {
  if (gift.classList.contains("is-unwrapped")) openLetter(); else unwrapGift();
});
 
 
/* ---------- 9. THE LETTER ---------- */
 
// Splits text into letters without breaking emoji
const splitLetters = (text) => (window.Intl && Intl.Segmenter)
  ? Array.from(new Intl.Segmenter().segment(text), (part) => part.segment)
  : Array.from(text);
 
// The whole letter is on the page from the start, just see-through.
// Typing colours it in, so nothing jumps and screen readers get it all.
const paragraphs = LETTER.trim().split(/\n\s*\n/).map((text) => {
  const p = document.createElement("p");
  const typed = document.createElement("span");
  const waiting = document.createElement("span");
  waiting.className = "waiting";
  waiting.textContent = text;
  p.append(typed, waiting);
  $("letterText").append(p);
  return { typed, waiting, letters: splitLetters(text) };
});
 
const cursor = document.createElement("span");
cursor.className = "cursor";
let typing = false;
let letterDone = false;
let followTyping = true;                       // keep the newest line on screen
 
function typeLetter() {
  if (letterDone) return;
  if (isCalm()) { finishLetter(); return; }
  typing = true;
  let which = 0;
  let count = 0;
 
  function next() {
    if (letterDone) return;
    const now = paragraphs[which];
    if (!now) { finishLetter(); return; }
    if (count === 0) now.typed.after(cursor);
    count++;
    now.typed.textContent = now.letters.slice(0, count).join("");
    now.waiting.textContent = now.letters.slice(count).join("");
 
    const letter = now.letters[count - 1];
    let pause = random(16, 38);
    if (letter === ",") pause = 130;           // little breaths, like real writing
    if (".!?".includes(letter)) pause = 300;
    if (count === now.letters.length) { which++; count = 0; pause = 480; }
 
    if (followTyping) {
      const below = cursor.getBoundingClientRect().bottom - window.innerHeight * 0.78;
      if (below > 0) window.scrollBy({ top: below + window.innerHeight * 0.25, behavior: "smooth" });
    }
    setTimeout(next, pause);
  }
  setTimeout(next, 700);
}
 
// If she scrolls by herself, stop moving the page for her
["wheel", "touchmove", "keydown"].forEach((name) => {
  window.addEventListener(name, () => { if (typing) followTyping = false; }, { passive: true });
});
 
function finishLetter() {
  if (letterDone) return;
  letterDone = true;
  typing = false;
  cursor.remove();
  paragraphs.forEach(({ typed, waiting, letters }) => {
    typed.textContent = letters.join("");
    waiting.textContent = "";
  });
  $("afterLetter").hidden = false;             // here come the flowers
  if (document.activeElement === $("skipButton")) $("galleryButton").focus({ preventScroll: true });
  $("skipButton").hidden = true;
}
$("skipButton").addEventListener("click", finishLetter);
$("bouquet").addEventListener("click", () => burstFrom($("bouquet"), 60));
$("galleryButton").addEventListener("click", () => openPage("gallery", $("galleryTitle")));
 
 
/* ---------- 10. PAGE 3: THE GALLERY ---------- */
 
const tilts = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 3, -1.5, 2];
$("photoGrid").dataset.count = PHOTOS.length;
 
PHOTOS.forEach((photo, number) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <button class="polaroid" type="button">
      <img loading="lazy" decoding="async" width="900" height="900">
      <span></span>
    </button>`;
  const card = item.querySelector("button");
  const image = item.querySelector("img");
  card.style.setProperty("--tilt", tilts[number % tilts.length] + "deg");
  card.prepend(picture(number % 2 ? "bow" : "heart", number % 2 ? "pin pin-bow" : "pin"));
  image.alt = photo.alt || "";
  image.addEventListener("error", () => card.classList.add("is-missing"));
  image.src = photoPath(photo.file);
  item.querySelector("span").textContent = photo.caption;
  card.setAttribute("aria-haspopup", "dialog");
  card.addEventListener("click", () => { showPhoto(number); viewer.showModal(); $("viewerNext").focus(); });
  $("photoGrid").append(item);
  whenSeen(item, () => setTimeout(() => item.classList.add("is-seen"), (number % 4) * 110), 0.1);
});
 
// The large viewer: buttons, arrow keys, Escape and swiping all work
const viewer = $("viewer");
let current = 0;
function showPhoto(number) {
  current = (number + PHOTOS.length) % PHOTOS.length;        // loops around
  const photo = PHOTOS[current];
  $("viewerImage").src = photoPath(photo.file);
  $("viewerImage").alt = photo.alt || photo.caption;
  $("viewerCaption").textContent = photo.caption;
}
$("viewerBack").addEventListener("click", () => showPhoto(current - 1));
$("viewerNext").addEventListener("click", () => showPhoto(current + 1));
$("viewerClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(current - 1);
  if (event.key === "ArrowRight") showPhoto(current + 1);
});
let swipeStart = 0;
viewer.addEventListener("touchstart", (event) => { swipeStart = event.touches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - swipeStart;
  if (Math.abs(distance) > 50) showPhoto(current + (distance < 0 ? 1 : -1));
});
 
$("giftsButton").addEventListener("click", () => openPage("gifts", $("giftsTitle")));
 
function openWish() {
  openPage("wish", $("wishTitle"));
  if ($("cakeStage").classList.contains("is-seen")) return;
  whenSeen($("cakeStage"), () => {
    $("cakeStage").classList.add("is-seen");   // the cake pops in
    setTimeout(celebrate, 1300);
  }, 0.4);
}
$("wishButton").addEventListener("click", openWish);
 
 
/* ---------- 11. PAGE 4: MEMORY GIFTS ---------- */
 
const boxes = [];
let goldenBox = null;
let openedBox = null;                          // the box whose memory is showing
 
// Builds one 3D gift box from three pictures: inside, front and lid
function makeBox(extraClass, name) {
  const item = document.createElement("li");
  item.innerHTML = `
    <button class="mini-gift ${extraClass}" type="button">
      <span class="mini-stage" aria-hidden="true">
        <img class="gift-layer" src="images/gift-back.webp" alt="" loading="lazy">
        <img class="mini-heart" src="images/heart.webp" alt="" loading="lazy">
        <img class="gift-layer gift-front" src="images/gift-front.webp" alt="" loading="lazy">
        <img class="gift-layer gift-lid" src="images/gift-lid.webp" alt="" loading="lazy">
      </span>
      <span class="mini-name"></span>
    </button>`;
  const box = item.querySelector("button");
  box.querySelector(".mini-name").textContent = name;
  $("giftGrid").append(item);
  return box;
}
 
const boxesLeft = () => boxes.filter((box) => !box.classList.contains("is-opened")).length;
function showGiftCount() {
  const left = boxesLeft();
  $("giftCount").textContent = left
    ? `${boxes.length - left} of ${boxes.length} opened`
    : "The golden gift is unlocked! ✨";
  if (!left && goldenBox.classList.contains("is-locked")) {
    goldenBox.classList.remove("is-locked");
    goldenBox.querySelector(".mini-name").textContent = "Open me!";
    goldenBox.scrollIntoView({ behavior: isCalm() ? "auto" : "smooth", block: "center" });
    burstFrom(goldenBox, 70);
  }
}
 
// Lifts the lid, then shows what's inside
function openBox(box, show) {
  if (openedBox) return;
  openedBox = box;
  const firstTime = !box.classList.contains("is-opened");
  box.classList.add("is-opened");
  if (firstTime) burstFrom(box, 40);
  setTimeout(show, firstTime && !isCalm() ? 750 : 0);
}
 
const keepsake = $("keepsake");
MEMORY_GIFTS.forEach((memory, number) => {
  const box = makeBox(["is-pink", "is-lilac", "is-peach"][number % 3], "Gift " + (number + 1));
  boxes.push(box);
  box.addEventListener("click", () => openBox(box, () => {
    const photo = $("keepsakePhoto");
    photo.hidden = !memory.photo;
    if (memory.photo) {
      const known = PHOTOS.find((item) => item.file === memory.photo);
      photo.onerror = () => { photo.hidden = true; };        // no picture? words only
      photo.alt = (known && (known.alt || known.caption)) || "";
      photo.src = photoPath(memory.photo);
    }
    $("keepsakeTitle").textContent = memory.title;
    $("keepsakeWords").textContent = memory.words;
    box.querySelector(".mini-name").textContent = memory.title;
    keepsake.showModal();
  }));
});
 
const award = $("award");
$("awardTitle").textContent = AWARD_TITLE;
$("awardWords").textContent = AWARD_WORDS;
goldenBox = makeBox("is-golden is-locked", "Locked");
goldenBox.addEventListener("click", () => {
  if (goldenBox.classList.contains("is-locked")) {
    const left = boxesLeft();
    $("giftCount").textContent = `Open ${left} more ${left === 1 ? "gift" : "gifts"} to unlock the golden one`;
    return;
  }
  openBox(goldenBox, () => { award.showModal(); celebrate(); });
});
showGiftCount();
 
$("keepsakeClose").addEventListener("click", () => keepsake.close());
$("awardClose").addEventListener("click", () => award.close());
[keepsake, award].forEach((dialog) => {
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { openedBox = null; showGiftCount(); });
});
$("couponsButton").addEventListener("click", () => openPage("coupons", $("couponsTitle")));
 
 
/* ---------- 12. PAGE 5: SCRATCH CARDS ---------- */
 
COUPONS.forEach((coupon) => {
  const item = document.createElement("li");
  item.className = "coupon";
  item.innerHTML = `
    <div class="coupon-card">
      <div class="coupon-inside" aria-hidden="true">
        <span class="coupon-picture"></span><strong></strong><span class="coupon-words"></span>
      </div>
      <canvas class="coupon-cover" width="600" height="400" aria-hidden="true"></canvas>
    </div>
    <button class="coupon-button" type="button">Reveal it for me</button>`;
  const inside = item.querySelector(".coupon-inside");
  item.querySelector(".coupon-picture").textContent = coupon.picture;
  item.querySelector("strong").textContent = coupon.title;
  item.querySelector(".coupon-words").textContent = coupon.words;
  $("couponGrid").append(item);
 
  // Paint the glittery cover
  const cover = item.querySelector("canvas");
  const brush = cover.getContext("2d", { willReadFrequently: true });
  const foil = brush.createLinearGradient(0, 0, 600, 400);
  [[0, "#f9a8c6"], [0.35, "#fde0ea"], [0.6, "#f48bb3"], [1, "#e7b6ee"]].forEach(([stop, colour]) => foil.addColorStop(stop, colour));
  brush.fillStyle = foil;
  brush.fillRect(0, 0, 600, 400);
  for (let i = 0; i < 90; i++) {
    brush.save();
    brush.translate(random(0, 600), random(0, 400));
    const size = random(0.4, 1.7);
    brush.scale(size, size);
    brush.fillStyle = pick(["#ffffff", "#ffe69a", "#fff3f7"]);
    brush.globalAlpha = random(0.5, 1);
    brush.fill(starShape);
    brush.restore();
  }
 
  let revealed = false;
  let rubs = 0;
  // The words wait for the handwriting font to arrive
  const lettering = '600 46px "Playpen Sans", "Bradley Hand", "Comic Sans MS", cursive';
  const writeWords = () => {
    if (rubs) return;                          // already being scratched
    brush.fillStyle = "#591635";
    brush.textAlign = "center";
    brush.font = lettering;
    brush.fillText("Scratch me", 300, 215);
  };
  document.fonts.load(lettering, "Scratch me").then(writeWords, writeWords);
 
  function reveal() {
    if (revealed) return;
    revealed = true;
    item.classList.add("is-revealed");
    inside.removeAttribute("aria-hidden");
    const button = item.querySelector(".coupon-button");
    button.textContent = "It's yours! 💗";
    button.setAttribute("aria-label", `${coupon.title}. ${coupon.words}`);
    burstFrom(cover, 45);
  }
  item.querySelector(".coupon-button").addEventListener("click", reveal);
 
  // Rub the cover away
  let last = null;
  const spot = (event) => {
    const box = cover.getBoundingClientRect();
    return [((event.clientX - box.left) / box.width) * 600, ((event.clientY - box.top) / box.height) * 400];
  };
  function rub(event) {
    const [x, y] = spot(event);
    brush.globalCompositeOperation = "destination-out";
    brush.lineWidth = 78;
    brush.lineCap = "round";
    brush.beginPath();
    brush.moveTo(...(last || [x, y]));
    brush.lineTo(x + 0.1, y);
    brush.stroke();
    last = [x, y];
    if (++rubs % 6 === 0) checkCover();
  }
  // When about half is gone, the rest melts away
  function checkCover() {
    const dots = brush.getImageData(0, 0, 600, 400).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < dots.length; i += 4 * 97) { total++; if (dots[i] < 40) clear++; }
    if (clear / total > 0.45) reveal();
  }
  cover.addEventListener("pointerdown", (event) => { cover.setPointerCapture(event.pointerId); last = null; rub(event); });
  cover.addEventListener("pointermove", (event) => { if (last) rub(event); });
  ["pointerup", "pointercancel"].forEach((name) => cover.addEventListener(name, () => { last = null; if (!revealed) checkCover(); }));
});
 
 
/* ---------- 13. PAGE 6: THE CAKE ---------- */
 
const candles = [];
for (let i = 1; i <= 5; i++) {
  const candle = document.createElement("button");
  candle.type = "button";
  candle.className = "candle";
  candle.setAttribute("aria-label", "Blow out candle " + i);
  candle.innerHTML = '<img src="images/candle.webp" alt=""><span class="flame"></span><span class="smoke"></span>';
  candle.addEventListener("click", () => {
    if (candle.classList.contains("is-out")) return;
    candle.classList.add("is-out");
    candle.setAttribute("aria-label", "Candle " + i + " is out");
    const left = candles.filter((c) => !c.classList.contains("is-out")).length;
    $("candleHint").textContent = left ? left + (left === 1 ? " candle" : " candles") + " to go..." : "Your wish is on its way ✨";
    if (left === 0) celebrate();
  });
  $("candles").append(candle);
  candles.push(candle);
}
 
// Two confetti cannons and a long confetti rain
function celebrate() {
  const w = window.innerWidth, h = window.innerHeight;
  burst(w * 0.15, h * 0.6, 80, 800);
  sparkleBurst(w * 0.5, h * 0.4, 40, 520);
  setTimeout(() => burst(w * 0.85, h * 0.6, 80, 800), 250);
  confettiRain(4);
}
 
$("celebrateButton").addEventListener("click", () => {
  candles.forEach((candle, i) => {             // light the candles again
    candle.classList.remove("is-out");
    candle.setAttribute("aria-label", "Blow out candle " + (i + 1));
  });
  $("candleHint").textContent = "Make a wish, then tap the candles to blow them out.";
  celebrate();
});
 