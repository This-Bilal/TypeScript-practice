// Satisfies
// Satisfies checks that a value matches a type without widening the value's own inferred type:
type RGB = [red: number, green: number, blue: number];
type Colors = "red" | "green" | "blue";
const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<Colors, string | RGB>;
palette.green.toUpperCase();   // still known to be a string
palette.red.at(0);             // still known to be an array
// a typo such as 'bleu' instead of 'blue' would be reported
// With a plain annotation (const palette: Record<Colors, string | RGB>) you would lose that specific knowledge.
// The `satisfies` keyword checks whether a value matches a specified type without changing its original inferred type. This allows TypeScript to validate that an object meets certain requirements while still remembering the specific types of its individual properties. For example, TypeScript can confirm that `palette.green` is a string and `palette.red` is an array. It also catches missing or misspelled properties.

 
// ===
// const assertions in depth
const ROUTES = {
    home: "/",
    profile: "/profile/:id"
} as const 

type RouteName = keyof typeof ROUTES // "home" | "profile"
type RoutePath = (typeof ROUTES)[RouteName] // "/" | "/profile/:id"
// The `as const` keyword tells TypeScript to preserve the exact values of an object as literal types instead of widening them to general types like `string` or `number`. It also makes the object's properties readonly. Using `keyof typeof` extracts the object's property names as a union type, while `(typeof ROUTES)[RouteName]` extracts the possible property values as a union type.


// ===
// Branded (opague) types
// Structural typing treats all strings alike, so a UserId can be passed where an OrderId is expected. A "brand" prevents that:
type Brand<T, B extends string> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;
const toUserId = (s: string) => s as UserId;
function loadUser(id: UserId) {}
loadUser(toUserId("u1"));
// loadUser("u1" as OrderId);   // error
// The brand exists only in the type system; there is no runtime cost.


// ===
// Variance
// Variance describes how subtyping of a type affects subtyping of types built from it.
// • Covariant: producers. Dog[] can be used where Animal[] is expected (reading is safe).
// • Contravariant: consumers. A function accepting Animal can be used where a function accepting Dog is expected, but not the reverse.
// • Invariant: both read and write, so neither direction is safe.

type Handler<T> = (value: T) => void

declare let animalHandler: Handler<Animal>
declare let dogHandler: Handler<Dog>

dogHandler = animalHandler // ok (contravariant)
animalHandler = dogHandler // error under strictFunctionTypes
// You can annotate type parameters with in and out to document and speed up checking:
interface Producer<out T> { get(): T }
interface Consumer<in T> { accept(value: T): void }
// Method syntax (log(x: T): void) is checked more loosely (bivariantly) than property syntax (log: (x: T) => void), which is a deliberate compatibility trade-off.

// Variance describes how TypeScript handles relationships between types when they are used inside other types. It has three main forms: **Covariance**, where a more specific type can be used in place of a more general type; **Contravariance**, where a more general type can be used in place of a more specific type, especially with function parameters; and **Invariance**, where neither substitution is allowed. TypeScript uses `out` to indicate covariance and `in` to indicate contravariance. These concepts help ensure type-safe assignments, especially when working with functions and generics.


// ===
// Recursive types
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};
// **Recursive Types:** Recursive types are types that refer to themselves, allowing us to describe nested data structures. For example, a JSON value can contain strings, numbers, booleans, arrays, or objects, and those arrays or objects can contain other JSON values.

// **DeepPartial:** Makes all properties of a type optional, including properties inside nested objects. It uses recursion to apply the same transformation at every level.

// **DeepReadonly:** Makes all properties of a type readonly, including properties inside nested objects. It also uses recursion to ensure that nested properties cannot be reassigned.


// ===
// Type-level programming
// Template literal types plus infer can parse strings at compile time:
type RouteParams<S extends string> =
  S extends `${string}:${infer P}/${infer Rest}`
    ? P | RouteParams<`/${Rest}`> // | combines the parameters and make it a unioun. RouteParams<`/${Rest}`> calls the type again and run same check, if fails, next. 
    : S extends `${string}:${infer P}`
      ? P
      : never;
type Params = RouteParams<"/users/:id/posts/:postId">;   // "id" | "postId"
// **Template Literal Types and Infer:** Template literal types combined with `infer` allow TypeScript to extract specific parts of a string at compile time. In this example, `RouteParams` extracts parameter names from a URL path (the names that come after `:`). It uses `infer` to capture each parameter name and recursion to check the remaining path. The extracted names are combined into a union type.

// For example, `"/users/:id/posts/:postId"` produces `"id" | "postId"`.

// Another common technique: a typed event emitter whose handler argument depends on the event name.
interface Events {
  login: { userId: string };
  logout: undefined;
}
class Emitter<E extends object> {
  private handlers = new Map<keyof E, Array<(payload: never) => void>>();
  on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }
  emit<K extends keyof E>(event: K, payload: E[K]): void {
    this.handlers.get(event)?.forEach((h) => (h as (p: E[K]) => void)(payload));
  }
}
const bus = new Emitter<Events>();
bus.on("login", (p) => console.log(p.userId));   // p is { userId: string }
bus.emit("login", { userId: "42" });
// bus.emit("login", { id: 1 });  // error: wrong payload
// **Typed Event Emitter:** An event emitter allows one part of an application to trigger an event while another part listens and responds to it.

// - **Events interface:** Defines the available events and the type of data each event expects.
// - **Emitter class:** Creates a reusable event system using generics.
// - **`keyof E`:** Extracts the names of the available events.
// - **`E[K]`:** Gets the data type associated with a particular event.
// - **`on()`:** Registers a callback (listener) for an event.
// - **`emit()`:** Triggers an event and passes its expected data to the registered listeners.
// - **Map:** Stores the registered event listeners.

// **Main concept:** Generics, `keyof`, and indexed access types (`E[K]`) work together to ensure that each event receives the correct data type. For example, the `login` event expects `{ userId: string }`, so passing `{ id: 1 }` produces a TypeScript error.

// NOTE:  you can decide to use the Node.js built in event emitter and don't have to create yours from scratch, just that the Node.js built in emitter does not chechk the type for payload. If you need strictness type check for your payload, you will need to create your own custom event emitter.

// **Node.js Built-in EventEmitter:** Node.js provides a built-in `EventEmitter` class through the `events` module, so we don't need to create an event emitter from scratch.

// It works perfectly at runtime. However, its default TypeScript typings do not strictly enforce the relationship between event names and their expected payloads.

// If we need stronger compile-time type checking, we can add custom TypeScript typings or use a typed event emitter implementation.

// **In short:** Use the built-in EventEmitter for ordinary event handling, and add stricter typings when you need event-specific payload validation.


// ===
// Declaration merging and augmentation
// • Interfaces with the same name merge (Lesson 4).

// • A function and a namespace with the same name merge, letting you attach properties to a function.
// **Function and Namespace Declaration Merging:** TypeScript allows a function and a namespace with the same name to merge. This makes it possible to attach additional properties or methods to a function through the namespace. The function handles its normal operations, while the namespace provides additional properties or utilities accessible through the same function name.

// For example, we can call `greet("Fawas")` to execute the function and `greet.version` to access a property attached through the namespace.

// • Module augmentation (declare module "x" { ... }) extends third-party types (Lesson 9).
// **Module Augmentation:** Module augmentation allows us to extend or add new properties and methods to the existing types of third-party libraries without modifying their original source code. We use `declare module "x"` to reopen an existing module's type declarations and add our own definitions. For example, we can extend Express's `Request` interface to include a custom `userId` property that TypeScript will recognize throughout our application.


// ===
// unique symbol
declare const brandSymbol: unique symbol;
type Branded<T> = T & { [brandSymbol]: true };
// A unique symbol is a symbol type that is distinct from every other symbol, which makes stricter brands possible.
// **Unique Symbols and Branded Types:** A `unique symbol` is a symbol with its own distinct identity, which TypeScript treats as different from every other symbol.

// Branded types use unique symbols to give existing types an additional identity, allowing TypeScript to distinguish between types that would otherwise be the same.

// For example, we can create `UserId` and `ProductId` as branded strings so TypeScript can prevent us from accidentally using one where the other is expected.

// **In short:** Unique symbols provide distinct identities, while branded types use those identities to create stricter, more distinguishable types.
// Practical example:
const brandSymbol: unique symbol = Symbol("brand");

type Branded<T> = T & {
  [brandSymbol]: true;
};

type UserId = Branded<string>;


// ===
// Decorators
// TypeScript 5 supports the standard (TC39) decorator syntax:
function logged<This, Args extends unknown[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext,
) {
  return function (this: This, ...args: Args): Return {
    console.log(`Calling ${String(context.name)}`);
    return target.call(this, ...args);
  };
}
class Service {
  @logged
  run(x: number) { return x * 2; }
}
// **Decorators:** Decorators are a built-in TypeScript language feature, but the actual decorators (such as `@logged`) are functions we create ourselves or get from libraries and frameworks.

// They are optional and not necessary for building TypeScript applications. They are useful for adding behaviours such as logging, authentication, authorization, validation, and caching without directly modifying the original methods or classes.

// **In short:** Understand how decorators work, but you don't need to use them in every project. Use them when a particular application requires them.


// ===
// Performance tips for type-heavy code
// • Prefer interface and extends over large intersection chains; interfaces are cached by name.
// • Avoid very deep recursive conditional types; they slow the compiler and can hit depth limits.
// • Add explicit return types to exported functions in large codebases so the compiler need not re-infer
// them.
// • Use npx tsc --extendedDiagnostics to see where time goes. This command provides detailed information about compilation performance, helping you identify where the compiler spends most of its time.