// ========================= PERSONALIZE AQUI =========================
// Data oficial: 15/02/2024
const relationshipStart = "2024-02-15";

// Quiz com 5 perguntas
const quizQuestions = [
  {
    q: "Quando nos conhecemos?",
    a: ["14/02/2024", "15/02/2024", "02/03/2024"],
    correct: 1
  },
  {
    q: "Onde tudo começou?",
    a: ["Na escola", "No shopping", "Na praça"],
    correct: 0
  },
  {
    q: "Quando foi nosso primeiro encontro?",
    a: ["15/02/2024", "25/02/2024", "02/03/2024"],
    correct: 2
  },
  {
    q: "Que dia especial marca os seus 18 anos?",
    a: ["19 de Dezembro", "25 de Dezembro", "15 de Fevereiro"],
    correct: 0
  },
  {
    q: "Qual é a minha coisa favorita em você, Nanda?",
    a: ["Seu sorriso, sua força e o seu jeitinho", "Seu sono", "Seu atraso"],
    correct: 0
  }
];

// Carrossel preparado para 9 fotos (fotos/foto-01.jpg até fotos/foto-09.jpg)
const memories = [
  { src: "fotos/foto-01.jpg", title: "15/02/2024 — Onde tudo começou", text: "O dia em que nossos caminhos se cruzaram na escola e tudo mudou para melhor." },
  { src: "fotos/foto-02.jpg", title: "02/03/2024 — Nosso primeiro encontro", text: "O friozinho na barriga e a certeza de que eu queria viver muitos outros momentos com você." },
  { src: "fotos/foto-03.jpg", title: "Nossos sorrisos favoritos", text: "Escreva aqui o que aconteceu nesse dia especial." },
  { src: "fotos/foto-04.jpg", title: "Um dia inesquecível", text: "Cada detalhe ao seu lado vira uma memória que eu guardo com carinho." },
  { src: "fotos/foto-05.jpg", title: "Meu lugar favorito no mundo", text: "Não importa onde a gente esteja, se eu estiver com você já é o melhor lugar." },
  { src: "fotos/foto-06.jpg", title: "Nossas risadas", text: "Obrigado por tornar até os dias comuns tão leves e divertidos." },
  { src: "fotos/foto-07.jpg", title: "Crescendo juntos", text: "Cada capítulo nosso fica ainda mais bonito com o passar do tempo." },
  { src: "fotos/foto-08.jpg", title: "Sintonia perfeita", text: "Um registro de nós dois sendo exatamente quem somos juntos." },
  { src: "fotos/foto-09.jpg", title: "18 anos da Maria Fernanda ♡", text: "Celebrando sua nova fase, seus sonhos e tudo que ainda vamos viver lado a lado." },
  { src: "fotos/foto-10.jpg", title: "TÍTULO DA FOTO 10", text: "Escreva aqui a legenda especial dessa décima foto." }
];
// ===================================================================

// 1. TELA DE ENTRADA: K ♡ MF
const gateScreen = document.getElementById("gateScreen");
const mainSite = document.getElementById("mainSite");
const unlockForm = document.getElementById("unlockForm");
const input1 = document.getElementById("inputInitial1");
const input2 = document.getElementById("inputInitial2");
const gateError = document.getElementById("gateError");

input1.addEventListener("input", () => {
  gateError.textContent = "";
  if (input1.value.trim().length >= 1) input2.focus();
});
input2.addEventListener("input", () => { gateError.textContent = ""; });

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val1 = input1.value.trim().toUpperCase();
  const val2 = input2.value.trim().toUpperCase();

  if (val1 === "K" && val2 === "MF") {
    gateScreen.classList.add("unlocking");
    spawnCelebration(24);
    setTimeout(() => {
      gateScreen.classList.add("hidden");
      mainSite.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 550);
  } else {
    gateError.textContent = "Ops! Dica: K ♡ MF 😉";
    const card = gateScreen.querySelector(".gate-card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
});

// 2. ELEMENTOS FLUTUANTES
const floatingLayer = document.getElementById("floatingLayer");
const symbols = ["✦", "❄", "♡", "✨", "♥"];
for (let i = 0; i < 24; i++) {
  const el = document.createElement("span");
  const sym = symbols[i % symbols.length];
  el.className = "floater";
  el.textContent = sym;
  el.style.color = sym === "✦" || sym === "✨" ? "#f5d08a" : (sym === "❄" ? "#ffffff" : "#e88fb0");
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = (12 + Math.random() * 16) + "px";
  el.style.animationDuration = (14 + Math.random() * 16) + "s";
  el.style.animationDelay = (-Math.random() * 25) + "s";
  floatingLayer.appendChild(el);
}

function spawnCelebration(amount) {
  for (let i = 0; i < amount; i++) {
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = i % 3 === 0 ? "🎂" : (i % 2 === 0 ? "💗" : "✨");
    el.style.left = (10 + Math.random() * 80) + "%";
    el.style.fontSize = (16 + Math.random() * 16) + "px";
    el.style.animationDuration = (4 + Math.random() * 4) + "s";
    el.style.animationDelay = (Math.random() * 0.6) + "s";
    floatingLayer.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }
}

// 3. QUIZ (5 PERGUNTAS)
let questionIndex = 0, score = 0, selectedAnswer = null;
const questionText = document.getElementById("questionText");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextQuestion");

function renderQuestion() {
  const item = quizQuestions[questionIndex];
  selectedAnswer = null;
  nextBtn.disabled = true;
  nextBtn.style.opacity = "0.5";
  questionText.textContent = item.q;
  document.getElementById("questionNumber").textContent = `Pergunta ${questionIndex + 1} de ${quizQuestions.length}`;
  document.getElementById("progressBar").style.width = `${(questionIndex / quizQuestions.length) * 100}%`;
  answersEl.innerHTML = "";

  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      selectedAnswer = index;
      [...answersEl.children].forEach((el) => el.classList.remove("selected"));
      button.classList.add("selected");
      nextBtn.disabled = false;
      nextBtn.style.opacity = "1";
    });
    answersEl.appendChild(button);
  });

  nextBtn.textContent = questionIndex === quizQuestions.length - 1 ? "Ver resultado ♡" : "Próxima pergunta";
}

nextBtn.addEventListener("click", () => {
  if (selectedAnswer === null) return;
  if (selectedAnswer === quizQuestions[questionIndex].correct) score++;
  questionIndex++;

  if (questionIndex < quizQuestions.length) {
    renderQuestion();
  } else {
    document.getElementById("quizContent").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");
    document.getElementById("progressBar").style.width = "100%";
    document.getElementById("scoreText").textContent =
      `Você acertou ${score} de ${quizQuestions.length}, Maria! Mas a verdade é que, quando o assunto é você e a nossa história, cada lembrança já vale nota máxima.`;
    spawnCelebration(18);
  }
});

function restartQuiz() {
  questionIndex = 0;
  score = 0;
  document.getElementById("quizContent").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  renderQuestion();
}
renderQuestion();

// 4. CARROSSEL COM 9 FOTOS + SWIPE NO CELULAR
let slideIndex = 0;
const image = document.getElementById("slideImage");
const placeholder = document.getElementById("photoPlaceholder");
const dots = document.getElementById("dots");
const photoCounter = document.getElementById("photoCounter");
const photoFrame = document.getElementById("photoFrame");

function showSlide(index) {
  slideIndex = (index + memories.length) % memories.length;
  const memory = memories[slideIndex];

  image.style.display = "block";
  placeholder.style.display = "none";
  image.src = memory.src;
  image.alt = memory.title;

  image.onerror = () => {
    image.style.display = "none";
    placeholder.style.display = "grid";
  };

  placeholder.innerHTML = `<div><strong>Adicione nossa foto ${slideIndex + 1} ♡</strong>Arquivo esperado: <code>${memory.src}</code></div>`;
  photoCounter.textContent = `${slideIndex + 1} / ${memories.length}`;
  document.getElementById("slideTitle").textContent = memory.title;
  document.getElementById("slideText").textContent = memory.text;

  dots.innerHTML = "";
  memories.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === slideIndex ? " active" : "");
    dot.setAttribute("aria-label", `Ir para foto ${i + 1}`);
    dot.addEventListener("click", () => showSlide(i));
    dots.appendChild(dot);
  });
}

document.getElementById("prevSlide").addEventListener("click", () => showSlide(slideIndex - 1));
document.getElementById("nextSlide").addEventListener("click", () => showSlide(slideIndex + 1));

let touchStartX = 0;
photoFrame.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
photoFrame.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 40) showSlide(diff < 0 ? slideIndex + 1 : slideIndex - 1);
}, { passive: true });

showSlide(0);

// 5. CONTADOR DE RELACIONAMENTO (15/02/2024)
function updateCounter() {
  const start = new Date(relationshipStart + "T00:00:00");
  const now = new Date();
  if (Number.isNaN(start.getTime()) || start > now) return;

  let years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(start.getFullYear() + years);
  if (anniversary > now) years--;

  const totalMs = now - start;
  const totalDays = Math.floor(totalMs / 86400000);
  const totalHours = Math.floor(totalMs / 3600000);
  const totalMinutes = Math.floor(totalMs / 60000);

  document.getElementById("years").textContent = years;
  document.getElementById("days").textContent = totalDays;
  document.getElementById("hours").textContent = totalHours;
  document.getElementById("minutes").textContent = totalMinutes;
}
updateCounter();
setInterval(updateCounter, 30000);

// 6. ABRA QUANDO: CARTÕES QUE REVELAM AO CLICAR
document.querySelectorAll(".hug-card").forEach((card) => {
  const toggleCard = () => {
    const isOpen = card.classList.toggle("revealed");
    card.setAttribute("aria-expanded", String(isOpen));
  };
  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard();
    }
  });
});

// 7. ENVELOPE INTERATIVO DE ANIVERSÁRIO & NATAL
const christmasEnvelope = document.getElementById("christmasEnvelope");
const christmasLetter = document.getElementById("christmasLetter");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");

function openChristmasEnvelope() {
  christmasEnvelope.classList.add("opened");
  christmasLetter.classList.add("open");
  spawnCelebration(32);
}

christmasEnvelope.addEventListener("click", openChristmasEnvelope);
christmasEnvelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openChristmasEnvelope();
  }
});

closeEnvelopeBtn.addEventListener("click", () => {
  christmasLetter.classList.remove("open");
  christmasEnvelope.classList.remove("opened");
});
