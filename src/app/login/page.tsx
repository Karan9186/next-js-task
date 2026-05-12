import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 text-slate-950">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold text-teal-700">Protected Access</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          Sign in to continue
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Use <span className="font-medium">admin@example.com</span> and{" "}
          <span className="font-medium">password123</span>.
        </p>
        <Suspense fallback={<p className="mt-6 text-sm">Loading form...</p>}>
          <LoginForm />
        </Suspense>
      </section>
    </main>
  );
}
