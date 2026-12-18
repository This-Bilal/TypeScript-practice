// Parameters and return types
function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;
// Parameters are almost never inferred, so annotate them. Return tyoes can be inferred, but explicit return types on exported functions give clearer errors and stable API

// Optional, default, and rest parameters
function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Hello"}, ${name}`;
}
// Optional parameters must come after the required ones.

function pow(base: number, exp = 2): number {
  // type inferred from default
  return base ** exp;
}

function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}


// ===
// Function types
type BinaryOp = (a: number, b: number) => number; // This means any function using this type must accept two numbers (a and b), and return a number. This is the rule for the BinaryOp type.

const subtract: BinaryOp = (a, b) => a - b;

function applyOp(x: number, y: number, op: BinaryOp): number {
  return op(x, y);
}
// usage
console.log(applyOp(10, 5, subtract)); // 5

// An object type can also carry a signature, useful when a function has properties:
type Counter = {
  (): number;
  reset(): void;
};
// (): number means the object can be called like a function and must return a number.
// reset(): void means it must also have a reset method that returns nothing.
// Practical example:
const counter: Counter = Object.assign(() => 10, {
  reset: () => console.log("Counter reset"),
});

console.log(counter()); // 10
counter.reset(); // Counter reset


// ===
// Function and void quirk
// A function type returning 'void' accepts functions that return something; the result is just ignored:
type Callback = () => void;
const cb: Callback = () => 42; // allowed

// Desctructured parameters
function createUser({ name, age = 18 }: { name: string; age?: number }) {
  return { name, age };
}
// For readability, give the parameter object a named type once it has more than two fields.


// ===
// Function overloads
// Overloads describe several call shapes for one function. You write the overload signatures, then one implementation signature that is not visible to callers.
function format(value: string): string;
function format(value: number, decimals?: number): string;
function format(value: string | number, decimals = 2): string {
  return typeof value === "string" ? value.trim() : value.toFixed(decimals);
}
format("  hi "); // ok
format(3.14159, 1); // ok
// format(true);       // error: no overload matches
// Prefer a union parameter or generic when overloads are not needed; overloads add complexity.


//===
// The 'this' parameter
// You can declare what 'this' must be adding by a fake first parameter. It is erased at compile time.
interface Person {
  name: string;
  greet(this: Person): string;
}

const p: Person = {
  name: "Ade",
  greet() {
    return "Hi, " + this.name;
  },
};

const fn = p.greet;
// fn() // error: The 'this' context of type 'void' is not assignable to method's 'this' of type 'Person'. 
// assigning p.greet to fn, you detach the method from its object. Now, calling fn() provides no Person object as this.
// To resolve, use bind():
// const fn = p.greet.bind(p);
// console.log(fn()); // Hi, Ade
// Arrow functions capture 'this' lexically and acoid most of these problems.


// ===
// Return type special cases
// void: the function returns nothing useful.
// never: the function never returns (always throws or loops forever).
// Promise<T>: async functions always return a Promise, even if you write return 5 (lesson 11)
function assertNever(x: never): never {
    throw new Error("Unexpected value: " + x)
}


//===
// Generic functions (preview)
// When the output type depends on the input type, use a type parameter. Lesson 6 covers this fully.
function first<T>(items: T[]): T | undefined {
    return items[0]
}

const n = first([1, 2, 3]) // number | undefined
const s = first(["a", "b"]) // string | undefined
// <T>: A type parameter. TypeScript determines what type T represents.
// items: T[]: Accepts an array of that type.
// T | undefined: Returns an item of that type or undefined if the array is empty.
// items[0]: Returns the first element.
// TypeScript automatically infers: n → number | undefined and s → string | undefined
// Key takeaway: Generics allow you to write one reusable function that works with different data types without losing type safety.