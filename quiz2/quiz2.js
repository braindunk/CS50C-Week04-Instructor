// define question and answers in an array of object values
// object holds dataset for a question, its possible answers, and correct answer
// outer array holds collection of these objects
const data = [
  {
    question: "What is the addition operator?",
    answers: [ "-", "+", "/", "*" ],
    correct_choice: 1
  },
  {
    question: "What is the object name for a web page?",
    answers: [ "window", "location", "document", "navigator" ],
    correct_choice: 2
  }
];

// keep track of which question is current
var turn = 0;

// show first question after the page has fully loaded
showQuestion();

// function that can show the current question and its possible answers
function showQuestion() {
  // set the counter
  document.getElementById("counter").innerHTML = turn + 1;

  // show question text
  document.getElementById("question").innerHTML = data[turn].question;

  // render buttons for answers
  document.getElementById("answers").innerHTML = "";
  for ( let index in data[turn].answers ) {
  // 1. Create the button and set text to answer text
  var button = document.createElement("button");
  button.innerHTML = data[turn].answers[index];

  // 2. Append button element into html document model
  var parent = document.getElementById("answers");
  parent.appendChild(button);

  // 3. Add event handler (2 args: event and function to perform)
  button.addEventListener(
    "click", 
    function() {
        checkAnswer(index);
    }
  );
  }
}

function checkAnswer(choice) {
    // handle event when user clicks an answer: right or wrong?
    // decide which answer is correct and attach a click event to that answer
    if ( choice == data[turn].correct_choice ) {
      document.getElementById("wrong").innerHTML = "";
      document.getElementById("right").innerHTML = "Correct answer!";
      nextQuestion();
    } else {
      // set another click - a different one for clicking a wrong button
      document.getElementById("wrong").innerHTML = "Wrong answer!";
      document.getElementById("right").innerHTML = "";
      nextQuestion();
    }
}

// show another if one is available
function nextQuestion() {
  turn++;
  if ( turn < data.length ) {
    showQuestion();
  }
}        
