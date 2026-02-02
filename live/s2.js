// CS50C - Eloquent JavaScript Ch. 2 Exercise 2
// FizzBuzz

let y = 1;

while ( y < 101 ) {

  if ( y % 3 == 0 ) {
    // y cleanly divided by 3 with no remainder
    if ( y % 5 == 0 ) {
      // y cleanly divided by 3 and by 5
      console.log("FizzBuzz");
    } else {
      console.log("Fizz");
    }
  } else {
    // y not divisible by 3
    if ( y % 5 == 0 ) {
      // y cleanly divided by 5 with no remainder
      console.log("Buzz");
    } else {
      // y is not div by 3 or 5
      console.log(y);
    }
  }
  // always remember to increment your counter in a while loop to avoid infinite loop
  y++;
}