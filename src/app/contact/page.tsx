"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input } from "@/components/ui";
import {
  contactSchema,
  subjectLabels,
  type ContactFormData,
} from "@/lib/validations/contact";
import { Mail, MapPin, Clock } from "lucide-react";

const subjectOptions = Object.entries(subjectLabels) as [
  ContactFormData["subject"],
  string,
][];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  async function onSubmit(formData: ContactFormData) {
    setStatus("loading");
    setServerMessage("");

    try {
      const parsed = contactSchema.parse(formData);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setServerMessage(result.data.message);
        reset();
      } else {
        setStatus("error");
        setServerMessage(result.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Unable to send your message. Please try again.");
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 px-6 text-center bg-khon-charcoal">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-khon-ivory mb-4">
            Contact Us
          </h1>
          <p className="text-base text-khon-ivory/50">
            Questions about our masks, custom orders, or wholesale inquiries?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            {status === "success" ? (
              <div className="p-8 bg-khon-dark-surface rounded border border-khon-green/20 text-center">
                <div className="w-12 h-12 rounded-full bg-khon-green/10 border border-khon-green/20 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-khon-green" />
                </div>
                <h2 className="text-xl font-bold text-khon-ivory mb-2">
                  Message Sent
                </h2>
                <p className="text-sm text-khon-ivory/50 mb-6">
                  {serverMessage}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Name"
                    placeholder="Your full name"
                    error={errors.name?.message}
                    {...register("name", { required: "Name is required" })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    {...register("email", { required: "Email is required" })}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-khon-ivory"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    className="w-full rounded border border-khon-gold/20 bg-khon-dark-surface px-4 py-2.5 text-base text-khon-ivory focus:border-khon-gold focus:outline-none focus:ring-1 focus:ring-khon-gold transition-colors"
                    {...register("subject", { required: "Subject is required" })}
                  >
                    {subjectOptions.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="text-sm text-red-400">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-khon-ivory"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    placeholder="Tell us about your inquiry..."
                    className="w-full rounded border border-khon-gold/20 bg-khon-dark-surface px-4 py-2.5 text-base text-khon-ivory placeholder:text-khon-ivory/30 focus:border-khon-gold focus:outline-none focus:ring-1 focus:ring-khon-gold transition-colors resize-none"
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Message must be at least 10 characters",
                      },
                    })}
                  />
                  {errors.message && (
                    <p className="text-sm text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {status === "error" && serverMessage && (
                  <p className="text-sm text-red-400">{serverMessage}</p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-8">
            <div className="p-6 bg-khon-dark-surface rounded border border-khon-gold/10">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-khon-gold mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-khon-gold/50 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-khon-ivory">Email</p>
                    <p className="text-sm text-khon-ivory/50">
                      contact@khonmasks.com
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-khon-gold/50 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-khon-ivory">
                      Studio
                    </p>
                    <p className="text-sm text-khon-ivory/50">
                      Bangkok, Thailand
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-khon-gold/50 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-khon-ivory">
                      Response Time
                    </p>
                    <p className="text-sm text-khon-ivory/50">
                      1-2 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-khon-dark-surface rounded border border-khon-gold/10">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-khon-gold mb-4">
                Custom Orders
              </h3>
              <p className="text-sm text-khon-ivory/50 leading-relaxed">
                Interested in a custom mask or special commission? We work with
                master artisans to create bespoke pieces tailored to your vision.
                Select &quot;Custom Order&quot; in the form to start the
                conversation.
              </p>
            </div>

            <div className="p-6 bg-khon-dark-surface rounded border border-khon-gold/10">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-khon-gold mb-4">
                Wholesale
              </h3>
              <p className="text-sm text-khon-ivory/50 leading-relaxed">
                For galleries, museums, and cultural institutions interested in
                wholesale partnerships, please select &quot;Wholesale
                Inquiry&quot; and include details about your organization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
