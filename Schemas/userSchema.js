import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(1, "Name must be atleast 1 character"),
  email: z.string().email("email must be valid"),
  password: z
    .string()
    .min(6, "Password must be atleast 6 characters")
    .max(20, "password cant be more than 20 characterstics")
    // .regex(/[A-Z]/, "Password must include 1 Capital letter"),
});
