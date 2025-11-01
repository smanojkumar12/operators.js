//  JavaScript Operators


// 1 Arithmetic Operators
console.log();
console.log("---- Arithmetic Operators ----");
console.log();

let a = 10;
let b = 3;

console.log("a + b =", a + b); // 13
console.log("a - b =", a - b); // 7
console.log("a * b =", a * b); // 30
console.log("a / b =", a / b); // 3.333...
console.log("a % b =", a % b); // 1  (remainder)
console.log("a ** b =", a ** b); // 1000 (10^3)

// Increment and Decrement
a++;
b--;
console.log("a++ =", a); // 11
console.log("b-- =", b); // 2

// 2 Assignment Operators

console.log("\n---- Assignment Operators ----");
console.log();

let x = 5;
x += 2; // x = x + 2
console.log("x += 2 →", x); // 7
x -= 1; // x = x - 1
console.log("x -= 1 →", x); // 6
x *= 3;
console.log("x *= 3 →", x); // 18
x /= 6;
console.log("x /= 6 →", x); // 3
x %= 2;
console.log("x %= 2 →", x); // 1

// 3 Comparison Operators
console.log("\n---- Comparison Operators ----");
console.log();

let p = 10,
  q = "10";

console.log("p == q  →", p == q); // true  (value only)
console.log("p === q →", p === q); // false (value + type)
console.log("p != q  →", p != q); // false
console.log("p !== q →", p !== q); // true
console.log("p > 5   →", p > 5); // true
console.log("p < 5   →", p < 5); // false
console.log("p >= 10 →", p >= 10); // true
console.log("p <= 10 →", p <= 10); // true

// 4 Logical Operators
console.log("\n---- Logical Operators ----");
console.log();

let m = true;
let n = false;

console.log("m && n →", m && n); // false (AND)
console.log("m || n →", m || n); // true  (OR)
console.log("!m     →", !m); // false (NOT)

// 5 Bitwise Operators
console.log("\n---- Bitwise Operators ----");
console.log();
// Work on 32-bit binary numbers

console.log("5 & 1 =", 5 & 1); // 1  (AND)
console.log("5 | 1 =", 5 | 1); // 5  (OR)
console.log("5 ^ 1 =", 5 ^ 1); // 4  (XOR)
console.log("~5 =", ~5); // -6 (NOT)
console.log("5 << 1 =", 5 << 1); // 10 (Left shift)
console.log("5 >> 1 =", 5 >> 1); // 2  (Right shift)

// 6 Ternary Operator
console.log("\n---- Ternary Operator ----");
console.log();

let age = 20;
let result = age >= 18 ? "Adult" : "Minor";
console.log("Result =", result);

// 7 Type Operators
console.log("\n---- Type Operators ----");
console.log();

let name = "Manoj";
console.log("typeof name →", typeof name); // string
console.log("name instanceof String →", name instanceof String); // false (because primitive)

let obj = new String("Manoj");
console.log("obj instanceof String →", obj instanceof String); // true

// 8 Miscellaneous Operators
console.log("\n---- Miscellaneous Operators ----");
console.log();

// Comma Operator
let num = (2, 3, 4);
console.log("num =", num); // 4 (last value)

// Nullish Coalescing Operator (??)
let val = null ?? "default";
console.log("val =", val); // "default"

// Optional Chaining (?.)
let person = { details: { name: "Manoj" } };
console.log(person?.details?.name); // Manoj
console.log(person?.address?.city); // undefined
console.log();
console.log();
