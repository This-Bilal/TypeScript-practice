// 1.
interface User {
    id: number,
    name: string,
    email?: string, 
    password: string,
    age: number
}

type RemoveId = Omit<User, "id">
type EmailOptional = Partial<Pick<User, "email">>

type CreateUserInput = RemoveId & EmailOptional

const user: CreateUserInput = {
    name: "Fawaz",
    email: "asdf@gmail.com",
    password: "dfghj",
    age: 10
}

const user2: CreateUserInput = {
    name: "Fawaz",
    password: "dfghj",
    age: 10
}

console.log(user)
console.log(user2)

// 2.
type ValueOf<T> = T[keyof T]
