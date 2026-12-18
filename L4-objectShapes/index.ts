// Structural typing
// TypeScript compares types by shape, not by name. If a value has the required prooerties, it fits, regardless of where it cam from. This is often called 'duck typing, checked at compile time'.
interface HasName {
  name: string;
}
// This says that any object assigned to HasName must have a name property whose value is a string.

const person = { name: "Ada", age: 36 }
const label: HasName = person // ok: person has a name: string


// ===
// Excess property checks
// There is one exception. When you write an 'object literal' directly into a typed position, extra properties are flagged as likely typos:
interface User { id: number, name: string } 

// const u: User = { id: 1, name: "Ada", age: 30 } // Object literal may only specify known properties, and 'age' does not exist in type 'User'.
const raw = { id: 1, name: "Ada", age: 30 }
// const u2: User = raw // ok: not a fresh literal


// ===
// Interface and type
// Both name an object shape:
interface User {
  id: number,
  name: string,
  email?: string, // optional
  readonly createdAt: Date // cannot be reassigned
}

type UserT = {
  id: number, 
  name: string
}


// ===
// Extending
interface Animal {name: string}
interface Dog extends Animal { breed: string }

type Cat = Animal & { indoor: boolean } // intersection.
// An intersection (A & B) combines the types: the value must satisfy both. If both sides give the same property incompatbile types, that property becomes 'never'
// Practical guidance: use interface for object shapes you may extend (public APIs, class contracts, library types), and type for everything else (unions, aliases utility combinations). Consistency within a codebase matters more than which you choose.

// Readonly and optional
interface Config {
  readonly apiUrl: string;
  timeout?: number
}

const cfg: Config = { apiUrl: "https://api.example.com" }
// cfg.apiUrl = "x" // error: read-only property
// readonly is compile-time only; it does not freeze the object at runtime. For deep immutability you would use Readonly<T> recursively or as const.


// ===
// Index signatures and record
// When keys are not known ahead of time
interface ScoreBoard {
  [player: string]: number
}

const scores: ScoreBoard = { ada: 10, linus: 7 }
scores.grace = 12 // ok

const same: Record<string, number> = { ada: 10 } // equivalent, shorter
// Use an index signature or Record when object property names aren't known in advance, but their value types are known.
console.log(scores)
console.log(same)


// ===
// Methods and functions
interface Logger {
  log(message: string): void // method syntax
  warn: (message: string) => void // property syntax
}
// Example
const logger: Logger = {
    log(message) {
        console.log(message);
    },

    warn: (message) => {
        console.warn(message);
    }
};

logger.log("Hello");
logger.warn("Be careful!");


// ===
// Nested and composed shapes
interface Address { street: string; city: string }

interface Order { id: number; total: number; items: { sku: string; qty: number }[] }

interface Customer {
  id: number;
  name: string;
  address: Address;
  orders: Order[];
}


// ===
// Typing API data
// Define interfaces that mirror what API returns:
interface Task {
  userId: number,
  id: number,
  title: string,
  completed: boolean
}

interface ApiError { message: string; status: number }
// Remember these are promises about the data, not proof. Lesson 12 shows runtime validation.