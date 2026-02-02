// CS50C - Eloquent JavaScript Ch. 2 Exercise 3

myChessBoard(8);

myChessBoard(12);

function myChessBoard(size) {
  // set up string variable
  let z = "";
  // two loops are needed so we can loop to render characters in one line
  // and then loop again to create additional lines
  
  // outer loop is there to render as many rows as we want
  let r = 1;
  while ( r <= size ) {
  
    // inner loop creates each character in the current row
    let c = 1;
    while ( c <= size ) {
  
      // we need to decide if we are outputting a space or a number sign
      if ( c % 2 == r % 2) {
        // z = z +
        z += "#";
      } else {
        z += " ";
      }
  
      c++;
    }
  
    // backslash-n is escape character sequence for a new line
    z += "\n";
  
    r++;
  }
  
  console.log(z);
}