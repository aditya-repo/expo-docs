## Overview

This guide standardizes how we build Expo + TypeScript apps using:

- Expo runtime and EAS delivery
- TypeScript everywhere
- TanStack Query for server state
- Zod for runtime validation and safer I/O
- Axios (or Fetch) with interceptors and normalized errors
- Feature-first folder structure

### Outcomes

- Consistent API layer with validation and errors you can rely on
- Predictable data fetching using typed hooks and stable query keys
- Clear separation of server state and local UI state
- Battle-tested patterns for auth, offline, and testing

### Snippets index

- `docs/snippets/apiClient.ts`
- `docs/snippets/queryClient.ts`
- `docs/snippets/queryKeys.ts`
- `docs/snippets/QueryProvider.tsx`
- `docs/snippets/features/users/api/users.schemas.ts`
- `docs/snippets/features/users/api/users.client.ts`
- `docs/snippets/features/users/hooks/useUsers.ts`
- `docs/snippets/features/users/hooks/useCreateUser.ts`
