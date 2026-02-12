"use server";

import { contactSchema } from "@/lib/(day7 lib)/validation";
import { saveMessage } from "@/lib/(day7 lib)/messages";
import { revalidatePath } from "next/cache";

export type ActionState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const rawData = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    const validated = contactSchema.safeParse(rawData);

    if (!validated.success) {
      return {
        success: false,
        message: "Validation failed",
        errors: validated.error.flatten().fieldErrors,
      };
    }

    await saveMessage(validated.data);
    revalidatePath("/messages"); // this will revalidate messages page after new message will be saved

    return {
      success: true,
      message: "Message submitted successfully!",
    };
  } catch (error) {
    console.error("Server Action Error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
