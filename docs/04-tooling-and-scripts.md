## Tooling & scripts

### ESLint & Prettier

- Use ESLint with TypeScript + React Native presets
- Prettier for formatting; run on pre-commit

### Suggested scripts (package.json)

```json
{
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "typecheck": "tsc --noEmit"
  }
}
```

### Pre-commit hooks

- Husky + lint-staged to format and lint staged files

### TypeScript config

- `tsconfig.json` with strict mode enabled; path aliases optional
