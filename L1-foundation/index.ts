// A compiler is a tool that converts your TypeScript code into JavaScript that can be executed by JavaScript environments.
// Runtime is the environment where your JavaScript code actually executes.

let username: string = "Fawaz"
let age: number = 26
let isTutor: boolean = true

// TypeScipt often works out the tyoe for you, so you do not need to annotate everything
let city = "Lagos" // inferred as string
//city = 42 // error: Type 'number' is not assignable to type 'string'.

// Rule of thumb: let inference handle variables that their value is obvious. Annotate where inference cannot help, such as function parameters (lesson 3) and public API boundaries

// The primitive types
let a: string = "hi"
let b: number = 3.14
let c: boolean = false
let d: bigint = 84567898765456789n
let e: symbol = Symbol("Id")
let f: null = null
let g: undefined = undefined
// The types should always start with a lowercase 'string' and not 'String'. The capitalized name refers to wrapper objects and we almost never want that.

// const vs let: literal types
const role = "admin" // type is "admin" (a literal type)
let role2 = "admin" // type is string (it could be reassigned)

// Common beginner mistakes
// Expecting tyoes to exist at runtime. You cannot write if (x is string); you use real javaScript checks such as typeof x === "string" (lesson 5).
// Annotating everything, which adds noise without adding safety.
// Reaching for 'any' when stuck. It switches off checking for that value. Lesson 2 shows better options.