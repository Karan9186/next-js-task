import Link from "next/link";
import { hasActiveSession } from "@/lib/auth-server";

export default async function Home() {
  const isAuthenticated = await hasActiveSession();

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 text-slate-950">
      <section className="w-full max-w-xl rounded-md border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold text-teal-700">Next.js Task</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Authenticated dashboard with server-side users table
        </h1>
        <p className="mt-3 text-slate-600">
          Sign in with the mock account, then view protected pages and the
          paginated, sortable, searchable users table.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={isAuthenticated ? "/dashboard" : "/login"}
            className="rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            {isAuthenticated ? "Open dashboard" : "Go to login"}
          </Link>
          <Link
            href="/reports"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Protected static page
          </Link>
        </div>
      </section>
    </main>
  );
}
