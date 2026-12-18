// Promise
// Promise<T> represents a value of type T that arrives later:
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function fetchNumber(): Promise<number> {
  return new Promise((resolve) => resolve(42))
}


// ===
// Async and await

interface User {
  id: number,
  name: string,
  age: number
}
// An async function always returns a Promise. Its declared return type must be Promise<...>:
async function getUser(id: number): Promise<User> {
  const res = await fetch(`https://api.example.com/users/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as User;
}
// Note: res.json() returns Promise<any>. The as User is an unchecked promise, not a guarantee (see Zod in Lesson 12).

// An `async` function always returns a `Promise`, so its return type must be declared as `Promise<Type>`.
// `res.json()` returns a `Promise<any>`, meaning TypeScript does not know the actual structure of the API response.
// Using `as User` is a **type assertion**. It tells TypeScript to treat the returned data as a `User`, but it does not verify whether the data actually matches the `User` interface.
// **Note:** Zod can be used for runtime validation to check whether API data matches the expected structure before using it.


// ===
// A typed checker
class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = "HttpError"
  }
}
// HttpError is a custom error class that extends JavaScript's built-in Error class, allowing us to handle HTTP errors with additional information, especially their status codes.

type Task = {
  id: number,
  toDo: string
}

async function getJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new HttpError(res.status, res.statusText);
  return (await res.json()) as T;
}
const tasks = await getJson<Task[]>("/api/tasks");

// ### Typed HTTP Checker (Generic Function)

// A typed HTTP checker is a reusable function that fetches data from an API, handles HTTP errors, and specifies the expected TypeScript data type.

// - **`HttpError` class:** Extends JavaScript's built-in `Error` class to create custom HTTP errors containing a status code and error message.
// - **`getJson<T>()`:** A generic asynchronous function that fetches API data. The `<T>` represents the expected return type.
// - **`init?: RequestInit`:** An optional parameter for configuring requests, such as HTTP methods, headers, and request bodies.
// - **`if (!res.ok)`:** Checks whether the HTTP request was successful. If not, it throws an `HttpError`.
// - **`res.json() as T`:** Converts the response into JSON and tells TypeScript to treat the returned data as type `T`. This is a type assertion, not runtime validation.
// - **`getJson<Task[]>("/api/tasks")`:** Calls the function and specifies that the expected response is an array of `Task` objects.
// **In summary:** This function makes API requests reusable, handles HTTP errors, and allows us to specify the expected data type using TypeScript generics.


// ===
// Consistency and its types
// const [user, posts] = await Promise.all([getUser(1), getPosts(1)])
// user: User, posts: Post[] (a typed tuple)

const results = await Promise.allSettled([getUser(1), getUser(2)])
for (const r of results) {
  if (r.status === "fulfilled") console.log(r.value)
    else console.error(r.reason)
}

// Promise.race and Promise.any return a union of the possible result types. Use Awaited<T> to unwrap a promise type: Awaited<ReturnType<typeof getUser>> is User.


// ===
// Handling errors with try and catch
// With useUnknownInCatchVariables (part of strict), the caught value is unknown because anything can be thrown in JavaScript. Narrow it:
// try {
//   await getUser(1)
// } catch (error) {
//   if (err instanceof HttpError) {
//     console.error(error.status, error.message)
//   } else if (err instanceof Error) {
//     console.error(error.message)
//   } else {
//     console.error("Unknown erre", err)
//   }
// }

// ### Handling Errors with Try and Catch

// `try...catch` is used to handle errors that may occur when executing code, especially asynchronous operations.

// - **`try`:** Contains the code that might produce an error.
// - **`catch (error)`:** Catches any error that occurs during execution.
// - **`unknown`:** In strict TypeScript, caught errors are treated as `unknown` because JavaScript allows different types of values to be thrown.
// - **`error instanceof HttpError`:** Checks whether the error belongs to our custom `HttpError` class, allowing us to access its status code and message.
// - **`error instanceof Error`:** Checks whether the caught value is a standard JavaScript error.
// - **`else`:** Handles any other type of value that was thrown.

// **In summary:** TypeScript treats caught errors as `unknown`, so we use `instanceof` to identify and narrow the error type before accessing its properties.

// A tiny helper avoids repetition:
function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err)
}


// ===
// Custom errors
class ValidateError extends Error {
  constructor(public field: string, message: string) {
    super(message)
    this.name
  }
}

// Set target to ES2015 or later so instanceof works correctly with subclasses of Error.


// ===
// The result pattern
// Thrown errors are invisible in a function's type. A Result type makes the failure part of the signature:
type Result<T, E = Error> = 
  | { ok: true, value: T }
  | { ok: false, error: E }

async function safeGetUser(id: number): Promise<Result<User>> {
  try {
    return { ok: true, value: await getUser(id) }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e : new Error(String(e)) }
  }
}

const r = await safeGetUser(1)
if (r.ok) console.log(r.value.name) // narrowed by the discriminant
else console.log(r.error.message)


// ===
// Cancellation and timeouts
async function getWithTimeout<T>(url: string, ms: number): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  try {
    return await getJson<T>(url, { signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}
// This function fetches data from an API but automatically cancels the request if it takes longer than the specified time.


// ===
// Async iteration
async function* pages(): AsyncGenerator<Task[], void, undefined> {
  let page = 1
  while (true) {
    const items = await getJson<Task[]>(`/api/tasks?page=${page++}`)
    if (items.length === 0) return
    yield items
  }
}

for await (const batch of pages()) console.log(batch.length)
// Async iteration allows us to retrieve data from asynchronous operations in batches, without waiting to fetch everything at once.

// - **`async function* pages()`:** Creates an asynchronous generator function that can pause and resume while fetching data.
// - **`AsyncGenerator<Task[], void, undefined>`:** Defines the generator's types. It yields an array of tasks (`Task[]`), returns nothing meaningful (`void`), and does not receive values from the caller (`undefined`).
// - **`let page = 1`:** Starts fetching data from the first page.
// - **`while (true)`:** Continuously requests new pages until a stopping condition is met.
// - **`await getJson<Task[]>(...)`:** Fetches an array of tasks from the API for the current page.
// - **`if (items.length === 0) return`:** Stops the generator when the API returns an empty array.
// - **`yield items`:** Returns the current batch of tasks and pauses the generator until the next iteration.
// - **`for await...of`:** Iterates through the asynchronously generated batches, waiting for each batch before continuing.

// **In summary:** Async generators allow us to fetch and process API data one batch at a time, making it easier to handle large amounts of data without loading everything at once.


// ===
// Common mistakes
// • Forgetting await: the variable is typed as a Promise, so property access errors usually reveal it. The @typescript-eslint/no-floating-promises rule catches this class of bug.
// • Using async callbacks in forEach (it does not wait). Use for...of or Promise.all(items.map(...)).
// • Trusting res.json() without validation.