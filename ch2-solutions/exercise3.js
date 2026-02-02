// exercise 3 js code goes here

// 1. define a variable to hold the string characters that will # # # # \n  # # # #

let z = '';

let r = 1;

// 2. first loop makes rows
while
( r < 9 )
{
    // console.log(r);

    // 3. second loop inside first make each character in the column
    let c = 1;

    while
    ( c < 9 )
    {
        // console.log(r + " " + c);

        // check to see if both c and r are even or odd numbers
        if
        ( c % 2 === r % 2 )
        {
            // c is even
            z = z + "#";
        }
        else
        {
            // c is odd
            z = z + " ";
        }

        c++;
    }

    // after loop making columns is done, add a new line
    z = z + "\n";

    r++;
}

// 4. after both loops have run 8 times each, display value in z
console.log(z);