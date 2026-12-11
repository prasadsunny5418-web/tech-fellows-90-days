
// ========================================
// TASK 1: FOR LOOP
// ========================================

{
    // Prediction:
    // First loop 1 to 10, second 10 to 1,
    // third even numbers and fourth multiples of 5 print karega.

    // A. Numbers 1 to 10

    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    // B. Numbers 10 to 1

    for (let i = 10; i >= 1; i--) {
        console.log(i);
    }

    // C. Even numbers 2 to 20

    for (let i = 2; i <= 20; i += 2) {
        console.log(i);
    }

    // D. Multiples of 5 up to 50

    for (let i = 5; i <= 50; i += 5) {
        console.log(i);
    }

    /*
    RESULTS:
    A: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
    B: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
    C: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
    D: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50
    */
}


// ========================================
// TASK 2: SUM, AVERAGE AND FACTORIAL
// ========================================

{
    // Prediction:
    // Sum 1-100 = 5050
    // Even sum = 2550
    // Average 1-10 = 5.5
    // 5 factorial = 120

    // A. Sum of 1 to 100

    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        sum += i;
    }

    console.log("Sum:", sum);


    // B. Sum of even numbers up to 100

    let evenSum = 0;

    for (let i = 2; i <= 100; i += 2) {
        evenSum += i;
    }

    console.log("Even Sum:", evenSum);


    // C. Average of 1 to 10

    let total = 0;

    for (let i = 1; i <= 10; i++) {
        total += i;
    }

    let average = total / 10;

    console.log("Average:", average);


    // D. Factorial of 5

    let factorial = 1;

    for (let i = 5; i >= 1; i--) {
        factorial *= i;
    }

    console.log("Factorial:", factorial);

    /*
    RESULTS:
    Sum = 5050
    Even Sum = 2550
    Average = 5.5
    Factorial = 120
    */
}


// ========================================
// TASK 3: WHILE LOOP
// ========================================

{
    // Prediction:
    // n will double until it becomes greater than 1000.
    // Digit count of 98765 will be 5.

    // A. Doubling numbers

    let n = 1;
    let count = 0;

    while (n <= 1000) {
        console.log(n);
        n *= 2;
        count++;
    }

    console.log("Values printed:", count);


    // B. Count digits of 98765

    let num = 98765;
    let digitCount = 0;

    while (num > 0) {
        num = Math.floor(num / 10);
        digitCount++;
    }

    console.log("Digit count:", digitCount);

    /*
    RESULTS:
    1, 2, 4, 8, 16, 32, 64, 128,
    256, 512
    Values printed = 10
    Digit count = 5
    */
}


// ========================================
// TASK 4: DO...WHILE MENU
// ========================================

{
    // Prediction:
    // Menu will repeat until option 3 is selected.
    // Cancel will exit the loop.

    let choice;

    do {
        let input = prompt(
            "Choose an option:\n" +
            "1 = Say Hello\n" +
            "2 = Random Number\n" +
            "3 = Exit"
        );

        // Cancel button handling

        if (input === null) {
            console.log("Menu cancelled");
            break;
        }

        choice = Number(input);

        switch (choice) {

            case 1:
                console.log("Hello!");
                break;

            case 2:
                console.log(
                    "Random Number:",
                    Math.floor(Math.random() * 100) + 1
                );
                break;

            case 3:
                console.log("Exiting menu...");
                break;

            default:
                console.log("Invalid option");
        }

    } while (choice !== 3);

    /*
    TEST RESULTS:
    1 → Hello!
    2 → Random number between 1 and 100
    3 → Exit
    5 → Invalid option
    Cancel → Menu cancelled
    */
}


// ========================================
// TASK 5: BREAK AND CONTINUE
// ========================================

{
    // Prediction:
    // Multiples of 3 will be skipped.
    // First number divisible by 7 and 9 is 63.

    // A. Skip multiples of 3

    for (let i = 1; i <= 20; i++) {

        if (i % 3 === 0) {
            continue;
        }

        console.log(i);
    }


    // B. First number divisible by 7 and 9

    for (let i = 1; i <= 100; i++) {

        if (i % 7 === 0 && i % 9 === 0) {
            console.log("First number:", i);
            break;
        }
    }

    /*
    RESULTS:
    A: 1, 2, 4, 5, 7, 8, 10, 11,
       13, 14, 16, 17, 19, 20

    B: 63

    continue skips current iteration.
    break stops the complete loop.
    */
}


// ========================================
// TASK 6: NESTED LOOPS
// ========================================

{
    // Prediction:
    // First a 5x5 multiplication grid,
    // then a right triangle, inverted triangle,
    // and finally a centered pyramid will print.

    // A. Multiplication grid

    for (let i = 1; i <= 5; i++) {

        let line = "";

        for (let j = 1; j <= 5; j++) {
            line += String(i * j).padStart(4, " ");
        }

        console.log(line);
    }


    // B. Right triangle

    for (let i = 1; i <= 5; i++) {

        let line = "";

        for (let j = 1; j <= i; j++) {
            line += "* ";
        }

        console.log(line);
    }


    // C. Inverted triangle

    for (let i = 5; i >= 1; i--) {

        let line = "";

        for (let j = 1; j <= i; j++) {
            line += "* ";
        }

        console.log(line);
    }


    // D. Centered pyramid

    for (let i = 1; i <= 5; i++) {

        let line = "";

        for (let space = 1; space <= 5 - i; space++) {
            line += " ";
        }

        for (let star = 1; star <= (2 * i - 1); star++) {
            line += "*";
        }

        console.log(line);
    }

    /*
    GRID:
       1   2   3   4   5
       2   4   6   8  10
       3   6   9  12  15
       4   8  12  16  20
       5  10  15  20  25

    RIGHT TRIANGLE:
    *
    * *
    * * *
    * * * *
    * * * * *

    INVERTED:
    * * * * *
    * * * *
    * * *
    * *
    *

    PYRAMID:
        *
       ***
      *****
     *******
    *********
    */
}


// ========================================
// TASK 7: LOOPS WITH STRINGS
// ========================================

{
    // Prediction:
    // String will reverse.
    // Hello World has 3 vowels.
    // Madam becomes a palindrome after lowercase.

    // A. Reverse a string

    let original = "JavaScript";
    let reversed = "";

    for (let i = original.length - 1; i >= 0; i--) {
        reversed += original[i];
    }

    console.log("Original:", original);
    console.log("Reversed:", reversed);


    // B. Count vowels

    let word = "Hello World";
    let vowelCount = 0;

    for (let i = 0; i < word.length; i++) {

        let character = word[i].toLowerCase();

        if (
            character === "a" ||
            character === "e" ||
            character === "i" ||
            character === "o" ||
            character === "u"
        ) {
            vowelCount++;
        }
    }

    console.log("Vowels:", vowelCount);


    // C. Palindrome checker

    function checkPalindrome(value) {

        let lowerValue = value.toLowerCase();
        let reverseValue = "";

        for (let i = lowerValue.length - 1; i >= 0; i--) {
            reverseValue += lowerValue[i];
        }

        if (lowerValue === reverseValue) {
            console.log(value, "is a palindrome");
        }
        else {
            console.log(value, "is not a palindrome");
        }
    }

    checkPalindrome("madam");
    checkPalindrome("level");
    checkPalindrome("hello");
    checkPalindrome("Madam");

    /*
    RESULTS:
    Reversed = tpircSavaJ
    Vowels = 3

    madam  → Palindrome
    level  → Palindrome
    hello  → Not palindrome
    Madam  → Palindrome
    */
}


// ========================================
// TASK 8: VALIDATION LOOP
// ========================================

{
    // Prediction:
    // The loop will continue until a valid number
    // between 1 and 10 is entered or Cancel is pressed.

    let invalidAttempts = 0;

    while (true) {

        let input = prompt("Enter a number between 1 and 10:");

        // Cancel button

        if (input === null) {
            console.log("You cancelled the input.");
            break;
        }

        // Empty input

        if (input.trim() === "") {
            console.log("Error: Input cannot be empty.");
            invalidAttempts++;
            continue;
        }

        let number = Number(input);

        // Not a number

        if (isNaN(number)) {
            console.log("Error: Please enter a valid number.");
            invalidAttempts++;
            continue;
        }

        // Out of range

        if (number < 1 || number > 10) {
            console.log("Error: Number must be between 1 and 10.");
            invalidAttempts++;
            continue;
        }

        console.log("Valid number:", number);
        break;
    }

    console.log("Invalid attempts:", invalidAttempts);

    /*
    TEST RESULTS:
    Empty → Input cannot be empty.
    abc → Please enter a valid number.
    15 → Number must be between 1 and 10.
    5 → Valid number: 5
    Cancel → Exit loop.

    Invalid attempts count only incorrect entries.
    */
}


// ========================================
// TASK 9: DIGITS AND PRIMES
// ========================================

{
    // Prediction:
    // Digit sum = 17
    // Reverse = 54321
    // 17 and 29 are prime.
    // 18 and 1 are not prime.

    // A. Sum of digits of 4823

    let num = 4823;
    let digitSum = 0;

    while (num > 0) {

        let digit = num % 10;

        digitSum += digit;

        num = Math.floor(num / 10);
    }

    console.log("Digit sum:", digitSum);


    // B. Reverse number 12345

    let originalNumber = 12345;
    let reverseNumber = 0;

    while (originalNumber > 0) {

        let digit = originalNumber % 10;

        reverseNumber = reverseNumber * 10 + digit;

        originalNumber = Math.floor(originalNumber / 10);
    }

    console.log("Reversed number:", reverseNumber);


    // C. Prime number checker

    function checkPrime(number) {

        if (number <= 1) {
            console.log(number, "is not prime");
            return;
        }

        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(number); i++) {

            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            console.log(number, "is prime");
        }
        else {
            console.log(number, "is not prime");
        }
    }

    checkPrime(17);
    checkPrime(18);
    checkPrime(29);
    checkPrime(1);

    /*
    RESULTS:
    Digit sum = 17
    Reverse = 54321

    17 → Prime
    18 → Not prime
    29 → Prime
    1  → Not prime
    */
}


// ========================================
// TASK 10: DEBUG CHALLENGE
// ========================================

{
    /*
    PORTAL ISSUE:

    The supplied challenge is incomplete.
    It only shows:

    for (let i = 1; i

    Therefore, the original 7 mistakes cannot
    be identified or corrected reliably.

    Below is a separate practice example of
    common loop mistakes, NOT the portal's
    original debug challenge.
    */

    // Prediction:
    // This loop should print 1 to 5.

    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }

    /*
    RESULT:
    1
    2
    3
    4
    5

    Common loop mistakes:

    1. Missing initialization.
    2. Missing condition.
    3. Missing update.
    4. Wrong comparison operator.
    5. Infinite loop.
    6. Incorrect variable name.
    7. Incorrect loop body.
    */
}
