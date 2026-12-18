// Narrowing
// A value of type string | number is ambiguous. Narrowing is the compiler following your runtime checks to refine the type inside each branch. This is called control flow analysis.

// ===
// typeof
function describe(x: string | number | boolean) {
  if (typeof x === "string") return x.toUpperCase(); // string
  if (typeof x === "number") return x.toFixed(2); // number
  return x ? "yes" : "no";
}
// typeof returns "string", "number", "bigint", "boolean", "symbol", "undefined", "object", or "function". Beware that typeof null === "object".

// ===
// Truthiness and equality
function printAll(s: string | null | undefined) {
  if (s) {
    console.log(s.length); // string
  }
}

function compare(a: string | number, b: string | boolean) {
  if (a === b) {
    a; // String (the only type they share)
  }
}

// ===
// The in operator
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) animal.swim();
  else animal.fly();
}
// Example:
const fish: Fish = {
  swim: () => console.log("Swimming"),
};

const bird: Bird = {
  fly: () => console.log("Flying"),
};

move(fish); // Swimming
move(bird); // Flying

// ===
// instanceof and Array.isArray
function format(input: Date | string) {
  return input instanceof Date ? input.toISOString() : input; // instanceof Date checks whether input is an instance of the JavaScript Date class.
}

function toList(x: string | string[]): string[] {
  return Array.isArray(x) ? x : [x]; // Array.isArray(x) checks whether x is an array.
}

// ===
// Type predicates
// When the check is more complex, write a function whose return type x is T tells the compiler what a true result means:
interface Cat {
  meow(): void;
}

interface Dog {
  bark(): void;
}

function isCat(pet: Cat | Dog): pet is Cat {
  //pet is Cat: This is called a type predicate. It tells TypeScript that if the function returns true, the pet is a Cat.
  return (pet as Cat).meow !== undefined; // (pet as Cat).meow !== undefined: Checks whether the meow property exists.
}

function speak(pet: Cat | Dog) {
  if (isCat(pet)) pet.meow();
  else pet.bark();
}

// Practical example:
// Define the type
interface BankTransfer {
  accountNumber: string;
  bankName: string;
  transfer(): void;
}

interface CardPayment {
  cardNumber: string;
  expiryDate: string;
  payWithCard(): void;
}

// Create a custom type guard
function isBankTransfer(
  payment: BankTransfer | CardPayment,
): payment is BankTransfer {
  return "accountNumber" in payment; // True or false
}

// Use the type guard
function processPayment(payment: BankTransfer | CardPayment) {
  if (isBankTransfer(payment)) {
    payment.transfer();
    console.log("Processing bank transfer...");
  } else {
    payment.payWithCard();
    console.log("Processing card payment...");
  }
}

// Test it
//
const transfer: BankTransfer = {
  accountNumber: "1234567890",
  bankName: "Access Bank",
  transfer: () => console.log("Transfer successful"),
};

const card: CardPayment = {
  cardNumber: "1234-5678",
  expiryDate: "12/28",
  payWithCard: () => console.log("Card payment successful"),
};

processPayment(transfer);
processPayment(card);

// ===
// Narrowing unknown
// unknown forces you to check before you use, which makes it ideal for untrusted data:
function isUser(x: unknown): x is { id: number; name: string } {
  return (
    typeof x === "object" &&
    x !== null &&
    typeof (x as Record<string, unknown>).id === "number" &&
    typeof (x as Record<string, unknown>).name === "string"
  );
}

// ===
// Assertion function
// An assertion function throws if a condition falls, and narrows the type for the rest of the scope:
function assertDefined<T>(
  value: T | null | undefined,
  msg: string,
): asserts value is T {
  if (value == null) throw new Error(msg); // // T is a generic type, allows the function to work with any data type.
}

function run(token: string | undefined) {
  assertDefined(token, "Missing token");
  token.length; // string from here on
}

// ===
// Discriminated unions
// The most powerful pattern: give each variant a shared literal property(the discriminant) so checking it narrows the whole object.
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; w: number; h: number }; // The kind property is called the discriminant. Its value tells TypeScript which variant is being used.

// function area(s: Shape): number {
//   switch (s.kind) {
//     case "circle": return Math.PI * s.radius ** 2 // ** means raised to the power of 2, e.g: 2 ** 2 = 4
//     case "square": return s.size ** 2
//     case "rect": return s.w * s.h
//   }
// }

// This models UI, and network state very well:
type RequestState<T> =
  | { status: "idle" }
  | { status: "loadsing" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

// Practical example:
// Define the product type
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

// Define requestState
type RequireState<T> =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; data: T }
  | { state: "error"; error: string };

// Fetching products
type ProductRequest = RequireState<Product[]>;
// This means:
// - idle: Nothing has happened yet.
// - loading: Products are being fetched.
// - success: Products have been retrieved (data contains an array of products).
// - error: Something went wrong (error contains an error message).

// Create a function to handle the request
function displayProducts(result: ProductRequest) {
  switch (result.state) {
    case "idle":
      console.log("Waiting to fetch products...");
      break;

    case "loading":
      console.log("Fetching products...");
      break;

    case "success":
      console.log("Products:", result.data);
      break;

    case "error":
      console.log("Error:", result.error);
      break;
  }
}

// ===
// Exhaustiveness checking with never
// Add a default branch that assigns the value to never. If you later add a new variant and forget to handle it, the compiler errors:
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2; // ** means raised to the power of 2, e.g: 2 ** 2 = 4
    case "square":
      return s.size ** 2;
    case "rect":
      return s.w * s.h;
    default: {
      const unreachable: never = s; // error if a case is missing
      return unreachable
    }
  }
}
