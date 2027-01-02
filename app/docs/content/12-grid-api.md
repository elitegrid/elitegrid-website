# 12 · The Grid API

The **Grid API** is your remote control for the grid. It has 50+ methods to read and change data, columns, sorting, filters, selection, editing, pagination, scrolling, and export — all from your own code.

> **"API" = Application Programming Interface.** In plain terms it's the agreed set of commands one piece of code offers to another. The Grid API is just an object full of methods (`api.setPage(2)`, `api.exportCSV()`, …). You don't reach inside the grid's internals; you call these published methods and the grid does the work.

::: react

> **Two ways to interact with the grid, and when to use each:**
>
> - **The API (this chapter)** — for *doing things on demand*: a button that exports CSV, code that jumps to page 2, a "select all" action. You *call* it.
> - **Reactive state hooks (end of this chapter)** — for *displaying live grid state* in your own UI: "3 of 100 selected". They *push* updates to you.
>
> Reach for the API when an action happens; reach for the hooks when you need to mirror grid state on screen.

:::

::: vue

> **Two ways to interact with the grid, and when to use each:**
>
> - **The API (this chapter)** — for *doing things on demand*: a button that exports CSV, code that jumps to page 2, a "select all" action. You *call* it.
> - **Reactive state composables (end of this chapter)** — for *displaying live grid state* in your own UI: "3 of 100 selected". They *push* updates to you.
>
> Reach for the API when an action happens; reach for the composables when you need to mirror grid state on screen.

:::

::: vanilla

> **Two ways to interact with the grid, and when to use each:**
>
> - **The API (this chapter)** — for *doing things on demand*: a button that exports CSV, code that jumps to page 2, a "select all" action. You *call* it.
> - **The data store (end of this chapter)** — for *displaying live grid state* in your own UI: "3 of 100 selected". You *subscribe* to it and it calls you back.
>
> Reach for the API when an action happens; reach for the store when you need to mirror grid state on screen.

:::

::: svelte

> **Two ways to interact with the grid, and when to use each:**
>
> - **The API (this chapter)** — for *doing things on demand*: a button that exports CSV, code that jumps to page 2, a "select all" action. You *call* it.
> - **Reactive state helpers (end of this chapter)** — for *displaying live grid state* in your own UI: "3 of 100 selected". They *push* updates to you.
>
> Reach for the API when an action happens; reach for the state helpers when you need to mirror grid state on screen.

:::

::: angular

> **Two ways to interact with the grid, and when to use each:**
>
> - **The API (this chapter)** — for *doing things on demand*: a button that exports CSV, code that jumps to page 2, a "select all" action. You *call* it.
> - **State signals (end of this chapter)** — for *displaying live grid state* in your own UI: "3 of 100 selected". They *push* updates to you.
>
> Reach for the API when an action happens; reach for the signals when you need to mirror grid state on screen.

:::

---

## How to get the API

::: react

You receive it in the `onReady` event. The common pattern is to stash it in a ref or state so the rest of your component can use it:

```ts
import { useState } from 'react'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import type { GridAPI } from '@elitegrid/__FW__'

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (api) => {
      // called once when the grid is ready
    },
  },
})

function App() {
  const [api, setApi] = useState<GridAPI<User> | null>(null)

  // Re-register onReady so we can capture the api into React state
  useEffect(() => {
    grid.updateEvents({ onReady: (a) => setApi(a) })
  }, [])

  return (
    <div>
      <button disabled={!api} onClick={() => api?.exportCSV()}>
        Export CSV
      </button>
      <div style={{ height: 500 }}>
        <Grid grid={grid} />
      </div>
    </div>
  )
}
```

> You can also just call API methods directly from `onReady` if you don't need them in your JSX.

:::

::: vue

You receive it in the `onReady` event. The common pattern is to stash it in a `ref` so the rest of your component can use it:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import type { GridAPI } from '@elitegrid/__FW__'

const api = ref<GridAPI<User> | null>(null)

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (a) => {
      api.value = a
    },
  },
})
</script>

<template>
  <div>
    <button :disabled="!api" @click="api?.exportCSV()">
      Export CSV
    </button>
    <div style="height: 500px">
      <Grid :grid="grid" />
    </div>
  </div>
</template>
```

> Because `<script setup>` only runs once, you can register `onReady` directly inside `createGrid` — no equivalent of React's `updateEvents`-to-avoid-staleness dance is needed here (see [Events](/docs/events#reading-component-state-inside-a-handler--vue-makes-this-easy)). You can also just call API methods directly from `onReady` if you don't need them in your template.

:::

::: vanilla

Vanilla JS gives you two equally valid ways to get an API object for a `grid`, because there's no framework lifecycle forcing a particular order:

### Option A — build it directly

`buildGridAPI(grid)` is a plain function: pass it the `GridInstance` from `createGrid()`, get an API object back, synchronously, any time — even before you've called `mount()`.

```ts
import { createGrid, AllModules, buildGridAPI, mount } from '@elitegrid/__FW__'

const grid = createGrid<User>({ columns, data, modules: [AllModules] })
const api = buildGridAPI(grid)

document.getElementById('export-btn')!.addEventListener('click', () => {
  api.exportCSV()
})

mount(grid, document.getElementById('grid-container'))
```

### Option B — receive it from `onReady`

`mount()` also builds an API object internally and hands it to your `events.onReady` callback once the grid has finished its first render — useful if you'd rather wire everything up in one place:

```ts
const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (api) => {
      document.getElementById('export-btn')!.addEventListener('click', () => {
        api.exportCSV()
      })
    },
  },
})

mount(grid, document.getElementById('grid-container'))
```

Both options return an API object with the exact same methods — `buildGridAPI(grid)` is simply how `mount()` builds the one it hands to `onReady`. Reach for Option A when you want the API immediately (e.g. to wire up buttons before the grid has even mounted); reach for Option B when it's more convenient to do all your setup inside a single callback.

:::

::: svelte

You receive it in the `onReady` event. Keep it in a `$state` variable so the rest of your component can use it:

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'
  import type { GridAPI } from '@elitegrid/svelte'

  let api = $state<GridAPI<User> | null>(null)

  const grid = useCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    events: {
      onReady: (a) => {
        api = a
      },
    },
  })
</script>

<button disabled={!api} onclick={() => api?.exportCSV()}>Export CSV</button>
<div style="height: 500px"><Grid {grid} /></div>
```

> Handlers read `$state` live, so registering `onReady` directly inside `useCreateGrid` is all you need.

:::

::: angular

You receive it in the `onReady` event. Keep it in a signal so the template can use it:

```ts
import { Component, signal } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'
import type { GridAPI } from '@elitegrid/angular'

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [Grid],
  template: `
    <button [disabled]="!api()" (click)="api()?.exportCSV()">Export CSV</button>
    <div style="height: 500px"><eg-grid [grid]="grid" /></div>
  `,
})
export class Users {
  readonly api = signal<GridAPI<User> | null>(null)

  readonly grid = injectCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    events: {
      onReady: (a) => this.api.set(a),
    },
  })
}
```

> `onReady` fires a microtask after the grid's first render, so the API is never there during construction. A signal makes that safe in both zone.js and zoneless apps.

:::

---

## The complete API reference

### Data

```ts
api.setData(rows)              // replace all rows
api.getData()                  // → TData[] (the raw, unfiltered rows)
api.getDisplayedRows()         // → TData[] (current page, after filter+sort)
api.refreshData()              // re-run the pipeline / re-fetch from dataSource
api.addRow(row, index?)        // add a row (optionally at an index)
api.updateRow(id, changes)     // patch a row by ID
api.deleteRow(id)              // delete one row
api.deleteRows(ids)            // delete many rows in a single pass (fast)
```

> **`getData()` vs `getDisplayedRows()` — the "pipeline".** Internally the grid runs your rows through a **pipeline**: *raw data → filter → sort → paginate → what's on screen*. `getData()` returns the rows from the **start** of that pipeline (everything, untouched). `getDisplayedRows()` returns the rows at the **end** — already filtered, sorted, and limited to the current page, in the exact order shown. Use `getData()` for "all my records"; use `getDisplayedRows()` for "what the user is actually looking at right now".

> **`updateRow(id, changes)` — what "patch" means.** You pass only the fields that changed, e.g. `api.updateRow('42', { salary: 90000 })`, and the grid merges them into the existing row. You don't have to send the whole row back.

### Columns

```ts
api.setColumns(columns)        // replace the columns, or pass (current) => next
api.setColumnVisible(id, visible)
api.setColumnWidth(id, width)
api.setColumnPinned(id, 'left' | 'right' | null)
api.moveColumn(id, toIndex)
api.getAllColumns()            // → ColumnDef[] (everything you passed in)
api.getVisibleColumns()        // → ColumnDef[] (currently visible)
api.getColumnState()           // → ColumnState[] (widths, order, pinning, visibility)
api.applyColumnState(state)    // restore a saved layout
```

### Sort

```ts
api.setSortModel([{ columnId: 'name', direction: 'asc' }])
api.getSortModel()
api.clearSort()
```

### Filter

```ts
api.setFilterModel(model)
api.getFilterModel()
api.setColumnFilter(columnId, filter)
api.clearColumnFilter(columnId)
api.clearFilters()             // column filters only
api.setExternalFilter(fn)      // your own (row) => boolean rule; null removes it
```

### Selection

```ts
api.selectRow(id)
api.deselectRow(id)
api.toggleRow(id)
api.selectAll()
api.deselectAll()
api.isRowSelected(id)          // → boolean
api.getSelectedRows()          // → TData[]
api.getSelectedIds()           // → Set<string>
```

### Editing

```ts
api.startEditing(rowId, columnId)
api.stopEditing(save?)         // true = save, false = discard
api.isEditing()                // → boolean
api.getEditingCell()           // → { rowId, columnId, rowIndex, columnIndex } | null
api.undo()                     // → false when there was nothing to undo
api.redo()
api.canUndo()                  // → boolean
api.canRedo()
```

### Pagination

```ts
api.setPage(page)
api.setPageSize(size)
api.nextPage()
api.previousPage()
api.firstPage()
api.lastPage()
api.getPaginationState()       // → PaginationState
```

### Scrolling

```ts
api.scrollToRow(rowId)
api.scrollToColumn(columnId)
api.scrollToCell(rowId, columnId)
```

### Export and print

```ts
api.exportCSV(options?)         // see Exporting to CSV
api.print(options?)             // see Printing
```

### Lifecycle

```ts
api.destroy()                   // tear down the engine (rarely needed by hand)
```

---

::: react

## Reactive state hooks (advanced)

> **What does "reactive" mean here?** A reactive value automatically re-renders your component when it changes — you read it once and React keeps it up to date, rather than you polling for changes. The API's `get…` methods give you a *snapshot* (correct only at the instant you call them); these hooks give you a value that *stays* correct.

Most apps only need `createGrid` + `<Grid>` + the API. But if you want to **read** grid state reactively inside your own components (e.g. show "3 of 100 rows selected" in your own toolbar), the adapter exports a few hooks:

```ts
import {
  useViewportState,
  useColumnsState,
  usePaginationState,
  useSortedState,
  useRawState,
} from '@elitegrid/__FW__'

function RowCount({ grid }: { grid: GridInstance<User> }) {
  const pagination = usePaginationState(grid)
  return <span>{pagination.totalRows} rows</span>
}
```

These re-render your component whenever that slice of grid state changes.

:::

::: vue

## Reactive state composables (advanced)

> **What does "reactive" mean here?** A reactive value automatically updates your template when it changes — you bind it once and Vue keeps it up to date, rather than you polling for changes. The API's `get…` methods give you a *snapshot* (correct only at the instant you call them); these composables give you a `Ref` that *stays* correct.

Most apps only need `createGrid` + `<Grid>` + the API. But if you want to **read** grid state reactively inside your own components (e.g. show "3 of 100 rows selected" in your own toolbar), the adapter exports a set of composables — each returns a read-only `Ref`:

```vue
<script setup lang="ts">
import { usePaginationState } from '@elitegrid/__FW__'
import type { GridInstance } from '@elitegrid/__FW__'

const props = defineProps<{ grid: GridInstance<User> }>()
const pagination = usePaginationState(props.grid)
</script>

<template>
  <span>{{ pagination.totalRows }} rows</span>
</template>
```

These re-render your component whenever that slice of grid state changes. The main ones you'll reach for:

| Composable | Returns state about |
| --- | --- |
| `useViewportState(grid)` | Which rows/columns are currently rendered, scroll position |
| `useColumnsState(grid)` | Column widths, order, visibility, pinning |
| `usePaginationState(grid)` | Current page, page size, total rows/pages |
| `useSortedState(grid)` | The current sort model |
| `useFilteredState(grid)` | The current filter model and match count |
| `useRawState(grid)` | The unfiltered row data and loading/error state |
| `useSelectionState(grid)` | Selected IDs, count, select-all state |
| `useEditState(grid)` | Whether a cell is editing, its value, validation state |
| `useFocusState(grid)` | The currently focused cell |

A few smaller, cell-scoped composables are also available for building custom cell renderers: `useCellSelected(grid, rowId)`, `useCellFocused(grid, rowId, columnId)`, and `useCellEditing(grid, rowId, columnId)`.

:::

::: vanilla

## The data store (advanced)

> **What does "subscribe" mean here?** A subscription is a function you register once that gets called again automatically every time the thing you subscribed to changes — you don't have to keep asking "has it changed yet?" The API's `get…` methods give you a *snapshot* (correct only at the instant you call them); the store gives you an ongoing feed.

Most apps only need `createGrid` + `mount` + the API. But if you want to **watch** grid state and keep your own UI in sync (e.g. show "3 of 100 rows selected" in your own toolbar), every `GridInstance` exposes its internal store at `grid.kernel.store`. It's organised into **namespaces** — one per concern:

```ts
grid.kernel.store.read('paginated')
// → { currentPage, pageSize, totalRows, totalPages, startRow, endRow, hasNextPage, hasPreviousPage }

const unsubscribe = grid.kernel.store.subscribe('paginated', (state) => {
  console.log(`${state.totalRows} rows`)
})

// Later, when you no longer need updates:
unsubscribe()
```

| Namespace | State about |
| --- | --- |
| `viewport` | Which rows/columns are currently rendered, scroll position |
| `columns` | Column widths, order, visibility, pinning |
| `paginated` | Current page, page size, total rows/pages |
| `sorted` | The current sort model |
| `filtered` | The current filter model and match count |
| `raw` | The unfiltered row data and loading/error state |
| `selection` | Selected IDs, count, select-all state |
| `editing` | Whether a cell is editing, its value, validation state |
| `focus` | The currently focused cell |

`store.read(namespace)` gives you a one-off snapshot — useful for painting the initial state before your first update arrives. `store.subscribe(namespace, callback)` calls your callback again every time that namespace changes and returns an `unsubscribe` function; always keep a reference to it so you can stop listening later (see [Cleaning up](#cleaning-up) below). [Pagination](/docs/pagination#building-your-own-pager-ui) and [Row Selection](/docs/selection#selection-survives-paging-and-filtering) both walk through worked examples of this pattern.

:::

::: svelte

## Reactive state helpers (advanced)

> **What does "reactive" mean here?** A reactive value automatically updates your markup when it changes — you read it once and Svelte keeps it up to date, rather than you polling for changes. The API's `get…` methods give you a *snapshot* (correct only at the instant you call them); these helpers give you a value that *stays* correct.

Most apps only need `useCreateGrid` + `<Grid>` + the API. But if you want to **read** grid state reactively inside your own components (e.g. show "3 of 100 rows selected" in your own toolbar), the adapter exports `storeNamespace`. It returns an object whose `.current` always holds the latest state:

```svelte
<script lang="ts">
  import { storeNamespace } from '@elitegrid/svelte'
  import type { GridInstance } from '@elitegrid/svelte'

  let { grid }: { grid: GridInstance<User> } = $props()
  const pagination = storeNamespace(grid, 'paginated')
</script>

<span>{pagination.current.totalRows} rows</span>
```

Call it during component initialisation — it owns an `$effect`. The namespace is an argument rather than a function name:

| Namespace | State about |
| --- | --- |
| `viewport` | Which rows/columns are currently rendered, scroll position |
| `columns` | Column widths, order, visibility, pinning |
| `paginated` | Current page, page size, total rows/pages |
| `sorted` | The current sort model |
| `filtered` | The current filter model and match count |
| `raw` | The unfiltered row data and loading/error state |
| `selection` | Selected IDs, count, select-all state |
| `editing` | Whether a cell is editing, its value, validation state |
| `focus` | The currently focused cell |

A few cell-scoped helpers are also available for custom cell renderers: `cellSelected`, `cellFocused`, `cellEditing` and `cellFlash`. `tracked(read, subscribe)` is the primitive they are all built from, for anything else.

:::

::: angular

## State signals (advanced)

> **What does "reactive" mean here?** A signal automatically updates your template when it changes — you read it once and Angular keeps it up to date, rather than you polling for changes. The API's `get…` methods give you a *snapshot* (correct only at the instant you call them); these functions give you a read-only `Signal` that *stays* correct.

Most apps only need `injectCreateGrid` + `<eg-grid>` + the API. But if you want to **read** grid state reactively inside your own components (e.g. show "3 of 100 rows selected" in your own toolbar), the adapter exports a set of `inject…State` functions:

```ts
import { Component, Input, Injector, inject, type OnInit, type Signal } from '@angular/core'
import { injectPaginationState } from '@elitegrid/angular'
import type { GridInstance, PaginatedNamespace } from '@elitegrid/angular'

@Component({
  selector: 'app-row-count',
  standalone: true,
  template: `<span>{{ pagination?.().totalRows }} rows</span>`,
})
export class RowCount implements OnInit {
  @Input({ required: true }) grid!: GridInstance<User>
  private readonly injector = inject(Injector)
  pagination?: Signal<PaginatedNamespace>

  ngOnInit() {
    // The @Input is not set yet in the constructor, so pass the injector
    this.pagination = injectPaginationState(this.grid, { injector: this.injector })
  }
}
```

Each must run in an injection context (a field initialiser or the constructor), or be passed `{ injector }`. The subscription ends when that injector is destroyed.

| Function | Returns state about |
| --- | --- |
| `injectViewportState(grid)` | Which rows/columns are currently rendered, scroll position |
| `injectColumnsState(grid)` | Column widths, order, visibility, pinning |
| `injectPaginationState(grid)` | Current page, page size, total rows/pages |
| `injectSortedState(grid)` | The current sort model |
| `injectFilteredState(grid)` | The current filter model and match count |
| `injectRawState(grid)` | The unfiltered row data and loading/error state |
| `injectSelectionState(grid)` | Selected IDs, count, select-all state |
| `injectEditState(grid)` | Whether a cell is editing, its value, validation state |
| `injectFocusState(grid)` | The currently focused cell |
| `injectGroupedState(grid)` | Row grouping state |

:::

---

## Cleaning up

::: react

If you created the grid **outside** a component (the documented pattern), it lives for the lifetime of the module — usually fine for a single grid page. If you create grids dynamically (e.g. one per route), destroy them when done:

```ts
useEffect(() => {
  return () => grid.kernel.destroy()
}, [])
```

:::

::: vue

If you created the grid with plain `createGrid()`, it lives until you explicitly destroy it — usually fine for a single grid that lives for the whole app. If the component holding the grid can be mounted and unmounted repeatedly (a route, a modal, a tab), either destroy it yourself:

```ts
import { onBeforeUnmount } from 'vue'

onBeforeUnmount(() => grid.kernel.destroy())
```

…or use `useCreateGrid()` instead of `createGrid()` when you first build it, which registers that same cleanup for you automatically (see [Getting Started](/docs/getting-started#why-is-this-safe-in-script-setup-unlike-some-other-frameworks)):

```ts
import { useCreateGrid } from '@elitegrid/__FW__'

const grid = useCreateGrid<User>({ columns, data }) // destroyed on unmount, for free
```

:::

::: vanilla

An engine created with `createGrid()` lives until something explicitly tears it down — fine for a single grid that lives for the whole page. Three layers can be cleaned up independently, from lightest to heaviest:

```ts
const grid = createGrid<User>({ columns, data, modules: [AllModules] })
const dispose = mount(grid, container)

// 1. Unmount the DOM only, keep the engine alive (rare — you'd remount later)
dispose()

// 2. Unmount AND destroy the engine together — the common case when you're
//    done with this grid for good (removing it from a page you're navigating away from)
const disposeAndDestroy = mount(grid, container, { destroyOnDispose: true })
disposeAndDestroy()

// 3. Destroy the engine directly, if you built it with buildGridAPI() and never mounted it
grid.kernel.destroy()
```

> `mount()`'s dispose function does **not** destroy the engine by default — only its DOM and internal view listeners. Pass `{ destroyOnDispose: true }` when you call `mount()` if you want the same one dispose call to also tear down the kernel (unsubscribing every plugin from the event bus). This matters most in a page that mounts and unmounts the same grid's container repeatedly — a tab switcher, a modal that reopens — where forgetting it leaks one engine per open/close cycle.

Any `unsubscribe()` functions you got from `grid.kernel.store.subscribe(...)` or `grid.kernel.eventBus.on(...)` (see [Events](/docs/events#going-lower-level-the-event-bus)) are independent of `mount()`'s dispose function — call those yourself too when you remove the corresponding UI.

:::

::: svelte

`useCreateGrid()` destroys the grid when the component that called it is destroyed, so a route or modal that mounts repeatedly does not leak. If you used plain `createGrid()` — for example, so the grid outlives the component — destroy it yourself when you are done:

```ts
import { onDestroy } from 'svelte'

onDestroy(() => grid.kernel.destroy())
```

:::

::: angular

`injectCreateGrid()` destroys the grid when the injection context that created it is destroyed — usually the component — so a route or dialog that opens repeatedly does not leak. If you used plain `createGrid()` so the grid outlives the component (for example, in a service), destroy it yourself when you are done:

```ts
grid.kernel.destroy()
```

:::

---

Next: [Localization & State](/docs/localization-and-state)
