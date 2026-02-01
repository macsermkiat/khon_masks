"use client";

import { Button } from "@/components/ui";

export function NewsletterSection() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <section className="py-24 px-6 bg-khon-dark-surface relative overflow-hidden">
      {/* Animated gold dot pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Sparkle overlay */}
      <div className="sparkle-bg absolute inset-0 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto text-center z-10">
        <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
          Stay Connected
        </p>
        <h2 className="shimmer-text text-3xl md:text-4xl font-bold mb-4 inline-block">
          Join Our Collector&apos;s Circle
        </h2>
        <p className="text-base text-khon-ivory/40 mb-10 max-w-lg mx-auto leading-relaxed">
          Receive early access to new collections, cultural stories from the
          Ramakien, and exclusive invitations to artisan events.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 rounded bg-khon-black/50 border border-khon-gold/20 px-5 py-3 text-base text-khon-ivory placeholder:text-khon-ivory/30 focus:outline-none focus:border-khon-gold focus:ring-1 focus:ring-khon-gold focus:shadow-[0_0_12px_rgba(212,175,55,0.2)] transition-all"
            aria-label="Email address for newsletter"
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
          >
            Subscribe
          </Button>
        </form>

        <p className="text-xs text-khon-ivory/20 mt-6">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
