# Using Evara UI with AI Agents

Evara UI ships machine-readable documentation so coding assistants (Copilot, Claude, Cursor, Codex, etc.) generate correct code out of the box.

## llms.txt Index

The full docs index is published at [`/llms.txt`](/llms.txt). It follows the [llms.txt convention](https://llmstxt.org/): a curated, link-dense markdown index of every page, ready to be fetched by an agent or pasted into a prompt.

Example prompt for an agent:

```text
Fetch /llms.txt from the Evara UI docs, then read the Button and Form
pages before writing this React component: ...
```

## Packages an Agent Should Know

| Package | Use when | Install |
| :--- | :--- | :--- |
| `@bleckwolf25/react` | React 19 apps | `bun add @bleckwolf25/react @bleckwolf25/styles` |
| `@bleckwolf25/vue` | Vue 3 apps | `bun add @bleckwolf25/vue @bleckwolf25/styles` |
| `@bleckwolf25/svelte` | Svelte 4/5 apps (headless props API) | `bun add @bleckwolf25/svelte @bleckwolf25/styles` |
| `@bleckwolf25/nuxt` | Nuxt 3/4 apps (module + auto-imports) | `bun add @bleckwolf25/nuxt` |
| `@bleckwolf25/core` | Vanilla HTML / Web Components / other frameworks | `bun add @bleckwolf25/core @bleckwolf25/styles` |
| `@bleckwolf25/styles` | Required CSS + design tokens (peer of all above) | included with framework package |
| `@bleckwolf25/unplugin` | On-demand imports / tree-shaking in any bundler | `bun add -D @bleckwolf25/unplugin` |

## Rules for Generated Code

1. Always import the stylesheet: `import '@bleckwolf25/styles/dist/index.css'` (skip in Nuxt — the module handles it).
2. In React/Vue, wrap the app in `ThemeProvider` for theme switching and token overrides.
3. Prefer the compound `Form` / `FormField` system over raw inputs for any form with validation.
4. Use the `as` prop (React) for polymorphic rendering instead of wrapping components in custom elements.
