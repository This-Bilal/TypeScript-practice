// Runtime validation with Zod
// TypeScript types disappear at runtime. A schema library validates real data and derives the TypeScript type from the same definition, so they cannot drift apart.
import { z } from "zod";
const UserSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.enum(["admin", "user"]).default("user"),
});

type User = z.infer<typeof UserSchema>;   // derived type

const result = UserSchema.safeParse(await res.json());
if (!result.success) {
  console.error(result.error.issues);
} else {
  const user: User = result.data;         // validated
}
// Use it at every trust boundary: request bodies, query strings, API responses, localStorage, and environment variables.
const EnvSchema = z.object({
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
});
export const env = EnvSchema.parse(process.env);   // throws on startup if invalid

// ### Runtime Validation with Zod

// Zod is a TypeScript-friendly validation library that checks whether actual data matches the expected structure at runtime. It also allows us to derive TypeScript types directly from validation schemas.

// - **`UserSchema`:** Defines the expected structure of a user object and the validation rules for each property.
// - **`z.number()`:** Ensures the ID is a number.
// - **`z.string().min(1)`:** Ensures the name is a non-empty string.
// - **`z.string().email()`:** Ensures the email address is valid.
// - **`z.enum(["admin", "user"])`:** Restricts the role to either admin or user.
// - **`.default("user")`:** Assigns `"user"` as the default role when no role is provided.
// - **`z.infer<typeof UserSchema>`:** Automatically derives a TypeScript type from the Zod schema.
// - **`safeParse()`:** Validates actual data without throwing an exception when validation fails.
// - **`result.success`:** Checks whether validation succeeded. If false, `result.error.issues` provides details about the validation errors. If true, `result.data` contains the validated data.
// - **`EnvSchema`:** Defines the expected structure and validation rules for environment variables.
// - **`z.coerce.number()`:** Converts a value into a number before validating it.
// - **`EnvSchema.parse(process.env)`:** Validates environment variables when the application starts. If validation fails, it throws an error.

// **Important Note:** TypeScript types disappear at runtime, so they cannot validate actual incoming data. Zod performs runtime validation at trust boundaries, such as API requests, API responses, localStorage, and environment variables.

// **In summary:** Zod validates real data at runtime and derives TypeScript types from the same schema, ensuring that validation rules and TypeScript types remain consistent.