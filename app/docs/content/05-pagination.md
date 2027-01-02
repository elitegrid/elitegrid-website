# 05 · Pagination

Pagination splits your data into pages with a control bar at the bottom of the grid. It is **off by default** — the grid virtualizes (smoothly scrolls) all rows instead. Turn pagination on when you prefer page-by-page navigation.

> **Pagination vs. virtualization:** EliteGrid can render a million rows smoothly *without* pagination thanks to virtualization (see [Performance & Large Data](/docs/performance)). Pagination is a UX choice, not a performance requirement.

> **Jargon check — "page" and "page size":** A *page* is one screenful of rows. *Page size* is how many rows are on each page. With 240 rows and a page size of 25, you get 10 pages (the last one holds only 15). "Pagination" is just the act of splitting the rows up this way and giving the user buttons to move between the chunks — the same idea as page numbers at the bottom of search results.

---

## When should I use pagination?

Because virtualization already makes huge datasets fast, pagination is about *how users prefer to navigate*, not speed. Reach for it when:

- Users expect "page 3 of 10"-style navigation (reports, admin tables).
- You want a predictable, fixed grid height instead of a long scroll.

Leave it **off** (the default) when an endless, smooth scroll feels more natural — like a feed or a large lookup list.

---

## Turning pagination on

```ts
const grid = createGrid<User>({
  modules: [PaginationModule],
  columns,
  data,
  pagination: {
    enabled: true,
    pageSize: 25,
  },
})
```

---

## Pagination options

These go in the `pagination` group:

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `false` | Turn pagination on |
| `pageSize` | `number` | `25` | Rows per page |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Choices in the size dropdown |
| `showPageSizeSelector` | `boolean` | `true` | Show the "rows per page" dropdown |
| `showRowCount` | `boolean` | `true` | Show "1–25 of 100" text |
| `showPageNumbers` | `boolean` | `true` | Show numbered page buttons |
| `server` | `boolean` | `false` | Load one page at a time from your `dataSource`. See [Server-side pagination](#server-side-pagination) |

```ts
pagination: {
  enabled: true,
  pageSize: 50,
  pageSizeOptions: [50, 100, 200],
  showPageSizeSelector: true,
  showRowCount: true,
  showPageNumbers: true,
}
```

---

## Controlling pages from code (the API)

```ts
api.setPage(3)          // jump to page 3 (1-based)
api.setPageSize(100)    // change rows per page
api.nextPage()
api.previousPage()
api.firstPage()
api.lastPage()

// Read the full pagination state
const state = api.getPaginationState()
// {
//   currentPage: 3,
//   pageSize: 25,
//   totalRows: 240,
//   totalPages: 10,
//   startRow: 51,
//   endRow: 75,
//   hasNextPage: true,
//   hasPreviousPage: true,
// }
```

> **Reading the state object.** Each field answers a question you'd otherwise have to compute yourself:
>
> - `currentPage` / `totalPages` — "page 3 of 10".
> - `pageSize` — rows shown per page right now.
> - `totalRows` — how many rows exist *after filtering* (not the raw data length).
> - `startRow` / `endRow` — the 1-based range on screen ("showing 51–75").
> - `hasNextPage` / `hasPreviousPage` — booleans handy for disabling your own Next/Prev buttons at the ends.
>
> **Note** pages are **1-based**: the first page is `1`, not `0`.

---

## Reacting to page changes

`onPageChange` fires both when the page changes **and** when the page size changes:

```ts
events: {
  onPageChange: (page, pageSize) => {
    console.log(`Now on page ${page}, showing ${pageSize} per page`)
  },
}
```

---

## A minimal example

```ts
const grid = createGrid<User>({
  modules: [PaginationModule],
  columns: [
    { field: 'name', header: 'Name' },
    { field: 'email', header: 'Email' },
  ],
  data: thousandsOfUsers,
  pagination: {
    enabled: true,
    pageSize: 20,
    pageSizeOptions: [20, 50, 100],
  },
  events: {
    onPageChange: (page) => console.log('page', page),
  },
})
```

---

## Server-side pagination

When the table is too big to download, load one page at a time. Give the grid a `dataSource` and set `server: true`:

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Person>({
  modules: [AllModules],
  columns,
  dataSource: {
    async getRows({ page, pageSize, sortModel, filterModel, search }) {
      const res = await fetch('/api/people', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, pageSize, sortModel, filterModel, search }),
      })
      if (!res.ok) throw new Error(res.statusText)
      return res.json() // { rows: [this page's rows], totalCount: 10000 }
    },
  },
  pagination: { enabled: true, pageSize: 25, server: true },
})
```

Return **only that page's rows**, already sorted and filtered, and the size of the whole result in `totalCount`. The page bar counts from `totalCount`.

| The user | The grid calls `getRows` for |
| --- | --- |
| Turns the page | That page |
| Changes the page size, the sort, a filter or the search | Page 1 |

Several changes at once make one call, and an answer that arrives too late is ignored. If a call fails, the grid shows its [error state](/docs/appearance#error-state), and `api.refreshData()` tries again.

> **Without `server: true`, `getRows` loads every row once** and the grid pages through them in the browser. That is the right choice for a few thousand rows.

### Selecting rows across pages

Selected rows stay selected when the user changes page, and the header checkbox selects the current page. The browser no longer has the rows from other pages, so read their ids:

```ts
api.getSelectedIds()  // every selected row, on any page
api.getSelectedRows() // only the ones on the current page
```

### What needs every row

The browser holds one page, so some features cannot work on the whole table. Each one warns in the console during development.

| Feature | With `server: true` |
| --- | --- |
| [Row grouping and totals](/docs/grouping) | Off |
| [External filter](/docs/filtering#filtering-from-outside-the-grid) and row dragging | Off |
| [Set filter](/docs/filtering#the-set-filter--a-checkbox-list-of-values) | Works, but you must give it the list in `filter.values` |
| [Export](/docs/export) and [print](/docs/printing) | Contain the loaded page only |
| Editing, undo, copy, pinned rows, saved state | Work. Undo history is cleared when a page loads |

---

## Pagination and filtering together

When the user changes a **filter**, the current page can easily no longer make sense — page 5 might not exist anymore once the filter removes most of the rows. EliteGrid handles this for you: **applying a filter automatically returns to page 1.** `onFilterChange` fires first, and — only if the page actually changed (i.e. you weren't already on page 1) — `onPageChange` follows right after:

```ts
events: {
  onFilterChange: () => console.log('1: filters changed'),
  onPageChange: (page) => console.log('2: now on page', page), // only if page moved
}
```

**Sorting does not do this.** Changing the sort re-orders the current page in place and leaves you on the same page number — there's no reason to jump back to page 1 just because the rows on your current page are now in a different order.

::: react

If you're driving your own "page X of Y" UI outside the grid, read `api.getPaginationState()` inside `onPageChange` (or `onFilterChange`) rather than assuming the page number you last set is still current.

:::

::: vue

If you're driving your own "page X of Y" UI outside the grid, `usePaginationState` (shown below) is reactive and always current — no need to read it inside a specific event handler.

:::

::: vanilla

If you're driving your own "page X of Y" UI outside the grid, subscribing to the pagination store (shown below) is always current — no need to read it inside a specific event handler.

:::

::: svelte

If you're driving your own "page X of Y" UI outside the grid, `storeNamespace(grid, 'paginated')` (shown below) is reactive and always current — no need to read it inside a specific event handler.

:::

::: angular

If you're driving your own "page X of Y" UI outside the grid, `injectPaginationState(grid)` (shown below) is a signal and always current — no need to read it inside a specific event handler.

:::

---

## Building your own pager UI

The built-in pager covers most needs, but if you want fully custom controls (e.g. to match an existing design system), hide the default one and drive pagination entirely from the API:

```ts
pagination: {
  enabled: true,
  pageSize: 25,
  showPageNumbers: false,
  showRowCount: false,
  showPageSizeSelector: false,
}
```

::: react

```tsx
function CustomPager({ api }: { api: GridAPI<User> }) {
  const [state, setState] = useState(api.getPaginationState())

  useEffect(() => {
    grid.updateEvents({
      onPageChange: () => setState(api.getPaginationState()),
    })
  }, [])

  return (
    <div>
      <button disabled={!state.hasPreviousPage} onClick={() => api.previousPage()}>
        ←
      </button>
      <span>
        Page {state.currentPage} of {state.totalPages}
      </span>
      <button disabled={!state.hasNextPage} onClick={() => api.nextPage()}>
        →
      </button>
    </div>
  )
}
```

:::

::: vue

Vue's `usePaginationState` composable gives you the pagination state **reactively** — no manual event wiring needed, it stays in sync on its own:

```vue
<script setup lang="ts">
import { usePaginationState } from '@elitegrid/__FW__'
import type { GridInstance } from '@elitegrid/__FW__'

const props = defineProps<{ grid: GridInstance<User> }>()
const pagination = usePaginationState(props.grid)
</script>

<template>
  <div>
    <button :disabled="!pagination.hasPreviousPage" @click="props.grid.plugins.pagination.previousPage()">
      ←
    </button>
    <span>Page {{ pagination.currentPage }} of {{ pagination.totalPages }}</span>
    <button :disabled="!pagination.hasNextPage" @click="props.grid.plugins.pagination.nextPage()">
      →
    </button>
  </div>
</template>
```

> `usePaginationState` returns a read-only `Ref`, so `pagination.value` is always current — reference it directly in the template (Vue unwraps refs automatically there). The pager buttons above call straight through to the pagination plugin; you can just as easily grab `api` from `onReady` and call `api.nextPage()` / `api.previousPage()` instead.

:::

::: vanilla

Every `GridInstance` exposes its internal **event bus** and **data store** through `grid.kernel`. Instead of a framework hook, subscribe directly to the `paginated` namespace — it's a plain function that calls you back whenever that slice of state changes, and returns an `unsubscribe` function:

```ts
const prevBtn = document.querySelector<HTMLButtonElement>('#prev-page')!
const nextBtn = document.querySelector<HTMLButtonElement>('#next-page')!
const label = document.querySelector<HTMLSpanElement>('#page-label')!

function render(state: { currentPage: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean }) {
  label.textContent = `Page ${state.currentPage} of ${state.totalPages}`
  prevBtn.disabled = !state.hasPreviousPage
  nextBtn.disabled = !state.hasNextPage
}

// Paint the initial state, then keep it in sync automatically
render(grid.kernel.store.read('paginated'))
const unsubscribe = grid.kernel.store.subscribe('paginated', render)

prevBtn.addEventListener('click', () => grid.plugins.pagination.previousPage())
nextBtn.addEventListener('click', () => grid.plugins.pagination.nextPage())

// When you tear the pager down, stop listening:
// unsubscribe()
```

> `store.read(namespace)` gives you a one-off snapshot (handy for the very first paint); `store.subscribe(namespace, callback)` calls your function again every time that namespace changes, and hands back an `unsubscribe` function — remember to call it when you remove the pager from the page, or use the `dispose` function from `mount()` with `{ destroyOnDispose: true }` to tear everything down together (see [The Grid API](/docs/grid-api#cleaning-up)). The buttons above call straight through to the pagination plugin; `api.nextPage()` / `api.previousPage()` from `buildGridAPI(grid)` work identically.

:::

::: svelte

`storeNamespace(grid, 'paginated')` returns an object whose `.current` updates whenever the page changes — no event wiring needed:

```svelte
<script lang="ts">
  import { storeNamespace, type GridAPI, type GridInstance } from '@elitegrid/svelte'

  let { grid, api }: { grid: GridInstance<User>; api: GridAPI<User> } = $props()
  const page = storeNamespace(grid, 'paginated')
</script>

<div>
  <button disabled={!page.current.hasPreviousPage} onclick={() => api.previousPage()}>←</button>
  <span>Page {page.current.currentPage} of {page.current.totalPages}</span>
  <button disabled={!page.current.hasNextPage} onclick={() => api.nextPage()}>→</button>
</div>
```

> Call `storeNamespace` during component initialisation: it owns an `$effect`, and that effect unsubscribes when the component is destroyed.

:::

::: angular

`injectPaginationState(grid)` returns a read-only signal that updates whenever the page changes — no event wiring needed:

```ts
import { Component, Injector, Input, inject, type OnInit } from '@angular/core'
import { injectPaginationState, type GridAPI, type GridInstance } from '@elitegrid/angular'

@Component({
  selector: 'app-pager',
  standalone: true,
  template: `
    <button [disabled]="!page().hasPreviousPage" (click)="api.previousPage()">←</button>
    <span>Page {{ page().currentPage }} of {{ page().totalPages }}</span>
    <button [disabled]="!page().hasNextPage" (click)="api.nextPage()">→</button>
  `,
})
export class Pager implements OnInit {
  @Input({ required: true }) grid!: GridInstance<User>
  @Input({ required: true }) api!: GridAPI<User>
  page!: ReturnType<typeof injectPaginationState>

  private injector = inject(Injector)
  ngOnInit() {
    // The grid arrives as an input, so pass the injector explicitly.
    this.page = injectPaginationState(this.grid, { injector: this.injector })
  }
}
```

> Called in a field initializer or constructor, `injectPaginationState(grid)` needs no `injector`. Here the grid is an input that is not set yet at construction time, which is why it moves to `ngOnInit` with `{ injector }`.

:::

---

## Live example

::: react

42 rows with a custom `pageSize` and `pageSizeOptions` — use the page-size dropdown and prev/next controls at the bottom of the grid.

```ts
import { createGrid, PaginationModule, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Contact {
  id: number
  name: string
  company: string
  city: string
}

const COMPANIES = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Industries', 'Wayne Enterprises']
const CITIES = ['Austin', 'Denver', 'Seattle', 'Chicago', 'Miami', 'Boston']
const NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

const contacts: Contact[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}.`,
  company: COMPANIES[i % COMPANIES.length],
  city: CITIES[i % CITIES.length],
}))

const grid = createGrid<Contact>({
  modules: [PaginationModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 } },
    { field: 'company', header: 'Company', size: { flex: 1.5 } },
    { field: 'city', header: 'City' },
  ],
  data: contacts,
  pagination: { enabled: true, pageSize: 10, pageSizeOptions: [5, 10, 20] },
})

export default function App() {
  return (
    <div style={{ height: 440 }}>
      <Grid grid={grid} />
    </div>
  )
}
```

[[LIVE_DEMO:react:0]]

:::

::: vue

42 rows with a custom `pageSize` and `pageSizeOptions` — use the page-size dropdown and prev/next controls at the bottom of the grid. Written as `defineComponent` + `h()`, per the note in [Getting Started](/docs/getting-started#try-it-live).

```ts
import { defineComponent, h } from 'vue'
import { createGrid, PaginationModule, Grid } from '@elitegrid/__FW__'

interface Contact {
  id: number
  name: string
  company: string
  city: string
}

const COMPANIES = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Industries', 'Wayne Enterprises']
const CITIES = ['Austin', 'Denver', 'Seattle', 'Chicago', 'Miami', 'Boston']
const NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

const contacts: Contact[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}.`,
  company: COMPANIES[i % COMPANIES.length],
  city: CITIES[i % CITIES.length],
}))

const grid = createGrid<Contact>({
  modules: [PaginationModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 } },
    { field: 'company', header: 'Company', size: { flex: 1.5 } },
    { field: 'city', header: 'City' },
  ],
  data: contacts,
  pagination: { enabled: true, pageSize: 10, pageSizeOptions: [5, 10, 20] },
})

export default defineComponent({
  setup() {
    return () => h('div', { style: 'height:440px' }, [h(Grid, { grid })])
  },
})
```

[[LIVE_DEMO:vue:0]]

:::

::: vanilla

42 rows with a custom `pageSize` and `pageSizeOptions` — use the page-size dropdown and prev/next controls at the bottom of the grid.

```ts
import { createGrid, PaginationModule, mount } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Contact {
  id: number
  name: string
  company: string
  city: string
}

const COMPANIES = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Industries', 'Wayne Enterprises']
const CITIES = ['Austin', 'Denver', 'Seattle', 'Chicago', 'Miami', 'Boston']
const NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

const contacts: Contact[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}.`,
  company: COMPANIES[i % COMPANIES.length],
  city: CITIES[i % CITIES.length],
}))

const grid = createGrid<Contact>({
  modules: [PaginationModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 } },
    { field: 'company', header: 'Company', size: { flex: 1.5 } },
    { field: 'city', header: 'City' },
  ],
  data: contacts,
  pagination: { enabled: true, pageSize: 10, pageSizeOptions: [5, 10, 20] },
})

const container = document.getElementById('grid-container')!
container.style.cssText = 'height:440px'
mount(grid, container)
```

[[LIVE_DEMO:vanilla:0]]

:::

::: svelte

42 rows with a custom `pageSize` and `pageSizeOptions` — use the page-size dropdown and prev/next controls at the bottom of the grid.

```svelte
<script lang="ts">
  import { useCreateGrid, PaginationModule, Grid } from '@elitegrid/svelte'

  interface Contact {
    id: number
    name: string
    company: string
    city: string
  }

  const COMPANIES = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Industries', 'Wayne Enterprises']
  const CITIES = ['Austin', 'Denver', 'Seattle', 'Chicago', 'Miami', 'Boston']
  const NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

  const contacts: Contact[] = Array.from({ length: 42 }, (_, i) => ({
    id: i + 1,
    name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}.`,
    company: COMPANIES[i % COMPANIES.length],
    city: CITIES[i % CITIES.length],
  }))

  const grid = useCreateGrid<Contact>({
    modules: [PaginationModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 1.5 } },
      { field: 'company', header: 'Company', size: { flex: 1.5 } },
      { field: 'city', header: 'City' },
    ],
    data: contacts,
    pagination: { enabled: true, pageSize: 10, pageSizeOptions: [5, 10, 20] },
  })
</script>

<div style="height: 440px">
  <Grid {grid} />
</div>
```

:::

::: angular

42 rows with a custom `pageSize` and `pageSizeOptions` — use the page-size dropdown and prev/next controls at the bottom of the grid.

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, PaginationModule } from '@elitegrid/angular'

interface Contact {
  id: number
  name: string
  company: string
  city: string
}

const COMPANIES = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Industries', 'Wayne Enterprises']
const CITIES = ['Austin', 'Denver', 'Seattle', 'Chicago', 'Miami', 'Boston']
const NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

const contacts: Contact[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}.`,
  company: COMPANIES[i % COMPANIES.length],
  city: CITIES[i % CITIES.length],
}))

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 440px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Demo {
  readonly grid = injectCreateGrid<Contact>({
    modules: [PaginationModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 1.5 } },
      { field: 'company', header: 'Company', size: { flex: 1.5 } },
      { field: 'city', header: 'City' },
    ],
    data: contacts,
    pagination: { enabled: true, pageSize: 10, pageSizeOptions: [5, 10, 20] },
  })
}
```

:::

---

## Common pagination mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| "Page 3 of 3" but the page looks empty | You jumped to a page with `api.setPage()` *before* data/filters settled | Read `totalPages` from `api.getPaginationState()` after the change, or clamp your target page to it |
| Custom pager shows a stale page number | Reading `getPaginationState()` once instead of on every `onPageChange` | Re-read the state inside the event handler, as in the example above |
| Page resets unexpectedly while typing in a filter | Expected — see "Pagination and filtering/sorting together" above | Nothing to fix; this is intentional so users don't land on a now-invalid page |
| `pageSize` change doesn't seem to do anything | `pagination.enabled` is `false` | Pagination options only take effect once `enabled: true` |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| "Page 3 of 3" but the page looks empty | You jumped to a page with `api.setPage()` *before* data/filters settled | Read `totalPages` from `api.getPaginationState()` after the change, or clamp your target page to it |
| Custom pager shows a stale page number | Reading `getPaginationState()` once instead of reactively | Use `usePaginationState(grid)` (shown above) so the value updates on its own, instead of a manual snapshot |
| Page resets unexpectedly while typing in a filter | Expected — see "Pagination and filtering together" above | Nothing to fix; this is intentional so users don't land on a now-invalid page |
| `pageSize` change doesn't seem to do anything | `pagination.enabled` is `false` | Pagination options only take effect once `enabled: true` |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| "Page 3 of 3" but the page looks empty | You jumped to a page with `api.setPage()` *before* data/filters settled | Read `totalPages` from `api.getPaginationState()` after the change, or clamp your target page to it |
| Custom pager shows a stale page number | Reading `getPaginationState()` once instead of subscribing | Use `grid.kernel.store.subscribe('paginated', render)` (shown above) so your UI updates on its own, instead of a one-off snapshot |
| Page resets unexpectedly while typing in a filter | Expected — see "Pagination and filtering together" above | Nothing to fix; this is intentional so users don't land on a now-invalid page |
| `pageSize` change doesn't seem to do anything | `pagination.enabled` is `false` | Pagination options only take effect once `enabled: true` |
| Custom pager keeps working after the grid was removed from the page | Forgot to call the `unsubscribe` function from `store.subscribe()` | Store it and call it alongside `mount()`'s `dispose()` function |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| "Page 3 of 3" but the page looks empty | You jumped to a page with `api.setPage()` *before* data/filters settled | Read `totalPages` from `api.getPaginationState()` after the change, or clamp your target page to it |
| Custom pager shows a stale page number | Reading `getPaginationState()` once instead of reactively | Use `storeNamespace(grid, 'paginated')` (shown above) so the value updates on its own |
| Page resets unexpectedly while typing in a filter | Expected — see "Pagination and filtering together" above | Nothing to fix; this is intentional so users don't land on a now-invalid page |
| `pageSize` change doesn't seem to do anything | `pagination.enabled` is `false` | Pagination options only take effect once `enabled: true` |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| "Page 3 of 3" but the page looks empty | You jumped to a page with `api.setPage()` *before* data/filters settled | Read `totalPages` from `api.getPaginationState()` after the change, or clamp your target page to it |
| Custom pager shows a stale page number | Reading `getPaginationState()` once instead of reactively | Use `injectPaginationState(grid)` (shown above) so the signal updates on its own |
| Page resets unexpectedly while typing in a filter | Expected — see "Pagination and filtering together" above | Nothing to fix; this is intentional so users don't land on a now-invalid page |
| `pageSize` change doesn't seem to do anything | `pagination.enabled` is `false` | Pagination options only take effect once `enabled: true` |
| `injectPaginationState` throws `NG0203` | Called outside an injection context (e.g. in `ngOnInit`) without an injector | Call it in a field initializer, or pass `{ injector }` |

:::

---

Next: [06 · Row Selection](/docs/selection)
