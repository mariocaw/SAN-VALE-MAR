const noBtn = document.getElementById("noBtn");
const music = document.getElementById("music");

noBtn.addEventListener("touchstart", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 120 - 60;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function acceptLove() {
  // Vibración (celular)
  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200]);
  }

  // Música
  music.play();

  // Abrir carta
  document.getElementById("letter").style.height = "260px";

  // Gatito feliz
  const cat = document.getElementById("catImage");
  cat.src = "https://i.imgur.com/3ZQ3ZzN.png";
  cat.style.transform = "scale(1.2) rotate(5deg)";

  // Cambiar texto
  document.getElementById("question").innerText =
    "Sabía que dirías que sí, Marielena 😻💖";

  // Quitar botones
  document.getElementById("buttons").style.display = "none";

  // Corazones
  setInterval(createHeart, 300);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 10 + 18 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}
