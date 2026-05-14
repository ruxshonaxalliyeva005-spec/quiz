let questions = [];        
let currentQuestion = 0;  
let score = 0;           

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

fetch("https://opentdb.com/api.php?amount=10&difficulty=easy&type=multiple")
  .then(res => res.json())
  .then(data => {
    questions = data.results;
    showQuestion();
  });


function showQuestion() {

  answersEl.innerHTML = "";
  resultEl.innerHTML = "";

  let current = questions[currentQuestion];

  questionEl.innerHTML = current.question;


  let options = [
    ...current.incorrect_answers,
    current.correct_answer
  ];

 
  options.sort(() => Math.random() - 0.5);


  options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerHTML = option;

    btn.addEventListener("click", () => {
      checkAnswer(btn, current.correct_answer);
    });

    answersEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, correctAnswer) {
  const allButtons = answersEl.querySelectorAll("button");

  allButtons.forEach(btn => {
    btn.disabled = true;

   
    if (btn.innerHTML === correctAnswer) {
      btn.classList.add("correct");
    }
  });


  if (selectedBtn.innerHTML === correctAnswer) {
    score += 0.5; 
  } else {
    selectedBtn.classList.add("wrong");
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});


function showResult() {
  questionEl.innerHTML = "Quiz tugadi 🎉";
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";

  resultEl.innerHTML = `
    To'g'ri javoblar soni: ${score / 0.5} ta <br>
    Umumiy ball: ${score}
  `;
}
