EliteGrid is a fast, fully-typed data grid with native adapters for **React, Vue, Svelte, Angular and vanilla JavaScript**. You describe your columns and data once and get sorting, filtering, pagination, row selection, inline editing and CSV export. This manual is written so a junior developer can read it top-to-bottom and ship a working grid — no prior experience with the library required.

**Pick your framework once** with the tabs on any code example. Every page then shows that framework's code, and the choice is remembered across pages. The options object is the same in every adapter, so most of each chapter applies to all five.

Each of those six features is a **module** you register — a feature you never name never reaches your bundle. Keyboard navigation, focus management and screen-reader announcements are not modules: they are mandatory, so every grid has them whether it asks or not. [Modules](/docs/modules) explains the trade.

---

## How to read this manual

Each chapter is self-contained and builds on the previous one. If you are brand new, read in order. If you just need one feature, jump straight to its chapter.

| Chapter | What you'll learn |
| --- | --- |
| [Getting Started](./01-getting-started.md) | Install, render your first grid, the core concepts |
| [Modules](./17-modules.md) | Which features are opt-in, and what reaches your bundle |
| [Columns](./02-columns.md) | Defining columns, width, pinning, reordering, merged cells |
| [Sorting](./03-sorting.md) | Single & multi-column sort, custom comparators |
| [Filtering](./04-filtering.md) | Text/number/date/boolean/set filters, search, your own filter UI |
| [Pagination](./05-pagination.md) | Page size, page controls, loading pages from a server |
| [Row Selection](./06-selection.md) | Single/multiple selection, checkboxes |
| [Inline Editing](./07-editing.md) | Editable cells, validation, editor types, undo and redo |
| [Formatting Cell Values](./08-formatting-values.md) | Formatters, getters/setters, computed columns |
| [Row Grouping & Aggregation](./18-grouping.md) | Sections, aggregates, grand totals, sticky headings |
| [Row Features](./19-row-features.md) | Pinned rows, row numbers, auto-height, detail rows, drag to reorder |
| [Appearance & Theming](./09-appearance.md) | Theme, density, row height, empty/loading states |
| [Exporting to CSV](./10-export.md) | Download data as a CSV file |
| [Printing](./24-printing.md) | Print the whole table, or save it as a PDF |
| [Aligned Grids](./25-aligned-grids.md) | Two grids with the same columns and sideways scroll |
| [Menus & Clipboard](./20-menus-and-clipboard.md) | The column menu, right-click menu, and copy to clipboard |
| [Live & Streaming Data](./21-live-data.md) | Transactions, infinite scroll, cell flash |
| [Events](./11-events.md) | Reacting to clicks, edits, sorts, selection… |
| [The Grid API](./12-grid-api.md) | Controlling the grid from your own code |
| [Localization & State](./22-localization-and-state.md) | Translating every string; saving and restoring a view |
| [Accessibility](./13-accessibility.md) | Screen-reader announcements, ARIA labels |
| [Performance & Large Data](./14-performance.md) | Virtualization, 1M rows, server-side data |
| [Full Working Example](./15-full-example.md) | Everything combined in one file |
| [Glossary](./16-glossary.md) | Plain-English definitions of every term used in this manual |
| [AI Assistants (MCP)](./23-ai-assistants.md) | Connect Claude, Cursor, VS Code or Codex to these docs |

> **New to data grids?** Keep the [Glossary](/docs/glossary) open in a second tab. Every bolded term in the chapters (virtualization, comparator, debounce, ARIA, closure…) is defined there in one place.

---

## The 30-second version

::: react

```ts
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

// 1. Define your data shape
interface User {
  id: number
  name: string
  email: string
  age: number
}

const users: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', age: 36 },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com', age: 41 },
]

// 2. Create the grid ONCE, OUTSIDE your component
const grid = createGrid<User>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Name' },
    { field: 'email', header: 'Email' },
    { field: 'age', header: 'Age' },
  ],
  data: users,
})

// 3. Render it
export default function App() {
  return (
    <div style={{ height: 400 }}>
      <Grid grid={grid} />
    </div>
  )
}
```

:::

::: vue

```vue
<script setup lang="ts">
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

// 1. Define your data shape
interface User {
  id: number
  name: string
  email: string
  age: number
}

const users: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', age: 36 },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com', age: 41 },
]

// 2. Create the grid — safe to do right here, `<script setup>` only runs once
const grid = createGrid<User>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Name' },
    { field: 'email', header: 'Email' },
    { field: 'age', header: 'Age' },
  ],
  data: users,
})
</script>

<!-- 3. Render it -->
<template>
  <div style="height: 400px">
    <Grid :grid="grid" />
  </div>
</template>
```

:::

::: vanilla

```html
<!doctype html>
<html>
  <head>
    <link rel="stylesheet" href="node_modules/@elitegrid/__FW__/src/style.css" />
  </head>
  <body>
    <div id="grid-container" style="height: 400px"></div>

    <script type="module">
      import { createGrid, AllModules, mount } from '@elitegrid/__FW__'

      // 1. Define your data
      const users = [
        { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', age: 36 },
        { id: 2, name: 'Alan Turing', email: 'alan@example.com', age: 41 },
      ]

      // 2. Create the grid — a plain object, no framework involved
      const grid = createGrid({
        modules: [AllModules],
        columns: [
          { field: 'name', header: 'Name' },
          { field: 'email', header: 'Email' },
          { field: 'age', header: 'Age' },
        ],
        data: users,
      })

      // 3. Mount it into a container element
      mount(grid, document.getElementById('grid-container'))
    </script>
  </body>
</html>
```

:::

::: svelte

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'
  import '@elitegrid/svelte/styles.css'

  // 1. Define your data shape
  interface User {
    id: number
    name: string
    email: string
    age: number
  }

  const users: User[] = [
    { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', age: 36 },
    { id: 2, name: 'Alan Turing', email: 'alan@example.com', age: 41 },
  ]

  // 2. Create the grid once, when the component is created
  const grid = useCreateGrid<User>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Name' },
      { field: 'email', header: 'Email' },
      { field: 'age', header: 'Age' },
    ],
    data: users,
  })
</script>

<!-- 3. Render it -->
<div style="height: 400px">
  <Grid {grid} />
</div>
```

:::

::: angular

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

// 1. Define your data shape
interface User {
  id: number
  name: string
  email: string
  age: number
}

const users: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', age: 36 },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com', age: 41 },
]

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [Grid],
  // 3. Render it
  template: `<div style="height: 400px"><eg-grid [grid]="grid" /></div>`,
})
export class Users {
  // 2. Create the grid once, as a field
  readonly grid = injectCreateGrid<User>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Name' },
      { field: 'email', header: 'Email' },
      { field: 'age', header: 'Age' },
    ],
    data: users,
  })
}
```

Add `@elitegrid/angular/styles.css` to `styles` in `angular.json` once.

:::

That's a fully sortable, filterable, virtualized grid. [Getting Started](/docs/getting-started) explains each piece, step by step.

---

## Upgrading from 0.3.x to 0.4.0

Your options keep working. Two things to know:

**Three new behaviours are on by default** where editing is on or the module is registered. `AllModules` contains all of them.

| New | Turn it off |
| --- | --- |
| [Undo and redo](/docs/editing#undo-and-redo) of cell edits with `Ctrl`/`Cmd`+`Z` | `editing: { enabled: true, undo: false }` |
| Users can [drag columns](/docs/columns#letting-users-move-columns) into a new order | `columnReorder: false` |
| `Ctrl`/`Cmd`+`P` [prints the whole table](/docs/printing) | `print: { shortcut: false }` |

**One type changed.** The value of a number filter can now be a `bigint`. If your code calculates with it, write `Number(filter.value)`.

---

## Requirements

| Package | Needs |
| --- | --- |
| `@elitegrid/react` | React 18 or newer |
| `@elitegrid/vue` | Vue 3.4 or newer |
| `@elitegrid/svelte` | Svelte 5.57 or newer |
| `@elitegrid/angular` | Angular 18 or newer; zone.js optional |
| `@elitegrid/vanilla` | Any modern browser — a `<script type="module">` tag or any bundler |

Every adapter needs its stylesheet imported once — see [Step 2 of Getting Started](/docs/getting-started).
