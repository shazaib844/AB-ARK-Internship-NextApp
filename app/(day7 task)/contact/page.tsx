"use client";

import { useActionState } from "react";
import { submitContactForm, ActionState } from "../action";

const initialState: ActionState = {
  success: false,
  message: "",
};

export default function ContactPage() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialState,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white border rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">Contact</h1>

        <form action={formAction} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Name</label>
            <input
              name="name"
              placeholder="Enter name"
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
            {state.errors?.name && (
              <p className="text-sm text-red-500">{state.errors.name[0]}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Email</label>
            <input
              name="email"
              placeholder="Enter email"
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
            {state.errors?.email && (
              <p className="text-sm text-red-500">{state.errors.email[0]}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Message</label>
            <textarea
              name="message"
              placeholder="Enter message"
              rows={4}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black resize-none"
            />
            {state.errors?.message && (
              <p className="text-sm text-red-500">{state.errors.message[0]}</p>
            )}
          </div>

          <button
            disabled={pending}
            className="w-full mt-2 bg-black text-white py-2 rounded-md transition hover:bg-gray-600 disabled:opacity-50"
          >
            {pending ? "Sending..." : "Submit"}
          </button>
        </form>

        {state.message && (
          <p
            className={`mt-4 text-center text-sm ${
              state.success ? "text-green-600" : "text-red-500"
            }`}
          >
            {state.message}
          </p>
        )}
      </div>
    </div>
  );
}
