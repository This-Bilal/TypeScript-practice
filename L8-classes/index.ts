// Fields and constructors
class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    ((this.name = name), (this.price = price));
  }

  dicounted(percent: number): number {
    return this.price * (1 - percent / 100);
  }
}

const p = new Product("Pen", 2.5);
console.log(p);

// ===
// Parameter properties
// A shortcut: adding an access modifier to a constructor parameter declares and assign the filed.
class User {
  constructor(
    public readonly id: number,
    public name: string,
    private passwordHarsh: string, // Private
  ) {}
}

// const u = new User(1, "Ada, "x")
User.name; // ok
// User.passwordHarsh // error: private

// Access modifiers
// Modifier            Accessible from
// public (default)    Anywhere
// protected           The class and its subclasses
// private             The class only (checked at compile time)
// #field              The class only (enforced at runtime by JavaScript)
// readonly            Can be assigned only in the constructor or initializer

class Account {
  private balance = 0; // TypeScript-only privacy
  #pin = "1234"; // true javaScript private field

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("Invalid amount");
    this.balance += amount;
  }
  get current(): number {
    return this.balance;
  }
}
// private can be bypassed with a type cast or in plain JavaScript; #private cannot.

// ===
// Getters, setters, and static members
class Temperature {
  private _celsius = 0;

  get celsius(): number {
    // A getter allows you to retrieve a private property as if it were a normal property.
    return this._celsius;
  }
  set celsius(value: number) {
    // A setter allows you to update a property while applying validation.
    if (value < -273.15) throw new Error("Below absolute zero");
    this._celsius = value;
  }

  get fahrenheit(): number {
    return (this._celsius * 9) / 5 + 32;
  }

  static fromFahrenheit(f: number): Temperature {
    // static means the method belongs to the class itself, not an individual instance.
    const t = new Temperature(); // You call it directly using the class name:
    t.celsius = ((f - 32) * 5) / 9;
    return t;
  }
}
// You don't need to write new Temperature() to call the static method. Exampl:
const temp = Temperature.fromFahrenheit(100);

console.log(temp.celsius); // 37.777...

// ===
// Inheritance and override
class Animal {
  constructor(public name: string) {}
  speak(): string {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  override speak(): string {
    return `${this.name} barks`
  }
}


// ===
// Abstract classes
// An abstract class cannot be instantiated, it defines a base with required members
abstract class Shape {
  abstract area(): number
  describe(): string {
    return `Area: ${this.area().toFixed(2)}`
  }
}

class Circle extends Shape {
  constructor(private radius: number) { super() }
  area(): number {
    return Math.PI * this.radius ** 2
  }
}

// const s = new Shape // error: cannot create an instance of an abstract class.


// ===
// Implements
// A class can promise to satisfy an ineterface. This is checked at compile time and leaves no runtime trace.
interface Repository<T> {
  findById(id: string): Promise<T | undefined>
  save(item: T): Promise<void>
}

class InMemoryUsers implements Repository<User> {
  private store = new Map<string, User>() // Creates a Map for storing users. - string – the key must be a string. | - User – the value must be a User object.

  async findById(id: string) {
    return this.store.get(id)
  }

  async save (item: User) {
    this.store.set(String(item.id), item)
  }
}


// ===
// Class types and constructor types
// A class name is both a value(the constructor) and a type(its instances):
const ctor: typeof Product = Product // the constructor itself
const instance: Product = new Product("pen", 1)

type Constructor<T> = new (...args: any[]) => T
function create<T>(Cls: Constructor<T>): T { return new Cls() }


// ===
// Composition over inheritance
// Deep class hierarchies get brittle. In TypeScript, functions, interfaces, and small objects often replace classes entirely. Use classes when you need instance state with behaviour, framework conventions (NestJS, TypeORM), or instanceof checks, and prefer plain functions and types elsewhere.