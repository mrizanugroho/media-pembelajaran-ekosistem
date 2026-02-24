// ===============================
// DATA SOAL
// ===============================
const questions = [
  {
    question: "Yang termasuk komponen biotik di bawah ini adalah ...",
    answers: ["Air", "Batu", "Pohon", "Cahaya"],
    correct: 2
  },
  {
    question: "Cahaya matahari termasuk komponen ...",
    answers: ["Biotik", "Abiotik", "Organik", "Sintetik"],
    correct: 1
  },
  {
    question: "Hewan pemakan tumbuhan disebut ...",
    answers: ["Karnivora", "Herbivora", "Omnivora", "Dekomposer"],
    correct: 1
  },
  {
    question: "Jamur berperan sebagai ...",
    answers: ["Produsen", "Konsumen", "Dekomposer", "Parasit"],
    correct: 2
  },
  {
    question: "Produsen dalam ekosistem adalah ...",
    answers: ["Tumbuhan hijau", "Hewan", "Jamur", "Bakteri"],
    correct: 0
  },
{
  question: "Hubungan makan dimakan disebut ...",
  answers: ["Simbiosis", "Rantai makanan", "Habitat", "Ekologi"],
  correct: 1
},
{
  question: "Tempat hidup makhluk hidup disebut ...",
  answers: ["Habitat", "Populasi", "Komunitas", "Ekosistem"],
  correct: 0
},
{
  question: "Semua makhluk hidup sejenis disebut ...",
  answers: ["Individu", "Populasi", "Komunitas", "Ekosistem"],
  correct: 1
},
{
  question: "Pemakan segalanya disebut ...",
  answers: ["Herbivora", "Karnivora", "Omnivora", "Produsen"],
  correct: 2
},
{
  question: "Jika konsumen meningkat tajam maka ...",
  answers: [
    "Produsen meningkat",
    "Produsen menurun",
    "Dekomposer hilang",
    "Ekosistem stabil"
  ],
  correct: 1
}
  
];

let currentQuestion = 0;
let answersUser = Array(questions.length).fill(null);
let ragu = Array(questions.length).fill(false);

// ELEMENT
const questionText = document.getElementById("questionText");
const answerBox = document.querySelector(".answers");
const numberButtons = document.querySelectorAll(".num");
const btnNext = document.querySelector(".btn-next");
const btnPrev = document.querySelector(".btn-prev");
const btnFlag = document.querySelector(".btn-flag");
const soalLabel = document.querySelector(".soal-label");

// ===============================
// LOAD SOAL
// ===============================
function loadQuestion(newIndex, direction = "next") {

  const card = document.querySelector(".question-card");

  // arah keluar
  if(direction === "next"){
    card.classList.add("slide-out-left");
  } else {
    card.classList.add("slide-out-right");
  }

  setTimeout(()=>{

    currentQuestion = newIndex;
    const q = questions[currentQuestion];

    soalLabel.textContent = `Soal ${currentQuestion + 1} dari ${questions.length}`;
    questionText.textContent = q.question;
    answerBox.innerHTML = "";

    q.answers.forEach((ans, i) => {
      const div = document.createElement("div");
      div.className = "answer";
      div.innerHTML = `<span class="choice">${String.fromCharCode(65+i)}</span> ${ans}`;

      if (answersUser[currentQuestion] === i) {
        div.classList.add("selected");
      }

      div.addEventListener("click", () => pilihJawaban(i));
      answerBox.appendChild(div);
    });

    updateNomor();

    // reset class keluar
    card.classList.remove("slide-out-left","slide-out-right");

    // arah masuk
    if(direction === "next"){
      card.classList.add("slide-in-right");
    } else {
      card.classList.add("slide-in-left");
    }

    setTimeout(()=>{
      card.classList.remove("slide-in-right","slide-in-left");
    }, 250);

  }, 200);
}

function pilihJawaban(i) {
  answersUser[currentQuestion] = i;

  const allAnswers = document.querySelectorAll(".answer");

  allAnswers.forEach((el, index) => {
    el.classList.remove("selected");
    if(index === i){
      el.classList.add("selected");
    }
  });

  updateNomor(); // update warna nomor saja
}

// ===============================
// NOMOR SOAL
// ===============================
function updateNomor() {
  numberButtons.forEach((btn, i) => {
    btn.classList.remove("active","answered","ragu");

    if (i === currentQuestion) {
      btn.classList.add("active");
      return;
    }

    // PRIORITAS
    if (answersUser[i] !== null) {
      btn.classList.add("answered"); // HIJAU MENANG
    } 
    else if (ragu[i]) {
      btn.classList.add("ragu"); // KUNING hanya jika belum dijawab
    }
  });
}

numberButtons.forEach((btn,i)=>{
  btn.addEventListener("click", ()=>{

    if(i === currentQuestion) return;

    const direction = i > currentQuestion ? "next" : "prev";
    loadQuestion(i, direction);

  });
});

// ===============================
// NAV BUTTON
// ===============================
btnNext.onclick = () => {
  if(currentQuestion < questions.length-1){
    loadQuestion(currentQuestion + 1, "next");
  }
};

btnPrev.onclick = () => {
  if(currentQuestion > 0){
    loadQuestion(currentQuestion - 1, "prev");
  }
};

// ===============================
// RAGU RAGU
// ===============================
btnFlag.onclick = () => {
  ragu[currentQuestion] = !ragu[currentQuestion];
  updateNomor();
}

// ===============================
// TIMER 10 MENIT
// ===============================
let time = 300; // 10 menit
const timerEl = document.querySelector(".timer");
let timerInterval = setInterval(updateTimer, 1000);

function updateTimer(){

  let min = Math.floor(time/60);
  let sec = time % 60;

  timerEl.textContent =
    `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

  // warna merah saat < 1 menit
  if(time <= 60){
    timerEl.style.background = "#e74c3c";
  }

  if(time <= 0){
    clearInterval(timerInterval);
    autoSubmit();
    return;
  }

  time--;
}

// LOAD PERTAMA
loadQuestion(currentQuestion);

const resultModal = document.getElementById("resultModal");
const finalScore = document.getElementById("finalScore");
const scoreDetail = document.getElementById("scoreDetail");
const btnNextQuiz = document.getElementById("btnNextQuiz");
const btnReview = document.getElementById("btnReview");

document.querySelector(".btn-finish").onclick = showResult;

function showResult(){

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  questions.forEach((q,i)=>{
    
    if(answersUser[i] === null || answersUser[i] === undefined){
      unanswered++;
    }
    else if(answersUser[i] === q.correct){
      correct++;
    }
    else{
      wrong++;
    }

  });

  const score = Math.round((correct / questions.length) * 100);

  finalScore.textContent = score;
  scoreDetail.textContent =
    `Benar: ${correct} | Salah: ${wrong} | Kosong: ${unanswered}`;

  resultModal.classList.add("show");
}

function autoSubmit(){
  showResult();   // langsung munculin modal

  // disable semua tombol
  document.querySelectorAll("button").forEach(btn=>{
    btn.disabled = true;
  });
}

btnReview.onclick = () => {
  resultModal.classList.remove("show");
};

document.getElementById("btnNextQuiz")
?.addEventListener("click", function () {
    window.location.href = this.dataset.url;
});