"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendEmail, type FormState } from "@/app/actions/sendEmail";
import { contact } from "@/data/content";

const initialState: FormState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendEmail, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const labels = contact.formLabels;

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[#141414] mb-2"
          >
            {labels.name}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder={labels.namePlaceholder}
            required
            disabled={isPending}
            className="w-full px-4 py-3.5 bg-white border border-[#E2DFD9] rounded-xl text-[#141414] placeholder-[#C0BCB6] text-base focus:outline-none focus:ring-2 focus:ring-[#141414] focus:border-transparent transition-shadow disabled:opacity-50"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#141414] mb-2"
          >
            {labels.email}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder={labels.emailPlaceholder}
            required
            disabled={isPending}
            className="w-full px-4 py-3.5 bg-white border border-[#E2DFD9] rounded-xl text-[#141414] placeholder-[#C0BCB6] text-base focus:outline-none focus:ring-2 focus:ring-[#141414] focus:border-transparent transition-shadow disabled:opacity-50"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-[#141414] mb-2"
        >
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={labels.messagePlaceholder}
          required
          disabled={isPending}
          className="w-full px-4 py-3.5 bg-white border border-[#E2DFD9] rounded-xl text-[#141414] placeholder-[#C0BCB6] text-base focus:outline-none focus:ring-2 focus:ring-[#141414] focus:border-transparent transition-shadow resize-none disabled:opacity-50"
        />
      </div>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={isPending || state.status === "success"}
          className="inline-flex items-center justify-center px-8 py-4 bg-[#141414] text-white text-base font-medium rounded-full hover:bg-[#2D2D2D] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
        >
          {isPending ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              {labels.submitting}
            </>
          ) : (
            labels.submit
          )}
        </button>

        {/* Status message */}
        {state.status === "success" && (
          <p className="flex items-center gap-2 text-sm text-green-700">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {labels.success}
          </p>
        )}

        {state.status === "error" && (
          <p className="text-sm text-red-600">{labels.error}</p>
        )}
      </div>
    </form>
  );
}
