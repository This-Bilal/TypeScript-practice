// Arrays
const scores: number[] = [90, 85, 77]
const names: Array<string> = ["Ada", "Linus"] // same thing, generic syntax
const bold: string[] = ["Jo", "Joe", "Joel"]
const ro: readonly number[] = [1, 2, 3]
// ro.push(4) // error: 'push' does not exist
// readonly arrays cannot be mutated, which is useful for function parameters you do not intend to change.


// Tuple
// A tuple is an array with a fixed length and a known type at each position.
let pair: [string, number] = ["age", 30]
let named: [name: string, age: number] = ["Ada", 36] // laballed elements
let maybe: [string, number?] = ["only-name"] // optional element.
let rest: [string, ...number[]] = ["scores", 1, 2, 3] // rest element
const [key, value] = pair // destructuring keeps types

// React's useState returns a tuple, which is why const [count, setCount] = useState(0) is typed correctly.


// Object types
const user: {name: string; age: number; email?: string} = {
    name: "Ada",
    age: 36
} // The ? marks an optional property (its types becomes string|undefined). Lesson 4 covers interface and type foe naming object shapes.


// Union types
// A union means "one of these types"
let id: string | number;
id = "abc-123"
id = 42
//id = true // error: Type 'boolean' is not assignable to type 'string | number'.

// function printId(id: string | number) {
//     id.toUpperCase() // error: not every member of the union has toUpperCase()
// }
// You may only use operation valid for every member until you narrow the value (Lesson 5)


// Literal types
// A literal type is a single exact value. Combined with unions, they model fixed sets of options.
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6

function request(url: string, method: HttpMethod) {}
request("/users", "GET") // ok
// request("/users", "FETCH") // Argument of type '"FETCH"' is not assignable to parameter of type 'HttpMethod'.


// Type aliases
// 'type' gives a name to any type:
type ID = string | number
type Point = { x: number; y: number }
type Status = "idle" | "loading" | "success" | "error"


//  object, Object, and {}
// 'object' means any non-primitive (object, array, and function)
// 'Object' and {} accept almost any value except 'null' and 'undefined', including primitives. They are rarely what you want.
// Prefer a specific shape or Record<string, unknown> for some "object"


// null and undefined
// null and undefined are separate types and must be handled: 
// function getlength(s: string | null): number {
//     return s.length // error: 's' is possibly 'null'.
// }

function getLengthSafe(s: string | null): number {
    return s?.length ?? 0 // Optional chaining + nullish coalescing
}


// Types of assertions
// An assertion tells the compiler you know better. It changes nothing at runtime. It explicitly tells TypeScript what type you believe a value has and for it to trust you.
const input = document.getElementById("email") as HTMLInputElement // Here, we are telling TypeScript "I know this element is an HTML input element"
input.value = "a@b.com" // After the assertion, TypeScript then allows us to access the input value.

const data = JSON.parse("{}") as { id: number } // JSON.parse("{}") converts a JSON string into a javaScript object. However TypeScript does not know the actual structure of the returned object. Its type is 'any', so we use 'as { id: number }': this tells TypeScript to treat the object as something that has an id property whose value is a number. For example:
const data1 = JSON.parse('{"id": 10}') as { id: number }


// as const: it freezes a value into its narrowest, readonly form:
const config = { env: "prod", retries: 3 } as const // { readonly env: "prod"; readonly retries: 3 }
const roles = ["admin", "user", "guest"] as const 
type Role = (typeof roles) [number] // "admin" | "user" | "guest"
// The 'typeof roles' gets the type of the roles variable. [number] extracts the types of all elements in that array.


// Enums
enum Direction { up, down, left, right } // numeric: 0, 1, 2, 3
enum status { Active = "ACTIVE", Inactive = "INACTIVE" }

const s: status = status.Active
// Enums generate real javaScript objects at runtime, unlike most TypeScript features. Many teams prefer a literal union or an 'as const' object, which add no extra runtime code and work with modern "type stripping" tools:
const Role1 = { Adimn: "admin", User: "user" } as const
type Role1 = (typeof Role1) [keyof typeof Role1] // "admin" | "user"