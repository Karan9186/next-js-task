"use client";

/* eslint-disable react-hooks/incompatible-library */
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useMemo, useTransition } from "react";
import type {
  SortBy,
  SortOrder,
  User,
  UserQuery,
  UsersResult,
} from "@/lib/users";

type UsersTableProps = {
  query: UserQuery;
  result: UsersResult;
};

const LIMIT_OPTIONS = [5, 10, 20, 50];

export function UsersTable({ query, result }: UsersTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "id",
        header: "ID",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: (info) => info.getValue(),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: result.users,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    pageCount: result.totalPages,
  });

  function updateQuery(updates: Partial<UserQuery>) {
    const params = new URLSearchParams({
      page: String(query.page),
      limit: String(query.limit),
      sortBy: query.sortBy,
      order: query.order,
    });

    if (query.search) {
      params.set("search", query.search);
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value === "") {
        params.delete(key);
        return;
      }

      if (value !== undefined) {
        params.set(key, String(value));
      }
    });

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateQuery({
      page: 1,
      search: String(formData.get("search") ?? "").trim(),
    });
  }

  function handleSort(sortBy: SortBy) {
    const order: SortOrder =
      query.sortBy === sortBy && query.order === "asc" ? "desc" : "asc";
    updateQuery({ page: 1, sortBy, order });
  }

  return (
    <section className="grid gap-4">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-end md:justify-between">
        <form onSubmit={handleSearch} className="flex max-w-md flex-1 gap-2">
          <label className="sr-only" htmlFor="search">
            Search users
          </label>
          <input
            id="search"
            name="search"
            defaultValue={query.search}
            placeholder="Search by id, name, or email"
            className="h-10 min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <Search aria-hidden="true" size={16} />
            Search
          </button>
        </form>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Rows
          <select
            value={query.limit}
            onChange={(event) =>
              updateQuery({ page: 1, limit: Number(event.target.value) })
            }
            className="h-10 rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-950 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            {LIMIT_OPTIONS.map((limit) => (
              <option key={limit} value={limit}>
                {limit}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="relative overflow-hidden rounded-md border border-slate-200 bg-white">
        {isPending ? (
          <div className="absolute inset-0 z-10 grid place-items-center bg-white/75 text-sm font-medium text-slate-700">
            Loading users...
          </div>
        ) : null}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const columnId = header.column.id as SortBy;
                    const isSorted = query.sortBy === columnId;

                    return (
                      <th key={header.id} className="px-4 py-3 font-semibold">
                        <button
                          type="button"
                          onClick={() => handleSort(columnId)}
                          className="inline-flex items-center gap-2 rounded-sm text-left transition hover:text-teal-700"
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                          <span aria-hidden="true">
                            {isSorted ? (
                              query.order === "asc" ? (
                                <ArrowUp size={14} />
                              ) : (
                                <ArrowDown size={14} />
                              )
                            ) : (
                              <ArrowUpDown size={14} />
                            )}
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-200">
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 text-slate-700">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-10 text-center text-slate-600"
                  >
                    No users found. Try a different search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <p>
          Showing page {result.page} of {result.totalPages} ({result.total}{" "}
          users)
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => updateQuery({ page: Math.max(1, result.page - 1) })}
            disabled={result.page <= 1 || isPending}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 px-3 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
          >
            <ChevronLeft aria-hidden="true" size={15} />
            Previous
          </button>
          <button
            type="button"
            onClick={() =>
              updateQuery({
                page: Math.min(result.totalPages, result.page + 1),
              })
            }
            disabled={result.page >= result.totalPages || isPending}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 px-3 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
          >
            Next
            <ChevronRight aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
