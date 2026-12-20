# 01 · Getting Started

This chapter gets a working grid on screen in a Svelte 5 app and explains the moving parts.

---

## Step 1 — Install

```bash
npm install @elitegrid/svelte
# or: pnpm add @elitegrid/svelte
# or: yarn add @elitegrid/svelte
```

You need **Svelte 5.57 or later**. The package ships compiled JavaScript, so your build needs no extra Svelte preprocessing for it.

---

## Step 2 — Your first grid

There are always three steps:

1. **Import the stylesheet once.** Without it, the grid renders unstyled.
2. **Create the grid** with `useCreateGrid({ columns, data, modules })`.
3. **Render it** with `<Grid {grid} />`, inside a container that has a **height**.

```svelte
<script lang="ts">
  import { useCreateGrid, Grid, AllModules } from '@elitegrid/svelte'
  import '@elitegrid/svelte/styles.css' // once, anywhere in your app

  interface Employee {
    id: string
    name: string
    department: string
    salary: number
  }

  // A plain array of objects. Each row needs a unique `id`
  // (see "Row IDs" below to use a different field).
  const data: Employee[] = [
    { id: '1', name: 'Alice', department: 'Engineering', salary: 90000 },
    { id: '2', name: 'Bob', department: 'Marketing', salary: 75000 },
    { id: '3', name: 'Carol', department: 'Engineering', salary: 95000 },
  ]

  // Call during component initialisation. The grid is destroyed
  // automatically when the component is destroyed.
  const grid = useCreateGrid<Employee>({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'department', header: 'Department' },
      { field: 'salary', header: 'Salary' },
    ],
    data,
  })
</script>

<!-- Rows are virtualized, so the grid must know how tall it is. -->
<div style="height: 500px">
  <Grid {grid} />
</div>
```

That is a sortable, filterable, virtualized grid.

> **Most common mistake:** no height on the container. If the grid shows nothing or collapses to a thin line, give its parent a height (`height: 500px`, or a flex layout that sizes it).

---

## `useCreateGrid` or `createGrid`?

Both take exactly the same options.

- **`useCreateGrid(...)`** — call it at the top level of a component's `<script>`. It destroys the grid when the component is destroyed. Use this one by default. Despite the name it is a plain function, not a `use:` action.
- **`createGrid(...)`** — the lower-level function, for a grid that must outlive one component (for example, a grid held in a module shared between routes). You own its lifecycle: call `grid.kernel.destroy()` when you are done with it.

---

## Modules — which features exist

Sorting, filtering, pagination, selection, editing and export are **modules**. A module you never import never reaches your bundle. Options then configure the features you registered:

```ts
import { useCreateGrid, SortModule, FilterModule, PaginationModule } from '@elitegrid/svelte'

const grid = useCreateGrid({
  columns,
  data,
  // 1) Which features exist at all
  modules: [SortModule, FilterModule, PaginationModule],
  // 2) How they behave
  sorting: { enabled: true, multiSort: true },
  filtering: { enabled: true },
  pagination: { enabled: true, pageSize: 25 },
})
```

`[AllModules]` registers every feature, and is the right default while you are getting started. Leaving `modules` out gives you a read-only grid and a development-mode console warning saying so; pass `modules: []` if a read-only grid is what you want.

The other modules are `SelectionModule`, `EditModule`, `ExportModule`, `GroupModule`, `MenuModule`, `SearchModule` and `InfiniteScrollModule`. [Modules](/docs/react/modules) explains each one and what it costs in bytes.

---

## Events

Pass callbacks in `events`:

```ts
const grid = useCreateGrid({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (api) => console.log('grid ready', api),
    onSelectionChange: (rows) => console.log('selected rows:', rows),
    onSortChange: (model) => console.log('sort changed:', model),
    onRowUpdate: (id, changes) => console.log('row edited:', id, changes),
  },
})
```

The full list is in [Events](/docs/react/events).

---

## The Grid API — control the grid from code

`onReady` hands you the Grid API. Keep it in a variable and call it from buttons, effects or anywhere else:

```svelte
<script lang="ts">
  import { useCreateGrid, Grid, AllModules, type GridAPI } from '@elitegrid/svelte'

  let api: GridAPI<Employee> | undefined

  const grid = useCreateGrid<Employee>({
    modules: [AllModules],
    columns,
    data,
    events: { onReady: (a) => (api = a) },
  })
</script>

<button onclick={() => api?.exportCSV({ filename: 'employees' })}>Export CSV</button>
<div style="height: 500px"><Grid {grid} /></div>
```

**Options are not reactive.** Reassigning `data` after the grid is created does nothing. Call `api.setData(rows)` instead — the same rule as in every other EliteGrid adapter. The other methods (`addRow`, `deleteRow`, `selectRow`, `setPage`, `setSortModel` and more) are listed in [The Grid API](/docs/react/grid-api).

---

## Reading grid state as runes

For a toolbar or status line outside the grid, read engine state reactively. `storeNamespace(grid, name)` returns an object whose `.current` updates when that part of the state changes:

```svelte
<script lang="ts">
  import { useCreateGrid, storeNamespace, Grid, AllModules } from '@elitegrid/svelte'

  const grid = useCreateGrid({
    modules: [AllModules],
    columns,
    data,
    pagination: { enabled: true, pageSize: 25 },
  })

  const page = storeNamespace(grid, 'paginated')
</script>

<div style="height: 500px"><Grid {grid} /></div>
<p>Page {page.current.currentPage} of {page.current.totalPages}</p>
```

Call `storeNamespace` during component initialisation, like `useCreateGrid`: it owns an `$effect`, and that effect unsubscribes when the component is destroyed. `cellSelected`, `cellFocused`, `cellEditing` and `cellFlash` read a single row's or cell's state the same way, and `tracked` is the primitive all of them are built on.

---

## Row IDs

EliteGrid identifies rows by an `id` field. If your data uses a different key, name it:

```ts
useCreateGrid({
  modules: [AllModules],
  columns,
  data, // rows have `userId` instead of `id`
  rowId: 'userId',
})
```

Selection, editing and every Grid API method that takes a row id use this field.

---

## Common mistakes

- **No height on the container.** The grid fills its parent. A parent with no height gives it nothing to fill.
- **No stylesheet.** Import `@elitegrid/svelte/styles.css` once.
- **No `modules`.** The grid renders but nothing sorts, filters or edits. Pass `[AllModules]` or the modules you need.
- **Changing `data` and expecting a re-render.** Use `api.setData(rows)`.
- **Svelte older than 5.57.** The package fails at runtime on older 5.x releases. Update Svelte.

---

## Next steps

Every option from here on is the same in every adapter. Continue with [Columns](/docs/react/columns), [Sorting](/docs/react/sorting) and [Filtering](/docs/react/filtering) in the React manual: the option objects work unchanged in Svelte.
