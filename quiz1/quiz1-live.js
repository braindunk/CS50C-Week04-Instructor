"use strict";

// define question and answers in two separate arrays
// with this data model, we have to be sure both arrays have same length
const questions = [
  "What color is the sky?",
  "What planet are you on?",
  "Is 2024 a leap year?"
];

const answers = [
  "blue",
  "earth",
  "yes"
];

// index position to use for current question and answer from arrays
let turn = 0;

// show first question after the page has fully loaded
showQuestion();

// function that can show the current question
function showQuestion() {
  // show the counter using turn variable
  document.getElementById("counter").innerHTML = turn + 1;

  // show the question text from the array using array notation to find value by index position
  document.getElementById("question").innerHTML = questions[ turn ];
}

// function to handle event when user clicks submit button
function checkAnswer() {
  let human_answer = document.getElementById("answer").value;
  // let human_answer = document.querySelector("#answer").value;
  let correct_answer = answers[ turn ];
  if ( human_answer.toLowerCase() === correct_answer.toLowerCase() ) {
    document.getElementById("message").innerText = "Correct answer!";
    nextQuestion();
  } else {
    document.getElementById("message").innerHTML = "<em>Wrong answer!</em>";
  }
}

// attach function checkAnswer to the click event of the submit button
let x = document.getElementById("submit");
x.addEventListener( "click", checkAnswer );

// function whose only job is to move to the next question by incrementing value in turn variable
function nextQuestion() {
  turn++;
  if ( turn < questions.length ) {
    showQuestion();
  } else {
    document.getElementById("message").innerHTML = "<strong>Game over!</strong>";
  }
}