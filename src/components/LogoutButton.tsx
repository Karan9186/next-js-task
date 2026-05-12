"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleLogout() {
    setErrorMessage("");

    try {
      const response = await fetch("/api/logout", { method: "POST" });

      if (!response.ok) {
        setErrorMessage("Logout failed. Please try again.");
        return;
      }

      startTransition(() => {
        router.push("/login");
        router.refresh();
      });
    } catch {
      setErrorMessage("Unable to log out right now.");
    }
  }

  return (
    <div className="flex items-center gap-3">
      {errorMessage ? (
        <span className="text-sm text-red-700">{errorMessage}</span>
      ) : null}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isPending}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
      >
        <LogOut aria-hidden="true" size={15} />
        {isPending ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}
