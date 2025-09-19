## API client & typing

We standardize on Axios + Zod:

- Axios instance with baseURL, JSON headers
- Request interceptor injects bearer token
- Response errors normalized to a typed shape
- Zod validates responses and narrows types

### Read next

- See `docs/snippets/apiClient.ts`
- See `docs/snippets/features/users/api/users.schemas.ts`
- See `docs/snippets/features/users/api/users.client.ts`
