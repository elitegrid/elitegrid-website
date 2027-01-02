# 09 · Appearance & Theming

The `appearance` group controls how the grid looks: theme, row height, density, striping, and the empty/loading/error states.

> **A few visual terms used below:**
>
> - **Theme** — a coordinated set of colours. `'light'` is dark text on white; `'dark'` is light text on a dark background.
> - **Density** — how tightly packed the rows are vertically. `'compact'` fits more rows on screen; `'comfortable'` adds breathing room.
> - **Striping** (a.k.a. "zebra striping") — giving every other row a slightly different background so the eye can follow a row across wide tables.
> - **Overlay** — a panel drawn *on top of* the grid area to communicate a whole-grid state: "no data", "loading…", or "something failed".

```ts
const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
  appearance: {
    theme: 'light',
    density: 'normal',
    rowHeight: 44,
    rowStriping: true,
  },
})
```

---

## Appearance options

::: react

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme (`auto` follows the OS) |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | `'normal'` | Vertical spacing preset |
| `rowHeight` | `number` | `40` | Body row height in pixels |
| `headerHeight` | `number` | `44` | Header row height in pixels. `0` leaves the header out, for a grid [aligned](/docs/aligned-grids) under another one |
| `rowStriping` | `boolean` | `true` | Alternating row background |
| `showColumnBorders` | `boolean` | `false` | Vertical lines between columns |
| `showHoverHighlight` | `boolean` | `true` | Highlight the row under the cursor |
| `columnHover` | `boolean` | `false` | Also tint the column under the cursor, header included. Colour: `--eg-column-hover-bg` |
| `className` | `string` | — | Extra CSS class on the grid container |
| `style` | `React.CSSProperties` | — | Inline styles on the grid container |

:::

::: vue

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme (`auto` follows the OS) |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | `'normal'` | Vertical spacing preset |
| `rowHeight` | `number` | `40` | Body row height in pixels |
| `headerHeight` | `number` | `44` | Header row height in pixels. `0` leaves the header out, for a grid [aligned](/docs/aligned-grids) under another one |
| `rowStriping` | `boolean` | `true` | Alternating row background |
| `showColumnBorders` | `boolean` | `false` | Vertical lines between columns |
| `showHoverHighlight` | `boolean` | `true` | Highlight the row under the cursor |
| `columnHover` | `boolean` | `false` | Also tint the column under the cursor, header included. Colour: `--eg-column-hover-bg` |
| `className` | `string` | — | Extra CSS class on the grid container |
| `style` | `CSSProperties` | — | Inline styles on the grid container |

:::

::: vanilla

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme (`auto` follows the OS) |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | `'normal'` | Vertical spacing preset |
| `rowHeight` | `number` | `40` | Body row height in pixels |
| `headerHeight` | `number` | `44` | Header row height in pixels. `0` leaves the header out, for a grid [aligned](/docs/aligned-grids) under another one |
| `rowStriping` | `boolean` | `true` | Alternating row background |
| `showColumnBorders` | `boolean` | `false` | Vertical lines between columns |
| `showHoverHighlight` | `boolean` | `true` | Highlight the row under the cursor |
| `columnHover` | `boolean` | `false` | Also tint the column under the cursor, header included. Colour: `--eg-column-hover-bg` |
| `className` | `string` | — | Extra CSS class on the grid container |
| `style` | `Partial<CSSStyleDeclaration>` | — | Inline styles on the grid container |

:::

::: svelte

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme (`auto` follows the OS) |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | `'normal'` | Vertical spacing preset |
| `rowHeight` | `number` | `40` | Body row height in pixels |
| `headerHeight` | `number` | `44` | Header row height in pixels. `0` leaves the header out, for a grid [aligned](/docs/aligned-grids) under another one |
| `rowStriping` | `boolean` | `true` | Alternating row background |
| `showColumnBorders` | `boolean` | `false` | Vertical lines between columns |
| `showHoverHighlight` | `boolean` | `true` | Highlight the row under the cursor |
| `columnHover` | `boolean` | `false` | Also tint the column under the cursor, header included. Colour: `--eg-column-hover-bg` |
| `className` | `string` | — | Extra CSS class on the grid container |
| `style` | `Partial<CSSStyleDeclaration>` | — | Inline styles on the grid container |

:::

::: angular

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme (`auto` follows the OS) |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | `'normal'` | Vertical spacing preset |
| `rowHeight` | `number` | `40` | Body row height in pixels |
| `headerHeight` | `number` | `44` | Header row height in pixels. `0` leaves the header out, for a grid [aligned](/docs/aligned-grids) under another one |
| `rowStriping` | `boolean` | `true` | Alternating row background |
| `showColumnBorders` | `boolean` | `false` | Vertical lines between columns |
| `showHoverHighlight` | `boolean` | `true` | Highlight the row under the cursor |
| `columnHover` | `boolean` | `false` | Also tint the column under the cursor, header included. Colour: `--eg-column-hover-bg` |
| `className` | `string` | — | Extra CSS class on the grid container |
| `style` | `Record<string, string \| number>` | — | Inline styles on the grid container, the same shape as a `[style]` binding |

:::

### Dark mode

```ts
appearance: { theme: 'dark' }
// or follow the operating system:
appearance: { theme: 'auto' }
```

### Compact rows for dense data

```ts
appearance: { density: 'compact', rowHeight: 32 }
```

### Add your own wrapper class / styles

::: react

```ts
appearance: {
  className: 'my-grid',
  style: { borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
}
```

:::

::: vue

```ts
appearance: {
  className: 'my-grid',
  style: { borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
}
```

:::

::: vanilla

```ts
appearance: {
  className: 'my-grid',
  style: { borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
}
```

:::

::: svelte

```ts
appearance: {
  className: 'my-grid',
  style: { borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
}
```

:::

::: angular

```ts
appearance: {
  className: 'my-grid',
  style: { 'border-radius': '12px', 'box-shadow': '0 1px 3px rgba(0,0,0,0.1)' },
}
```

:::

---

## Empty states

There are **two different "empty" situations**, and the grid shows a different message for each so users aren't confused:

1. **No data at all** — you genuinely have zero rows (a brand-new account, say).
2. **No *matching* data** — you have rows, but the current filter hides all of them. The fix here is "clear your filters", not "add data".

::: react

When the grid has **no data**, it shows an empty-state overlay. Customize the text and icon:

```ts
appearance: {
  emptyState: {
    title: 'No employees yet',
    description: 'Add your first employee to get started.',
    icon: <span style={{ fontSize: 48 }}>📋</span>,
  },
}
```

:::

::: vue

When the grid has **no data**, it shows an empty-state overlay. Customize the text and icon (icons are `VNode`s, built with Vue's `h()`):

```ts
import { h } from 'vue'

appearance: {
  emptyState: {
    title: 'No employees yet',
    description: 'Add your first employee to get started.',
    icon: h('span', { style: { fontSize: '48px' } }, '📋'),
  },
}
```

:::

::: vanilla

When the grid has **no data**, it shows an empty-state overlay. Customize the text and icon — icons are typed as `VanillaNode` (a plain `HTMLElement`, or just a `string`):

```ts
const icon = document.createElement('span')
icon.style.fontSize = '48px'
icon.textContent = '📋'

appearance: {
  emptyState: {
    title: 'No employees yet',
    description: 'Add your first employee to get started.',
    icon,
  },
}
```

:::

::: svelte

When the grid has **no data**, it shows an empty-state overlay. Customize the text and icon — the icon is a string, a snippet, a component or an `HTMLElement`:

```ts
appearance: {
  emptyState: {
    title: 'No employees yet',
    description: 'Add your first employee to get started.',
    icon: '📋',
  },
}
```

:::

::: angular

When the grid has **no data**, it shows an empty-state overlay. Customize the text and icon — the icon is plain text, a standalone component class or an `<ng-template>`:

```ts
appearance: {
  emptyState: {
    title: 'No employees yet',
    description: 'Add your first employee to get started.',
    icon: '📋',
  },
}
```

:::

When a **filter** matches nothing, a separate state is shown:

```ts
appearance: {
  filteredEmptyState: {
    title: 'No matching results',
    description: 'Try adjusting or clearing your filters.',
  },
}
```

::: react

For full control, pass your own component (overrides the simple props above):

```ts
function EmptyView() {
  return <div className="empty">Nothing to see here 🤷</div>
}

appearance: {
  emptyStateComponent: EmptyView,
}
```

:::

::: vue

For full control, pass your own component (overrides the simple props above):

```vue
<!-- EmptyView.vue -->
<template>
  <div class="empty">Nothing to see here 🤷</div>
</template>
```

```ts
import EmptyView from './EmptyView.vue'

appearance: {
  emptyStateComponent: EmptyView,
}
```

:::

::: vanilla

For full control, pass your own **renderer** — a plain function that receives the overlay's container element and paints into it directly (no component, no virtual DOM):

```ts
appearance: {
  emptyStateComponent: (container) => {
    container.innerHTML = '<div class="empty">Nothing to see here 🤷</div>'
  },
}
```

`emptyStateComponent`, if provided, overrides the simple `emptyState`/`filteredEmptyState` props above.

:::

::: svelte

For full control, pass your own component (overrides the simple props above):

```svelte
<!-- EmptyView.svelte -->
<div class="empty">Nothing to see here 🤷</div>
```

```ts
import EmptyView from './EmptyView.svelte'

appearance: {
  emptyStateComponent: EmptyView,
}
```

:::

::: angular

For full control, pass a standalone component class or an `<ng-template>` (overrides the simple props above):

```ts
@Component({
  selector: 'app-empty-view',
  standalone: true,
  template: `<div class="empty">Nothing to see here 🤷</div>`,
})
export class EmptyView {}

appearance: {
  emptyStateComponent: EmptyView,
}
```

:::

---

## Loading state

When data is loading (typically with a server-side `dataSource`), the grid shows a loading overlay:

```ts
appearance: {
  loadingState: { message: 'Loading employees…' },
}
```

::: react

Or a custom component:

```ts
function Spinner() {
  return <div className="spinner">⏳ Loading…</div>
}

appearance: { loadingComponent: Spinner }
```

:::

::: vue

Or a custom component:

```vue
<!-- Spinner.vue -->
<template>
  <div class="spinner">⏳ Loading…</div>
</template>
```

```ts
import Spinner from './Spinner.vue'

appearance: { loadingComponent: Spinner }
```

:::

::: vanilla

Or a custom renderer, same shape as the empty-state one:

```ts
appearance: {
  loadingComponent: (container) => {
    container.innerHTML = '<div class="spinner">⏳ Loading…</div>'
  },
}
```

:::

::: svelte

Or a custom component:

```svelte
<!-- Spinner.svelte -->
<div class="spinner">⏳ Loading…</div>
```

```ts
import Spinner from './Spinner.svelte'

appearance: { loadingComponent: Spinner }
```

:::

::: angular

Or a custom component:

```ts
@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `<div class="spinner">⏳ Loading…</div>`,
})
export class Spinner {}

appearance: { loadingComponent: Spinner }
```

:::

> The grid is smart about loading: with static `data` it won't flash a loading shimmer on the first render.

---

## Error state

::: react

Provide a component to render when the data source throws:

```ts
function ErrorView({ error }: { error: Error }) {
  return <div className="error">Failed to load: {error.message}</div>
}

appearance: { errorComponent: ErrorView }
```

:::

::: vue

Provide a component to render when the data source throws. It receives the `error` as a prop:

```vue
<!-- ErrorView.vue -->
<script setup lang="ts">
defineProps<{ error: Error }>()
</script>

<template>
  <div class="error">Failed to load: {{ error.message }}</div>
</template>
```

```ts
import ErrorView from './ErrorView.vue'

appearance: { errorComponent: ErrorView }
```

:::

::: vanilla

`errorComponent` is a renderer that additionally receives the thrown `Error` as its second argument:

```ts
appearance: {
  errorComponent: (container, error) => {
    container.innerHTML = `<div class="error">Failed to load: ${error.message}</div>`
  },
}
```

:::

::: svelte

Provide a component to render when the data source throws. It receives the `error` as a prop:

```svelte
<!-- ErrorView.svelte -->
<script lang="ts">
  let { error }: { error: Error } = $props()
</script>

<div class="error">Failed to load: {error.message}</div>
```

```ts
import ErrorView from './ErrorView.svelte'

appearance: { errorComponent: ErrorView }
```

:::

::: angular

Provide a component to render when the data source throws. It receives the error as an `error` input:

```ts
@Component({
  selector: 'app-error-view',
  standalone: true,
  template: `<div class="error">Failed to load: {{ error.message }}</div>`,
})
export class ErrorView {
  @Input() error!: Error
}

appearance: { errorComponent: ErrorView }
```

An `<ng-template>` works too; it receives the error as its context (`let-error`).

:::

---

## Theming with CSS variables

A **CSS custom property** (often called a "CSS variable") is a named value you can define once and reuse throughout your styles — they always start with two dashes, like `--eg-accent`. EliteGrid builds its entire look out of these, all prefixed with `--eg-`. Because the grid *reads* these variables rather than hard-coding colours, you can re-skin it to match your brand simply by giving them new values in your own CSS — no need to fight the library's stylesheet.

```css
.my-grid {
  --eg-accent: #6d28d9;          /* highlight / focus color */
  --eg-border: #e5e7eb;
  --eg-header-bg: #f9fafb;
}
```

(Pair this with `appearance.className: 'my-grid'` so the variables only apply to this grid. A variable set on `.my-grid` "cascades" down to every element inside it, which is how one declaration restyles the whole table.)

---

## `density` and `rowHeight` are independent — set both

It's easy to assume `density` picks a row height for you, but the two options do genuinely different jobs and don't talk to each other:

- **`rowHeight`** is what the grid's virtualization math actually uses to lay out and measure rows (in pixels). It defaults to `40` if you don't set it.
- **`density`** only adds a CSS class (`compact`/`normal`/`comfortable`) that adjusts *visual* things like cell padding and font size. It does **not** change the pixel value the virtualizer thinks each row is.

That means switching `density` alone, without also adjusting `rowHeight`, can leave you with padding tuned for a different row height than the grid is actually rendering at — rows that look slightly cramped (compact CSS in a 40px row) or slightly loose (comfortable CSS in a 40px row). For a genuinely compact or comfortable grid, set **both**:

```ts
// Genuinely compact: tighter padding AND a shorter row
appearance: { density: 'compact', rowHeight: 32 }

// Genuinely comfortable: roomier padding AND a taller row
appearance: { density: 'comfortable', rowHeight: 52 }
```

If you only change `rowHeight` without `density`, the grid still renders correctly — you just keep the `'normal'` padding/font-size at your custom height, which is a perfectly valid look too.

---

## Following the site's own theme toggle

::: react

Most apps already have a light/dark toggle somewhere. `appearance.theme` only sets the grid's theme **at creation time** — there is no `grid.updateAppearance()` or similar method to flip it afterwards (unlike `events`, which *can* be updated live via `grid.updateEvents()`, see [Events](/docs/events)). To follow an app-wide toggle, drive the grid's look with the same **CSS custom properties** it's built on (see "Theming with CSS variables" above), switched by a `data-theme` attribute:

```css
/* your app's CSS */
.my-grid { --eg-header-bg: #fafafa; --eg-cell-text: #111827; /* …light values */ }
[data-theme='dark'] .my-grid { --eg-header-bg: #1a1a2a; --eg-cell-text: #e2e8f0; /* …dark values */ }
```

```ts
function App() {
  const [siteTheme, setSiteTheme] = useState<'light' | 'dark'>('light')

  return (
    <div data-theme={siteTheme}>
      <Grid grid={grid} />
    </div>
  )
}
```

Flipping `data-theme` re-cascades every `--eg-*` variable your CSS defines for that state — no grid re-creation, no API call, just a plain attribute toggle on an ancestor element. Set `appearance: { className: 'my-grid' }` so the rule only targets this grid.

> `theme: 'auto'` is a good default if your app doesn't have its own toggle yet — it just follows the OS setting via `prefers-color-scheme` at creation time, with zero wiring required. It does **not** react live to the OS setting changing after the grid is created, for the same reason: `appearance` isn't updatable after `createGrid()`.

:::

::: vue

`appearance.theme` is read once, when the grid is created — there's no method to flip it live afterwards. That's fine, because the grid's whole look is driven by the `--eg-*` CSS variables described above, and CSS variables *are* reactive to class/attribute changes. So instead of trying to update `appearance.theme` at runtime, point your **CSS** at whatever your app's toggle is currently set to:

```vue
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ siteTheme: 'light' | 'dark' }>()
const wrapperTheme = computed(() => props.siteTheme)
</script>

<template>
  <div :data-theme="wrapperTheme" class="my-grid" style="height: 500px">
    <Grid :grid="grid" />
  </div>
</template>

<style>
.my-grid[data-theme='dark'] {
  --eg-header-bg: #1a1a2a;
  --eg-row-bg: #0f0f1a;
  --eg-cell-text: #e2e8f0;
  /* …override the rest of the --eg-* variables you care about */
}
</style>
```

Set `appearance: { theme: 'light' }` (or leave the default) in `createGrid` so the grid's own light/dark class matches your CSS overrides, and let the `data-theme` attribute — driven by whatever reactive state your toggle already uses — do the actual switching.

> `theme: 'auto'` is a good default if your app doesn't have its own toggle yet — it just follows the OS setting via `prefers-color-scheme`, with zero wiring required.

:::

::: vanilla

`appearance.theme` is read once, when the grid is created — there's no method to flip it live afterwards. That's fine, because the grid's whole look is driven by the `--eg-*` CSS variables described above, and CSS variables *are* reactive to attribute/class changes. So instead of trying to update `appearance.theme` at runtime, point your **CSS** at whatever your own toggle currently has set, and update a `data-theme` attribute on the wrapper whenever the toggle changes:

```ts
const wrapper = document.getElementById('grid-container')!
wrapper.classList.add('my-grid')

function applyTheme(theme: 'light' | 'dark') {
  wrapper.dataset.theme = theme
}

applyTheme(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light')

document.getElementById('theme-toggle')!.addEventListener('click', () => {
  const next = wrapper.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  localStorage.setItem('theme', next)
})
```

```css
.my-grid[data-theme='dark'] {
  --eg-header-bg: #1a1a2a;
  --eg-row-bg: #0f0f1a;
  --eg-cell-text: #e2e8f0;
  /* …override the rest of the --eg-* variables you care about */
}
```

Set `appearance: { theme: 'light' }` (or leave the default) in `createGrid` so the grid's own light/dark class matches your CSS overrides, and let the `data-theme` attribute — driven by whatever your toggle sets — do the actual switching. There's no reactivity system to route this through in vanilla JS; setting the attribute directly, as above, is the whole mechanism.

> `theme: 'auto'` is a good default if your app doesn't have its own toggle yet — it just follows the OS setting via `prefers-color-scheme`, with zero wiring required.

:::

::: svelte

`appearance.theme` is read once, when the grid is created — there's no method to flip it live afterwards. That's fine, because the grid's whole look is driven by the `--eg-*` CSS variables described above, and CSS variables *are* reactive to attribute changes. Point your CSS at whatever your app's toggle is currently set to:

```svelte
<script lang="ts">
  let { siteTheme }: { siteTheme: 'light' | 'dark' } = $props()
</script>

<div data-theme={siteTheme} class="my-grid" style="height: 500px">
  <Grid {grid} />
</div>

<style>
  :global(.my-grid[data-theme='dark']) {
    --eg-header-bg: #1a1a2a;
    --eg-row-bg: #0f0f1a;
    --eg-cell-text: #e2e8f0;
    /* …override the rest of the --eg-* variables you care about */
  }
</style>
```

Set `appearance: { theme: 'light' }` (or leave the default) so the grid's own light/dark class matches your CSS overrides, and let the `data-theme` attribute do the switching.

> `theme: 'auto'` is a good default if your app doesn't have its own toggle yet — it just follows the OS setting via `prefers-color-scheme`, with zero wiring required.

:::

::: angular

`appearance.theme` is read once, when the grid is created — there's no method to flip it live afterwards. That's fine, because the grid's whole look is driven by the `--eg-*` CSS variables described above, and CSS variables *are* reactive to attribute changes. Bind a `data-theme` attribute to your app's toggle:

```ts
@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [Grid],
  template: `
    <div class="my-grid" [attr.data-theme]="siteTheme()" style="height: 500px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Employees {
  readonly siteTheme = inject(ThemeService).theme // a signal: 'light' | 'dark'
  readonly grid = injectCreateGrid({ modules: [AllModules], columns, data })
}
```

```css
/* global styles.css */
.my-grid[data-theme='dark'] {
  --eg-header-bg: #1a1a2a;
  --eg-row-bg: #0f0f1a;
  --eg-cell-text: #e2e8f0;
  /* …override the rest of the --eg-* variables you care about */
}
```

Put the overrides in a global stylesheet: a component's emulated encapsulation would scope them away from the grid's elements.

> `theme: 'auto'` is a good default if your app doesn't have its own toggle yet — it just follows the OS setting via `prefers-color-scheme`, with zero wiring required.

:::

---

## Live example

::: react

The "follow the site's own theme toggle" pattern from above, live: a button flips a `data-theme` attribute on an ancestor, which re-cascades the `--eg-*` variables scoped to `appearance.className: 'my-grid'` — no grid re-creation.

```ts
import { useState } from 'react'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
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

const grid = createGrid<Employee>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  appearance: { className: 'my-grid' },
})

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  return (
    <div style={{ height: 440, display: 'flex', flexDirection: 'column', gap: 8, padding: 8, boxSizing: 'border-box' }}>
      <style>{`
        .my-grid { --eg-header-bg: #f9fafb; --eg-row-bg: #ffffff; --eg-cell-text: #111827; --eg-border: #e5e7eb; --eg-accent: #6d28d9; }
        [data-theme='dark'] .my-grid { --eg-header-bg: #1a1a2a; --eg-row-bg: #0f0f1a; --eg-cell-text: #e2e8f0; --eg-border: #2d2d4d; --eg-accent: #a78bfa; }
      `}</style>
      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
        <button
          onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          style={{
            padding: '7px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
            fontSize: '0.8rem', fontWeight: 600, fontFamily: 'system-ui',
            background: '#7c3aed', color: '#ffffff',
          }}
        >
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
      </div>
      <div data-theme={theme} style={{ flex: 1, minHeight: 0 }}>
        <Grid grid={grid} />
      </div>
    </div>
  )
}
```

[[LIVE_DEMO:react:0]]

:::

::: vue

The theme toggle from above, live: a button flips a `data-theme` ref, which re-cascades the `--eg-*` variables scoped to `appearance.className: 'my-grid'` — no grid re-creation. Written as `defineComponent` + `h()`, per the note in [Getting Started](/docs/getting-started#try-it-live).

```ts
import { defineComponent, h, ref } from 'vue'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'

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

const grid = createGrid<Employee>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  appearance: { className: 'my-grid' },
})

const THEME_CSS = `
  .my-grid { --eg-header-bg: #f9fafb; --eg-row-bg: #ffffff; --eg-cell-text: #111827; --eg-border: #e5e7eb; --eg-accent: #6d28d9; }
  [data-theme='dark'] .my-grid { --eg-header-bg: #1a1a2a; --eg-row-bg: #0f0f1a; --eg-cell-text: #e2e8f0; --eg-border: #2d2d4d; --eg-accent: #a78bfa; }
`

export default defineComponent({
  setup() {
    const theme = ref<'light' | 'dark'>('light')

    return () =>
      h('div', { style: 'height:440px;display:flex;flex-direction:column;gap:8px;padding:8px;box-sizing:border-box' }, [
        h('style', {}, THEME_CSS),
        h('div', { style: 'display:flex;gap:8px;flex-shrink:0' }, [
          h('button', {
            onClick: () => { theme.value = theme.value === 'light' ? 'dark' : 'light' },
            style: 'padding:7px 16px;border-radius:7px;border:none;cursor:pointer;font-size:0.8rem;font-weight:600;font-family:system-ui;background:#7c3aed;color:#ffffff',
          }, `Switch to ${theme.value === 'light' ? 'dark' : 'light'} theme`),
        ]),
        h('div', { 'data-theme': theme.value, style: 'flex:1;min-height:0' }, [h(Grid, { grid })]),
      ])
  },
})
```

[[LIVE_DEMO:vue:0]]

:::

::: vanilla

The theme toggle from above, live: a button flips `data-theme` on the grid's wrapper element, which re-cascades the `--eg-*` variables scoped to `.my-grid` — no grid re-creation.

```ts
import { createGrid, AllModules, mount } from '@elitegrid/__FW__'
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

const grid = createGrid<Employee>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 2 } },
    { field: 'department', header: 'Department', size: { flex: 1.5 } },
    { field: 'role', header: 'Role', size: { flex: 1.5 } },
  ],
  data: employees,
  appearance: { className: 'my-grid' },
})

const style = document.createElement('style')
style.textContent = `
  .my-grid { --eg-header-bg: #f9fafb; --eg-row-bg: #ffffff; --eg-cell-text: #111827; --eg-border: #e5e7eb; --eg-accent: #6d28d9; }
  .my-grid[data-theme='dark'] { --eg-header-bg: #1a1a2a; --eg-row-bg: #0f0f1a; --eg-cell-text: #e2e8f0; --eg-border: #2d2d4d; --eg-accent: #a78bfa; }
`
document.head.appendChild(style)

const container = document.getElementById('grid-container')!
container.style.cssText = 'height:440px;display:flex;flex-direction:column;gap:8px;padding:8px;box-sizing:border-box'

const toolbar = document.createElement('div')
toolbar.style.cssText = 'display:flex;gap:8px;flex-shrink:0'

const gridWrapper = document.createElement('div')
gridWrapper.className = 'my-grid'
gridWrapper.dataset.theme = 'light'
gridWrapper.style.cssText = 'flex:1;min-height:0'

const toggleBtn = document.createElement('button')
toggleBtn.textContent = 'Switch to dark theme'
toggleBtn.style.cssText = 'padding:7px 16px;border-radius:7px;border:none;cursor:pointer;' +
  'font-size:0.8rem;font-weight:600;font-family:system-ui;background:#7c3aed;color:#ffffff'
toggleBtn.onclick = () => {
  const next = gridWrapper.dataset.theme === 'dark' ? 'light' : 'dark'
  gridWrapper.dataset.theme = next
  toggleBtn.textContent = `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`
}
toolbar.appendChild(toggleBtn)

container.appendChild(toolbar)
container.appendChild(gridWrapper)

mount(grid, gridWrapper)
```

[[LIVE_DEMO:vanilla:0]]

:::

::: svelte

The theme toggle from above, live: a button flips a `data-theme` ref, which re-cascades the `--eg-*` variables scoped to `appearance.className: 'my-grid'` — no grid re-creation.

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'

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

  const grid = useCreateGrid<Employee>({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 2 } },
      { field: 'department', header: 'Department', size: { flex: 1.5 } },
      { field: 'role', header: 'Role', size: { flex: 1.5 } },
    ],
    data: employees,
    appearance: { className: 'my-grid' },
  })
  let theme = $state<'light' | 'dark'>('light')
</script>

<button onclick={() => (theme = theme === 'light' ? 'dark' : 'light')}>
  Switch to {theme === 'light' ? 'dark' : 'light'} theme
</button>
<div style="height: 440px" data-theme={theme}>
  <Grid {grid} />
</div>
```

Add the theme variables to your global stylesheet:

```css
.my-grid { --eg-header-bg: #f9fafb; --eg-row-bg: #ffffff; --eg-cell-text: #111827; --eg-border: #e5e7eb; --eg-accent: #6d28d9; }
[data-theme='dark'] .my-grid { --eg-header-bg: #1a1a2a; --eg-row-bg: #0f0f1a; --eg-cell-text: #e2e8f0; --eg-border: #2d2d4d; --eg-accent: #a78bfa; }
```

:::

::: angular

The theme toggle from above, live: a button flips a `data-theme` ref, which re-cascades the `--eg-*` variables scoped to `appearance.className: 'my-grid'` — no grid re-creation.

```ts
import { Component, signal } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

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
    <button (click)="toggleTheme()">
      Switch to {{ theme() === 'light' ? 'dark' : 'light' }} theme
    </button>
    <div style="height: 440px" [attr.data-theme]="theme()">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Demo {
  readonly grid = injectCreateGrid<Employee>({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 2 } },
      { field: 'department', header: 'Department', size: { flex: 1.5 } },
      { field: 'role', header: 'Role', size: { flex: 1.5 } },
    ],
    data: employees,
    appearance: { className: 'my-grid' },
  })
  readonly theme = signal<'light' | 'dark'>('light')

  toggleTheme() {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'))
  }
}
```

Add the theme variables to your global stylesheet:

```css
.my-grid { --eg-header-bg: #f9fafb; --eg-row-bg: #ffffff; --eg-cell-text: #111827; --eg-border: #e5e7eb; --eg-accent: #6d28d9; }
[data-theme='dark'] .my-grid { --eg-header-bg: #1a1a2a; --eg-row-bg: #0f0f1a; --eg-cell-text: #e2e8f0; --eg-border: #2d2d4d; --eg-accent: #a78bfa; }
```

:::

---

## Common appearance mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| Custom `className`/`style` changes don't seem to apply | CSS variable overrides need to target the class you passed via `appearance.className`, not `:root` | Scope your overrides to `.my-grid { --eg-accent: ...; }`, matching the class name |
| Grid flashes light theme before switching to dark | Theme is set after first paint (e.g. in a `useEffect`) | Read the saved/OS theme synchronously before the first render, or default to `'auto'` |
| Empty state shows even though `data` has rows | You're looking at `filteredEmptyState`, not `emptyState` — a filter is hiding everything | Check `api.getFilterModel()`; this is the "no *matching* data" case, not "no data at all" |
| Custom `loadingComponent` never appears | You're using static `data`, not a `dataSource` | The loading overlay is driven by the async `dataSource` lifecycle — static data has nothing to wait for |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| Custom `className`/`style` changes don't seem to apply | CSS variable overrides need to target the class you passed via `appearance.className`, not `:root` | Scope your overrides to `.my-grid { --eg-accent: ...; }`, matching the class name |
| Grid flashes light theme before switching to dark | Theme is set after first paint (e.g. inside `onMounted`) | Read the saved/OS theme synchronously before the first render, or default to `'auto'` |
| Empty state shows even though `data` has rows | You're looking at `filteredEmptyState`, not `emptyState` — a filter is hiding everything | Check `api.getFilterModel()`; this is the "no *matching* data" case, not "no data at all" |
| Custom `loadingComponent` never appears | You're using static `data`, not a `dataSource` | The loading overlay is driven by the async `dataSource` lifecycle — static data has nothing to wait for |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| Custom `className`/`style` changes don't seem to apply | CSS variable overrides need to target the class you passed via `appearance.className`, not `:root` | Scope your overrides to `.my-grid { --eg-accent: ...; }`, matching the class name |
| Grid flashes light theme before switching to dark | `data-theme` is set after first paint (e.g. in a `DOMContentLoaded` listener) | Read the saved/OS theme and set `data-theme` synchronously, in an inline `<script>` before the grid mounts, or default to `'auto'` |
| Empty state shows even though `data` has rows | You're looking at `filteredEmptyState`, not `emptyState` — a filter is hiding everything | Check `api.getFilterModel()`; this is the "no *matching* data" case, not "no data at all" |
| Custom `loadingComponent` never appears | You're using static `data`, not a `dataSource` | The loading overlay is driven by the async `dataSource` lifecycle — static data has nothing to wait for |
| `emptyStateComponent` renders once and never updates | The renderer paints into the container once, synchronously — it isn't a live-bound component | Re-run your own painting logic (e.g. re-call `container.innerHTML = ...`) inside an `onFilterChange`/`onReady` handler if the empty state needs to reflect changing app state |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| Custom `className`/`style` changes don't seem to apply | CSS variable overrides need to target the class you passed via `appearance.className`, not `:root` — and a component `<style>` block scopes them away | Scope your overrides to `.my-grid { --eg-accent: ...; }`, wrapped in `:global(...)` or in a global stylesheet |
| Grid flashes light theme before switching to dark | Theme is set after first paint (e.g. in `onMount`) | Read the saved/OS theme synchronously before the first render, or default to `'auto'` |
| Empty state shows even though `data` has rows | You're looking at `filteredEmptyState`, not `emptyState` — a filter is hiding everything | Check `api.getFilterModel()`; this is the "no *matching* data" case, not "no data at all" |
| Custom `loadingComponent` never appears | You're using static `data`, not a `dataSource` | The loading overlay is driven by the async `dataSource` lifecycle — static data has nothing to wait for |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| Custom `className`/`style` changes don't seem to apply | CSS variable overrides need to target the class you passed via `appearance.className`, not `:root` — and component styles are encapsulated | Put `.my-grid { --eg-accent: ...; }` in a global stylesheet |
| Grid flashes light theme before switching to dark | Theme is set after first paint (e.g. in `ngOnInit`) | Read the saved/OS theme synchronously before the first render, or default to `'auto'` |
| Empty state shows even though `data` has rows | You're looking at `filteredEmptyState`, not `emptyState` — a filter is hiding everything | Check `api.getFilterModel()`; this is the "no *matching* data" case, not "no data at all" |
| Custom `loadingComponent` never appears | You're using static `data`, not a `dataSource` | The loading overlay is driven by the async `dataSource` lifecycle — static data has nothing to wait for |

:::

---

Next: [10 · Exporting to CSV](/docs/export)
