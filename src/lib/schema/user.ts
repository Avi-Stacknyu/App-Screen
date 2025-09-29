import { z } from "zod";

export const userCreateSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.string().email("Invalid email"),
  role: z.enum(["Traveller", "Provider"], {
    required_error: "Role is required"
  })
});

export const userUpdateSchema = z.object({
  id: z.string().min(1, "User ID is required"),
  name: z.string().min(3, "Name is required"),
  role: z.enum(["Traveller", "Provider"], {
    required_error: "Role is required"
  })
});

export const userDeleteSchema = z.object({
  id: z.string().min(1, "User ID is required")
});
