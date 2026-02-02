// define question and answers in two separate arrays
// with this data model, we have to certain both arrays have same length
const questions = [
  "What color is the sky?",
  "What planet are you on?",
  "Is 2020 a leap year?"
];
const answers = [
  "blue",
  "earth",
  "yes"
];

// index position to use for current question and answer from arrays
var turn = 0;

// attach our function named checkAnswer to button click
document.getElementById("submit").addEventListener("click", checkAnswer);

// show first question after the page has fully loaded
showQuestion();

// function that can show the current question and its possible answers
function showQuestion() {
  // set the counter
  document.getElementById("counter").innerHTML = turn + 1;

  // show question text by using array notation to find value by index position
  document.getElementById("question").innerHTML = questions[turn];
}

// function to handle event when user clicks submit button
function checkAnswer() {
    // use array notation to find answer value by index in array
    if ( document.getElementById("answer").value == answers[turn] ) {
      document.getElementById("message").innerHTML = "Correct answer!";
      nextQuestion();
    } else {
      // wrong answer
      document.getElementById("message").innerHTML = "Wrong answer!";
    }
}

// show another if one is available
function nextQuestion() {
  turn++;
  if ( turn < questions.length ) {
    showQuestion();
  }
}        
