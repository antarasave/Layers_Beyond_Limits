import type { FormEvent } from "react";

export function ContactForm({ id }: { id?: string }) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="border border-navy-200 bg-white p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-navy-800">Full name</span>
          <input
            type="text"
            name="name"
            placeholder="Jordan Martinez"
            autoComplete="name"
            className="mt-1.5 w-full border border-navy-200 bg-stem-cream/50 px-4 py-3 text-navy-900 placeholder:text-navy-400 outline-none transition focus:border-navy-900 focus:ring-1 focus:ring-navy-900"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-navy-800">Email</span>
          <input
            type="email"
            name="email"
            placeholder="you@school.edu"
            autoComplete="email"
            className="mt-1.5 w-full border border-navy-200 bg-stem-cream/50 px-4 py-3 text-navy-900 placeholder:text-navy-400 outline-none transition focus:border-navy-900 focus:ring-1 focus:ring-navy-900"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-navy-800">I am a…</span>
          <select
            name="role"
            defaultValue=""
            className="mt-1.5 w-full border border-navy-200 bg-stem-cream/50 px-4 py-3 text-navy-900 outline-none transition focus:border-navy-900 focus:ring-1 focus:ring-navy-900"
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="parent">Parent or guardian</option>
            <option value="teacher">Teacher or school staff</option>
            <option value="admin">School or district leader</option>
            <option value="business">Local business / sponsor</option>
            <option value="community">Community partner</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-navy-800">Message</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us about your school, your students, or how you'd like to collaborate."
            className="mt-1.5 w-full resize-y border border-navy-200 bg-stem-cream/50 px-4 py-3 text-navy-900 placeholder:text-navy-400 outline-none transition focus:border-navy-900 focus:ring-1 focus:ring-navy-900"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center border border-navy-900 bg-navy-900 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2"
        >
          Send message
        </button>
        <p className="text-xs text-navy-600">
          This form is a demo — connect your email service or backend when you're ready to go live.
        </p>
      </div>
    </form>
  );
}
