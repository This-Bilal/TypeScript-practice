// 1. Function
const clamp = (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max)
}

const result = clamp(20, 15, 30)
console.log(result)

// 2. 
function joinWords(separator: string, ...words: string[]): string {
    return words.join(separator)
}

const words = joinWords(", ", "cat", "dog", "apple")
console.log(words)

// 3. Overload
function toArray(value: string ): string[];
function toArray(value: number ): number[];
function toArray(value: string | number): string[] | number[] {
    return typeof value === 'string' ? [value] : [value]
}

const value = toArray(30)
console.log(value)