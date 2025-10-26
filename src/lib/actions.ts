"use server";

import { z } from "zod";
import { aiPoweredIntro } from "@/ai/flows/ai-powered-intro";

const formSchema = z.object({
  skills: z.string().min(10, "Please describe your skills in more detail."),
  experience: z.string().min(10, "Please describe your experience in more detail."),
  requestedContent: z.string(),
});

export async function generateIntro(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    skills: formData.get("skills"),
    experience: formData.get("experience"),
    requestedContent: formData.get("requestedContent"),
  });

  if (!validatedFields.success) {
    return {
      message: "Please fill out all fields correctly.",
      errors: validatedFields.error.flatten().fieldErrors,
      introduction: null,
    };
  }
  
  try {
    const result = await aiPoweredIntro(validatedFields.data);
    return {
      message: "success",
      introduction: result.introduction,
      errors: {},
    };
  } catch (error) {
    return {
      message: "An error occurred while generating the introduction. Please try again.",
      introduction: null,
      errors: {},
    };
  }
}
