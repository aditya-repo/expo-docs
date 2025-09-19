## Authentication

### Storage

- Store access/refresh tokens securely using `expo-secure-store`

### Flow

- Request interceptor adds access token
- On 401, attempt refresh (single-flight) then retry
- On logout, clear tokens and invalidate auth-scoped queries

### Read next

- `docs/snippets/apiClient.ts`
- `docs/snippets/features/auth/hooks/useLogin.ts` (to add later if needed)
