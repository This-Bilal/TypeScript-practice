// 1.
function last<T>(items: T[]): T | undefined {
    return items[items.length - 1];
}

console.log(last([10, 20, 30]));       // 30
console.log(last(["Ada", "John"]));    // John
console.log(last([]));                // undefined



// 2
function pluck<T, K extends keyof T>(
    items: T[],
    key: K
): T[K][] {
    return items.map(item => item[key]);
}
// Testing
const users = [
    { id: 1, name: "Ada" },
    { id: 2, name: "John" },
    { id: 3, name: "Grace" }
];

console.log(pluck(users, "name"));
// ["Ada", "John", "Grace"]

console.log(pluck(users, "id"));
// [1, 2, 3]



// 3.
type Maybe<T> = T | null | undefined; // This means the value can be a any type, null, or undefined.

// the function
function withDefault<T>(value: Maybe<T>, fallback: T): T {
    if (value === null || value === undefined) {
        return fallback;
    }

    return value;
}

// Testing
console.log(withDefault("Hello", "Default"));
// Hello

console.log(withDefault(null, "Default"));
// Default

console.log(withDefault(undefined, "Default"));
// Default