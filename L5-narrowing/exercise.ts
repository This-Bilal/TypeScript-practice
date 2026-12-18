// 1.
function padLeft(value: string, padding: string | number) {
    if (typeof padding === 'number') {
        return " ".repeat(padding) + value  
    } else {
        return padding + value
    }
}

const pad = padLeft("Hello", 2)
console.log(pad)

// 2.
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; w: number; h: number }
  | { kind: "triangle"; base: number; height: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2; // ** means raised to the power of 2, e.g: 2 ** 2 = 4
    case "square":
      return s.size ** 2;
    case "rect":
      return s.w * s.h;
    case "triangle":
    return (s.base * s.height) / 2;
    default: {
      const unreachable: never = s; // error if a case is missing
      return unreachable
    }
  }
}

const cal: Shape = {
    kind: "triangle",
    base: 5,
    height: 4
};

console.log(area(cal));

// 3.
function isNonEmptyArray<T>(x: T[]): x is [T, ...T[]] { // <T>: generic type. This means the function can work with arrays containing different types of data.
    return x.length > 0;
}

const numbers = [10, 20, 30];
const empty: number[] = [];

console.log(isNonEmptyArray(numbers)); // true
console.log(isNonEmptyArray(empty));   // false