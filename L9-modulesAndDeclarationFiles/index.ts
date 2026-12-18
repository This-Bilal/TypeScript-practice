// Any file with a top-tier 'import' or 'export' is a module. TypeScript uses the standard ES syntax:
// math.ts
export const PI = 3.14159;
export function square(n: number): number {
  return n * n
}
export default class Calculator {}

// app.ts
// import Calculator, { PI, square } from "./math"
// import * as math from "./math"


// ===
// Type-only imports and exports
// Types vanish at runtime, so mark type-only imports explicitly. This keeps bundlers from trying to import something that does not exist in javaScript.
// import type { User } from ./types
// tmport { types TaskController, fetchTasks } from "./tasks" // inline form

// export type { User }


// ===
// A .d.ts file contains only types, no execution code. It decribe javaScript that has no type of its own.
// Think of .d.ts as a document that tells TypeScript what JavaScript code looks like without showing how that code works.
// legacy-lib.d.ts
// declare function legacyAdd(a: number, b: number): number;
// declare const VERSION: string;
// declare module "untyped-package" {
  // export function doThing(input: string): number;
// }
// When you compile your own library, declaration: true generates .d.ts files so consumers get your types.
// A `.d.ts` file is useful when working with JavaScript modules in a TypeScript project. It describes the types, functions, and variables available in the JavaScript module, allowing TypeScript to understand and type-check how we use it. This is especially useful when collaborating with other developers or using JavaScript libraries that don't provide their own TypeScript types.


// ===
// Typings for third-party packages
// • Many packages ship their own types (look for a types field in package.json).
// • For others, install community types from DefinitelyTyped: npm install -D @types/node @types/express.
// • If a package has no types at all, add a minimal declare module "pkg"; (everything becomes any) or write proper declarations.


// ===
// You can add to existing types. The classic example is adding a user property to Express's Request after authentication middleware:
// src/types/express.d.ts
// import "express";
// declare module "express-serve-static-core" {
//   interface Request {
//     user?: { id: string; role: "admin" | "user" };
//   }
// }
// Make sure the file is included by tsconfig.json (include or files). For browser globals:
declare global {
  interface Window { analytics?: { track(event: string): void } }
}
// export {};   // makes this file a module so 'declare global' works
// Declaration merging allows us to extend existing TypeScript interfaces by adding new properties or methods without modifying their original definitions. For example, we can add a `user` property to Express's `Request` interface after authentication, or add custom properties to the browser's `Window` interface. `export {}` makes the declaration file a module, allowing `declare global` to work. It is useful when extending existing types from Express, browser APIs, or third-party libraries.


// ===
// Environmental variable typing
// src/env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    PORT?: string;
    DATABASE_URL: string;
  }
}
// For Vite projects, declare ImportMetaEnv fields in vite-env.d.ts instead.
// Environment variable typing allows us to tell TypeScript which environment variables exist and what types they should have.

// - `ProcessEnv` is used to define environment variables in Node.js, such as `PORT` and `DATABASE_URL`.
// - `ImportMetaEnv` is used in Vite projects to define variables accessed through `import.meta.env`.

// This helps TypeScript provide type checking and autocomplete when accessing environment variables.