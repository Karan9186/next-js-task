export type User = {
  id: number;
  name: string;
  email: string;
};

export type SortBy = keyof Pick<User, "id" | "name" | "email">;
export type SortOrder = "asc" | "desc";

export type UserQuery = {
  page: number;
  limit: number;
  sortBy: SortBy;
  order: SortOrder;
  search: string;
};

export type UsersResult = {
  users: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;
const DEFAULT_SORT_BY: SortBy = "id";
const DEFAULT_ORDER: SortOrder = "asc";
const USER_NAMES = [
  "Aarav Sharma",
  "Maya Patel",
  "Noah Wilson",
  "Sophia Brown",
  "Liam Johnson",
  "Emma Davis",
  "Olivia Miller",
  "Ethan Clark",
  "Isabella Moore",
  "Lucas Taylor",
  "Ava Anderson",
  "Mason Thomas",
];

export const USERS: User[] = Array.from({ length: 96 }, (_, index) => {
  const id = index + 1;
  const baseName = USER_NAMES[index % USER_NAMES.length];
  const name = `${baseName} ${Math.floor(index / USER_NAMES.length) + 1}`;
  const emailName = name.toLowerCase().replaceAll(" ", ".");

  return {
    id,
    name,
    email: `${emailName}@example.com`,
  };
});

function isSortBy(value: string | null): value is SortBy {
  return value === "id" || value === "name" || value === "email";
}

function isSortOrder(value: string | null): value is SortOrder {
  return value === "asc" || value === "desc";
}

function getNumberParam(value: string | null, fallback: number) {
  const parsedValue = Number(value);
  return Number.isInteger(parsedValue) && parsedValue > 0
    ? parsedValue
    : fallback;
}

export function parseUserQuery(searchParams: URLSearchParams): UserQuery {
  const rawLimit = getNumberParam(searchParams.get("limit"), DEFAULT_LIMIT);
  const sortByParam = searchParams.get("sortBy");
  const orderParam = searchParams.get("order");

  return {
    page: getNumberParam(searchParams.get("page"), 1),
    limit: Math.min(rawLimit, MAX_LIMIT),
    sortBy: isSortBy(sortByParam) ? sortByParam : DEFAULT_SORT_BY,
    order: isSortOrder(orderParam) ? orderParam : DEFAULT_ORDER,
    search: searchParams.get("search")?.trim() ?? "",
  };
}

export function getUsers(query: UserQuery): UsersResult {
  const normalizedSearch = query.search.toLowerCase();
  const filteredUsers = USERS.filter((user) => {
    if (!normalizedSearch) {
      return true;
    }

    return (
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch) ||
      String(user.id).includes(normalizedSearch)
    );
  });

  const sortedUsers = [...filteredUsers].sort((firstUser, secondUser) => {
    const firstValue = firstUser[query.sortBy];
    const secondValue = secondUser[query.sortBy];
    const direction = query.order === "asc" ? 1 : -1;

    if (typeof firstValue === "number" && typeof secondValue === "number") {
      return (firstValue - secondValue) * direction;
    }

    return String(firstValue).localeCompare(String(secondValue)) * direction;
  });

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / query.limit));
  const page = Math.min(query.page, totalPages);
  const startIndex = (page - 1) * query.limit;

  return {
    users: sortedUsers.slice(startIndex, startIndex + query.limit),
    total: sortedUsers.length,
    page,
    limit: query.limit,
    totalPages,
  };
}
