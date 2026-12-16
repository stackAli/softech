"use client";

import { useActionState } from "react";
import { registerForEvent, type RegisterState } from "@/actions/registrations";

const initialState: RegisterState = { status: "idle", message: "" };

export default function RegisterForm({ eventId }: { eventId: number }) {
  const [state, formAction, pending] = useActionState(registerForEvent, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6">
        <p className="text-lg font-semibold text-green-800">{state.message}</p>
        <p className="text-sm text-green-700">See you there.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Register for this event</h2>

      <input type="hidden" name="eventId" value={eventId} />

      <div className="space-y-1">
        <label htmlFor="name" className="text-sm font-medium">Full name</label>
        <input
          id="name"
          name="name"
          required
          defaultValue={state.fields?.name}
          className="w-full rounded-lg border px-3 py-2"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={state.fields?.email}
          className="w-full rounded-lg border px-3 py-2"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="rollNumber" className="text-sm font-medium">Roll number</label>
        <input
          id="rollNumber"
          name="rollNumber"
          required
          placeholder="e.g. 22L-1234"
          defaultValue={state.fields?.rollNumber}
          className="w-full rounded-lg border px-3 py-2"
        />
      </div>

      {state.status === "error" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "Registering..." : "Register"}
      </button>
    </form>
  );
}