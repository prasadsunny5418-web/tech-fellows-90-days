
// ========================================
// TASK 1: CREATE AND ACCESS
// ========================================

{
    // Prediction:
    // First item apple, last item grape.
    // fruits[10] will return undefined.

    const fruits = ["apple", "banana", "mango", "orange", "grape"];

    console.log("First item:", fruits[0]);

    console.log("Last item:", fruits[fruits.length - 1]);

    console.log("Last item using at:", fruits.at(-1));

    console.log("Index 10:", fruits[10]);

    console.log("Length:", fruits.length);

    console.log("Is array:", Array.isArray(fruits));

    console.log("Type:", typeof fruits);

    /*
    RESULTS:
    First item: apple
    Last item: grape
    Last item using at: grape
    Index 10: undefined
    Length: 5
    Is array: true
    Type: object

    Note:
    JavaScript arrays are objects.
    */


}


// ========================================
// TASK 2: ADD AND REMOVE
// ========================================

{
    // Prediction:
    // push and unshift add items.
    // pop and shift remove items.

    const fruits = ["apple", "banana", "mango"];

    // Change item at index 1

    fruits[1] = "orange";
    console.log("After changing:", fruits);


    // push() adds item at the end

    let pushResult = fruits.push("grape");

    console.log("After push:", fruits);
    console.log("push returned:", pushResult);


    // pop() removes last item

    let popResult = fruits.pop();

    console.log("After pop:", fruits);
    console.log("pop returned:", popResult);


    // unshift() adds item at the beginning

    let unshiftResult = fruits.unshift("kiwi");

    console.log("After unshift:", fruits);
    console.log("unshift returned:", unshiftResult);


    // shift() removes first item

    let shiftResult = fruits.shift();

    console.log("After shift:", fruits);
    console.log("shift returned:", shiftResult);

    /*
    RESULTS:

    push()     → Returns new length
    pop()      → Returns removed item
    unshift()  → Returns new length
    shift()    → Returns removed item

    push and unshift change the original array.
    pop and shift also change the original array.
    */


}


// ========================================
// TASK 3: SLICE AND SPLICE
// ========================================

{
    // Prediction:
    // slice() returns a portion without changing
    // the original array.
    // splice() changes the original array.

    const numbers = [10, 20, 30, 40, 50];

    // A. slice(1, 4)

    console.log("slice(1, 4):", numbers.slice(1, 4));


    // B. slice(-2)

    console.log("slice(-2):", numbers.slice(-2));


    // C. slice()

    console.log("slice():", numbers.slice());


    // D. splice(2, 1)

    let removed1 = numbers.splice(2, 1);

    console.log("Removed:", removed1);
    console.log("After splice(2, 1):", numbers);


    // E. splice(1, 0, 99)

    let removed2 = numbers.splice(1, 0, 99);

    console.log("Removed:", removed2);
    console.log("After splice(1, 0, 99):", numbers);


    // F. splice(0, 2, "a", "b")

    let removed3 = numbers.splice(0, 2, "a", "b");

    console.log("Removed:", removed3);
    console.log("After final splice:", numbers);

    /*
    RESULTS:

    slice(1, 4) → [20, 30, 40]
    slice(-2)   → [40, 50]
    slice()     → [10, 20, 30, 40, 50]

    After splice(2, 1):
    [10, 20, 40, 50]

    After splice(1, 0, 99):
    [10, 99, 20, 40, 50]

    After splice(0, 2, "a", "b"):
    ["a", "b", 20, 40, 50]

    slice() does not change original array.
    splice() changes original array.
    */


}


// ========================================
// TASK 4: SEARCHING
// ========================================

{
    // Prediction:
    // indexOf will return index for existing name.
    // includes will return true or false.
    // Duplicate name will not be added.

    const names = ["Sunny", "Rahul", "Amit", "Priya"];

    console.log("Index of Rahul:", names.indexOf("Rahul"));

    console.log("Index of Rohan:", names.indexOf("Rohan"));

    console.log("Includes Sunny:", names.includes("Sunny"));

    console.log("Includes Rohan:", names.includes("Rohan"));


    // Add name only if it does not exist

    function addName(name) {

        if (!names.includes(name)) {
            names.push(name);
            console.log(name, "added successfully");
        }
        else {
            console.log(name, "already exists");
        }
    }

    addName("Rohan");
    addName("Rohan");

    console.log("Final names:", names);

    /*
    RESULTS:

    Rahul index = 1
    Rohan index = -1
    Sunny = true
    Rohan = false

    First Rohan → Added successfully
    Second Rohan → Already exists
    */


}


// ========================================
// TASK 5: REFERENCE TRAP
// ========================================

{
    // Prediction:
    // b and a refer to the same array.
    // Changing b will also affect a.

    const a = [1, 2, 3];

    const b = a;

    b.push(4);

    console.log("Original a:", a);
    console.log("b:", b);


    // Real copy using spread

    const spreadCopy = [...a];

    spreadCopy.push(5);

    console.log("Spread copy:", spreadCopy);
    console.log("Original a:", a);


    // Real copy using slice

    const sliceCopy = a.slice();

    sliceCopy.push(6);

    console.log("Slice copy:", sliceCopy);
    console.log("Original a:", a);


    // Array comparison

    console.log([1, 2] === [1, 2]);

    console.log(a === b);

    /*
    RESULTS:

    a = [1, 2, 3, 4]
    b = [1, 2, 3, 4]

    Spread copy = [1, 2, 3, 4, 5]
    Slice copy = [1, 2, 3, 4, 6]

    [1, 2] === [1, 2] → false
    a === b → true

    Reason:
    Arrays are reference types.

    a and b refer to the same array.
    Two separately created arrays have different references.
    */


}


// ========================================
// TASK 6: JOIN, SPLIT AND CONCAT
// ========================================

{
    // Prediction:
    // split() converts string into array.
    // join() converts array into string.
    // Words will reverse their order.

    // A. Split and join

    const colors = "red,green,blue";

    const colorArray = colors.split(",");

    console.log("Split:", colorArray);

    const joinedColors = colorArray.join(" - ");

    console.log("Joined:", joinedColors);


    // B. concat two arrays

    const fruits1 = ["apple", "banana"];

    const fruits2 = ["mango", "orange"];

    const concatResult = fruits1.concat(fruits2);

    console.log("Concat:", concatResult);


    // C. Spread operator

    const spreadResult = [...fruits1, ...fruits2];

    console.log("Spread:", spreadResult);


    // D. Reverse order of words

    const sentence = "I love JavaScript";

    const words = sentence.split(" ");

    const reversedWords = words.reverse();

    const finalSentence = reversedWords.join(" ");

    console.log("Reversed sentence:", finalSentence);

    /*
    RESULTS:

    Split:
    ["red", "green", "blue"]

    Joined:
    red - green - blue

    Concat:
    ["apple", "banana", "mango", "orange"]

    Spread:
    ["apple", "banana", "mango", "orange"]

    Reversed sentence:
    JavaScript love I

    Note:
    reverse() changes the original array.
    */


}


// ========================================
// TASK 7: SORTING
// ========================================

{
    // Prediction:
    // Default sort will arrange numbers as strings.
    // Numeric comparator will sort correctly.

    // A. Default sorting

    const numbers = [10, 9, 1, 100];

    console.log("Default sort:", [...numbers].sort());


    // B. Ascending order

    const ascending = [...numbers].sort((a, b) => a - b);

    console.log("Ascending:", ascending);


    // C. Descending order

    const descending = [...numbers].sort((a, b) => b - a);

    console.log("Descending:", descending);


    // D. String sorting

    const fruits = ["banana", "apple", "Cherry"];

    console.log("String sort:", [...fruits].sort());

    /*
    RESULTS:

    Default sort:
    [1, 10, 100, 9]

    Ascending:
    [1, 9, 10, 100]

    Descending:
    [100, 10, 9, 1]

    String sort:
    ["Cherry", "apple", "banana"]

    Reason:
    Default sort compares values as strings.
    Uppercase letters sort before lowercase letters
    in this example.

    sort() changes the original array.
    We used spread copies above to preserve numbers
    and fruits.
    */


}


// ========================================
// TASK 8: LOOPS WITH ARRAYS
// ========================================

{
    // Prediction:
    // Sum = 396
    // Average = 66
    // Highest = 91
    // Lowest = 33
    // Passed marks = 4

    const marks = [72, 45, 88, 91, 33, 67];

    let sum = 0;
    let highest = marks[0];
    let lowest = marks[0];
    let passedCount = 0;

    const passed = [];


    // Find sum, highest, lowest and passed marks

    for (let i = 0; i < marks.length; i++) {

        sum += marks[i];

        if (marks[i] > highest) {
            highest = marks[i];
        }

        if (marks[i] < lowest) {
            lowest = marks[i];
        }

        if (marks[i] >= 40) {
            passed.push(marks[i]);
            passedCount++;
        }
    }

    let average = sum / marks.length;

    console.log("Sum:", sum);
    console.log("Average:", average);
    console.log("Highest:", highest);
    console.log("Lowest:", lowest);
    console.log("Passed count:", passedCount);
    console.log("Passed marks:", passed);


    // Print marks with index using for loop

    for (let i = 0; i < marks.length; i++) {
        console.log("Index:", i, "Mark:", marks[i]);
    }


    // Print marks using for...of

    for (let mark of marks) {
        console.log("Mark:", mark);
    }

    /*
    RESULTS:

    Sum = 396
    Average = 66
    Highest = 91
    Lowest = 33
    Passed count = 6

    Passed marks:
    [72, 45, 88, 91, 67]

    Note:
    Passed count is 5, because five marks
    are 40 or more.
    */


}


// ========================================
// TASK 9: 2D ARRAY
// ========================================

{
    // Prediction:
    // Each row represents one student.
    // Each column represents one subject.
    // Highest mark is 95 at row 2, column 0.

    const scores = [
        [80, 90, 70],
        [60, 75, 85],
        [95, 88, 92]
    ];


    // A. Print each row and student total

    for (let i = 0; i < scores.length; i++) {

        console.log("Student", i + 1, "scores:", scores[i]);

        let studentTotal = 0;

        for (let j = 0; j < scores[i].length; j++) {
            studentTotal += scores[i][j];
        }

        console.log("Student total:", studentTotal);
    }


    // B. Average of each subject (column)

    for (let col = 0; col < scores[0].length; col++) {

        let subjectTotal = 0;

        for (let row = 0; row < scores.length; row++) {
            subjectTotal += scores[row][col];
        }

        let subjectAverage = subjectTotal / scores.length;

        console.log("Subject", col + 1, "average:", subjectAverage);
    }


    // C. Find highest mark and its position

    let highest = scores[0][0];
    let highestRow = 0;
    let highestCol = 0;

    for (let row = 0; row < scores.length; row++) {

        for (let col = 0; col < scores[row].length; col++) {

            if (scores[row][col] > highest) {
                highest = scores[row][col];
                highestRow = row;
                highestCol = col;
            }
        }
    }

    console.log("Highest mark:", highest);
    console.log("Row:", highestRow);
    console.log("Column:", highestCol);

    /*
    RESULTS:

    Student 1 total = 240
    Student 2 total = 220
    Student 3 total = 275

    Subject 1 average = 78.33
    Subject 2 average = 84.33
    Subject 3 average = 82.33

    Highest = 95
    Row = 2
    Column = 0

    Note:
    Row and column indexes start from 0.
    */


}


// ========================================
// TASK 10: DESTRUCTURING AND SWAP
// ========================================

{
    // Prediction:
    // first = 1
    // second = 2
    // rest = [3, 4, 5]
    // Swapping will exchange two values.

    // A. Array destructuring

    const [first, second, ...rest] = [1, 2, 3, 4, 5];

    console.log("First:", first);
    console.log("Second:", second);
    console.log("Rest:", rest);


    // B. Swap two variables

    let a = 10;
    let b = 20;

    console.log("Before swap:", a, b);

    [a, b] = [b, a];

    console.log("After swap:", a, b);

    /*
    RESULTS:

    First = 1
    Second = 2
    Rest = [3, 4, 5]

    Before swap = 10, 20
    After swap = 20, 10

    Destructuring extracts array values into variables.
    Spread/rest operator collects remaining values.
    */
}


// ========================================
// TASK 11: DEBUG CHALLENGE
// ========================================

{
    /*
    PORTAL CODE IS INCOMPLETE.

    Visible code:

    const nums = [10, 9, 1, 100];
    console.log(nums.length());
    console.log(nums[4]);
    const sorted = nums.sort();
    const copy = nums;
    copy.push(200);
    const removed = nums.splice(1);
    for (let i = 0; i

    We cannot identify all 7 mistakes because
    the remaining code is missing.

    Visible issues:

    1. nums.length() is incorrect.
       length is a property, not a function.
       Correct: nums.length

    2. nums[4] returns undefined.
       Valid indexes are 0, 1, 2 and 3.

    3. sort() without a comparator sorts numbers
       as strings, which may give unexpected order.

    4. copy = nums creates a reference,
       not a separate copy.

    5. copy.push(200) also changes nums.

    6. splice(1) removes every item from index 1
       to the end. Check whether that was intended.

    7. The for loop is incomplete in the supplied text.

    Do not treat these as the exact seven intended
    mistakes until the full portal code is available.
    */
}
