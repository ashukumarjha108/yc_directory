"use server";

import { revalidatePath } from "next/cache";
import { formSchema } from "./validation";
import { z } from "zod";

// Mock database action — replace with your own DB or Sanity logic
export async function createPitch(
  prevState: any,
  formData: FormData,
  pitch: string
): Promise<
  | { status: "SUCCESS"; _id: string }
  | { status: "ERROR"; error: string }
> {
  try {
    // Extract and validate input
    const formValues = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      link: formData.get("link") as string,
      pitch,
    };

    await formSchema.parseAsync(formValues);

    // Simulate saving the data
    const saved = {
      ...formValues,
      _id: Math.random().toString(36).substring(2, 9), // mock ID
      createdAt: new Date().toISOString(),
    };

    // (Replace this with actual database save)
    console.log("✅ Saved pitch:", saved);

    // Optionally revalidate any pages showing a list of startups
    revalidatePath("/");

    return {
      status: "SUCCESS",
      _id: saved._id,
    };
  } catch (error) {
    console.error("❌ Failed to create pitch:", error);

    if (error instanceof z.ZodError) {
      return {
        status: "ERROR",
        error: "Validation failed",
      };
    }

    return {
      status: "ERROR",
      error: "Internal server error",
    };
  }
}
