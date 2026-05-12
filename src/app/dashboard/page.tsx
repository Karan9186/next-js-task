import { AppShell } from "@/components/AppShell";
import { UsersTable } from "@/components/UsersTable";
import { getUsers, parseUserQuery } from "@/lib/users";

type DashboardPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function toUrlSearchParams(
  params: Record<string, string | string[] | undefined>,
) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string") {
      searchParams.set(key, value);
    }
  });

  return searchParams;
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const resolvedSearchParams = await searchParams;
  const query = parseUserQuery(toUrlSearchParams(resolvedSearchParams ?? {}));
  const result = getUsers(query);

  return (
    <AppShell
      title="Dashboard"
      description="Users are filtered, sorted, and paginated on the server."
    >
      <UsersTable query={query} result={result} />
    </AppShell>
  );
}
