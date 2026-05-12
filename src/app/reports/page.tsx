import { AppShell } from "@/components/AppShell";

const REPORT_CARDS = [
  { label: "Active Users", value: "96", helper: "Mock records available" },
  { label: "Protected APIs", value: "1", helper: "/api/users requires auth" },
  { label: "Session TTL", value: "24h", helper: "HTTP-only cookie session" },
];

export default function ReportsPage() {
  return (
    <AppShell
      title="Reports"
      description="A protected static page to demonstrate middleware route protection."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {REPORT_CARDS.map((card) => (
          <article
            key={card.label}
            className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-600">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">
              {card.value}
            </p>
            <p className="mt-2 text-sm text-slate-500">{card.helper}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
