import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Settings.css";

import {
  settingsSchema,
  type SettingsFormData,
} from "../validation/settingsSchema";

export default function Settings() {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: "",
      email: "",
      theme: "Light",
    },
  });

  async function onSubmit(data: SettingsFormData) {
    console.log(data);

    setSuccessMessage("");

    // Simulate an API request
    await new Promise((resolve) => setTimeout(resolve, 100));

    setSuccessMessage("Settings saved successfully");
  }

  return (
    <main className="settings-container">
      <h1>Settings</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Name */}
        <div>
          <label htmlFor="name">Name</label>

          <input
            id="name"
            type="text"
            {...register("name")}
            aria-invalid={!!errors.name}
          />

          {errors.name && (
            <p role="alert">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            {...register("email")}
            aria-invalid={!!errors.email}
          />

          {errors.email && (
            <p role="alert">{errors.email.message}</p>
          )}
        </div>

        {/* Theme */}
        <div>
          <label htmlFor="theme">Theme</label>

          <select
            id="theme"
            {...register("theme")}
          >
            <option value="Light">Light</option>
            <option value="Dark">Dark</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save"}
        </button>

        {successMessage && (
          <p role="status">{successMessage}</p>
        )}
      </form>
    </main>
  );
}