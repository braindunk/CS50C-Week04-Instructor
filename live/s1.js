// CS50C - Eloquent JavaScript Ch. 2 Exercise 1

// define a variable that holds a string
let x = "";

// use a for() loop to create a control structure to repeat a block of code 7 times
// inside round parens we place 3 expressions separated by end-of-statement ;
// 1: init a counter variable, 2: conditional comparison that is true for loop to run; 
// 3: operation to perform on counter variable after each block is run once
for ( let c=1; c<8; c++ ) {
  x = x + "#";
  console.log(x);
}

x = "";
while ( x.length < 7) {
  x = x + "#";
  console.log(x);
}