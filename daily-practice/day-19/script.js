
// ========================================
// TASK 1: IF AND ELSE
// ========================================

{
    let age = Number(prompt("Enter age:"));

    if (isNaN(age)) {
        console.log("Invalid age");
    }
    else if (age >= 18) {
        console.log("Adult");
    }
    else {
        console.log("Minor");
    }

    /*
    TEST RESULTS:
    17  → Minor
    18  → Adult
    19  → Adult
    abc → Invalid age

    abc returns NaN, so it is not a valid age.
    */


}


// ========================================
// TASK 2: ELSE IF LADDER
// ========================================

{
    let temperature = Number(prompt("Enter temperature:"));

    if (isNaN(temperature)) {
        console.log("Invalid temperature");
    }
    else if (temperature <= 0) {
        console.log("Freezing");
    }
    else if (temperature <= 15) {
        console.log("Cold");
    }
    else if (temperature <= 30) {
        console.log("Pleasant");
    }
    else {
        console.log("Hot");
    }

    /*
    TEST RESULTS:
    0  → Freezing
    15 → Cold
    30 → Pleasant
    31 → Hot

    WHAT IF 30 IS CHECKED FIRST?

    if (temperature <= 30) {
        console.log("Pleasant");
    }
    else if (temperature <= 0) {
        console.log("Freezing");
    }

    Temperature 0 also satisfies <= 30.
    So it prints Pleasant instead of Freezing.

    Reason:
    First true condition executes.
    Remaining conditions are skipped.
    */
}


// ========================================
// TASK 3 (A): DRIVING ELIGIBILITY
// ========================================

{
    let age = 20;
    let hasLicense = true;

    if (age >= 18 && hasLicense === true) {
        console.log("You can drive");
    }
    else {
        console.log("You cannot drive");
    }

    /*
    TEST RESULTS:

    20, true  → You can drive
    20, false → You cannot drive
    16, true  → You cannot drive
    16, false → You cannot drive
    */
}


// ========================================
// TASK 3 (B): TICKET PRICE
// ========================================

{
    let person1 = { age: 4, isStudent: false };
    let person2 = { age: 10, isStudent: true };
    let person3 = { age: 25, isStudent: false };
    let person4 = { age: 65, isStudent: false };
    let person5 = { age: 15, isStudent: false };
    let person6 = { age: 60, isStudent: true };

    function checkTicket(person) {

        if (person.age < 5) {
            console.log("Free ticket");
        }
        else if (person.isStudent === true || person.age >= 60) {
            console.log("Discounted ticket");
        }
        else {
            console.log("Full price ticket");
        }

    }

    checkTicket(person1);
    checkTicket(person2);
    checkTicket(person3);
    checkTicket(person4);
    checkTicket(person5);
    checkTicket(person6);

    /*
    TEST RESULTS:

    Person 1 → Free ticket
    Person 2 → Discounted ticket
    Person 3 → Full price ticket
    Person 4 → Discounted ticket
    Person 5 → Full price ticket
    Person 6 → Discounted ticket
    */
}


// ========================================
// TASK 4 (A): RANGE CHECKING
// ========================================

{
    let num = Number(prompt("Enter a number:"));

    if (num >= 1 && num <= 100) {
        console.log("Number is between 1 and 100");
    }
    else {
        console.log("Number is outside the range");
    }

    /*
    TEST RESULTS:

    0   → Outside the range
    1   → Between 1 and 100
    100 → Between 1 and 100
    101 → Outside the range

    >= means greater than or equal to.
    <= means less than or equal to.
    && means both conditions must be true.
    */
}


// ========================================
// TASK 4 (B): LEAP YEAR
// ========================================

{
    let year = Number(prompt("Enter a year:"));

    if (
        (year % 4 === 0 && year % 100 !== 0) ||
        year % 400 === 0
    ) {
        console.log("Leap Year");
    }
    else {
        console.log("Not a Leap Year");
    }

    /*
    TEST RESULTS:

    1900 → Not a Leap Year
    2000 → Leap Year
    2024 → Leap Year
    2026 → Not a Leap Year
    */
}


// ========================================
// TASK 5: FIZZBUZZ
// ========================================

{
    let number = Number(prompt("Enter a number:"));

    if (number % 3 === 0 && number % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (number % 3 === 0) {
        console.log("Fizz");
    }
    else if (number % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(number);
    }

    /*
    TEST RESULTS:

    15 → FizzBuzz
    9  → Fizz
    10 → Buzz
    7  → 7

    WHAT IF BOTH CHECK IS AT THE END?

    For 15, first condition (divisible by 3)
    becomes true and prints Fizz.

    Remaining conditions are skipped.

    Therefore, both check must come first.
    */
}


// ========================================
// TASK 6 (A): DAY CHECKER
// ========================================

{
    let day = Number(prompt("Enter day number (1-7):"));

    switch (day) {

        case 1:
            console.log("Monday");
            break;

        case 2:
            console.log("Tuesday");
            break;

        case 3:
            console.log("Wednesday");
            break;

        case 4:
            console.log("Thursday");
            break;

        case 5:
            console.log("Friday");
            break;

        case 6:
        case 7:
            console.log("Weekend");
            break;

        default:
            console.log("Invalid day");
    }

    /*
    TEST RESULTS:

    1 → Monday
    2 → Tuesday
    3 → Wednesday
    4 → Thursday
    5 → Friday
    6 → Weekend
    7 → Weekend
    8 → Invalid day
    */
}


// ========================================
// TASK 6 (B): MONTH DAYS
// ========================================

{
    let month = Number(prompt("Enter month number (1-12):"));

    switch (month) {

        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            console.log("31 days");
            break;

        case 4:
        case 6:
        case 9:
        case 11:
            console.log("30 days");
            break;

        case 2:
            console.log("28 days");
            break;

        default:
            console.log("Invalid month");
    }

    /*
    TEST RESULTS:

    1  → 31 days
    2  → 28 days
    4  → 30 days
    7  → 31 days
    12 → 31 days
    13 → Invalid month

    Number() converts prompt input into number.
    switch uses strict comparison.
    break prevents fall-through.
    */
}


// ========================================
// TASK 7: TERNARY
// ========================================

{
    // A. Pass or Fail

    let marksPass = 45;

    let passResult = marksPass >= 40 ? "Pass" : "Fail";

    console.log(passResult);

    // Output: Pass


    // B. Even or Odd

    let evenOddNumber = 7;

    let evenOddResult =
        evenOddNumber % 2 === 0 ? "Even" : "Odd";

    console.log(evenOddResult);

    // Output: Odd


    // C. Delivery Charge

    let total = 600;

    let deliveryCharge = total >= 500 ? 0 : 40;

    console.log(deliveryCharge);

    // Output: 0


    // D. Pass or Fail using if/else

    let marksIfElse = 45;

    if (marksIfElse >= 40) {
        console.log("Pass");
    }
    else {
        console.log("Fail");
    }

    // Output: Pass


    // E. Nested Ternary

    let nestedMarks = 75;

    let nestedResult = nestedMarks >= 80
        ? "Excellent"
        : nestedMarks >= 40
            ? "Pass"
            : "Fail";

    console.log(nestedResult);

    // Output: Pass

    /*
    WHY IF/ELSE IF IS EASIER TO READ?

    Nested ternary puts multiple conditions
    inside one expression.

    if/else if separates conditions into blocks.

    Therefore, if/else if is easier to read
    when there are multiple outcomes.
    */
}


// ========================================
// TASK 8: USERNAME VALIDATION
// ========================================

{
    let username = prompt("Enter your username:");

    let errors = "";

    // Check 1: Empty or Cancel

    if (username === null || username === "") {
        errors += "Username is required.\n";
    }

    // Check 2, 3 and 4

    if (username !== null) {

        if (username.length < 3) {
            errors += "Username must be at least 3 characters.\n";
        }

        if (username.length > 12) {
            errors += "Username cannot exceed 12 characters.\n";
        }

        if (username.includes(" ")) {
            errors += "Username cannot contain spaces.\n";
        }
    }

    // Final Result

    if (errors === "") {
        console.log(`Welcome, ${username}!`);
    }
    else {
        console.error(errors);
    }

    /*
    TEST RESULTS:

    Cancel          → Username is required.
    Empty           → Username is required.
                      Username must be at least 3 characters.
    "ab"            → Username must be at least 3 characters.
    "asha sharma"   → Username cannot contain spaces.
    "asha123"       → Welcome, asha123!
    13-letter name  → Username cannot exceed 12 characters.
    */
}


// ========================================
// TASK 9: TRUTHY AND FALSY
// ========================================

{
    let values = [
        { name: "0", value: 0 },
        { name: '"0"', value: "0" },
        { name: '""', value: "" },
        { name: "[]", value: [] },
        { name: "null", value: null },
        { name: "NaN", value: NaN },
        { name: '"false"', value: "false" },
        { name: '" "', value: " " }
    ];

    for (let item of values) {

        if (item.value) {
            console.log(item.name + " → runs");
        }
        else {
            console.log(item.name + " → does not run");
        }
    }

    /*
    TEST RESULTS:

    0       → Does not run (Falsy)
    "0"     → Runs (Truthy)
    ""      → Does not run (Falsy)
    []      → Runs (Truthy)
    null    → Does not run (Falsy)
    NaN     → Does not run (Falsy)
    "false" → Runs (Truthy)
    " "     → Runs (Truthy)

    WHY IS if(age) A BAD CHECK?

    Zero is a valid age value in some contexts,
    but JavaScript treats 0 as falsy.

    So explicit validation is better.
    */
}


// ========================================
// TASK 10: DEBUG CHALLENGE
// ========================================

{
    let age = 18;

    // Mistake 1: Assignment changed to comparison

    if (age === 18) {
        console.log("Exactly 18");
    }


    // Mistake 2: Incomplete condition fixed

    if (age > 12 && age < 20) {
        console.log("Teen");
    }


    // Mistake 3: Both OR conditions fixed

    if (age === 18 || age === 20) {
        console.log("18 or 20");
    }


    // Mistake 4: Extra semicolon removed

    if (age >= 18) {
        console.log("Adult");
    }


    // Mistake 5 and 6: Switch fixed

    const day = 3;

    switch (day) {

        case 1:
            console.log("Mon");
            break;

        case 2:
            console.log("Tue");
            break;

        case 3:
            console.log("Wed");
            break;
    }


    // Mistake 7: Missing false value fixed

    const result = age >= 18 ? "Adult" : "Minor";

    console.log(result);

    /*
    TEST RESULTS:

    Exactly 18
    Teen
    18 or 20
    Adult
    Wed
    Adult


    REASONS FOR 7 MISTAKES:

    1. = assigns a value.
       === compares two values.

    2. age > 12 && < 20 was incomplete.
       Correct: age > 12 && age < 20

    3. age == 18 || 20 was incomplete.
       Correct: age === 18 || age === 20

    4. Extra semicolon after if.
       It ends the if statement.

    5. Missing break in switch.
       Without break, fall-through happens.

    6. "3" is a string, but day is a number.
       Correct: case 3

    7. Ternary was missing false value.
       Correct: condition ? "Adult" : "Minor"
    */
}
