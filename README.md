# Prompt Quizzer – JavaScript Console Quiz Game

A lightweight, interactive quiz game built with vanilla JavaScript that runs entirely inside the browser's developer console.

## Features
- **Structured Question Bank:** Uses an array of objects (`quizQuestions`) to store questions and answers cleanly.
- **Input Normalization:** Processes user answers with `.toLowerCase()` and `.trim()` so responses are evaluated accurately regardless of capitalization or accidental leading/trailing spaces.
- **Immediate Feedback:** Uses `prompt()` to collect responses and `alert()` to notify the user immediately whether their answer was right or wrong (displaying the correct answer if missed).
- **Score Tracking:** Tracks correct answers throughout the loop and displays the final score at the end.

## How to Run
1. Open any web browser (Chrome, Edge, Firefox, Brave, etc.).
2. Open Developer Tools (`F12` or `Ctrl + Shift + I` on Windows/Linux, `Cmd + Option + I` on Mac).
3. Switch to the **Console** tab.
4. Copy the contents of `quiz.js`, paste it into the console, and press **Enter**.
5. Answer each question in the popup dialog boxes. To play again after finishing, type `runQuiz()` in the console and press **Enter**.

## Files Included
- `quiz.js` – Core JavaScript logic and question bank.
- `README.md` – Project overview and execution instructions.