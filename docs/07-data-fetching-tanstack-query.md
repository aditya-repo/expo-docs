## Data fetching with TanStack Query

### Query client & provider

- Configure sensible defaults for `staleTime`, `retry`, `gcTime`
- Provide globally via `QueryClientProvider`

### Keys

- Centralize in `queryKeys.ts` with factories to avoid collisions

### Hooks

- `useUsers(params)` uses `useQuery`
- `useCreateUser()` uses `useMutation` with optimistic update

### Read next

- `docs/snippets/queryClient.ts`
- `docs/snippets/QueryProvider.tsx`
- `docs/snippets/queryKeys.ts`
- `docs/snippets/features/users/hooks/useUsers.ts`
- `docs/snippets/features/users/hooks/useCreateUser.ts`
