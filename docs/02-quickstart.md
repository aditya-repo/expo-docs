## Quickstart

### 1) Create a new app (TypeScript)

```bash
npx create-expo-app@latest my-app -t expo-template-blank-typescript
cd my-app
```

### 2) Install core dependencies

```bash
yarn add @tanstack/react-query @tanstack/react-query-devtools zod axios
yarn add expo-secure-store expo-constants
# optional navigation
yarn add react-native-screens react-native-safe-area-context expo-router
```

### 3) Bootstrap data layer

- Add `QueryClient` and provider: see `docs/snippets/queryClient.ts` and `docs/snippets/QueryProvider.tsx`.
- Create API client with interceptors: see `docs/snippets/apiClient.ts`.
- Create query keys: see `docs/snippets/queryKeys.ts`.

### 4) Run

```bash
expo start
```
