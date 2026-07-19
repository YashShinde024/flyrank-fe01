import { z } from "zod";

export const settingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  theme: z.enum(["Light", "Dark"]),
});

export type SettingsFormData = z.infer<typeof settingsSchema>;