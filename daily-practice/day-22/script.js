// ==========================================
// TASK 1: CREATE AN OBJECT
// ==========================================

// Prediction:
// Student object ki properties print hongi.
// typeof student ka result object hoga.

console.log("TASK 1");

const student = {
    name: "Sunny",
    age: 21,
    city: "Vapi",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Vapi",
        pincode: 396191
    }
};

console.log(student.name);
console.log(student.age);
console.log(student.city);
console.log(student.isStudent);
console.log(student.skills);
console.log(student.address);

console.log(student);
console.log(typeof student);


// ==========================================
// TASK 2: BRACKET NOTATION
// ==========================================

// Prediction:
// student[key] age print karega.
// student.key undefined print karega.

console.log("TASK 2");

console.log(student["name"]);

const key = "age";

console.log(student[key]);
console.log(student.key);

// Property with space
student["favourite color"] = "Blue";

console.log(student["favourite color"]);

// Missing property
console.log(student.email);

// Difference:
// student[key] variable ki value use karta hai.
// student.key literal key "key" search karta hai.


// ==========================================
// TASK 3: ADD, CHANGE AND DELETE
// ==========================================

// Prediction:
// Email add hogi, age change hogi
// aur city delete ho jayegi.

console.log("TASK 3");

// Add
student.email = "sunny@gmail.com";
console.log(student);

// Change
student.age = 22;
console.log(student);

// Delete
delete student.city;
console.log(student);

// Check properties
console.log("email" in student);
console.log(Object.hasOwn(student, "city"));

// const object ko reassign karne par:
// TypeError: Assignment to constant variable.
// student = {};


// ==========================================
// TASK 4: NESTED DATA AND OPTIONAL CHAINING
// ==========================================

// Prediction:
// Address aur skills access hongi.
// Missing job property par optional chaining undefined degi.

console.log("TASK 4");

console.log(student.address.city);
console.log(student.skills[1]);

// Error:
// Cannot read properties of undefined (reading 'title')
// console.log(student.job.title);

// Optional chaining
console.log(student.job?.title);

// Default value
console.log(student.job?.title ?? "Unknown");


// ==========================================
// TASK 5: KEYS, VALUES AND ENTRIES
// ==========================================

// Prediction:
// Object.keys keys ka array dega.
// Object.values values ka array dega.
// Object.entries key-value pairs dega.

console.log("TASK 5");

const product = {
    name: "Laptop",
    price: 55000,
    stock: 12,
    category: "Electronics"
};

console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.entries(product));

// Count properties
console.log(Object.keys(product).length);

// for...in loop
for (const key in product) {
    console.log(key, product[key]);
}

// Object.entries loop
for (const [key, value] of Object.entries(product)) {
    console.log(key, value);
}

// Build string
let result = "";

for (const [key, value] of Object.entries(product)) {

    if (result !== "") {
        result += " | ";
    }

    result += `${key}: ${value}`;
}

console.log(result);


// ==========================================
// TASK 6: ARRAY OF OBJECTS
// ==========================================

// Prediction:
// All student names print honge.
// Highest marks wala student find hoga.
// Push new student add karega.
// Splice student remove karega.

console.log("TASK 6");

const students = [
    { name: "Asha", marks: 85 },
    { name: "Rahul", marks: 72 },
    { name: "Priya", marks: 91 },
    { name: "Amit", marks: 65 }
];

// Print all names
for (const student of students) {
    console.log(student.name);
}

// Find highest marks
let highestStudent = students[0];

for (const student of students) {

    if (student.marks > highestStudent.marks) {
        highestStudent = student;
    }
}

console.log("Highest:", highestStudent);

// Add student
students.push({
    name: "Sunny",
    marks: 88
});

console.table(students);

// Remove student by name
const index = students.findIndex(
    student => student.name === "Rahul"
);

if (index !== -1) {
    students.splice(index, 1);
}

console.table(students);


// ==========================================
// TASK 7: SORTING OBJECTS
// ==========================================

// Prediction:
// Marks highest to lowest sort honge.
// Names A to Z sort honge.
// Original array change nahi hoga.

console.log("TASK 7");

// Sort by marks
const sortedByMarks = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.table(sortedByMarks);

// Sort by name
const sortedByName = [...students].sort(
    (a, b) => a.name.localeCompare(b.name)
);

console.table(sortedByName);

// Original array
console.table(students);


// ==========================================
// TASK 8: COPYING AND MERGING
// ==========================================

// Prediction:
// Reference copy original object ko change karegi.
// Spread copy top-level properties ki separate copy banayegi.
// structuredClone nested object ko bhi copy karega.

console.log("TASK 8");

const a = { x: 1 };

const b = a;

b.x = 2;

console.log(a);

// Spread copy
const copyA = { ...a };

copyA.x = 10;

console.log("Original:", a);
console.log("Copy:", copyA);

// Merge objects
const defaults = {
    theme: "light",
    fontSize: 16
};

const settings = {
    ...defaults,
    theme: "dark"
};

console.log(settings);

// Updated student
const updatedStudent = {
    ...student,
    age: student.age + 1
};

console.log(updatedStudent);

// Shallow copy problem
const copy = { ...student };

copy.address.city = "Surat";

console.log("Original:", student.address.city);
console.log("Copy:", copy.address.city);

// Deep copy
const deepCopy = structuredClone(student);

deepCopy.address.city = "Mumbai";

console.log("Original:", student.address.city);
console.log("Deep Copy:", deepCopy.address.city);


// ==========================================
// TASK 9: JSON
// ==========================================

// Prediction:
// JSON.stringify object ko JSON string banayega.
// JSON.parse string ko object mein convert karega.

console.log("TASK 9");

// Convert object to JSON
const jsonText = JSON.stringify(student);

console.log(jsonText);

// JSON with indentation
const formattedJSON = JSON.stringify(student, null, 2);

console.log(formattedJSON);

// Convert JSON back to object
const parsedStudent = JSON.parse(jsonText);

console.log(parsedStudent.name);

// Invalid JSON
// SyntaxError: Expected property name or '}' in JSON...
// JSON.parse("{'a': 1}");

// Undefined property
student.temporary = undefined;

console.log(JSON.stringify(student));

// Explanation:
// JSON.stringify undefined property ko omit karta hai.


// ==========================================
// TASK 10: WORD COUNTER
// ==========================================

// Prediction:
// Apple 3 times, banana 2 times
// aur mango 1 time count hoga.

console.log("TASK 10");

const text = "apple banana apple mango banana apple";

const words = text.split(" ");

const counts = {};

for (const word of words) {

    counts[word] = (counts[word] || 0) + 1;

}

console.log(counts);

// Find most frequent word
let maxCount = 0;
let mostFrequent = "";

for (const word in counts) {

    if (counts[word] > maxCount) {

        maxCount = counts[word];
        mostFrequent = word;

    }
}

console.log("Most Frequent:", mostFrequent);
console.log("Count:", maxCount);


// ==========================================
// TASK 11: DEBUG CHALLENGE
// ==========================================

// Prediction:
// All 7 mistakes fix karne ke baad
// correct output print hoga.

console.log("TASK 11");

// Mistake 1:
// age ke baad semicolon ki jagah comma hona chahiye.

const debugStudent = {
    name: "Asha",
    age: 20,
    skills: ["HTML", "CSS"],
    address: {
        city: "Pune"
    }
};

// Mistake 2:
// name ek property hai, function nahi.
console.log(debugStudent.name);

// Mistake 3:
// JavaScript case-sensitive hai.
console.log(debugStudent.age);

// Mistake 4:
// Dynamic key ke liye bracket notation use hota hai.
const keyName = "city";

console.log(debugStudent.address[keyName]);

// Mistake 5:
// job missing hai, optional chaining use karenge.
console.log(debugStudent.job?.title);

// Mistake 6:
// Reference copy ki jagah spread copy.
const debugCopy = { ...debugStudent };

debugCopy.name = "Ravi";

console.log("Original:", debugStudent.name);
console.log("Copy:", debugCopy.name);

// Mistake 7:
// Different objects ka reference different hota hai.
if (debugStudent == { name: "Ravi" }) {
    console.log("same");
} else {
    console.log("Different objects");
}

console.log("DAY 22 COMPLETED");