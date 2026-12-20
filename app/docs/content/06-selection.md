# 06 · Row Selection

Selection lets users pick one or many rows — for bulk actions, exporting just the selected rows, etc. Selection is **off by default**; you turn it on with the `selection` group.

> **What "selection" means here:** the grid keeps a private list of *which row IDs are currently ticked*. It does not change your data — selecting a row just adds its ID to that list and highlights the row. You then read the list (via an event or the API) to do something with those rows: delete them, export them, show a "3 selected" toolbar, and so on.

---

## The three selection modes

The `mode` option decides how many rows can be ticked at once:

| Mode | Behaviour | Typical use |
| --- | --- | --- |
| `'none'` | Selection is off (the default). | Read-only tables. |
| `'single'` | At most **one** row selected; picking another clears the first — like radio buttons. | "Choose one record to view." |
| `'multiple'` | Any number of rows; checkboxes and a "select all" header. | Bulk delete/export. |

---

## Turning selection on

```ts
const grid = createGrid<User>({
  modules: [SelectionModule],
  columns,
  data,
  selection: {
    mode: 'multiple',   // 'none' | 'single' | 'multiple'
  },
})
```

Setting `mode` to anything other than `'none'` automatically shows a checkbox column.

---

## Selection options

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `mode` | `'none' \| 'single' \| 'multiple'` | `'none'` | How many rows can be selected |
| `selectAllScope` | `'page' \| 'all'` | `'page'` | Does the header checkbox select the page or everything? |
| `showCheckboxes` | `boolean` | `true` (when mode ≠ none) | Show the checkbox column |
| `selectOnRowClick` | `boolean` | `true` | Clicking anywhere in a row selects it |
| `checkboxOnly` | `boolean` | `false` | Only the checkbox selects (clicking the row does nothing) |

### Single selection (radio-style)

```ts
selection: { mode: 'single' }
```

### Multiple selection with a "select all" that covers everything

The checkbox in the **header** is "select all". `selectAllScope` decides what "all" means when pagination or virtualization is in play:

- `'page'` (default) — ticks only the rows currently visible on this page. Safer: the user can clearly see everything they just selected.
- `'all'` — ticks every row that passes the current filter, even ones on other pages or scrolled out of view.

```ts
selection: {
  mode: 'multiple',
  selectAllScope: 'all',   // header checkbox selects ALL rows, not just this page
}
```

### Checkbox-only selection

Useful when clicking a row should do something else (like open a detail panel) and only the checkbox should toggle selection:

```ts
selection: {
  mode: 'multiple',
  checkboxOnly: true,
  selectOnRowClick: false,
}
```

---

## Reacting to selection changes

`onSelectionChange` receives the **array of selected row objects** (not just IDs), so you can act on the data directly:

```ts
events: {
  onSelectionChange: (selectedRows) => {
    console.log(`${selectedRows.length} rows selected`)
    console.log('Names:', selectedRows.map((r) => r.name))
  },
}
```

---

## Controlling selection from code (the API)

```ts
api.selectRow('42')        // select by row ID
api.deselectRow('42')
api.toggleRow('42')        // flip its state
api.selectAll()
api.deselectAll()

api.isRowSelected('42')    // → boolean
api.getSelectedRows()      // → TData[] (the row objects)
api.getSelectedIds()       // → Set<string> (just the IDs)
```

> **`getSelectedRows()` vs `getSelectedIds()` — which do I want?**
>
> - Use **`getSelectedRows()`** when you need the *data* — names to display, fields to send to a server.
> - Use **`getSelectedIds()`** when you only need *identity* — e.g. to pass to `api.deleteRows([...])`. It returns a **`Set`**, a JavaScript collection of unique values. A `Set` has no array methods like `.map`, so spread it into an array first when you need those: `[...api.getSelectedIds()]`.

> **Remember:** these use the **row ID**, which comes from your `rowId` setting (default field `id`). See [Getting Started](/docs/getting-started#what-is-rowid-important).

---

## Example — a bulk delete button

::: react

```tsx
function Toolbar({ api }: { api: GridAPI<User> }) {
  const handleDelete = () => {
    const ids = [...api.getSelectedIds()]
    api.deleteRows(ids)        // bulk delete in one pass
    api.deselectAll()
  }
  return <button onClick={handleDelete}>Delete selected</button>
}
```

You'd grab `api` from the `onReady` event and store it in state — see [The Grid API](/docs/grid-api).

:::

::: vue

```vue
<script setup lang="ts">
import type { GridAPI } from '@elitegrid/__FW__'

const props = defineProps<{ api: GridAPI<User> }>()

function handleDelete() {
  const ids = [...props.api.getSelectedIds()]
  props.api.deleteRows(ids)        // bulk delete in one pass
  props.api.deselectAll()
}
</script>

<template>
  <button @click="handleDelete">Delete selected</button>
</template>
```

You'd grab `api` from the `onReady` event and store it in a `ref` — see [The Grid API](/docs/grid-api).

:::

::: vanilla

```ts
import { buildGridAPI } from '@elitegrid/__FW__'

const api = buildGridAPI(grid)
const deleteBtn = document.querySelector<HTMLButtonElement>('#delete-selected')!

deleteBtn.addEventListener('click', () => {
  const ids = [...api.getSelectedIds()]
  api.deleteRows(ids)     // bulk delete in one pass
  api.deselectAll()
})
```

See [The Grid API](/docs/grid-api) for `buildGridAPI()` vs. waiting for `onReady`.

:::

::: svelte

```svelte
<script lang="ts">
  import type { GridAPI } from '@elitegrid/svelte'

  let { api }: { api: GridAPI<User> } = $props()

  function deleteSelected() {
    api.deleteRows([...api.getSelectedIds()]) // bulk delete in one pass
    api.deselectAll()
  }
</script>

<button onclick={deleteSelected}>Delete selected</button>
```

You'd grab `api` from the `onReady` event and keep it in a variable — see [The Grid API](/docs/grid-api).

:::

::: angular

```ts
@Component({
  selector: 'app-toolbar',
  standalone: true,
  template: `<button (click)="deleteSelected()">Delete selected</button>`,
})
export class Toolbar {
  @Input({ required: true }) api!: GridAPI<User>

  deleteSelected() {
    this.api.deleteRows([...this.api.getSelectedIds()]) // bulk delete in one pass
    this.api.deselectAll()
  }
}
```

You'd grab `api` from the `onReady` event and keep it in a field — see [The Grid API](/docs/grid-api).

:::

---

## Selection survives paging and filtering

Selection is tracked by **row ID**, independently of what's currently on screen — not by "which checkboxes are visible right now." That means:

- Selecting rows on page 1, then moving to page 2, keeps page 1's rows selected.
- Applying a filter that hides a selected row does **not** deselect it — it's just not visible while the filter is active. Clear the filter and it will still show as checked.

This is almost always what users expect ("I picked these 5 rows, don't lose them because I scrolled"), but it means a selection count in your UI should come from `api.getSelectedIds().size`, or from reactive selection state (see below), not from counting checked boxes on the current page.

If you specifically want "select all" to mean *only this page* rather than every filtered row, that's what `selectAllScope: 'page'` (the default) already does — see above.

::: vue

> **Reading selection reactively.** Rather than manually tracking a count via `onSelectionChange`, Vue's `useSelectionState(grid)` composable gives you the selection state as a live, read-only `Ref` — it updates itself whenever the user (or your code) changes the selection:
>
> ```ts
> import { useSelectionState } from '@elitegrid/vue'
>
> const selection = useSelectionState(grid)
> // selection.value.count, selection.value.selectedIds, selection.value.isAllSelected …
> ```

:::

::: vanilla

> **Reading selection reactively.** Rather than manually tracking a count via `onSelectionChange`, subscribe directly to the `selection` namespace on `grid.kernel.store` — it calls your function again every time the selection changes, and hands back an `unsubscribe` function:
>
> ```ts
> const badge = document.querySelector<HTMLSpanElement>('#selection-count')!
>
> function render(state: { count: number; selectedIds: Set<string>; isAllSelected: boolean }) {
>   badge.textContent = `${state.count} selected`
> }
>
> render(grid.kernel.store.read('selection'))
> const unsubscribe = grid.kernel.store.subscribe('selection', render)
> ```

:::

::: svelte

> **Reading selection reactively.** Rather than manually tracking a count via `onSelectionChange`, read the `selection` namespace with `storeNamespace` — its `.current` updates whenever the selection changes:
>
> ```ts
> import { storeNamespace } from '@elitegrid/svelte'
>
> const selection = storeNamespace(grid, 'selection')
> // selection.current.count, selection.current.selectedIds …
> ```

:::

::: angular

> **Reading selection reactively.** Rather than manually tracking a count via `onSelectionChange`, `injectSelectionState(grid)` gives you the selection as a read-only signal:
>
> ```ts
> import { injectSelectionState } from '@elitegrid/angular'
>
> readonly selection = injectSelectionState(this.grid)
> // selection().count, selection().selectedIds …
> ```

:::

::: react

> **Reading selection reactively.** Rather than manually tracking a count via `onSelectionChange`, the `useSelectionState(grid)` hook re-renders your component whenever the selection changes:
>
> ```ts
> import { useSelectionState } from '@elitegrid/react'
>
> const selection = useSelectionState(grid)
> // selection.count, selection.selectedIds, selection.isAllSelected …
> ```

:::

---

## Pre-selecting rows on load

To open the grid with certain rows already selected (e.g. restoring a saved selection, or highlighting rows passed in from elsewhere), select them in `onReady`:

```ts
const grid = createGrid<User>({
  modules: [SelectionModule],
  columns,
  data,
  selection: { mode: 'multiple' },
  events: {
    onReady: (api) => {
      const preselectedIds = ['12', '47', '88']
      preselectedIds.forEach((id) => api.selectRow(id))
    },
  },
})
```

---

## Live example

::: react

Checkbox multi-select with a live "N selected" readout — `onSelectionChange` fires on every check/uncheck. Since `createGrid()` runs at module scope (before any component exists — see [The Grid API](/docs/grid-api)), the handler forwards each change through a small mutable subscriber slot that the component fills in via `useEffect`.

```ts
import { useEffect, useState } from 'react'
import { createGrid, SelectionModule, Grid, type GridAPI } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Employee {
  id: number
  name: string
  department: string
  role: string
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', role: 'Staff Engineer' },
  { id: 2, name: 'Alan Turing', department: 'Research', role: 'Principal Scientist' },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', role: 'Eng Manager' },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', role: 'Tech Lead' },
  { id: 5, name: 'Katherine Johnson', department: 'Research', role: 'Senior Analyst' },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', role: 'Staff Engineer' },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', role: 'Principal Scientist' },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', role: 'Eng Manager' },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', role: 'Staff Engineer' },
  { id: 10, name: 'Radia Perlman', department: 'Research', role: 'Senior Analyst' },
]

let api: GridAPI<Employee> | null = null
let onSelectionChanged: ((rows: Employee[]) => void) | null = null

const grid = createGrid<Employee>({
  modules: [SelectionModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  selection: { mode: 'multiple', showCheckboxes: true },
  events: {
    onReady: (a) => { api = a },
    onSelectionChange: (rows) => onSelectionChanged?.(rows),
  },
})

export default function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    onSelectionChanged = (rows) => setCount(rows.length)
    return () => { onSelectionChanged = null }
  }, [])

  return (
    <div style={{ height: 440, display: 'flex', flexDirection: 'column', gap: 8, padding: 8, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button
          onClick={() => { api?.deselectAll(); setCount(0) }}
          style={{
            padding: '7px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
            fontSize: '0.8rem', fontWeight: 600, fontFamily: 'system-ui',
            background: '#7c3aed', color: '#ffffff',
          }}
        >
          Clear selection
        </button>
        <span style={{ fontSize: '0.8rem', color: '#a1a1aa', fontFamily: 'system-ui' }}>
          {count} selected
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <Grid grid={grid} />
      </div>
    </div>
  )
}
```

[[LIVE_DEMO:react:0]]

> In a real app, `grid` (and its `events.onSelectionChange`) would typically be built once at module scope for the whole page's lifetime, same as `api` — the mutable `onSelectionChanged` slot above only exists so this one component can react to an engine it doesn't own. If the grid and the component that displays its selection count are always mounted together, an equally valid alternative is skipping the slot and just calling `setCount` directly from `events.onSelectionChange` — but that requires creating the grid *inside* the component (e.g. with `useMemo`) rather than at true module scope.

:::

::: vue

Checkbox multi-select with a live "N selected" readout, using the `useSelectionState` composable introduced above — no manual `onSelectionChange` bookkeeping needed. Written as `defineComponent` + `h()`, per the note in [Getting Started](/docs/getting-started#try-it-live).

```ts
import { defineComponent, h } from 'vue'
import { createGrid, SelectionModule, Grid, useSelectionState, type GridAPI } from '@elitegrid/__FW__'

interface Employee {
  id: number
  name: string
  department: string
  role: string
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', role: 'Staff Engineer' },
  { id: 2, name: 'Alan Turing', department: 'Research', role: 'Principal Scientist' },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', role: 'Eng Manager' },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', role: 'Tech Lead' },
  { id: 5, name: 'Katherine Johnson', department: 'Research', role: 'Senior Analyst' },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', role: 'Staff Engineer' },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', role: 'Principal Scientist' },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', role: 'Eng Manager' },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', role: 'Staff Engineer' },
  { id: 10, name: 'Radia Perlman', department: 'Research', role: 'Senior Analyst' },
]

let api: GridAPI<Employee> | null = null

const grid = createGrid<Employee>({
  modules: [SelectionModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  selection: { mode: 'multiple' },
  events: { onReady: (a) => { api = a } },
})

export default defineComponent({
  setup() {
    const selection = useSelectionState(grid)

    return () =>
      h('div', { style: 'height:440px;display:flex;flex-direction:column;gap:8px;padding:8px;box-sizing:border-box' }, [
        h('div', { style: 'display:flex;align-items:center;gap:12px;flex-shrink:0' }, [
          h('button', {
            onClick: () => api?.deselectAll(),
            style: 'padding:7px 16px;border-radius:7px;border:none;cursor:pointer;font-size:0.8rem;font-weight:600;font-family:system-ui;background:#7c3aed;color:#ffffff',
          }, 'Clear selection'),
          h('span', { style: 'font-size:0.8rem;color:#a1a1aa;font-family:system-ui' }, `${selection.value.count} selected`),
        ]),
        h('div', { style: 'flex:1;min-height:0' }, [h(Grid, { grid })]),
      ])
  },
})
```

[[LIVE_DEMO:vue:0]]

:::

::: vanilla

Checkbox multi-select with a live "N selected" readout, using the `grid.kernel.store.subscribe('selection', …)` pattern introduced above.

```ts
import { createGrid, SelectionModule, mount, type GridAPI } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Employee {
  id: number
  name: string
  department: string
  role: string
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', role: 'Staff Engineer' },
  { id: 2, name: 'Alan Turing', department: 'Research', role: 'Principal Scientist' },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', role: 'Eng Manager' },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', role: 'Tech Lead' },
  { id: 5, name: 'Katherine Johnson', department: 'Research', role: 'Senior Analyst' },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', role: 'Staff Engineer' },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', role: 'Principal Scientist' },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', role: 'Eng Manager' },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', role: 'Staff Engineer' },
  { id: 10, name: 'Radia Perlman', department: 'Research', role: 'Senior Analyst' },
]

let api: GridAPI<Employee> | null = null

const grid = createGrid<Employee>({
  modules: [SelectionModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  selection: { mode: 'multiple' },
  events: { onReady: (a) => { api = a } },
})

const container = document.getElementById('grid-container')!
container.style.cssText = 'height:440px;display:flex;flex-direction:column;gap:8px;padding:8px;box-sizing:border-box'

const toolbar = document.createElement('div')
toolbar.style.cssText = 'display:flex;align-items:center;gap:12px;flex-shrink:0'

const clearBtn = document.createElement('button')
clearBtn.textContent = 'Clear selection'
clearBtn.style.cssText = 'padding:7px 16px;border-radius:7px;border:none;cursor:pointer;' +
  'font-size:0.8rem;font-weight:600;font-family:system-ui;background:#7c3aed;color:#ffffff'
clearBtn.onclick = () => api?.deselectAll()
toolbar.appendChild(clearBtn)

const badge = document.createElement('span')
badge.style.cssText = 'font-size:0.8rem;color:#a1a1aa;font-family:system-ui'
toolbar.appendChild(badge)
container.appendChild(toolbar)

function render(state: { count: number }) {
  badge.textContent = `${state.count} selected`
}
render(grid.kernel.store.read('selection'))
grid.kernel.store.subscribe('selection', render)

const gridEl = document.createElement('div')
gridEl.style.cssText = 'flex:1;min-height:0'
container.appendChild(gridEl)

mount(grid, gridEl)
```

[[LIVE_DEMO:vanilla:0]]

:::

::: svelte

Checkbox multi-select with a live "N selected" readout, using the `useSelectionState` composable introduced above — no manual `onSelectionChange` bookkeeping needed.

```svelte
<script lang="ts">
  import { useCreateGrid, SelectionModule, Grid, storeNamespace } from '@elitegrid/svelte'
  import type { GridAPI } from '@elitegrid/svelte'

  interface Employee {
    id: number
    name: string
    department: string
    role: string
  }

  const employees: Employee[] = [
    { id: 1, name: 'Ada Lovelace', department: 'Engineering', role: 'Staff Engineer' },
    { id: 2, name: 'Alan Turing', department: 'Research', role: 'Principal Scientist' },
    { id: 3, name: 'Grace Hopper', department: 'Engineering', role: 'Eng Manager' },
    { id: 4, name: 'Margaret Hamilton', department: 'Engineering', role: 'Tech Lead' },
    { id: 5, name: 'Katherine Johnson', department: 'Research', role: 'Senior Analyst' },
    { id: 6, name: 'Linus Torvalds', department: 'Engineering', role: 'Staff Engineer' },
    { id: 7, name: 'Tim Berners-Lee', department: 'Research', role: 'Principal Scientist' },
    { id: 8, name: 'Barbara Liskov', department: 'Engineering', role: 'Eng Manager' },
    { id: 9, name: 'Dennis Ritchie', department: 'Engineering', role: 'Staff Engineer' },
    { id: 10, name: 'Radia Perlman', department: 'Research', role: 'Senior Analyst' },
  ]

  let api = $state<GridAPI<Employee> | null>(null)

  const grid = useCreateGrid<Employee>({
    modules: [SelectionModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 2 } },
      { field: 'department', header: 'Department', size: { flex: 1.5 } },
      { field: 'role', header: 'Role', size: { flex: 1.5 } },
    ],
    data: employees,
    selection: { mode: 'multiple' },
    events: { onReady: (a) => (api = a) },
  })
  const selection = storeNamespace(grid, 'selection')
</script>

<button onclick={() => api?.deselectAll()}>Clear selection</button>
<span>{selection.current.count} selected</span>
<div style="height: 440px">
  <Grid {grid} />
</div>
```

:::

::: angular

Checkbox multi-select with a live "N selected" readout, using the `useSelectionState` composable introduced above — no manual `onSelectionChange` bookkeeping needed.

```ts
import { Component, signal } from '@angular/core'
import { Grid, injectCreateGrid, SelectionModule, injectSelectionState } from '@elitegrid/angular'
import type { GridAPI } from '@elitegrid/angular'

interface Employee {
  id: number
  name: string
  department: string
  role: string
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', role: 'Staff Engineer' },
  { id: 2, name: 'Alan Turing', department: 'Research', role: 'Principal Scientist' },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', role: 'Eng Manager' },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', role: 'Tech Lead' },
  { id: 5, name: 'Katherine Johnson', department: 'Research', role: 'Senior Analyst' },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', role: 'Staff Engineer' },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', role: 'Principal Scientist' },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', role: 'Eng Manager' },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', role: 'Staff Engineer' },
  { id: 10, name: 'Radia Perlman', department: 'Research', role: 'Senior Analyst' },
]

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [Grid],
  template: `
    <button (click)="api()?.deselectAll()">Clear selection</button>
    <span>{{ selection().count }} selected</span>
    <div style="height: 440px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Demo {
  readonly api = signal<GridAPI<Employee> | null>(null)

  readonly grid = injectCreateGrid<Employee>({
    modules: [SelectionModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 2 } },
      { field: 'department', header: 'Department', size: { flex: 1.5 } },
      { field: 'role', header: 'Role', size: { flex: 1.5 } },
    ],
    data: employees,
    selection: { mode: 'multiple' },
    events: { onReady: (a) => this.api.set(a) },
  })
  readonly selection = injectSelectionState(this.grid)
}
```

:::

---

## Common selection mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| "3 selected" badge shows the wrong count after filtering | Counting checked DOM checkboxes instead of reading the API | Use `api.getSelectedIds().size` (or `.length` on `getSelectedRows()`) as the source of truth |
| `selectRow('42')` does nothing | The ID passed doesn't match any row's `rowId` | Double-check your `rowId` setting (see [Getting Started](/docs/getting-started#what-is-rowid-important)) — a mismatched type (`42` vs `'42'`) also silently fails to match |
| Clicking a row toggles selection when it shouldn't | `selectOnRowClick` defaults to `true` | Set `selectOnRowClick: false` (optionally with `checkboxOnly: true`) if rows should only select via their checkbox |
| "Select all" selected far more rows than expected | `selectAllScope: 'all'` selects every *filtered* row, not just the visible page | Use the default `'page'` scope, or make the scope explicit in your UI copy ("Select all 240 results") so it isn't a surprise |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| "3 selected" badge shows the wrong count after filtering | Counting checked DOM checkboxes instead of reading the API/composable | Use `api.getSelectedIds().size` or `useSelectionState(grid).value.count` as the source of truth |
| `selectRow('42')` does nothing | The ID passed doesn't match any row's `rowId` | Double-check your `rowId` setting (see [Getting Started](/docs/getting-started#what-is-rowid-important)) — a mismatched type (`42` vs `'42'`) also silently fails to match |
| Clicking a row toggles selection when it shouldn't | `selectOnRowClick` defaults to `true` | Set `selectOnRowClick: false` (optionally with `checkboxOnly: true`) if rows should only select via their checkbox |
| "Select all" selected far more rows than expected | `selectAllScope: 'all'` selects every *filtered* row, not just the visible page | Use the default `'page'` scope, or make the scope explicit in your UI copy ("Select all 240 results") so it isn't a surprise |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| "3 selected" badge shows the wrong count after filtering | Counting checked DOM checkboxes instead of reading the API/store | Use `api.getSelectedIds().size` or subscribe to `grid.kernel.store` on the `'selection'` namespace as the source of truth |
| `selectRow('42')` does nothing | The ID passed doesn't match any row's `rowId` | Double-check your `rowId` setting (see [Getting Started](/docs/getting-started#what-is-rowid-important)) — a mismatched type (`42` vs `'42'`) also silently fails to match |
| Clicking a row toggles selection when it shouldn't | `selectOnRowClick` defaults to `true` | Set `selectOnRowClick: false` (optionally with `checkboxOnly: true`) if rows should only select via their checkbox |
| "Select all" selected far more rows than expected | `selectAllScope: 'all'` selects every *filtered* row, not just the visible page | Use the default `'page'` scope, or make the scope explicit in your UI copy ("Select all 240 results") so it isn't a surprise |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| "3 selected" badge shows the wrong count after filtering | Counting checked DOM checkboxes instead of reading the API/store | Use `api.getSelectedIds().size` or `storeNamespace(grid, 'selection').current.count` as the source of truth |
| `selectRow('42')` does nothing | The ID passed doesn't match any row's `rowId` | Double-check your `rowId` setting (see [Getting Started](/docs/getting-started#what-is-rowid-important)) — a mismatched type (`42` vs `'42'`) also silently fails to match |
| Clicking a row toggles selection when it shouldn't | `selectOnRowClick` defaults to `true` | Set `selectOnRowClick: false` (optionally with `checkboxOnly: true`) if rows should only select via their checkbox |
| "Select all" selected far more rows than expected | `selectAllScope: 'all'` selects every *filtered* row, not just the visible page | Use the default `'page'` scope, or make the scope explicit in your UI copy ("Select all 240 results") so it isn't a surprise |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| "3 selected" badge shows the wrong count after filtering | Counting checked DOM checkboxes instead of reading the API/signal | Use `api.getSelectedIds().size` or `injectSelectionState(grid)().count` as the source of truth |
| `selectRow('42')` does nothing | The ID passed doesn't match any row's `rowId` | Double-check your `rowId` setting (see [Getting Started](/docs/getting-started#what-is-rowid-important)) — a mismatched type (`42` vs `'42'`) also silently fails to match |
| Clicking a row toggles selection when it shouldn't | `selectOnRowClick` defaults to `true` | Set `selectOnRowClick: false` (optionally with `checkboxOnly: true`) if rows should only select via their checkbox |
| "Select all" selected far more rows than expected | `selectAllScope: 'all'` selects every *filtered* row, not just the visible page | Use the default `'page'` scope, or make the scope explicit in your UI copy ("Select all 240 results") so it isn't a surprise |

:::

---

Next: [07 · Inline Editing](/docs/editing)
