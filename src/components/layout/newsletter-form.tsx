"use client";

export function NewsletterForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Your email"
        className="flex-1 rounded bg-khon-ivory/5 border border-khon-gold/20 px-3 py-2 text-sm text-khon-ivory placeholder:text-khon-ivory/30 focus:outline-none focus:border-khon-gold transition-colors"
        aria-label="Email for newsletter"
      />
      <button
        type="submit"
        className="rounded bg-khon-gold px-4 py-2 text-sm font-medium text-khon-black hover:bg-khon-gold-bright transition-colors"
      >
        Join
      </button>
    </form>
  );
}
