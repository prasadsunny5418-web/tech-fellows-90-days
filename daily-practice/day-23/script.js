
{
  // Prediction: square number ka square dega,
  // isEven true/false dega aur greet greeting string dega.

  function square(n) {
    return n * n;
  }

  function isEven(n) {
    return n % 2 === 0;
  }

  function greet(name) {
    return "Hello " + name;
  }

  console.log("Task 1");

  console.log(square(2));
  console.log(square(5));
  console.log(square(10));

  console.log(isEven(4));
  console.log(isEven(7));
  console.log(isEven(10));

  console.log(greet("Sunny"));
  console.log(greet("Asha"));
  console.log(greet("Rahul"));
}

{
  // Prediction: addPrint sum print karega, lekin x ki value undefined hogi.
  // addReturn sum return karega, isliye uska result multiply ho sakega.

  function addPrint(a, b) {
    console.log(a + b);
  }

  function addReturn(a, b) {
    return a + b;
  }

  const x = addPrint(2, 3);
  console.log("x =", x);

  console.log(addReturn(2, 3) * 10);

  // Difference:
  // console.log sirf output display karta hai.
  // return value ko function ke bahar bhejta hai.
  // Isliye addPrint ka result undefined hai,
  // jabki addReturn ka result 5 hai.
}

{
  // Prediction: greet() Guest use karega.
  // sum multiple numbers add karega.
  // average numbers ka average dega.

  function greet(name = "Guest") {
    return "Hello " + name;
  }

  console.log("Task 3");

  console.log(greet());
  console.log(greet("Sunny"));
  console.log(greet("Asha", "Patel"));

  function sum(...numbers) {
    let total = 0;

    for (let number of numbers) {
      total += number;
    }

    return total;
  }

  function average(...numbers) {
    if (numbers.length === 0) {
      return 0;
    }

    return sum(...numbers) / numbers.length;
  }

  console.log(sum(1, 2, 3, 4));
  console.log(average(1, 2, 3, 4));
  console.log(average());
}

{
  // Prediction: teeno square versions same result denge.
  // makeUser object return karega.
  // Object ke parentheses hatane par undefined milega.

  // Function expression
  const squareExpression = function(n) {
    return n * n;
  };

  // Arrow function
  const squareArrow = (n) => n * n;

  const double = (n) => n * 2;

  const isAdult = (age) => age >= 18;

  const fullName = (first, last) => first + " " + last;

  // Parentheses object ko return karne ke liye zaroori hain.
  const makeUser = (name, age) => ({
    name: name,
    age: age
  });

  console.log("Task 4");

  console.log(squareExpression(5));
  console.log(squareArrow(5));

  console.log(double(10));
  console.log(isAdult(20));
  console.log(isAdult(15));

  console.log(fullName("Sunny", "Prasad"));

  console.log(makeUser("Sunny", 21));

  // Without parentheses:
  const makeUserWrong = (name, age) => {
    name: name;
    age: age;
  };

  console.log(makeUserWrong("Asha", 20));

  // Output: undefined
  // Reason: {} ko JavaScript function body samajhta hai,
  // object nahi. Isliye object implicitly return nahi hota.
}

{
  // Prediction:
  // Global variable ko function ke andar access kar sakte hain.
  // let block ke bahar access nahi hoga.
  // var block ke bahar access ho jayega.
  // Local variable global variable ko shadow karega.

  console.log("Task 5");

  let globalName = "Global Sunny";

  function showScope() {
    let localName = "Local Sunny";

    console.log(globalName);
    console.log(localName);
  }

  showScope();

  // let block scope
  if (true) {
    let secret = 42;
    console.log(secret);
  }

  try {
    console.log(secret);
  } catch (error) {
    console.log(error.message);
    // Expected: secret is not defined
  }

  // var block scope nahi hota
  if (true) {
    var city = "Vapi";
  }

  console.log(city);

  // Shadowing
  let username = "Global User";

  function showUser() {
    let username = "Local User";
    console.log(username);
  }

  showUser();
  console.log(username);
}

{
  console.log("Task 6");

  // 1. Function declaration
  // Prediction: definition se pehle call karne par bhi chalega.

  sayHello();

  function sayHello() {
    console.log("Hello from function declaration");
  }

  // 2. const arrow function
  // Prediction: definition se pehle call karne par ReferenceError.

  try {
    sayArrow();
  } catch (error) {
    console.log(error.message);
    // Expected: Cannot access 'sayArrow' before initialization
  }

  const sayArrow = () => {
    console.log("Hello from arrow function");
  };

  sayArrow();

  // 3. var function expression
  // Prediction: f hoisted hoga, lekin initial value undefined hogi.
  // Isliye call karne par TypeError aayega.

  try {
    f();
  } catch (error) {
    console.log(error.message);
    // Expected: f is not a function
  }

  var f = function() {
    console.log("Hello from var function expression");
  };

  f();

  // Results:
  // Function declaration: definition se pehle call ho sakta hai.
  // const arrow: ReferenceError.
  // var function expression: TypeError.
}

{
  // Prediction:
  // Har function apne input ke according result return karega.
  // console.assert condition false hone par error message dikhayega.

  console.log("Task 7");

  // 1. Grade
  function getGrade(percentage) {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  }

  console.log(getGrade(95));
  console.log(getGrade(89.99));
  console.log(getGrade(45));

  console.assert(getGrade(95) === "A", "Grade A failed");
  console.assert(getGrade(89.99) === "B", "Grade B failed");

  // 2. Total marks
  function calculateTotal(marksArray) {
    let total = 0;

    for (let mark of marksArray) {
      total += mark;
    }

    return total;
  }

  console.log(calculateTotal([10, 20, 30]));
  console.log(calculateTotal([50, 60, 70]));
  console.log(calculateTotal([]));

  console.assert(calculateTotal([10, 20]) === 30, "Total failed");
  console.assert(calculateTotal([]) === 0, "Empty total failed");

  // 3. Palindrome
  function isPalindrome(text) {
    let lowerText = text.toLowerCase();
    let reversed = lowerText.split("").reverse().join("");

    return lowerText === reversed;
  }

  console.log(isPalindrome("Madam"));
  console.log(isPalindrome("Level"));
  console.log(isPalindrome("Hello"));

  console.assert(isPalindrome("Madam") === true, "Palindrome failed");
  console.assert(isPalindrome("Hello") === false, "Non-palindrome failed");

  // 4. Prime number
  function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        return false;
      }
    }

    return true;
  }

  console.log(isPrime(7));
  console.log(isPrime(10));
  console.log(isPrime(1));

  console.assert(isPrime(7) === true, "Prime check failed");
  console.assert(isPrime(1) === false, "1 is not prime");

  // 5. Factorial
  function factorial(n) {
    if (n < 0) return null;

    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    return result;
  }

  console.log(factorial(5));
  console.log(factorial(3));
  console.log(factorial(0));

  console.assert(factorial(5) === 120, "Factorial failed");
  console.assert(factorial(0) === 1, "Zero factorial failed");

  // 6. Capitalize
  function capitalize(text) {
    if (text.length === 0) return "";

    return text[0].toUpperCase() + text.slice(1);
  }

  console.log(capitalize("sunny"));
  console.log(capitalize("javascript"));
  console.log(capitalize(""));

  console.assert(capitalize("sunny") === "Sunny", "Capitalize failed");
  console.assert(capitalize("") === "", "Empty string failed");

  // 7. FizzBuzz
  function fizzBuzz(n) {
    if (n % 3 === 0 && n % 5 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz";
    if (n % 5 === 0) return "Buzz";

    return String(n);
  }

  console.log(fizzBuzz(3));
  console.log(fizzBuzz(5));
  console.log(fizzBuzz(15));
  console.log(fizzBuzz(7));

  console.assert(fizzBuzz(3) === "Fizz", "Fizz failed");
  console.assert(fizzBuzz(15) === "FizzBuzz", "FizzBuzz failed");
}

{
  // Prediction:
  // map marks mein 5 add karega, maximum 100 rakhega.
  // filter 40 ya usse zyada marks rakhega.
  // find aur findIndex pehla 80 se bada mark dhoondhenge.

  console.log("Task 8");

  const marks = [72, 45, 88, 91, 33, 67];

  // forEach
  marks.forEach((mark, index) => {
    console.log(index, mark);
  });

  // map
  const increasedMarks = marks.map(mark => Math.min(mark + 5, 100));
  console.log("Increased:", increasedMarks);

  // filter
  const passedMarks = marks.filter(mark => mark >= 40);
  console.log("Passed:", passedMarks);

  // find
  const firstAbove80 = marks.find(mark => mark > 80);
  console.log("First above 80:", firstAbove80);

  // findIndex
  const firstAbove80Index = marks.findIndex(mark => mark > 80);
  console.log("Index:", firstAbove80Index);

  // some
  const anyBelow35 = marks.some(mark => mark < 35);
  console.log("Any below 35:", anyBelow35);

  // every
  const allAbove35 = marks.every(mark => mark >= 35);
  console.log("All 35 or more:", allAbove35);

  // reduce: sum
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  console.log("Total:", total);

  // reduce: highest
  const highest = marks.reduce((max, mark) => {
    return mark > max ? mark : max;
  }, marks[0]);

  console.log("Highest:", highest);

  // Loop versions se comparison:
  let loopTotal = 0;
  let loopHighest = marks[0];

  for (let mark of marks) {
    loopTotal += mark;

    if (mark > loopHighest) {
      loopHighest = mark;
    }
  }

  console.log("Loop total:", loopTotal);
  console.log("Loop highest:", loopHighest);

  // reduce aur loop dono ka result same hona chahiye.
}

{
  // Prediction:
  // map names ka array dega.
  // filter + map + join 50 ya above marks wale students ke names dega.
  // sort copy ko descending order mein arrange karega.
  // Original students array change nahi hoga.

  console.log("Task 9");

  const students = [
    { name: "Asha", marks: 85 },
    { name: "Rahul", marks: 42 },
    { name: "Sunny", marks: 92 },
    { name: "Priya", marks: 65 },
    { name: "Amit", marks: 35 }
  ];

  // All names
  const names = students.map(student => student.name);
  console.log("Names:", names);

  // Students with 50 or more marks
  const passedNames = students
    .filter(student => student.marks >= 50)
    .map(student => student.name)
    .join(", ");

  console.log("Passed students:", passedNames);

  // Find one student by name
  const foundStudent = students.find(student => student.name === "Sunny");
  console.log("Found:", foundStudent);

  // Average marks
  const totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
  }, 0);

  const averageMarks = totalMarks / students.length;
  console.log("Average:", averageMarks);

  // Sorted copy: highest to lowest
  const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
  });

  console.log("Sorted:", sortedStudents);

  // Original array check
  console.log("Original:", students);
}

{
  // Prediction:
  // applyTwice(double, 3) = 12
  // applyTwice(square, 3) = 81
  // repeat(3, ...) Round 1, Round 2, Round 3 print karega.

  console.log("Task 10");

  const double = n => n * 2;
  const square = n => n * n;

  function applyTwice(fn, value) {
    return fn(fn(value));
  }

  console.log(applyTwice(double, 3));
  console.log(applyTwice(square, 3));

  function repeat(times, action) {
    for (let i = 1; i <= times; i++) {
      action(i);
    }
  }

  repeat(3, function(i) {
    console.log("Round " + i);
  });
}

{
  console.log("Task 11");

  // Mistake 1: add() mein return missing tha.
  // Fix: return a + b likha.
  function add(a, b) {
    return a + b;
  }

  console.log(add(2, 3));


  // Mistake 2: Arrow function mein return missing tha.
  // Fix: curly braces ke saath explicit return.
  const double = (n) => {
    return n * 2;
  };

  console.log(double(4));


  // Mistake 3: Object return karne ke liye parentheses missing the.
  // Fix: object ko () mein wrap kiya.
  const makeUser = (name) => ({ name: name });

  console.log(makeUser("Asha"));


  // Mistake 4: nam typo tha, parameter ka naam name hai.
  // Fix: nam ko name kiya.
  function greet(name = "Guest") {
    return "Hello " + name;
  }

  // Mistake 5: greet ko call nahi kiya ja raha tha.
  // Fix: greet() likha.
  console.log(greet());


  // Mistake 6: count har function call par reset ho raha tha.
  // Fix: closure banaya, jisse count calls ke beech preserve rahe.
  function counter() {
    let count = 0;

    return function() {
      count++;
      return count;
    };
  }

  const nextCount = counter();

  console.log(nextCount(), nextCount());


  // Mistake 7: let secret block-scoped tha.
  // Fix: variable ko block ke bahar declare kiya.
  let secret;

  if (true) {
    secret = 42;
  }

  console.log(secret);
}
