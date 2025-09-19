## Project structure

Feature-first, with shared libs under `src/lib` and providers under `src/providers`.

```
src/
  lib/
    apiClient.ts
    queryClient.ts
    queryKeys.ts
  providers/
    QueryProvider.tsx
  features/
    users/
      api/
        users.schemas.ts
        users.client.ts
      hooks/
        useUsers.ts
        useCreateUser.ts
      screens/
        UsersListScreen.tsx
```

### Conventions

- One domain per folder in `features/`
- Zod schemas colocated with API clients
- Hooks export typed queries/mutations; components import hooks only
