# 04 · Filtering

Filtering arrives with **`FilterModule`**. Register it and each column header shows a small funnel icon; clicking it opens a popover where the user picks an operator (like *contains*, *greater than*, *between*) and types a value. This chapter explains how to configure filter types and behaviour.

> **Register the module first.** Without `FilterModule` (or `AllModules`, which contains it) no funnel icon is rendered and no filter popover exists — the module is what puts the filter UI and the filter pipeline stage in your bundle. See [Columns · Modules](/docs/modules).

> **Jargon check — three words you'll see throughout this chapter:**
>
> - **Filter** — a rule that hides rows that don't match, leaving only the ones you care about. "Show only rows where *Salary* is greater than 50,000."
> - **Operator** — the *kind* of comparison: *contains*, *equals*, *greater than*, *between*, and so on. Different data types offer different operators (you can't say a name is "greater than" another in a useful way).
> - **Popover** — the little floating panel that appears anchored to the funnel icon when you click it. It holds the operator dropdown and the value input(s).

---

## Grid-level filtering options

These go in the `filtering` group:

::: react

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turn filtering on/off for the whole grid |
| `caseSensitive` | `boolean` | `false` | Match upper/lower case exactly |
| `debounceMs` | `number` | `300` | Wait time (ms) before applying while typing |
| `iconPosition` | `'left' \| 'right'` | `'right'` | Where the funnel icon sits |
| `filterIcon` | `ReactNode` | — | Replace the default funnel icon |
| `activeFilterIcon` | `ReactNode` | — | Icon shown when a filter is active |
| `popoverPlacement` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Where the popover opens |
| `externalFilter` | `(row) => boolean` | — | [Filter from outside the grid](#filtering-from-outside-the-grid) |

:::

::: vue

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turn filtering on/off for the whole grid |
| `caseSensitive` | `boolean` | `false` | Match upper/lower case exactly |
| `debounceMs` | `number` | `300` | Wait time (ms) before applying while typing |
| `iconPosition` | `'left' \| 'right'` | `'right'` | Where the funnel icon sits |
| `filterIcon` | `VNode` | — | Replace the default funnel icon |
| `activeFilterIcon` | `VNode` | — | Icon shown when a filter is active |
| `popoverPlacement` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Where the popover opens |
| `externalFilter` | `(row) => boolean` | — | [Filter from outside the grid](#filtering-from-outside-the-grid) |

:::

::: vanilla

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turn filtering on/off for the whole grid |
| `caseSensitive` | `boolean` | `false` | Match upper/lower case exactly |
| `debounceMs` | `number` | `300` | Wait time (ms) before applying while typing |
| `iconPosition` | `'left' \| 'right'` | `'right'` | Where the funnel icon sits |
| `filterIcon` | `HTMLElement \| string` | — | Replace the default funnel icon |
| `activeFilterIcon` | `HTMLElement \| string` | — | Icon shown when a filter is active |
| `popoverPlacement` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Where the popover opens |
| `externalFilter` | `(row) => boolean` | — | [Filter from outside the grid](#filtering-from-outside-the-grid) |

:::

::: svelte

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turn filtering on/off for the whole grid |
| `caseSensitive` | `boolean` | `false` | Match upper/lower case exactly |
| `debounceMs` | `number` | `300` | Wait time (ms) before applying while typing |
| `iconPosition` | `'left' \| 'right'` | `'right'` | Where the funnel icon sits |
| `filterIcon` | `SvelteNode` | — | Replace the default funnel icon: a string, a snippet, a component or an `HTMLElement` |
| `activeFilterIcon` | `SvelteNode` | — | Icon shown when a filter is active |
| `popoverPlacement` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Where the popover opens |
| `externalFilter` | `(row) => boolean` | — | [Filter from outside the grid](#filtering-from-outside-the-grid) |

:::

::: angular

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turn filtering on/off for the whole grid |
| `caseSensitive` | `boolean` | `false` | Match upper/lower case exactly |
| `debounceMs` | `number` | `300` | Wait time (ms) before applying while typing |
| `iconPosition` | `'left' \| 'right'` | `'right'` | Where the funnel icon sits |
| `filterIcon` | `GridContent` | — | Replace the default funnel icon: a string, a standalone component class or an `<ng-template>` |
| `activeFilterIcon` | `GridContent` | — | Icon shown when a filter is active |
| `popoverPlacement` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Where the popover opens |
| `externalFilter` | `(row) => boolean` | — | [Filter from outside the grid](#filtering-from-outside-the-grid) |

:::

```ts
const grid = createGrid<User>({
  modules: [FilterModule],
  columns,
  data,
  filtering: {
    enabled: true,
    caseSensitive: false,
    debounceMs: 300,
    popoverPlacement: 'auto',
  },
})
```

> **What is `debounceMs`?** "Debouncing" means *waiting until the user stops doing something before reacting*. While someone types "ada" into a text filter, you don't want to re-filter on `a`, then `ad`, then `ada` — that is three passes over the data for one search. With `debounceMs: 300`, the grid waits 300 milliseconds after the **last** keystroke before filtering. Lower it for snappier feedback on small datasets; raise it if filtering large data feels janky.

> **What is `caseSensitive`?** "Case" means upper- vs lower-case letters. When `false` (the default), searching "ADA" also matches "ada" and "Ada" — usually what users expect. Set it to `true` only when the distinction genuinely matters (e.g. case-sensitive codes or IDs).

> **What is `popoverPlacement`?** It controls where the filter popover opens relative to the funnel icon. `'auto'` (default) is smart: it normally opens below, but flips above when there isn't enough room at the bottom of the screen. Use `'top'` or `'bottom'` only if you want to force one side.

### Turn filtering off entirely

```ts
filtering: { enabled: false }
```

---

## Filter types — the `filter` group on a column

The **most important** filter setting is `type`, because it changes which operators the user sees and how values are compared.

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | inherits grid | Allow filtering this column |
| `type` | `'text' \| 'number' \| 'date' \| 'boolean' \| 'set'` | `'text'` | Which filter UI/operators to use |
| `customFilter` | `(value, row) => boolean` | — | Your own match logic |
| `component` | your component | — | [Your own filter UI](#your-own-filter-ui) in the popover |

```ts
columns: [
  { field: 'name',   header: 'Name',   filter: { type: 'text' } },
  { field: 'salary', header: 'Salary', filter: { type: 'number' } },
  { field: 'joined', header: 'Joined', filter: { type: 'date' } },
  { field: 'active', header: 'Active', filter: { type: 'boolean' } },
]
```

### Operators available per type

- **text**: contains, notContains, equals, notEquals, startsWith, endsWith, isEmpty, isNotEmpty
- **number**: equals, notEquals, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, **between**, isEmpty, isNotEmpty
- **date**: equals, notEquals, before, after, **between**, isEmpty, isNotEmpty
- **boolean**: equals, isEmpty, isNotEmpty

> **`between`** shows two inputs (from / to). The grid validates that *from ≤ to* and shows an error otherwise.

### Disable filtering for one column

```ts
{ field: 'avatar', header: '', filter: { enabled: false } }
```

---

## Custom filters with `customFilter`

When the built-in operators aren't enough, write your own match function. A `customFilter` runs **once per row**. It receives the cell `value` and the whole `row`, and returns a boolean: `true` keeps the row, `false` hides it. Because it gets the whole row, you can base the decision on *other* fields too — something the built-in operators can't do.

Example — a "VIP" column that matches when salary is high **and** the user is active:

```ts
{
  field: 'salary',
  header: 'Salary',
  filter: {
    type: 'number',
    customFilter: (value, row) =>
      Number(value) > 150_000 && (row as User).active,
  },
}
```

---

## Filtering from outside the grid

Sometimes the control is yours: a "My tasks" switch, a tab bar, a sidebar of checkboxes. Give the grid the rule:

```ts
api.setExternalFilter((row) => row.owner === currentUser) // on
api.setExternalFilter(null)                                // off
```

A row must pass this rule **and** the column filters **and** the search. To start with one already on:

```ts
filtering: { externalFilter: (row) => row.owner === currentUser }
```

If the rule reads a value that has changed since, call `setExternalFilter()` again to run it again.

> **It belongs to your app, not to the user's filters.** `clearFilters()` leaves it on, `getFilterModel()` does not include it, and [saved state](/docs/localization-and-state#grid-state) does not store it. Otherwise "Clear filters" would undo a switch that still looks on.

It needs `FilterModule`, and it is ignored with [server-side pagination](/docs/pagination#server-side-pagination), because a function cannot be sent to a server.

---

## Your own filter UI

`customFilter` changes how rows *match*. `filter.component` changes what the user *sees*: your component replaces the inside of the filter popover. The grid still places the popover, moves focus into it, and closes it on Escape or an outside click.

The easiest way is to produce a **built-in filter**. Then you write no matching code at all. This one offers two buttons and hands back a [set filter](#the-set-filter--a-checkbox-list-of-values):

::: react

```tsx
import type { FilterComponentParams } from '@elitegrid/react'

function StatusFilter({ onChange, apply }: FilterComponentParams) {
  const pick = (status: string) => {
    onChange({ type: 'set', operator: 'in', values: [status] })
    apply()
  }
  return (
    <div>
      <button onClick={() => pick('Open')}>Open</button>
      <button onClick={() => pick('Closed')}>Closed</button>
    </div>
  )
}

// in your columns:
{ field: 'status', header: 'Status', filter: { component: StatusFilter, buttons: false } }
```

:::

::: vue

```vue
<!-- StatusFilter.vue -->
<script setup lang="ts">
import type { FilterComponentParams } from '@elitegrid/vue'

const props = defineProps<{
  onChange: FilterComponentParams['onChange']
  apply: FilterComponentParams['apply']
}>()

function pick(status: string) {
  props.onChange({ type: 'set', operator: 'in', values: [status] })
  props.apply()
}
</script>

<template>
  <button @click="pick('Open')">Open</button>
  <button @click="pick('Closed')">Closed</button>
</template>
```

```ts
import StatusFilter from './StatusFilter.vue'

// in your columns:
{ field: 'status', header: 'Status', filter: { component: StatusFilter, buttons: false } }
```

:::

::: svelte

```svelte
<!-- StatusFilter.svelte -->
<script lang="ts">
  import type { FilterComponentParams } from '@elitegrid/svelte'

  let { onChange, apply }: FilterComponentParams = $props()

  function pick(status: string) {
    onChange({ type: 'set', operator: 'in', values: [status] })
    apply()
  }
</script>

<button onclick={() => pick('Open')}>Open</button>
<button onclick={() => pick('Closed')}>Closed</button>
```

```ts
import StatusFilter from './StatusFilter.svelte'

// in your columns:
{ field: 'status', header: 'Status', filter: { component: StatusFilter, buttons: false } }
```

:::

::: angular

```ts
import { Component, Input } from '@angular/core'
import type { FilterComponentParams } from '@elitegrid/angular'

@Component({
  selector: 'app-status-filter',
  standalone: true,
  template: `
    <button (click)="pick('Open')">Open</button>
    <button (click)="pick('Closed')">Closed</button>
  `,
})
export class StatusFilter {
  // Declare only the inputs you use; the grid passes just those.
  @Input() onChange!: FilterComponentParams['onChange']
  @Input() apply!: FilterComponentParams['apply']

  pick(status: string) {
    this.onChange({ type: 'set', operator: 'in', values: [status] })
    this.apply()
  }
}

// in your columns:
{ field: 'status', header: 'Status', filter: { component: StatusFilter, buttons: false } }
```

:::

::: vanilla

```ts
import type { FilterComponentParams } from '@elitegrid/vanilla'

function StatusFilter({ onChange, apply }: FilterComponentParams) {
  const el = document.createElement('div')
  for (const status of ['Open', 'Closed']) {
    const button = document.createElement('button')
    button.textContent = status
    button.onclick = () => {
      onChange({ type: 'set', operator: 'in', values: [status] })
      apply()
    }
    el.append(button)
  }
  return { el } // add destroy() if you have something to clean up
}

// in your columns:
{ field: 'status', header: 'Status', filter: { component: StatusFilter, buttons: false } }
```

:::

### What the component receives

| Name | Meaning |
| --- | --- |
| `filter` | The filter that is applied now, or `null`. Read it to fill in your UI |
| `onChange(filter)` | Stage a filter. Nothing happens until it is applied. `null` means "no filter" |
| `apply()` | Apply what was staged, and close |
| `clear()` | Remove this column's filter, and close |
| `close()` | Close without applying |
| `getColumnValues()` | A promise of the column's distinct values, for an autocomplete or a list |
| `columnId`, `filterType` | Which column this is, and its `filter.type` |

Two more settings sit beside `component`:

| Setting | Default | Meaning |
| --- | --- | --- |
| `filter.buttons` | `true` | Show the Apply and Clear buttons under your component. Turn them off when a click applies at once, as above |
| `filter.popoverWidth` | `260` | The popover's width in pixels |

> Draw any dropdown of your own **inside** the component. One that you attach to `<body>` counts as an outside click and closes the popover.

### A rule the built-in filters can't express

Hand back `{ type: 'custom', model }` with any JSON you like as the `model`, and use `defineFilter()` to join the component to its rule:

```ts
import { defineFilter } from '@elitegrid/__FW__'

type Due = { days: number }

// DueFilter is your component. It calls:
//   onChange({ type: 'custom', model: { days: 7 } })

const dueColumn = {
  field: 'due',
  header: 'Due',
  filter: defineFilter<Due>({
    component: DueFilter,
    // true keeps the row
    matches: (model, value) =>
      new Date(value as string).getTime() < Date.now() + model.days * 86_400_000,
    // the text shown in the filter row under the header
    describe: (model) => `Next ${model.days} days`,
  }),
}
```

`defineFilter()` checks all three against the same `Due` type. If the component saves one shape and `matches` reads another, your code does not compile.

---

## Customizing the filter icon

::: react

Use your own icons (any React node — an SVG, an emoji, a component):

```ts
filtering: {
  filterIcon: <span>⏷</span>,           // normal state
  activeFilterIcon: <span>🔍</span>,     // when a filter is applied
}
```

:::

::: vue

Filter icons are typed as `VNode`, so build them with Vue's `h()` render function — any icon library, SVG, or emoji works:

```ts
import { h } from 'vue'

filtering: {
  filterIcon: h('span', {}, '⏷'),          // normal state
  activeFilterIcon: h('span', {}, '🔍'),    // when a filter is applied
}
```

:::

::: vanilla

Filter icons are typed as `VanillaNode` (an `HTMLElement`, or a plain `string` for text/emoji) — no render function or virtual DOM needed, just build a real element:

```ts
const filterIcon = document.createElement('span')
filterIcon.textContent = '⏷'

const activeFilterIcon = document.createElement('span')
activeFilterIcon.textContent = '🔍'

filtering: {
  filterIcon,          // normal state
  activeFilterIcon,    // when a filter is applied
}
```

A plain string works too, if you don't need custom markup:

```ts
filtering: { filterIcon: '⏷', activeFilterIcon: '🔍' }
```

:::

::: svelte

An icon is a string, a snippet, a component or an `HTMLElement`. Plain text covers most cases:

```ts
filtering: {
  filterIcon: '⏷',          // normal state
  activeFilterIcon: '🔍',   // when a filter is applied
}
```

For markup, declare a snippet in the component and pass it: `filterIcon: funnel`, with `{#snippet funnel()}<svg …/>{/snippet}` in the template.

:::

::: angular

An icon is plain text, a standalone component class, or an `<ng-template>`:

```ts
filtering: {
  filterIcon: '⏷',          // normal state
  activeFilterIcon: '🔍',   // when a filter is applied
}
```

For an SVG icon, write a small standalone component and pass the class: `filterIcon: FunnelIcon`.

:::

---

## Global search

One query matched across every searchable column at once — a quick filter, also known as a global filter.

> **Requires `SearchModule`**, which is in `AllModules`. It composes with column filters as **AND**: a searched *and* filtered grid shows rows matching both.

```ts
import { createGrid, SearchModule } from '@elitegrid/__FW__'

const grid = createGrid<Invoice>({
  modules: [SearchModule],
  columns,
  data,
  filtering: {
    searchBar: true,            // render the built-in input
    searchPlaceholder: 'Search invoices…',
    search: '',                 // initial query
  },
})
```

`searchBar` is `false` by default. Pass `true` for an input that already handles debounce, clearing and the match announcement — or leave it off and drive the API from your own input:

::: react

```tsx
<input onChange={(e) => api.setSearch(e.target.value)} />
```

:::

::: vue

```vue
<input @input="api.setSearch(($event.target as HTMLInputElement).value)" />
```

:::

::: vanilla

```ts
input.addEventListener('input', () => api.setSearch(input.value))
```

:::

::: svelte

```svelte
<input oninput={(e) => api?.setSearch(e.currentTarget.value)} />
```

:::

::: angular

```html
<input (input)="api?.setSearch($any($event.target).value)" />
```

:::

```ts
api.setSearch('acme')
api.getSearch() // '' when nothing is searched — never undefined, so `.length` is the check
```

`api.setSearch()` is applied **immediately, with no internal debounce**. The built-in bar debounces its own input before calling it, and a method that silently defers cannot be driven from a controlled component.

```ts
events: {
  onSearchChange: (text, matchCount) => setStatus(`${matchCount} matches`),
}
```

### Which columns are searched

```ts
{ field: 'id', header: 'ID', filter: { searchable: false } } // skip noise
```

Every column is searchable by default. Turn it off for an id, a base64 blob, anything whose matches would be noise.

Hidden columns are **not** searched by default:

```ts
filtering: { searchHiddenColumns: true } // default false
```

A row matching on a column the user cannot see looks like a bug, which is worse than hiding a column changing the result count.

### What text a column contributes

The default is the column's **displayed** text — `display.formatter` if set, otherwise the raw value — so a column shown as `$1,234` matches a search for `1,234` with nothing written.

The one case the default gets wrong is a `cellRenderer` column: a node has no text to read, so a status badge searches its underlying value (`'in_progress'`) rather than its label (`'In Progress'`). That is what `searchText` is for, and the grid warns when it spots the combination:

::: react

```tsx
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => <Badge>{STATUS_LABEL[v as string]}</Badge> },
  filter: { searchText: (value) => STATUS_LABEL[value as string] },
}
```

:::

::: vue

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => h(Badge, null, [STATUS_LABEL[v as string]]) },
  filter: { searchText: (value) => STATUS_LABEL[value as string] },
}
```

:::

::: vanilla

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => badge(STATUS_LABEL[v as string]) },
  filter: { searchText: (value) => STATUS_LABEL[value as string] },
}
```

:::

::: svelte

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: () => statusBadge }, // {#snippet statusBadge({ value })} in the template
  filter: { searchText: (value) => STATUS_LABEL[value as string] },
}
```

:::

::: angular

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => STATUS_LABEL[v as string] },
  filter: { searchText: (value) => STATUS_LABEL[value as string] },
}
```

:::

### Custom matching

```ts
filtering: {
  searchMatcher: (row, terms) => terms.every((t) => fuzzy(row.name, t)),
}
```

`terms` arrives pre-split and pre-cased. This replaces term splitting **and** matching in one hook.

> One hook rather than a parser/matcher pair: a developer who needs fuzzy or OR semantics needs the whole decision, not half of it.

---

## Floating filters

A filter control under every filterable column's header:

```ts
filtering: {
  floatingFilters: true,      // default false
  floatingFilterButton: true, // default true — the ⌄ that opens the popover
}
```

**The popover stays.** The floating row applies **one** operator per column and hands anything more complicated to the popover it sits under.

Which operator? `filter.defaultOperator` — one key governing both surfaces:

```ts
{
  field: 'amount',
  header: 'Amount',
  filter: { type: 'number', defaultOperator: 'greaterThan' },
}
```

Defaults are `'contains'` for text and `'equals'` for number, date and boolean.

> One key rather than a separate `floatingOperator`: two knobs would disagree, and the user would watch the operator change the moment they opened the popover on a column they had already filtered from the row.

### Per-column control

```ts
{ field: 'notes', header: 'Notes', filter: { floating: false } }
{ field: 'amount', header: 'Amount', filter: { floatingPlaceholder: 'Min…' } }
```

`floating` follows `filtering.floatingFilters` unless set. A column with `filter.enabled: false` never gets a control — but it still gets an **empty band**, because a missing band would break the row's alignment with its column.

`floatingPlaceholder` is a narrow per-string option, so it beats the locale key.

Height is `appearance.floatingFilterHeight` (default 34); the header's total becomes `headerHeight + floatingFilterHeight` when the row is on.

> `floatingFilterButton` is stated positively, so hiding it is not a double negative. And floating filters are a grid-level switch, so turning them on everywhere is one line rather than one line per column.

### Your own floating control

::: react

```ts
const MyRangeFilter: FloatingFilter = ({ filter, setFilter, clearFilter, openPopover, placeholder }) => {
  // …your control
}

{ field: 'amount', header: 'Amount', filter: { floatingFilter: MyRangeFilter } }
```

:::

::: vue

```ts
const MyRangeFilter: FloatingFilter = defineComponent({
  props: ['columnId', 'filterType', 'filter', 'placeholder'],
  emits: [],
  setup(props) {
    // …your control. setFilter / clearFilter / openPopover arrive on props too.
  },
})

{ field: 'amount', header: 'Amount', filter: { floatingFilter: MyRangeFilter } }
```

:::

::: vanilla

```ts
const MyRangeFilter: FloatingFilter = ({ filter, setFilter, placeholder }) => {
  const el = document.createElement('input')
  el.placeholder = placeholder
  el.addEventListener('input', () => setFilter({ operator: 'contains', value: el.value }))

  // `destroy` is optional, and exists because the header rebuilds wholesale:
  // a band holding a live timer must clean up before its element is detached.
  return { el, destroy: () => {} }
}

{ field: 'amount', header: 'Amount', filter: { floatingFilter: MyRangeFilter } }
```

:::

::: svelte

A floating filter is a Svelte component. It receives the filter params as props:

```svelte
<!-- RangeFilter.svelte -->
<script lang="ts">
  import type { FloatingFilterParams } from '@elitegrid/svelte'

  let { setFilter, placeholder }: FloatingFilterParams = $props()
</script>

<input
  {placeholder}
  oninput={(e) => setFilter({ operator: 'contains', value: e.currentTarget.value })}
/>
```

```ts
import RangeFilter from './RangeFilter.svelte'

{ field: 'amount', header: 'Amount', filter: { floatingFilter: RangeFilter } }
```

:::

::: angular

A floating filter is a standalone component. Each param arrives as an `@Input()` of the same name — declare only the ones you use:

```ts
import { Component, Input } from '@angular/core'
import type { FloatingFilterParams } from '@elitegrid/angular'

@Component({
  selector: 'app-range-filter',
  standalone: true,
  template: `<input [placeholder]="placeholder" (input)="onInput($event)" />`,
})
export class RangeFilter {
  @Input() placeholder = ''
  @Input() setFilter!: FloatingFilterParams['setFilter']

  onInput(e: Event) {
    this.setFilter({ operator: 'contains', value: (e.target as HTMLInputElement).value })
  }
}
```

```ts
{ field: 'amount', header: 'Amount', filter: { floatingFilter: RangeFilter } }
```

:::

A **mounted component**, not a node factory — it holds state (a query, a debounce, an in-flight request), so it needs somewhere to keep it.

| `params` | What it is |
| --- | --- |
| `columnId` | This column |
| `filterType` | `'text' \| 'number' \| 'date' \| 'boolean' \| 'set'` |
| `filter` | The column's current entry in the filter model, or `null` |
| `placeholder` | Already resolved from the column option and the locale |
| `setFilter(filter)` | Apply. **Never debounced by the grid** |
| `clearFilter()` | Remove this column's entry |
| `openPopover()` | Hand over to the full popover |

`params.filter` is the **only** source of truth. A component holding its own applied state drifts the first time someone uses the popover, the column menu or `setFilterModel()`.

---

## The set filter — a checkbox list of values

```ts
{
  field: 'status',
  header: 'Status',
  filter: { type: 'set' },
}
```

| Option | Default | Meaning |
| --- | --- | --- |
| `values` | derived from the rows | Supply the list instead |
| `valueGetter(row)` | the display value | What one row contributes, and what the matcher compares |
| `valueComparator(a, b)` | blanks first, then locale-aware numeric compare | Order the list |
| `showSearch` | `true` | The search box above the list |
| `showCounts` | `true` | `Paid (12)` beside each value |

The default key is the column's **display** value, so a column shown as `$1,234` lists and matches `$1,234`, and a formatter mapping `2 → 'Overdue'` lists `'Overdue'`.

A `display.cellRenderer` column has no text to read, so it needs `valueGetter` — and the grid warns when a set-filtered column has a renderer and no getter:

::: react

```tsx
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => <Badge>{STATUS_LABEL[v as string]}</Badge> },
  filter: { type: 'set', valueGetter: (row) => STATUS_LABEL[row.status] },
}
```

:::

::: vue

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => h(Badge, null, [STATUS_LABEL[v as string]]) },
  filter: { type: 'set', valueGetter: (row) => STATUS_LABEL[row.status] },
}
```

:::

::: vanilla

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => badge(STATUS_LABEL[v as string]) },
  filter: { type: 'set', valueGetter: (row) => STATUS_LABEL[row.status] },
}
```

:::

::: svelte

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: () => statusBadge }, // {#snippet statusBadge({ value })} in the template
  filter: { type: 'set', valueGetter: (row) => STATUS_LABEL[row.status] },
}
```

:::

::: angular

```ts
{
  field: 'status',
  header: 'Status',
  display: { cellRenderer: (v) => STATUS_LABEL[v as string] },
  filter: { type: 'set', valueGetter: (row) => STATUS_LABEL[row.status] },
}
```

:::

### Supplying the values

```ts
filter: { type: 'set', values: ['draft', 'sent', 'paid', 'overdue'] }
filter: { type: 'set', values: () => fetch('/api/statuses').then((r) => r.json()) }
```

An array for a known domain; a function — which may return a promise — for a server-backed one. **Required for a `dataSource` grid**, where the browser holds only the rows `getRows` returned and cannot know the column's domain.

When set, the list is exactly these values in exactly this order. Counts still come from the loaded rows, so an entry nothing matches shows `(0)` rather than vanishing — a domain the user picks from should not shrink as they pick.

### Where the list comes from

```ts
filtering: {
  setFilterScope: 'unfilteredByThisColumn', // default
  setFilterListLimit: 500,                  // default
}
```

- `'unfilteredByThisColumn'` — rows surviving every **other** column's filter and the global search. Unchecking a value keeps it in the list, so the choice is reversible, while other columns still narrow what is offered and the counts answer "how many rows would this add".
- `'all'` — every loaded row, always. Cheaper, and the right answer when the list is a domain the user picks from rather than a summary of what is present.

`setFilterListLimit` caps the first **paint**, not what is reachable — the full set is always computed, or counts and "Select All" would lie.

> `type: 'set'` is one union member, so a typo is a compile error rather than a filter that silently never opens.

---

## Controlling filters from code (the API)

The active filters are described by a **filter model** — an object keyed by column `field`, where each value is `{ type, operator, value }` (plus `valueTo` for *between*). Reading or setting this object is how you save, restore, or preset filters from code.

```ts
// Set the entire filter model at once
api.setFilterModel({
  name: { type: 'text', operator: 'contains', value: 'ada' },
  salary: { type: 'number', operator: 'greaterThan', value: 50000 },
})

// Set/clear a single column's filter
api.setColumnFilter('name', {
  type: 'text',
  operator: 'startsWith',
  value: 'A',
})
api.clearColumnFilter('name')

// Read current filters
const filters = api.getFilterModel()

// Clear everything
api.clearFilters()
```

---

## Reacting to filter changes

```ts
events: {
  onFilterChange: (model) => {
    console.log('Filters changed:', model)
  },
}
```

---

## When a filter matches nothing

If a filter returns zero rows, the grid shows a "No matching results" empty state. You can customize that message — see [Appearance & Theming · Appearance](/docs/appearance#empty-states).

---

## Presetting filters on load

To open the grid already filtered — from a saved view, a URL, or a "My active users" shortcut button — set the model in `onReady` (or any time after) with `api.setFilterModel`:

```ts
const grid = createGrid<User>({
  modules: [FilterModule],
  columns,
  data,
  events: {
    onReady: (api) => {
      const params = new URLSearchParams(window.location.search)
      const dept = params.get('department')
      if (dept) {
        api.setColumnFilter('department', {
          type: 'text',
          operator: 'equals',
          value: dept,
        })
      }
    },
  },
})
```

Combine this with `onFilterChange` (writing the model back to the URL or `localStorage`) for the same "restore on reload" pattern used for sorting in [Sorting](/docs/sorting#persisting-sort-across-page-reloads).

---

## Filtering a computed column

Just like sorting, filtering a `value.getter` column filters on whatever the **getter returns**, not the raw row — so you can filter on a value that isn't a real field:

```ts
{
  field: 'fullName',
  header: 'Name',
  value: {
    getter: (row) => `${row.firstName} ${row.lastName}`,
  },
  filter: { type: 'text' },   // filters against the computed full name
}
```

If the built-in `contains`/`equals` operators aren't precise enough for a computed value, reach for `customFilter` instead — it receives the getter's output as `value` and the full `row` as the second argument, so you can inspect the original fields too:

```ts
{
  field: 'fullName',
  header: 'Name',
  value: { getter: (row) => `${row.firstName} ${row.lastName}` },
  filter: {
    customFilter: (value, row) =>
      String(value).toLowerCase().startsWith((row as User).firstName.toLowerCase()),
  },
}
```

---

## Live example

::: react

A text filter, a number filter, and a date filter on three different columns — click a header's funnel icon to open its filter. All three combine with AND, so narrowing one column narrows the visible rows for the others too.

```ts
import { createGrid, FilterModule, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Book {
  id: number
  title: string
  author: string
  price: number
  published: string
}

const books: Book[] = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', price: 44.99, published: '1999-10-30' },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 39.99, published: '2008-08-01' },
  { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 54.99, published: '1999-07-08' },
  { id: 4, title: 'Design Patterns', author: 'Gang of Four', price: 59.99, published: '1994-10-21' },
  { id: 5, title: 'The Mythical Man-Month', author: 'Fred Brooks', price: 34.99, published: '1975-01-01' },
  { id: 6, title: 'Domain-Driven Design', author: 'Eric Evans', price: 49.99, published: '2003-08-30' },
  { id: 7, title: 'Effective Java', author: 'Joshua Bloch', price: 54.99, published: '2001-05-08' },
  { id: 8, title: "You Don't Know JS", author: 'Kyle Simpson', price: 29.99, published: '2014-12-27' },
  { id: 9, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', price: 47.99, published: '2004-09-22' },
  { id: 10, title: 'Continuous Delivery', author: 'Humble & Farley', price: 52.99, published: '2010-08-06' },
]

const grid = createGrid<Book>({
  modules: [FilterModule],
  columns: [
    { field: 'title', header: 'Title', size: { flex: 2 }, filter: { type: 'text' } },
    { field: 'author', header: 'Author', size: { flex: 1.5 }, filter: { type: 'text' } },
    { field: 'price', header: 'Price', filter: { type: 'number' } },
    { field: 'published', header: 'Published', filter: { type: 'date' } },
  ],
  data: books,
  filtering: { enabled: true },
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

A text filter, a number filter, and a date filter on three different columns — click a header's funnel icon to open its filter. All three combine with AND, so narrowing one column narrows the visible rows for the others too. Written as `defineComponent` + `h()`, per the note in [Getting Started](/docs/getting-started#try-it-live).

```ts
import { defineComponent, h } from 'vue'
import { createGrid, FilterModule, Grid } from '@elitegrid/__FW__'

interface Book {
  id: number
  title: string
  author: string
  price: number
  published: string
}

const books: Book[] = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', price: 44.99, published: '1999-10-30' },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 39.99, published: '2008-08-01' },
  { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 54.99, published: '1999-07-08' },
  { id: 4, title: 'Design Patterns', author: 'Gang of Four', price: 59.99, published: '1994-10-21' },
  { id: 5, title: 'The Mythical Man-Month', author: 'Fred Brooks', price: 34.99, published: '1975-01-01' },
  { id: 6, title: 'Domain-Driven Design', author: 'Eric Evans', price: 49.99, published: '2003-08-30' },
  { id: 7, title: 'Effective Java', author: 'Joshua Bloch', price: 54.99, published: '2001-05-08' },
  { id: 8, title: "You Don't Know JS", author: 'Kyle Simpson', price: 29.99, published: '2014-12-27' },
  { id: 9, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', price: 47.99, published: '2004-09-22' },
  { id: 10, title: 'Continuous Delivery', author: 'Humble & Farley', price: 52.99, published: '2010-08-06' },
]

const grid = createGrid<Book>({
  modules: [FilterModule],
  columns: [
    { field: 'title', header: 'Title', size: { flex: 2 }, filter: { type: 'text' } },
    { field: 'author', header: 'Author', size: { flex: 1.5 }, filter: { type: 'text' } },
    { field: 'price', header: 'Price', filter: { type: 'number' } },
    { field: 'published', header: 'Published', filter: { type: 'date' } },
  ],
  data: books,
  filtering: { enabled: true },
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

A text filter, a number filter, and a date filter on three different columns — click a header's funnel icon to open its filter. All three combine with AND, so narrowing one column narrows the visible rows for the others too.

```ts
import { createGrid, FilterModule, mount } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Book {
  id: number
  title: string
  author: string
  price: number
  published: string
}

const books: Book[] = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', price: 44.99, published: '1999-10-30' },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 39.99, published: '2008-08-01' },
  { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 54.99, published: '1999-07-08' },
  { id: 4, title: 'Design Patterns', author: 'Gang of Four', price: 59.99, published: '1994-10-21' },
  { id: 5, title: 'The Mythical Man-Month', author: 'Fred Brooks', price: 34.99, published: '1975-01-01' },
  { id: 6, title: 'Domain-Driven Design', author: 'Eric Evans', price: 49.99, published: '2003-08-30' },
  { id: 7, title: 'Effective Java', author: 'Joshua Bloch', price: 54.99, published: '2001-05-08' },
  { id: 8, title: "You Don't Know JS", author: 'Kyle Simpson', price: 29.99, published: '2014-12-27' },
  { id: 9, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', price: 47.99, published: '2004-09-22' },
  { id: 10, title: 'Continuous Delivery', author: 'Humble & Farley', price: 52.99, published: '2010-08-06' },
]

const grid = createGrid<Book>({
  modules: [FilterModule],
  columns: [
    { field: 'title', header: 'Title', size: { flex: 2 }, filter: { type: 'text' } },
    { field: 'author', header: 'Author', size: { flex: 1.5 }, filter: { type: 'text' } },
    { field: 'price', header: 'Price', filter: { type: 'number' } },
    { field: 'published', header: 'Published', filter: { type: 'date' } },
  ],
  data: books,
  filtering: { enabled: true },
})

const container = document.getElementById('grid-container')!
container.style.cssText = 'height:440px'
mount(grid, container)
```

[[LIVE_DEMO:vanilla:0]]

:::

::: svelte

A text filter, a number filter, and a date filter on three different columns — click a header's funnel icon to open its filter. All three combine with AND, so narrowing one column narrows the visible rows for the others too.

```svelte
<script lang="ts">
  import { useCreateGrid, FilterModule, Grid } from '@elitegrid/svelte'

  interface Book {
    id: number
    title: string
    author: string
    price: number
    published: string
  }

  const books: Book[] = [
    { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', price: 44.99, published: '1999-10-30' },
    { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 39.99, published: '2008-08-01' },
    { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 54.99, published: '1999-07-08' },
    { id: 4, title: 'Design Patterns', author: 'Gang of Four', price: 59.99, published: '1994-10-21' },
    { id: 5, title: 'The Mythical Man-Month', author: 'Fred Brooks', price: 34.99, published: '1975-01-01' },
    { id: 6, title: 'Domain-Driven Design', author: 'Eric Evans', price: 49.99, published: '2003-08-30' },
    { id: 7, title: 'Effective Java', author: 'Joshua Bloch', price: 54.99, published: '2001-05-08' },
    { id: 8, title: "You Don't Know JS", author: 'Kyle Simpson', price: 29.99, published: '2014-12-27' },
    { id: 9, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', price: 47.99, published: '2004-09-22' },
    { id: 10, title: 'Continuous Delivery', author: 'Humble & Farley', price: 52.99, published: '2010-08-06' },
  ]

  const grid = useCreateGrid<Book>({
    modules: [FilterModule],
    columns: [
      { field: 'title', header: 'Title', size: { flex: 2 }, filter: { type: 'text' } },
      { field: 'author', header: 'Author', size: { flex: 1.5 }, filter: { type: 'text' } },
      { field: 'price', header: 'Price', filter: { type: 'number' } },
      { field: 'published', header: 'Published', filter: { type: 'date' } },
    ],
    data: books,
    filtering: { enabled: true },
  })
</script>

<div style="height: 440px">
  <Grid {grid} />
</div>
```

:::

::: angular

A text filter, a number filter, and a date filter on three different columns — click a header's funnel icon to open its filter. All three combine with AND, so narrowing one column narrows the visible rows for the others too.

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, FilterModule } from '@elitegrid/angular'

interface Book {
  id: number
  title: string
  author: string
  price: number
  published: string
}

const books: Book[] = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', price: 44.99, published: '1999-10-30' },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 39.99, published: '2008-08-01' },
  { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 54.99, published: '1999-07-08' },
  { id: 4, title: 'Design Patterns', author: 'Gang of Four', price: 59.99, published: '1994-10-21' },
  { id: 5, title: 'The Mythical Man-Month', author: 'Fred Brooks', price: 34.99, published: '1975-01-01' },
  { id: 6, title: 'Domain-Driven Design', author: 'Eric Evans', price: 49.99, published: '2003-08-30' },
  { id: 7, title: 'Effective Java', author: 'Joshua Bloch', price: 54.99, published: '2001-05-08' },
  { id: 8, title: "You Don't Know JS", author: 'Kyle Simpson', price: 29.99, published: '2014-12-27' },
  { id: 9, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', price: 47.99, published: '2004-09-22' },
  { id: 10, title: 'Continuous Delivery', author: 'Humble & Farley', price: 52.99, published: '2010-08-06' },
]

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
  readonly grid = injectCreateGrid<Book>({
    modules: [FilterModule],
    columns: [
      { field: 'title', header: 'Title', size: { flex: 2 }, filter: { type: 'text' } },
      { field: 'author', header: 'Author', size: { flex: 1.5 }, filter: { type: 'text' } },
      { field: 'price', header: 'Price', filter: { type: 'number' } },
      { field: 'published', header: 'Published', filter: { type: 'date' } },
    ],
    data: books,
    filtering: { enabled: true },
  })
}
```

:::

---

## Common filtering mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing feels laggy on a large dataset | `debounceMs` too low, or a heavy `customFilter` running on every keystroke | Raise `debounceMs`, and keep `customFilter` cheap — it runs once per row on every change |
| Filter box shows a value but nothing is filtered | You called `setColumnFilter` with a `type` that doesn't match the column's `filter.type` | Make sure the model's `type` matches the column config exactly |
| "Between" filter never matches | `value`/`valueTo` swapped, or `from > to` | The grid validates `from ≤ to` in its own UI — if you're setting the model from code, validate it yourself too |
| Filtering a formatted column doesn't match what's on screen | Filters run against the **raw value**, not the `display.formatter` output | Filter against the underlying value/getter, or add a `customFilter` that mirrors the display logic |

---

Next: [05 · Pagination](/docs/pagination)
