// Array of quiz question objects (minimum 5 questions required)
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answer: "color"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which built-in method removes whitespace from both ends of a string in JavaScript?",
    answer: "trim"
  },
  {
    question: "What is the output of typeof [] in JavaScript?",
    answer: "object"
  }
];

// Function to run the quiz game
function runQuiz() {
  let score = 0; // Initialize score counter

  // Loop through each question in the quizQuestions array
  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt user for input
    const userAnswer = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`);

    // Handle case where user clicks 'Cancel'
    if (userAnswer === null) {
      alert("Quiz cancelled! Refresh or call runQuiz() to try again.");
      return;
    }

    // Normalize input and correct answer for accurate comparison
    const normalizedInput = userAnswer.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check answer and provide immediate feedback
    if (normalizedInput === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Determine performance message
  let feedbackMessage = "";
  if (score === quizQuestions.length) {
    feedbackMessage = "Perfect score! Outstanding job!";
  } else if (score >= Math.ceil(quizQuestions.length / 2)) {
    feedbackMessage = "Good effort! Keep practicing.";
  } else {
    feedbackMessage = "Keep studying and try again!";
  }

  // Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.\n${feedbackMessage}`);
}

// Start the quiz automatically when pasted into the console
runQuiz();