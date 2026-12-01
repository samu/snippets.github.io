# Repository guidelines

## Formatting

- Format every new or modified file supported by Prettier before handing work
  back or creating a commit. Use `node_modules/.bin/prettier --write <files>`
  with the changed file paths and the repository's existing Prettier
  configuration.
- Run `node_modules/.bin/prettier --check .` after formatting (the same check as
  `pnpm format:check`). Resolve any formatting failures before reporting the
  task complete. Do not disable or weaken the check.
- If you edit a file again, format it again and rerun the check.
- `git diff --check` is an additional whitespace check, not a substitute for
  Prettier.
- Keep formatting changes focused on files you changed or files reported by the
  formatting check; avoid unrelated formatting churn.
