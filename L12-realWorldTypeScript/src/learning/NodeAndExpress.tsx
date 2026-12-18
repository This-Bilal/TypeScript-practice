import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";

interface CreateUserBody {
  name: string;
  email: string;
}
interface UserParams {
  id: string;
}
const app = express();
app.use(express.json());
app.post(
  "/users",
  (req: Request<unknown, unknown, CreateUserBody>, res: Response) => {
    const { name, email } = req.body; // typed, but NOT validated at runtime
    res.status(201).json({ name, email });
  },
);
app.get("/users/:id", (req: Request<UserParams>, res: Response) => {
  res.json({ id: req.params.id });
});
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  res
    .status(500)
    .json({ message: err instanceof Error ? err.message : "Server error" });
});
// Request takes four type parameters in this order: route params, response body, request body, query. Typing the body is only a compile-time convenience; clients can send anything, so validate it (next section). Environment variables are string | undefined, so check them once at startup.


// ### Express with TypeScript

// Express with TypeScript allows us to build backend applications while defining the expected types of requests, responses, and route parameters.

// - **Imports:** Imports Express and the TypeScript types `Request`, `Response`, and `NextFunction`.
// - **`CreateUserBody`:** Defines the expected structure of the request body when creating a user, containing `name` and `email`.
// - **`UserParams`:** Defines the structure of route parameters, in this case, a user `id`.
// - **`express()`:** Creates an Express application.
// - **`express.json()`:** Middleware that parses incoming JSON request bodies.
// - **`app.post("/users")`:** Creates a POST endpoint for registering users. `Request<unknown, unknown, CreateUserBody>` tells TypeScript the expected structure of the request body.
// - **`app.get("/users/:id")`:** Creates a GET endpoint that retrieves the user ID from the URL using `req.params.id`.
// - **Error-handling middleware:** Handles errors using `err: unknown`. It checks whether the error is an instance of `Error` before accessing its message.

// ### Important Notes

// - **Request type parameters:** Express `Request` accepts four main type parameters in this order: route parameters, response body, request body, and query parameters.
// - **Type checking vs runtime validation:** Typing the request body only helps TypeScript check the code. It does not validate incoming data from clients. Use a validation library like Zod to check the actual data.
// - **Environment variables:** Environment variables such as `process.env.PORT` have a type of `string | undefined`, so required variables should be checked before starting the server.

// **In summary:** TypeScript helps define the expected structure of data in Express applications, making backend development more predictable and reducing type-related errors.