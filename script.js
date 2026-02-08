const popSound = document.getElementById("popSound");
const bgMusic = document.getElementById("bgMusic");

/* ⌨️ Typing question */
const text = "Will you be mine… forever? 🥺💍";
let i = 0;

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 80);
  }
}
typeText();

/* 😳 No button runs away */
let teaseLines = [
  "Arre arre 😆",
  "Sochna mana hai 😂",
  "Button sharma gaya 🙈",
  "Itna bhaav kyu 😜"
];

function moveNo() {
  const noBtn = document.getElementById("noBtn");
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  const tease = document.getElementById("tease");
  tease.innerText =
    teaseLines[Math.floor(Math.random() * teaseLines.length)];
    popSound.currentTime = 0;
    popSound.play();

}

/* 💖 Yes clicked */
function yesClicked() {
  // pop sound
  popSound.currentTime = 0;
  popSound.play();

  // result message
  document.getElementById("result").innerHTML =
    "Yayyy! 🥰💖<br>You just made me the happiest person ever!";

  // hide buttons & tease
  document.getElementById("buttons").style.display = "none";
  document.getElementById("tease").innerText = "";

  // confetti
  launchConfetti();

  // 💌 shayari typing animation
  const shayariText =
    "Main tumse pyaar ka waada lafzon mein nahi kar sakta,💕\n" +
    "Par har din tumhe chunte rehne ka hausla rakhta hoon. 💖\n" +
    "Agar zindagi ko kisi ke saath likhna hi mohabbat hai,\n" +
    "Kya tum meri har kal wali kahani banogi? 🤍💍";

  typeShayari(shayariText, "shayari", 80);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}

setInterval(createHeart, 600);
function launchConfetti() {
  for (let i = 0; i < 30; i++) {
    const conf = document.createElement("div");
    conf.classList.add("confetti");
    conf.innerHTML = "🎉";
    conf.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(conf);

    setTimeout(() => conf.remove(), 3000);
  }
}
let volume = 0;

document.addEventListener("click", () => {
  if (!bgMusic) return;

  bgMusic.muted = false;
  bgMusic.volume = 0;
  bgMusic.play();

  const fade = setInterval(() => {
    if (volume < 0.3) {        // soft romantic level
      volume += 0.02;
      bgMusic.volume = volume;
    } else {
      clearInterval(fade);
    }
  }, 200);
}, { once: true });
function typeShayari(text, elementId, speed = 70) {
  const el = document.getElementById(elementId);
  el.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}
