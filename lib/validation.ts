import { z } from "zod";

export const formSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(100, { message: "Title must be under 100 characters" }),

  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters long" })
    .max(1000, { message: "Description must be under 1000 characters" }),

  category: z
    .string()
    .min(2, { message: "Category is required" })
    .max(50, { message: "Category must be under 50 characters" }),

  link: z
    .string()
    .url({ message: "Please enter a valid URL" })
    .max(2048, { message: "URL is too long" }),

  pitch: z
    .string()
    .min(10, { message: "Pitch must be at least 10 characters long" }),
});

export type FormSchemaType = z.infer<typeof formSchema>;
