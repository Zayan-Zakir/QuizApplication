let question = [
  {
    question: "JavaScript kis type ki language hai?",
    options: ["Compiled", "Interpreted", "Machine", "Assembly"],
    correctAnswer: "Interpreted",
    time: 60,
    marks: 2,
  },
  {
    question: "HTML ka full form kya hai?",
    options: [
      "Hyper Text Makeup Language",
      "Hyper Text Markup Language",
      "High Text Mark Language",
      "Hyper Tool Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
    time: 60,
    marks: 2,
  },
  {
    question: "CSS ka use kis liye hota hai?",
    options: ["Structure", "Styling", "Database", "Logic"],
    correctAnswer: "Styling",
    time: 60,
    marks: 2,
  },
  {
    question: "SQL ka full form kya hai?",
    options: [
      "Structured Query Language",
      "Sequential Query Language",
      "Standard Question Language",
      "Stylish Query Language",
    ],
    correctAnswer: "Structured Query Language",
    time: 60,
    marks: 2,
  },
  {
    question: "JavaScript me array banane ka sahi tariqa konsa hai?",
    options: ["let arr = {}", "let arr = []", "let arr = ()", "let arr = <>"],
    correctAnswer: "let arr = []",
    time: 60,
    marks: 2,
  },
  {
    question: "HTML me image insert karne ka tag konsa hai?",
    options: ["<pic>", "<img>", "<image>", "<src>"],
    correctAnswer: "<img>",
    time: 60,
    marks: 2,
  },
  {
    question: "CSS me background color dene ka property kaunsa hai?",
    options: ["bgcolor", "background-color", "color-background", "bg-color"],
    correctAnswer: "background-color",
    time: 60,
    marks: 2,
  },
  {
    question: "JavaScript me string concatenate ka operator kaunsa hai?",
    options: ["-", "+", "*", "&"],
    correctAnswer: "+",
    time: 60,
    marks: 2,
  },
  {
    question: "PHP ka file extension kya hota hai?",
    options: [".html", ".php", ".py", ".js"],
    correctAnswer: ".php",
    time: 60,
    marks: 2,
  },
  {
    question: "Computer ka brain kise kehte hain?",
    options: ["RAM", "CPU", "GPU", "ROM"],
    correctAnswer: "CPU",
    time: 60,
    marks: 2,
  },
];

let questionIndex = 0;
let totalMarks = 0;
let timeLeft = 0;
let timerId = null;

const displayquestion = document.getElementById("displayquestion");
const displayoption = document.getElementById("displayoption");
const currentQuestionNo = document.getElementById("currentQuestionNO");
const totalQuestionNumber = document.getElementById("totalQuestionNumber");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const timerEl = document.getElementById("timer");
const resultBox = document.getElementById("resultBox");
const finalScore = document.getElementById("finalScore");
const finalTotal = document.getElementById("finalTotal");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

totalQuestionNumber.textContent = question.length;

function disableOptions() {
  [...displayoption.querySelectorAll("button")].forEach((b) => (b.disabled = true));
}

function enableOptions() {
  [...displayoption.querySelectorAll("button")].forEach((b) => (b.disabled = false));
}

function checkAnswer(selected, correct, marks, btn) {
  disableOptions();

  if (selected === correct) {
    totalMarks += marks;
    scoreEl.textContent = totalMarks;
    btn.classList.remove("border-gray-300");
    btn.classList.add("border-emerald-300", "bg-emerald-50");
  } else {
    btn.classList.remove("border-gray-300");
    btn.classList.add("border-rose-300", "bg-rose-50");

    // highlight correct one
    const correctBtn = [...displayoption.children].find((b) => b.dataset.option === correct);
    if (correctBtn) {
      correctBtn.classList.remove("border-gray-300");
      correctBtn.classList.add("border-emerald-300", "bg-emerald-50");
    }
  }
  clearInterval(timerId);
  timerEl.textContent = "Locked";
}

function renderQuuestion() {
  // bounds + UI state
  prevBtn.disabled = questionIndex === 0;
  nextBtn.textContent = questionIndex === question.length - 1 ? "Finish" : "Next →";

  const currentQuestion = question[questionIndex];

  currentQuestionNo.textContent = questionIndex + 1;
  displayquestion.textContent = currentQuestion.question;

  // progress
  const pct = ((questionIndex) / (question.length - 1)) * 100;
  progressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;

  // options (build with DOM to avoid HTML-escaping issues)
  displayoption.innerHTML = "";
  currentQuestion.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.option = opt;
    btn.textContent = opt;
    btn.className =
      "w-full text-left px-4 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition disabled:opacity-60";
    btn.onclick = () => checkAnswer(opt, currentQuestion.correctAnswer, currentQuestion.marks, btn);
    displayoption.appendChild(btn);
  });

  // timer
  clearInterval(timerId);
  timeLeft = currentQuestion.time;
  timerEl.textContent = `${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerEl.textContent = "Time up";
      disableOptions();
    } else {
      timerEl.textContent = `${timeLeft}s`;
    }
  }, 1000);
}

function showResult() {
  document.querySelector("header #score").textContent = totalMarks;
  finalScore.textContent = totalMarks;
  finalTotal.textContent = question.reduce((sum, q) => sum + q.marks, 0);
  resultBox.classList.remove("hidden");
}

function nextQuestion() {
  if (questionIndex < question.length - 1) {
    questionIndex++;
    renderQuuestion();
  } else {
    // finish
    document.querySelector(".bg-white.rounded-2xl.shadow-md").classList.add("opacity-60", "pointer-events-none");
    clearInterval(timerId);
    showResult();
  }
}

function previsousQuestion() {
  if (questionIndex > 0) {
    questionIndex--;
    renderQuuestion();
  }
}

function restartQuiz() {
  questionIndex = 0;
  totalMarks = 0;
  scoreEl.textContent = 0;
  resultBox.classList.add("hidden");
  document.querySelector(".bg-white.rounded-2xl.shadow-md").classList.remove("opacity-60", "pointer-events-none");
  renderQuuestion();
}

renderQuuestion();
