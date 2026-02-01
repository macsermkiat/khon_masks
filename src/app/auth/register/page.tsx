import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory">
            Create Account
          </h1>
          <p className="text-khon-ivory/50 mt-2">
            Join our community of collectors
          </p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-khon-ivory/40">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-khon-gold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
