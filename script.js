// 1. Connect JavaScript to HTML elements
const questionEl = document.getElementById("question"); // Question text
const answerButtons = document.querySelectorAll(".answer-btn"); // Answer buttons
const feedbackEl = document.getElementById("feedback"); // Feedback text
const nextBtn = document.getElementById("next-btn"); // Next Question button

// 2. Create questions array
const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Paris", "London", "Berlin", "Madrid"],
    correctIndex: 0
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Jupiter", "Venus"],
    correctIndex: 1
  },
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5", "6"],
    correctIndex: 1
  }
];

// 3. Keep track of which question we are on
let currentQuestionIndex = 0;

// 4. Function to display a question
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex]; // get current question

  // Show the question text
  questionEl.textContent = currentQuestion.question;

  // Show all 4 answer choices
  answerButtons.forEach((button, index) => {
    button.textContent = currentQuestion.answers[index]; // set button text
    button.disabled = false; // make buttons clickable
    button.style.backgroundColor = ""; // reset button colors
  });

  // Clear feedback
  feedbackEl.textContent = "";
}

// 5. Handle answer clicks with colors
answerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const currentQuestion = questions[currentQuestionIndex];

    // Check if clicked answer is correct
    if (index === currentQuestion.correctIndex) {
      feedbackEl.textContent = "Correct!";
      button.style.backgroundColor = "green"; // correct answer = green
    } else {
      feedbackEl.textContent = "Wrong!";
      button.style.backgroundColor = "red"; // wrong answer = red
      // Highlight correct answer
      answerButtons[currentQuestion.correctIndex].style.backgroundColor = "green";
    }

    // Disable all buttons after selection
    answerButtons.forEach(btn => btn.disabled = true);
  });
});

// 6. Handle Next Question button
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++; // move to next question

  // Check if there are more questions
  if (currentQuestionIndex < questions.length) {
    showQuestion(); // show next question
  } else {
    // No more questions
    questionEl.textContent = "Quiz finished!";
    feedbackEl.textContent = "Thanks for playing!";
    answerButtons.forEach(btn => btn.style.display = "none"); // hide answer buttons
    nextBtn.style.display = "none"; // hide Next button
  }
});

// 7. Show the first question when page loads
showQuestion();
