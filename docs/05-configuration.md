## Configuration

### App config

- Use `app.config.ts` for managed app metadata and environment passthrough

### Environment variables

- Use `expo-constants` for build-time values
- For secrets (tokens), use `expo-secure-store` at runtime

### Patterns

- Avoid bundling secrets; only public values in config
- Prefer dependency injection for base URLs in tests
