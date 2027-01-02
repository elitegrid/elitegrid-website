# 11 · Events

Events are callbacks the grid calls when something happens — a row is clicked, a sort changes, an edit is saved. They all live in one `events` group so they never clutter the rest of your config.

> **What is a "callback" / "event handler"?** A callback is a function *you* write and hand to the grid, which the grid then calls *back* at the right moment. You don't call `onRowClick` yourself — you define what should happen, and the grid runs it whenever a row is clicked. "Event handler" is another name for the same thing: the function that *handles* a given event.

> **Reading the "Signature" column.** The tables below show each event's *signature* — the arguments it receives, written as an arrow function type. For example `(row, event) => void` means "your function is called with two arguments, `row` and `event`, and isn't expected to return anything" (`void` = no return value). You can name the parameters whatever you like and ignore any you don't need.

```ts
const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onRowClick: (row) => console.log('clicked', row),
    onSortChange: (model) => console.log('sorted', model),
  },
})
```

---

## The full event list

### Lifecycle

::: react

| Event | Signature | Fires when |
| --- | --- | --- |
| `onReady` | `(api) => void` | The grid is initialized. **This is how you get the [Grid API](/docs/grid-api).** |

:::

::: vue

| Event | Signature | Fires when |
| --- | --- | --- |
| `onReady` | `(api) => void` | The grid is initialized. **This is how you get the [Grid API](/docs/grid-api).** |

:::

::: vanilla

| Event | Signature | Fires when |
| --- | --- | --- |
| `onReady` | `(api) => void` | The grid has finished its first mount. **This is one of the two ways to get the [Grid API](/docs/grid-api)** — the other is calling `buildGridAPI(grid)` yourself, any time. |

:::

::: svelte

| Event | Signature | Fires when |
| --- | --- | --- |
| `onReady` | `(api) => void` | The grid is initialized. **This is how you get the [Grid API](/docs/grid-api).** |

:::

::: angular

| Event | Signature | Fires when |
| --- | --- | --- |
| `onReady` | `(api) => void` | The grid is initialized, a microtask after its first render. **This is how you get the [Grid API](/docs/grid-api).** |

:::

### Row interactions

| Event | Signature | Fires when |
| --- | --- | --- |
| `onRowClick` | `(row, event) => void` | A row is clicked |
| `onRowDoubleClick` | `(row, event) => void` | A row is double-clicked |

### Editing

| Event | Signature | Fires when |
| --- | --- | --- |
| `onEditStart` | `(rowId, field) => void` | An editor opens |
| `onEditCommit` | `(rowId, field, value, source?) => void` | An edit is saved, undone or redone. `source` is `'undo'` or `'redo'` for those two |
| `onEditCancel` | `(rowId, field) => void` | An edit is cancelled |
| `onEditHistoryChange` | `({ canUndo, canRedo }) => void` | Undo or redo becomes available or unavailable |

### Feature state changes

| Event | Signature | Fires when |
| --- | --- | --- |
| `onSortChange` | `(model) => void` | Sort changes |
| `onFilterChange` | `(model) => void` | Filters change |
| `onSelectionChange` | `(rows) => void` | Selection changes (receives row objects) |
| `onPageChange` | `(page, pageSize) => void` | Page or page size changes |

### Column state changes

| Event | Signature | Fires when |
| --- | --- | --- |
| `onColumnResize` | `(columnId, width) => void` | A column is resized by dragging |
| `onColumnReorder` | `(columnIds) => void` | Columns are reordered, by the user or by `api.moveColumn()` |
| `onColumnVisibilityChange` | `(columnId, visible) => void` | A column is shown/hidden |

### Data mutations

| Event | Signature | Fires when |
| --- | --- | --- |
| `onRowAdd` | `(row) => void` | A row is added via `api.addRow()` |
| `onRowUpdate` | `(id, changes) => void` | A row is updated via `api.updateRow()` |
| `onRowDelete` | `(id) => void` | A row is deleted via `api.deleteRow()`/`deleteRows()` |

### Scroll

| Event | Signature | Fires when |
| --- | --- | --- |
| `onScrollChange` | `(scrollTop, scrollLeft) => void` | The grid is scrolled (fires often — debounce if needed) |

---

## A worked example

::: react

```ts
const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  selection: { mode: 'multiple' },
  editing: { enabled: true },
  events: {
    onReady: (api) => {
      console.log('Grid ready! API available.')
    },
    onRowClick: (row) => {
      console.log('Opened user', row.name)
    },
    onEditCommit: (rowId, field, value) => {
      // Persist the change to your backend
      fetch(`/api/users/${rowId}`, {
        method: 'PATCH',
        body: JSON.stringify({ [field]: value }),
      })
    },
    onSelectionChange: (rows) => {
      console.log(`${rows.length} selected`)
    },
  },
})
```

:::

::: vue

```vue
<script setup lang="ts">
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  selection: { mode: 'multiple' },
  editing: { enabled: true },
  events: {
    onReady: () => {
      console.log('Grid ready! API available.')
    },
    onRowClick: (row) => {
      console.log('Opened user', row.name)
    },
    onEditCommit: (rowId, field, value) => {
      // Persist the change to your backend
      fetch(`/api/users/${rowId}`, {
        method: 'PATCH',
        body: JSON.stringify({ [field]: value }),
      })
    },
    onSelectionChange: (rows) => {
      console.log(`${rows.length} selected`)
    },
  },
})
</script>
```

:::

::: vanilla

```ts
import { createGrid, AllModules, mount } from '@elitegrid/__FW__'

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  selection: { mode: 'multiple' },
  editing: { enabled: true },
  events: {
    onReady: () => {
      console.log('Grid ready! API available.')
    },
    onRowClick: (row) => {
      console.log('Opened user', row.name)
    },
    onEditCommit: (rowId, field, value) => {
      // Persist the change to your backend
      fetch(`/api/users/${rowId}`, {
        method: 'PATCH',
        body: JSON.stringify({ [field]: value }),
      })
    },
    onSelectionChange: (rows) => {
      console.log(`${rows.length} selected`)
    },
  },
})

mount(grid, document.getElementById('grid-container'))
```

:::

::: svelte

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'

  const grid = useCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    selection: { mode: 'multiple' },
    editing: { enabled: true },
    events: {
      onReady: () => {
        console.log('Grid ready! API available.')
      },
      onRowClick: (row) => {
        console.log('Opened user', row.name)
      },
      onEditCommit: (rowId, field, value) => {
        // Persist the change to your backend
        fetch(`/api/users/${rowId}`, {
          method: 'PATCH',
          body: JSON.stringify({ [field]: value }),
        })
      },
      onSelectionChange: (rows) => {
        console.log(`${rows.length} selected`)
      },
    },
  })
</script>

<div style="height: 500px"><Grid {grid} /></div>
```

:::

::: angular

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [Grid],
  template: `<div style="height: 500px"><eg-grid [grid]="grid" /></div>`,
})
export class Users {
  readonly grid = injectCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    selection: { mode: 'multiple' },
    editing: { enabled: true },
    events: {
      onReady: () => {
        console.log('Grid ready! API available.')
      },
      onRowClick: (row) => {
        console.log('Opened user', row.name)
      },
      onEditCommit: (rowId, field, value) => {
        // Persist the change to your backend
        fetch(`/api/users/${rowId}`, {
          method: 'PATCH',
          body: JSON.stringify({ [field]: value }),
        })
      },
      onSelectionChange: (rows) => {
        console.log(`${rows.length} selected`)
      },
    },
  })
}
```

Callbacks run **inside Angular's zone**. In a zone.js app, a plain field written from a callback shows up in a default change-detection template; in a zoneless app, write to a signal.

:::

---

::: react

## Stale closures: use `updateEvents` for handlers that read React state

> **What is a "closure", and why "stale"?** When you write a function, it "remembers" the variables that were around it when it was *created* — that remembered bundle is called a **closure**. Normally helpful; but if you create a handler once (at `createGrid` time) and a variable it remembers later changes, the handler is still holding the **old** value. We call that old, frozen value **stale**.

Because you create the grid **once outside** your component, any event handler you pass to `createGrid` captures the values that existed at creation time. If a handler needs to read **current React state**, define it that early and it will be "stale" (frozen at the initial value).

The fix is `grid.updateEvents()` — call it inside a `useEffect` to refresh the handlers whenever your state changes:

```ts
function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    grid.updateEvents({
      onRowClick: () => {
        // Always sees the latest `count`, because we re-register on change
        console.log('current count is', count)
        setCount((c) => c + 1)
      },
    })
  }, [count])

  return <Grid grid={grid} />
}
```

> **Rule of thumb:** Handlers that only call `api.*` methods or log static things are fine in `createGrid`. Handlers that read component state should be registered (and re-registered) via `updateEvents`.

:::

::: vue

## Reading component state inside a handler — Vue makes this easy

> **Why this is a non-issue in Vue (and a real gotcha in some other frameworks).** A `ref` is not a value — it's a small reactive *container* with a `.value` property. When a function closes over a `ref` variable, it keeps a reference to that container, not a frozen copy of whatever was inside it at the time. So a handler defined once, at `createGrid` time, that reads `someRef.value` will always see the **current** value, because it's re-reading the container's `.value` every time it runs, not remembering an old number. There's no "stale closure" trap to work around here.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'

const count = ref(0)

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onRowClick: () => {
      // Always sees the latest `count.value` — refs don't go stale
      console.log('current count is', count.value)
      count.value++
    },
  },
})
</script>

<template>
  <Grid :grid="grid" />
</template>
```

`grid.updateEvents()` still exists and is useful — but for a different reason than avoiding staleness: use it when you want to **swap or remove a handler at runtime** (for example, disabling row clicks while a modal is open).

```ts
// Swap in a different handler later
grid.updateEvents({ onRowClick: (row) => console.log('new handler', row) })

// Remove a handler entirely by passing undefined
grid.updateEvents({ onRowClick: undefined })
```

It merges into the existing handlers — you only need to pass the ones you're changing; any others you registered in `createGrid` are left alone.

:::

::: vanilla

## Reading outer state inside a handler — vanilla JS makes this a non-issue too

> **Why there's no "stale closure" trap here.** In frameworks that re-run a component function on every render, a callback defined during an old render can end up remembering old values — that's the classic "stale closure" bug. Vanilla JS has no re-render cycle: your `events` object is built **once**, and any variable it closes over is the *same* variable for the lifetime of the page. As long as you `let count = 0; count++` (mutate) rather than declare a brand-new `const count = 0` somewhere else, a handler reading `count` will always see the current value — there's nothing extra to learn or work around.

```ts
let count = 0

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onRowClick: () => {
      // Always sees the latest `count` — it's the same variable, not a snapshot
      console.log('current count is', count)
      count++
    },
  },
})
```

`grid.updateEvents()` still exists and is useful — reach for it when you want to **swap or remove a handler at runtime** (for example, disabling row clicks while a modal is open), not because anything has gone stale:

```ts
// Swap in a different handler later
grid.updateEvents({ onRowClick: (row) => console.log('new handler', row) })

// Remove a handler entirely by passing undefined
grid.updateEvents({ onRowClick: undefined })
```

It merges into the existing handlers — you only need to pass the ones you're changing; any others you registered in `createGrid` are left alone.

:::

::: svelte

## Reading component state inside a handler — no stale closures in Svelte

> A `$state` variable is read live every time it is accessed, so a handler defined once, at `useCreateGrid` time, that reads `count` always sees the **current** value. There is no "stale closure" trap to work around.

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'

  let count = $state(0)

  const grid = useCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    events: {
      onRowClick: () => {
        // Always sees the latest `count`
        console.log('current count is', count)
        count++
      },
    },
  })
</script>

<p>{count} clicks</p>
<div style="height: 500px"><Grid {grid} /></div>
```

`grid.updateEvents()` still exists and is useful — use it to **swap or remove a handler at runtime** (for example, disabling row clicks while a modal is open):

```ts
// Swap in a different handler later
grid.updateEvents({ onRowClick: (row) => console.log('new handler', row) })

// Remove a handler entirely by passing undefined
grid.updateEvents({ onRowClick: undefined })
```

It merges into the existing handlers — you only need to pass the ones you're changing.

:::

::: angular

## Reading component state inside a handler — no stale closures in Angular

> A handler written as an arrow function on the component reads `this.count` (or a signal) every time it runs, so it always sees the **current** value. There is no "stale closure" trap to work around.

```ts
export class Users {
  readonly count = signal(0)

  readonly grid = injectCreateGrid<User>({
    modules: [AllModules],
    columns,
    data,
    events: {
      onRowClick: () => {
        // Always sees the latest value
        console.log('current count is', this.count())
        this.count.update((c) => c + 1)
      },
    },
  })
}
```

`grid.updateEvents()` still exists and is useful — use it to **swap or remove a handler at runtime** (for example, disabling row clicks while a dialog is open):

```ts
// Swap in a different handler later
this.grid.updateEvents({ onRowClick: (row) => console.log('new handler', row) })

// Remove a handler entirely by passing undefined
this.grid.updateEvents({ onRowClick: undefined })
```

It merges into the existing handlers — you only need to pass the ones you're changing.

:::

---

## Event ordering when one change triggers another

Some user actions trigger more than one event. The rule is simple: **the event matching what the user actually did fires first; any knock-on effect fires after.** The clearest example is filtering resetting the current page back to 1 — see [Pagination](/docs/pagination#pagination-and-filtering-together):

```ts
events: {
  onFilterChange: () => console.log('1: filter changed'),
  onPageChange: () => console.log('2: page reset to 1'),
}
// Typing into a filter box (while on page 3, say) logs "1" then "2", in that order.
```

`onPageChange` only fires here if the page number actually moved — filtering while already on page 1 fires just `onFilterChange`. Note that **sorting doesn't trigger this at all**: changing the sort re-orders your current page in place and does not touch pagination, so `onSortChange` fires alone.

If you're coordinating multiple pieces of UI off different events, you can rely on this ordering rather than guessing which one "really" happened first.

---

::: react

## Removing or replacing a handler

`grid.updateEvents()` merges into the existing handlers — it doesn't need every handler passed each time, only the ones you're changing:

```ts
// Only onRowClick changes; onSortChange (if any) is left alone
grid.updateEvents({ onRowClick: (row) => console.log('new handler', row) })
```

To remove a handler entirely rather than replace it, pass `undefined`:

```ts
grid.updateEvents({ onRowClick: undefined })
```

:::

## Going lower-level: the event bus

Everything above is the ergonomic `events` object passed to `createGrid()`. Under the hood, EliteGrid runs on a small **event bus** — a publish/subscribe system exposed as `grid.kernel.eventBus`, in every adapter. You rarely need it directly (the `events` group and the Grid API cover almost everything), but it's there for advanced cases, like listening for the same accessibility announcements a screen reader hears (see [Accessibility](/docs/accessibility#listening-to-announcements-yourself)):

```ts
import { GridEvent } from '@elitegrid/__FW__'

const off = grid.kernel.eventBus.on(GridEvent.SORT_COMPLETED, (payload) => {
  console.log('sort completed', payload)
})

// Later, stop listening:
off()
```

`GridEvent` is an enum of every internal event name the engine emits — the `events` callbacks in this chapter are really just a friendlier layer on top of a subset of these.

---

## Common event mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| Handler reads an old value that never updates | Stale closure — see the section above | Move the handler into `grid.updateEvents()` inside a `useEffect` keyed on the values it reads |
| `onScrollChange` causes visible jank while scrolling | Heavy work (state updates, network calls) running on every scroll event | Debounce/throttle inside the handler, or move the work out of the hot path entirely |
| `onReady` runs more than once | `createGrid()` was accidentally called more than once (usually because it moved inside the component) | Confirm `createGrid()` is at module scope — see [Getting Started](/docs/getting-started#why-must-creategrid-live-outside-the-component) |
| `onEditCommit` fires with the *previous* value, not the new one | Reading `row[field]` instead of the handler's own `value` argument | Use the `value` parameter EliteGrid gives you — it's already the new, post-edit value |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| Handler reads an old value that never updates | You captured a *plain* variable instead of a `ref`'s `.value` before creating the grid | Read from a `ref` (or `computed`) inside the handler rather than a destructured primitive — `ref`s stay current, plain variables don't |
| `onScrollChange` causes visible jank while scrolling | Heavy work (state updates, network calls) running on every scroll event | Debounce/throttle inside the handler, or move the work out of the hot path entirely |
| `onReady` runs more than once | `createGrid()` was accidentally called more than once (usually inside a `computed` or `watchEffect` that re-executes) | Confirm `createGrid()` is called once, directly in `<script setup>` — see [Getting Started](/docs/getting-started) |
| `onEditCommit` fires with the *previous* value, not the new one | Reading `row[field]` instead of the handler's own `value` argument | Use the `value` parameter EliteGrid gives you — it's already the new, post-edit value |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| Handler reads an old value that never updates | A `const` was **reassigned** by declaring a new binding elsewhere, rather than mutated | Keep one `let` binding and mutate it (`count++`), or read from an object/array whose contents you update in place |
| `onScrollChange` causes visible jank while scrolling | Heavy work (state updates, network calls) running on every scroll event | Debounce/throttle inside the handler, or move the work out of the hot path entirely |
| `onReady` runs more than once | `createGrid()` (and its matching `mount()`) was accidentally called more than once, e.g. inside a function that re-runs on navigation | Confirm `createGrid()` runs exactly once per page — see [Getting Started](/docs/getting-started) |
| `onEditCommit` fires with the *previous* value, not the new one | Reading `row[field]` instead of the handler's own `value` argument | Use the `value` parameter EliteGrid gives you — it's already the new, post-edit value |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| Handler reads an old value that never updates | The value was copied into a plain `const` before the grid was created | Read the `$state` variable itself inside the handler — it is always current |
| `onScrollChange` causes visible jank while scrolling | Heavy work (state updates, network calls) running on every scroll event | Debounce/throttle inside the handler, or move the work out of the hot path |
| `onReady` runs more than once | The grid is created more than once (inside a `$derived` or `$effect` that re-runs) | Call `useCreateGrid()` once, at the top level of `<script>` |
| `onEditCommit` fires with the *previous* value, not the new one | Reading `row[field]` instead of the handler's own `value` argument | Use the `value` parameter EliteGrid gives you — it's already the committed value |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| A template does not update after a handler writes a field | A zoneless app, or an `OnPush` component, never schedules a check for a plain field | Write to a signal instead |
| `onScrollChange` causes visible jank while scrolling | Heavy work (state updates, network calls) running on every scroll event | Debounce/throttle inside the handler, or move the work out of the hot path |
| `onReady` runs more than once | The grid is created more than once (inside a `computed()` or `effect()`) | Call `injectCreateGrid()` once, as a field initialiser |
| `onEditCommit` fires with the *previous* value, not the new one | Reading `row[field]` instead of the handler's own `value` argument | Use the `value` parameter EliteGrid gives you — it's already the committed value |

:::

---

Next: [12 · The Grid API](/docs/grid-api)
