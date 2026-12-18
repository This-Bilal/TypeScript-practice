// The problem generic solve
// You want one function that works for many types without losing type information. Using 'any' throws the information away:
function firstAny(items: any[]): any { return items[0] }
const x = firstAny([1, 2, 3]) // any: no safety
// - any[]: Accepts an array containing any type of data.
// - any (return type): The function can return anything, so TypeScript doesn't know the actual return type.
// - x: Becomes any, meaning TypeScript cannot properly check how you use it.



// ===
// Generic functions
function first<T>(items: T[]): T | undefined {
  return items[0]
}

const n = first([1, 2, 3]) // T inferred as number
const s = first(["a", "b"]) // T inferred as string
const e = first<boolean>([]) // T gives explicity

// Usually the compiler infers T from the arguments; you only write it explicitly when inference cannot decide.
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const p = pair("x", 1);   // [string, number]


// ===
// Constraints with extends
// A bare T could be anything, so you can do almost nothing with it. Constrain it to require some capability:
function longest<T extends { length: number } >(a: T, b: T): T {
  return a.length >= b.length ? a : b
}

longest("hello", "hi") // ok: strings have length
longest([1, 2], [1, 2, 3]) // ok: arrays have length
// longest(10, 20) // error: number has no length


// ===
// Keyof constraints
// Link one type parameter to another
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 1, name: "Ada" }
getProp(user, "name") // string
// getProp(user, "age") // error: 'age' is not a key of user
// ==
// - <T>: Represents the object's type.
// - keyof T: Gets all the property names (keys) of that object.
// - K extends keyof T: Ensures that K must be one of the object's existing keys.
// - T[K]: Represents the type of the value stored under that key.
// - obj[key]: Returns the property's value.


// ===
// Generic interfaces and type aliases
interface ApiResponse<T> {
  data: T,
  status: number,
  message?: string
}

type Paginated<T> = {
  items: T[],
  page: number,
  total: number
}

// const res: ApiResponse<User[]> = await fetchUsers()


// ===
// Default type parameters
interface Box<T = string> { value: T }

const a: Box = { value: "text" } // T defaults to string
const b: Box<number> = { value: 42 }


// ===
// Generic classes
class Stack<T> {
  private items: T[] = []

  push(item: T): void { this.items.push(item) }
  pop(): T | undefined { return this.items.pop() }
  peek(): T | undefined { return this.items[this.items.length - 1] }
}

const numbers = new Stack<number>()
numbers.push(1)
// numbers.push("2") // error
// - Stack<T>: Defines a reusable class that accepts a type.
// - private items: T[] = []: Stores items in an array of type T. private means it can only be accessed inside the class.
// - push(): Adds an item to the stack.
// - pop(): Removes and returns the last item.
// - peek(): Returns the last item without removing it.
// - T | undefined: Means the method might return an item of type T or undefined if the stack is empty.


// ===
// const parameters
// Since TypeScript 5.0, you can ask for the most specific inference
function tuple<const T extends readonly unknown[]>(items: T): T {
  return items
}
const t = tuple(["a", 11]) // readonly ["a", 11], not (string | number)[]
// This preserve:
// - The exact values "a" and 11.
// - Their positions in the tuple.
// - The readonly nature of the inferred tuple.

// Let's break it down:
// - const T: Asks TypeScript to infer the most specific type possible.
// - extends readonly unknown[]: Ensures T must be an array or tuple, but its elements can be of any type.
// - items: T: Accepts the array.
// - : T: Returns the same inferred type.


// GUIDELINES
// • A type parameter should appear at least twice (for example in a parameter and the return type). If it
// • appears once, you probably do not need it.
// • Prefer inference; write type arguments only when needed.
// • Keep constraints as loose as the implementation allows.
// • Name parameters meaningfully when there are several: TInput, TResult, or K/V for key/value.