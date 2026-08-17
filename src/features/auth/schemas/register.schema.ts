import { z } from "zod";

// Mirrors scentreme-server src/app/modules/user/user.validation.ts
// (createCustomerZodSchema) so client-side errors match server rules.
export const registerSchema = z
  .object({
    name: z.string().min(5, "Name must be at least 5 characters long"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits long"),
    date_of_birth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(["Male", "Female", "Other"], "Select a gender"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
