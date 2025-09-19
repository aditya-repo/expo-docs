export const queryKeys = {
  users: {
    all: ["users"] as const,
    list: (params?: { search?: string }) =>
      ["users", "list", params ?? {}] as const,
    detail: (id: string) => ["users", "detail", id] as const,
  },
};

export type UsersListKey = ReturnType<typeof queryKeys.users.list>;
