// ===== Level 1: Bitwise Operations (with binary)

// Function for AND operation
function bitwiseAND(a, b) {
    return a & b; // returns bits where both are 1
}

// Function for OR operation
function bitwiseOR(a, b) {
    return a | b; // returns bits where at least one is 1
}

// Function for XOR operation
function bitwiseXOR(a, b) {
    return a ^ b; // returns bits where values are different
}

// Example numbers
let a = 12; // binary: 00001100
let b = 5;  // binary: 00000101

// Convert numbers to binary
console.log("a in binary:", a.toString(2).padStart(8, '0'));
console.log("b in binary:", b.toString(2).padStart(8, '0'));

// Perform operations and show results in decimal + binary
console.log("AND result:", bitwiseAND(a, b), 
    "binary:", (a & b).toString(2).padStart(8, '0'));

console.log("OR result:", bitwiseOR(a, b), 
    "binary:", (a | b).toString(2).padStart(8, '0'));

console.log("XOR result:", bitwiseXOR(a, b), 
    "binary:", (a ^ b).toString(2).padStart(8, '0'));


// ===== Level 2: Redundant Function

// This function returns another function
function redundant(str) {
    return function() {
        return str; // returns the original string
    };
}

// Create functions
const f1 = redundant("mango");
const f2 = redundant("grape");

// Call returned functions
console.log(f1()); // "mango"
console.log(f2()); // "grape"


// ===== Level 3: Notes Distribution 

// Function to count valid notes (1–5)
function getNotesDistribution(students) {
    return students
        .flatMap(student => student.notes) // Step 1: combine all notes
        .filter(note => note >= 1 && note <= 5) // Step 2: keep valid notes only
        .reduce((acc, note) => { // Step 3: count occurrences
            acc[note] = (acc[note] || 0) + 1; // increase count
            return acc;
        }, {});
}

// Example data
const students = [
    { name: "Alice", notes: [1, 4, 3, 2, 5] },
    { name: "Bob", notes: [5, 2, 4, 7, -1] },
    { name: "Charlie", notes: [3, 1, 2, 6] }
];

// Output result
console.log(getNotesDistribution(students));
// Expected: { '1': 2, '2': 3, '3': 2, '4': 2, '5': 2 }