import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory">
            Sign In
          </h1>
          <p className="text-khon-ivory/50 mt-2">
            Welcome back to Khon Masks
          </p>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-khon-ivory/40">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/register"
            className="text-khon-gold hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}
