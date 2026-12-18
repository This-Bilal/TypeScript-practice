// keyof
// keyof T produces a union of the property names of T:
interface User { id: number, name: string, email: string }
type UserKey = keyof User // "id" | "name" | "email"


// ===
// typeof (in type position)
// In a type position, typeof reads the type of a value:
const defaults = { theme: "dark", fontSize: 14 }
type Settings = typeof defaults // { theme: string, fontSize: number }

function makeUser() {
  return { id: 1, name: "Ada" }
}

type madeUser = ReturnType<typeof makeUser>


// ===
// Indexed access types
type UserName = User["name"]  // string
type IdOrName = User["id" | "name"] // number | string


// ===
// Utility types
// TypeScript ships with built-in helpers. These are the ones you will use most:

// Utility             What it does
// Partial<T>          All properties optional
// Required<T>         All properties required
// Readonly<T>         All properties readonly  
// Pick<T, K>          Keep only keys K
// Omit<T, K>          Remove keys K
// Record<K, V>        Object with keys K and values V
// Exclude<U, X>       Remove members of union U assignable to X
// Extract<U, X>       Keep members of union U assignable to X
// NonNullable<T>      Remove null and undefined
// ReturnType<F>       Return type of function type F
// Parameters<F>       Tuple of F's parameter types
// Awaited<T>          Unwrap a Promise recursively
// InstanceType<C>     Instance type of constructor C

interface User { id: number, name: string, email: string, password: string }

type UserUpdate = Partial<Omit<User, "id">> // This is the classic shape for an updated payload.
type PublishUser = Omit<User, "password">
type UserPreview = Pick<User, "id" | "name">
type RolePermissions = Record<"admin" | "user", string[]>
type letters = Exclude<"a" | "b" | "c", "a"> // "b" | "c"
type Onlystrings = Extract<string | number, string> // string
type Resolved = Awaited<Promise<Promise<number>>> // number



// ===
// Mapped types
// A mapped type builds a new type by transforming each key of another.
// These are just the way the utilities are being created.
type Optional<T> = { [K in keyof T]?: T[K] } // like partial.
type Mutable<T> = { -readonly [K in keyof T]: T[K] } // remove readonly
type Complete<T> = { [K in keyof T]-?: T[K] } // remove optional.
type Nullable<T> = { [K in keyof T]: T[K] | null }

// The + and - modifiers add or remove readonly and ?. Key remapping with 'as' renames keys:

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

type UserGetters = Getters<{ name: string, age: number }>
// { getName: () => string; getAge: () => number }


// ===
// Condiitonal types
// T extends U ? X : Y chooses a type based on a relationship:
type IsSting<T> = T extends string ? true : false
type A = IsSting<"Hi"> // true
type B = IsSting<42> // false

type NonNull<T> = T extends null | undefined ? never : T


// ===
// Distribution over unions
// When T is a naked type parameter and you pass a union, the conditional applies to each member separately:
type ToArray<T> = T extends unknown ? T[] : never
type R = ToArray<string | number> // string[] | number[]

type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never
type W = ToArrayWhole<string | number> // (string | number)[]


// ===
// Infer
// Infer captures a piece of a type inside a conditional
type ElementType<T> = T extends (infer U)[] ? U : never
// - T is checked to see if it is an array.
// - infer U tells TypeScript to identify the array's element type.
// - If it's an array, return U.
// - Otherwise, return never.
type E = ElementType<string[]> // strings

type UnwrapPromise<T> = T extends Promise<infer U> ? U : T
type P = UnwrapPromise<Promise<number>> // number

type FirstArg<F> = F extends (first: infer A, ...rest: any[]) => any ? A : never
// - Checks whether F is a function.
// - infer A captures the type of its first parameter.
// - ...rest: any[] represents any additional parameters.
// - Returns the first parameter's type.
// This is how ReturnType and Parameters are built.

// Example:
function greet(name: string, age: number) {}

type First = FirstArg<typeof greet>; // string


// ===
// Template literal types
// String literal types can be combined, with unions expanding to every combination:
type Size = "sm" | "lg"
type Color = "red" | "blue"
type ClassName = `${Size}-${Color}` // "sm-red" | "sm-blue" | "lg-red" | "lg-blue"

type EventName<T extends string> = `on${Capitalize<T>}`
type ClickEvent = EventName<"click"> // "onClick"
// Built-in string helpers: Uppercase<S>, Lowercase<S>, Capitalize<S>, Uncapitalize<S>.