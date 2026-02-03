const questions = [
  "Do we have amazing memories together?",
  "Are we basically the best duo ever?",
  "Have we laughed way too hard at dumb stuff?",
  "Is this game kinda cute?"
];

let currentQuestion = -1;

const questionEl = document.getElementById("question");
const progressEl = document.getElementById("progress");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const clickSound = document.getElementById("clickSound");
const confettiSound = document.getElementById("confettiSound");

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function playClick() {
  clickSound.currentTime = 0;
  clickSound.play();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    questionEl.textContent = questions[currentQuestion];
    progressEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  } else {
    finalQuestion();
  }
}

function finalQuestion() {
  questionEl.innerHTML = "💖 Will you be my Valentine? 💖";
  progressEl.textContent = "";
}

yesBtn.addEventListener("click", () => {
  playClick();

  if (currentQuestion === -1) {
    nextQuestion();
    return;
  }

  if (currentQuestion < questions.length) {
    nextQuestion();
  } else {
    celebrate();
  }
});

noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

function celebrate() {
  questionEl.innerHTML = "🥰 YAY!! Best answer ever 💕";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  confettiSound.play();
  launchConfetti();
}

function launchConfetti() {
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.y += c.d;

    if (c.y > canvas.height) confetti.splice(i, 1);
  });

  if (confetti.length > 0) {
    requestAnimationFrame(animateConfetti);
  }
}