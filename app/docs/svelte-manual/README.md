# Svelte Manual

> A step-by-step guide to **`@elitegrid/svelte`**, the native Svelte 5 adapter for EliteGrid. Released in 0.3.0.

`@elitegrid/svelte` is a real Svelte 5 port: `.svelte` components and runes, not a wrapper around another framework's renderer. It takes the same options object and hands you the same Grid API as the React, Vue, Angular and vanilla adapters. One shared test suite runs against all five adapters, so a configuration that works in one works the same way in the others.

---

## What this manual covers

| # | Chapter | What you'll learn |
| --- | --- | --- |
| 01 | [Getting Started](./01-getting-started.md) | Install, render your first grid, modules, events, the Grid API and reading grid state as runes |

The Svelte manual is one chapter for now. Everything after the first grid is **configuration**, and the configuration is identical in every adapter. The React manual's chapters describe each option in depth, and the option objects in them work unchanged in Svelte. Only the component syntax around them differs:

- [Columns](/docs/react/columns), [Sorting](/docs/react/sorting), [Filtering](/docs/react/filtering), [Pagination](/docs/react/pagination)
- [Row Selection](/docs/react/selection), [Inline Editing](/docs/react/editing), [Formatting Cell Values](/docs/react/formatting-values)
- [Row Grouping](/docs/react/grouping), [Row Features](/docs/react/row-features), [Menus & Clipboard](/docs/react/menus-and-clipboard)
- [Events](/docs/react/events), [The Grid API](/docs/react/grid-api), [Modules](/docs/react/modules)

---

## The 30-second version

```svelte
<script lang="ts">
  import { useCreateGrid, Grid, AllModules } from '@elitegrid/svelte'
  import '@elitegrid/svelte/styles.css'

  const grid = useCreateGrid({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'email', header: 'Email' },
    ],
    data: [
      { id: '1', name: 'Ada Lovelace', email: 'ada@example.com' },
      { id: '2', name: 'Alan Turing', email: 'alan@example.com' },
    ],
  })
</script>

<div style="height: 400px">
  <Grid {grid} />
</div>
```

---

## Requirements

- **Svelte 5.57 or later.** The peer range is `^5.57.0`. The package ships compiled JavaScript, and that output calls Svelte runtime functions that older 5.x releases do not have. Svelte 4 is not supported.
- Import the stylesheet once in your app: `import '@elitegrid/svelte/styles.css'`.
- No Svelte preprocessing is needed for the package itself.

---

Ready? Start with [Chapter 01 — Getting Started](/docs/svelte/getting-started).
