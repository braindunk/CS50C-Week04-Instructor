// exercise 2 js code goes here

// 1. define a variable with a number starting at 1

let y = 1;

// 2. create loop to move thru all values in y from 1 to 100
while
( y <= 100 )
{

    // questions we ask to decide output the number, or fizz, or buzz, or fizzbuzz

    // ask each question separately to start
    if 
    ( y % 3 === 0 ) 
    {
        // y is a multiple of 3
        if
        ( y % 5 === 0 )
        {
            // y is both a multiple of 3 and 5 here
            console.log("FizzBuzz");
        } 
        else 
        {
            // y is only a multiple of 3 and not of 5 here
            console.log("Fizz");
        }
    }
    else
    {
        if
        ( y % 5 === 0 )
        {
            // y is a multiple of 5
            console.log("Buzz");
        }
        else
        {
            console.log(y);
        }
    }
    // to avoid an infinite we must change the value in the var we are comparing for while condition
    // y = y + 1;
    y++;
}