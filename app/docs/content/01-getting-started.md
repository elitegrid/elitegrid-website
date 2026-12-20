# 01 · Getting Started

This chapter gets a working grid on screen and explains the moving parts.

---

## What is a "data grid", and why use one?

A **data grid** (sometimes called a *data table*) is a component that shows a list of records — rows — in a table with columns, and adds interactive behaviour on top: clicking a header to **sort**, typing in a box to **filter**, flipping between **pages**, ticking **checkboxes** to select rows, double‑clicking a cell to **edit** it, and so on.

You *could* build all of that yourself with a plain HTML `<table>`, but you would quickly run into hard problems:

- **Performance** — a `<table>` with 50,000 `<tr>` elements freezes the browser.
- **Keyboard & screen‑reader support** — getting arrow‑key navigation and ARIA roles correct is a large amount of fiddly work.
- **State** — remembering which rows are selected, which cell is being edited, and what the current sort/filter is, then keeping the UI in sync.

::: react

EliteGrid solves all of these for you. You describe *what* your data looks like (columns + rows), and it handles the *how* (rendering, sorting, virtualization, accessibility).

:::

::: vue

EliteGrid solves all of these for you. You describe *what* your data looks like (columns + rows), and it handles the *how* (rendering, sorting, virtualization, accessibility).

:::

::: vanilla

EliteGrid solves all of these for you. You describe *what* your data looks like (columns + rows), and it handles the *how* (rendering, sorting, virtualization, accessibility) — without asking you to adopt React, Vue, or any other framework.

:::

::: svelte

EliteGrid solves all of these for you. You describe *what* your data looks like (columns + rows), and it handles the *how* (rendering, sorting, virtualization, accessibility).

:::

::: angular

EliteGrid solves all of these for you. You describe *what* your data looks like (columns + rows), and it handles the *how* (rendering, sorting, virtualization, accessibility).

:::

> **Jargon check — "virtualization":** Instead of creating a DOM element for every row, EliteGrid only renders the handful of rows currently visible in the viewport (plus a small buffer), and recycles them as you scroll. That is why it can show a million rows without slowing down. You will see this word again in [Performance & Large Data](/docs/performance).

---

## Step 1 — Install

::: react

EliteGrid ships as two packages. The React adapter pulls in the core engine for you, so you only install one thing:

:::

::: vue

EliteGrid ships as two packages. The Vue adapter pulls in the core engine for you, so you only install one thing:

:::

::: vanilla

EliteGrid's vanilla-JS adapter ships as a single package — like `@elitegrid/react` and `@elitegrid/vue`, it wraps the framework-agnostic engine internally, so you never install or import that engine (`@elitegrid/core`) directly:

:::

::: svelte

The Svelte adapter is a native Svelte 5 port and pulls in the core engine for you, so you only install one thing:

:::

::: angular

The Angular adapter is built from standalone components and pulls in the core engine for you, so you only install one thing:

:::

```bash
npm install @elitegrid/__FW__
# or
pnpm add @elitegrid/__FW__
# or
yarn add @elitegrid/__FW__
```

::: vanilla

> **No bundler?** `@elitegrid/vanilla` also ships a browser-ready build you can drop straight into a `<script type="module">` tag — no build step required. See the CDN example at the end of [Full Working Example](/docs/full-example).

:::

::: svelte

You need **Svelte 5.57 or later**: the package fails at runtime on older 5.x releases. It ships compiled JavaScript, so your build needs no extra Svelte preprocessing for it.

:::

::: angular

You need **Angular 18 or later**. zone.js is optional: the grid renders through signals, so a zoneless app needs nothing extra.

:::

---

## Step 2 — Import the stylesheet (once)

::: react

Somewhere near the root of your app (e.g. `main.tsx`), import the CSS **one time**. Without it the grid will render but look unstyled.

```ts
// main.tsx
import '@elitegrid/__FW__/styles.css'
```

:::

::: vue

Somewhere near the root of your app (e.g. `main.ts`), import the CSS **one time**. Without it the grid will render but look unstyled.

```ts
// main.ts
import '@elitegrid/__FW__/styles.css'
```

:::

::: vanilla

Somewhere near the top of your page, import the CSS **one time**. Without it the grid will render but look unstyled.

```ts
// main.ts
import '@elitegrid/__FW__/styles.css'
```

Without a bundler, link it instead:

```html
<link rel="stylesheet" href="/node_modules/@elitegrid/__FW__/src/style.css" />
```

:::

::: svelte

Somewhere near the root of your app (e.g. `src/main.ts` or your root `+layout.svelte`), import the CSS **one time**. Without it the grid will render but look unstyled.

```ts
// main.ts
import '@elitegrid/svelte/styles.css'
```

:::

::: angular

Add it to the `styles` array in `angular.json`, **one time**. Without it the grid will render but look unstyled.

```json
"styles": ["@elitegrid/angular/styles.css", "src/styles.css"]
```

Or import it from your global stylesheet:

```css
@import '@elitegrid/angular/styles.css';
```

:::

---

::: react

## Step 3 — Describe your data with a TypeScript type

EliteGrid is "TypeScript first". Tell it the shape of one row and it will type-check your column fields for you (typos in `field` become errors).

:::

::: vue

## Step 3 — Describe your data with a TypeScript type

EliteGrid is "TypeScript first". Tell it the shape of one row and it will type-check your column fields for you (typos in `field` become errors).

:::

::: vanilla

## Step 3 — Give the grid somewhere to live

Unlike the React/Vue adapters, there's no `<Grid>` tag to drop into markup — you point EliteGrid at a plain DOM element. **Give it a height**; the grid fills whatever space its container has.

```html
<div id="grid-container" style="height: 500px; border: 1px solid #e5e7eb"></div>
```

---

## Step 4 — Describe your data

EliteGrid is "TypeScript first" — if you're writing TypeScript, tell it the shape of one row and it will type-check your column fields for you (typos in `field` become errors). If you're writing plain JavaScript, skip the `interface` and everything below still works exactly the same.

:::

::: svelte

## Step 3 — Describe your data with a TypeScript type

EliteGrid is "TypeScript first". Tell it the shape of one row and it will type-check your column fields for you (typos in `field` become errors).

:::

::: angular

## Step 3 — Describe your data with a TypeScript type

EliteGrid is "TypeScript first". Tell it the shape of one row and it will type-check your column fields for you (typos in `field` become errors).

:::

```ts
interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]
```

> **Jargon check — "interface" and "type":** A TypeScript `interface` is just a description of the *shape* of an object: which properties it has and what type each one is. It produces **no** runtime code — it exists only to let the compiler catch mistakes while you type. `Product[]` means "an array of objects that each match the `Product` shape".

---

::: react

## Step 4 — Create the grid engine

Call `createGrid()` **outside** your component. Pass it two things to start: `columns` (how to display each field) and `data` (your rows).

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})
```

:::

::: vue

## Step 4 — Create the grid engine

Call `createGrid()` inside `<script setup>`. Pass it two things to start: `columns` (how to display each field) and `data` (your rows).

```vue
<script setup lang="ts">
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})
</script>
```

:::

::: vanilla

## Step 5 — Create the grid engine

Call `createGrid()`. Pass it two things to start: `columns` (how to display each field) and `data` (your rows).

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})
```

:::

::: svelte

## Step 4 — Create the grid engine

Call `useCreateGrid()` in your component's `<script>`. Pass it two things to start: `columns` (how to display each field) and `data` (your rows).

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules } from '@elitegrid/svelte'

  const grid = useCreateGrid<Product>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Product' },
      { field: 'price', header: 'Price' },
      { field: 'inStock', header: 'In Stock' },
    ],
    data: products,
  })
</script>
```

:::

::: angular

## Step 4 — Create the grid engine

Call `injectCreateGrid()` **as a field** of your component. Pass it two things to start: `columns` (how to display each field) and `data` (your rows).

```ts
import { injectCreateGrid, AllModules } from '@elitegrid/angular'

export class Products {
  readonly grid = injectCreateGrid<Product>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Product' },
      { field: 'price', header: 'Price' },
      { field: 'inStock', header: 'In Stock' },
    ],
    data: products,
  })
}
```

:::

- `field` must match a key on your data type (`'name'`, `'price'`…).
- `header` is the text shown in the column header.

::: react

> **Why `<Product>`?** The `<Product>` part is a **generic type argument** — it tells `createGrid` "the rows I'm giving you look like `Product`". With that information the editor can autocomplete `field` values and reject typos like `'naem'`. If you omit it the grid still works, but you lose that safety net.

> **What does "the engine" mean?** Think of EliteGrid as having two halves: a **brain** and a **face**. `createGrid()` returns the brain (also called the *engine* or *kernel*) — a plain JavaScript object that holds your data and knows how to sort, filter, paginate, and track selection. It has no appearance on its own. The `<Grid>` component you render next is the face — it reads from the brain and draws the table. Keeping them separate is what lets you control the grid from code (see the Grid API in [The Grid API](/docs/grid-api)).

:::

::: vue

> **Why `<Product>`?** The `<Product>` part is a **generic type argument** — it tells `createGrid` "the rows I'm giving you look like `Product`". With that information the editor can autocomplete `field` values and reject typos like `'naem'`. If you omit it the grid still works, but you lose that safety net.

> **What does "the engine" mean?** Think of EliteGrid as having two halves: a **brain** and a **face**. `createGrid()` returns the brain (also called the *engine* or *kernel*) — a plain JavaScript object that holds your data and knows how to sort, filter, paginate, and track selection. It has no appearance on its own. The `<Grid>` component you render next is the face — it reads from the brain and draws the table. Keeping them separate is what lets you control the grid from code (see the Grid API in [The Grid API](/docs/grid-api)).

:::

::: vanilla

> **Why `<Product>`?** The `<Product>` part is a **generic type argument** — it tells `createGrid` "the rows I'm giving you look like `Product`". With that information the editor can autocomplete `field` values and reject typos like `'naem'`. If you omit it the grid still works, but you lose that safety net. Plain JavaScript users can ignore this entirely.

> **What does "the engine" mean?** Think of EliteGrid as having two halves: a **brain** and a **face**. `createGrid()` returns the brain (also called the *engine* or *kernel*) — a plain JavaScript object that holds your data and knows how to sort, filter, paginate, and track selection. It has no appearance on its own. `mount()`, which you'll call next, is the face — it reads from the brain and draws the table. Keeping them separate is what lets you control the grid from code (see the Grid API in [The Grid API](/docs/grid-api)).

:::

::: svelte

> **Why `<Product>`?** The `<Product>` part is a **generic type argument** — it tells the grid "the rows I'm giving you look like `Product`". With that information the editor can autocomplete `field` values and reject typos like `'naem'`. If you omit it the grid still works, but you lose that safety net.

> **What does "the engine" mean?** Think of EliteGrid as having two halves: a **brain** and a **face**. The function you just called returns the brain (also called the *engine* or *kernel*) — a plain JavaScript object that holds your data and knows how to sort, filter, paginate, and track selection. It has no appearance on its own. The `<Grid>` component you render next is the face — it reads from the brain and draws the table. Keeping them separate is what lets you control the grid from code (see the Grid API in [The Grid API](/docs/grid-api)).

:::

::: angular

> **Why `<Product>`?** The `<Product>` part is a **generic type argument** — it tells the grid "the rows I'm giving you look like `Product`". With that information the editor can autocomplete `field` values and reject typos like `'naem'`. If you omit it the grid still works, but you lose that safety net.

> **What does "the engine" mean?** Think of EliteGrid as having two halves: a **brain** and a **face**. The function you just called returns the brain (also called the *engine* or *kernel*) — a plain JavaScript object that holds your data and knows how to sort, filter, paginate, and track selection. It has no appearance on its own. The `<eg-grid>` component you render next is the face — it reads from the brain and draws the table. Keeping them separate is what lets you control the grid from code (see the Grid API in [The Grid API](/docs/grid-api)).

:::

---

::: react

## Step 5 — Render the `<Grid>`

Drop the `<Grid>` component anywhere in your JSX and pass it the engine. **Give its parent a height** — the grid fills the space it's given.

```ts
import { Grid } from '@elitegrid/__FW__'

export default function App() {
  return (
    <div style={{ height: 500, border: '1px solid #e5e7eb' }}>
      <Grid grid={grid} />
    </div>
  )
}
```

:::

::: vue

## Step 5 — Render the `<Grid>`

Drop the `<Grid>` component anywhere in your template and bind it to the engine with `:grid`. **Give its parent a height** — the grid fills the space it's given.

```vue
<script setup lang="ts">
import { Grid } from '@elitegrid/__FW__'
</script>

<template>
  <div style="height: 500px; border: 1px solid #e5e7eb">
    <Grid :grid="grid" />
  </div>
</template>
```

:::

::: vanilla

## Step 6 — Mount it into the DOM

`mount()` takes the engine and a container element, and draws the grid inside it.

```ts
import { mount } from '@elitegrid/__FW__'

const container = document.getElementById('grid-container')
mount(grid, container)
```

`mount()` throws if the container is `null` — so if you're running this before the DOM has finished loading, wrap it in a `DOMContentLoaded` listener (or place the `<script type="module">` tag after the container in your HTML, which defers execution the same way).

:::

::: svelte

## Step 5 — Render the `<Grid>`

Put the `<Grid>` component in your markup and pass it the engine. **Give its parent a height** — the grid fills the space it's given.

```svelte
<script lang="ts">
  import { Grid } from '@elitegrid/svelte'
</script>

<div style="height: 500px; border: 1px solid #e5e7eb">
  <Grid {grid} />
</div>
```

:::

::: angular

## Step 5 — Render `<eg-grid>`

Add `Grid` to your component's `imports` and bind the engine with `[grid]`. **Give its parent a height** — the grid fills the space it's given.

```ts
import { Component } from '@angular/core'
import { Grid } from '@elitegrid/angular'

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 500px; border: 1px solid #e5e7eb">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Products {
  // readonly grid = injectCreateGrid(...) from Step 4
}
```

:::

---

## The complete first example

::: react

```ts
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})

export default function App() {
  return (
    <div style={{ height: 500 }}>
      <Grid grid={grid} />
    </div>
  )
}
```

[[LIVE_DEMO:react:0]]

:::

::: vue

```vue
<script setup lang="ts">
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})
</script>

<template>
  <div style="height: 500px">
    <Grid :grid="grid" />
  </div>
</template>
```

:::

::: vanilla

```ts
import { createGrid, AllModules, mount } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})

const container = document.getElementById('grid-container')
mount(grid, container)
```

[[LIVE_DEMO:vanilla:0]]

```html
<div id="grid-container" style="height: 500px"></div>
```

:::

::: svelte

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid } from '@elitegrid/svelte'
  import '@elitegrid/svelte/styles.css'

  interface Product {
    id: number
    name: string
    price: number
    inStock: boolean
  }

  const products: Product[] = [
    { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
    { id: 2, name: 'Mouse', price: 19.99, inStock: false },
    { id: 3, name: 'Monitor', price: 199.0, inStock: true },
  ]

  const grid = useCreateGrid<Product>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Product' },
      { field: 'price', header: 'Price' },
      { field: 'inStock', header: 'In Stock' },
    ],
    data: products,
  })
</script>

<div style="height: 500px">
  <Grid {grid} />
</div>
```

:::

::: angular

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 500px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Products {
  readonly grid = injectCreateGrid<Product>({
    modules: [AllModules],
  columns: [
      { field: 'name', header: 'Product' },
      { field: 'price', header: 'Price' },
      { field: 'inStock', header: 'In Stock' },
    ],
    data: products,
  })
}
```

(With the stylesheet added in `angular.json`, as in Step 2.)

:::

Run it and you already have: click-to-sort headers, a filter funnel on each column, resizable columns, and keyboard arrow-key navigation. 🎉

::: vue

### Try it live

The same example, runnable right here in the page. Browser sandboxes can't compile a `.vue` single-file component on the fly, so this version is written as a plain `defineComponent` + `h()` render function instead of `<script setup>`/`<template>` — still real Composition API Vue, just render-function-shaped rather than SFC-shaped. Everything about the grid itself (`createGrid`, `<Grid>`, the config) is identical.

```ts
import { defineComponent, h } from 'vue'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'

interface Product {
  id: number
  name: string
  price: number
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 49.99, inStock: true },
  { id: 2, name: 'Mouse', price: 19.99, inStock: false },
  { id: 3, name: 'Monitor', price: 199.0, inStock: true },
]

const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [
    { field: 'name', header: 'Product' },
    { field: 'price', header: 'Price' },
    { field: 'inStock', header: 'In Stock' },
  ],
  data: products,
})

export default defineComponent({
  setup() {
    return () => h('div', { style: 'height:100%' }, [h(Grid, { grid })])
  },
})
```

[[LIVE_DEMO:vue:0]]

:::


---

::: react

## Why must `createGrid()` live outside the component?

This trips up almost every newcomer, so it is worth understanding *why*.

React re-runs your component function **every time it re-renders** — which can be many times per second. If `createGrid()` is called inside the component, a brand new engine is built on every render, throwing away the previous one along with everything it remembered (the current page, which rows were selected, the cell you were editing). The symptom is a grid that "resets" or flickers constantly.

By declaring `const grid = createGrid(...)` at module scope (outside any component), the engine is created exactly **once** when the file is first imported, and the same instance is reused for the life of the page.

```ts
// ✅ Module scope — built once
const grid = createGrid<Product>({ columns, data, modules: [AllModules] })

export default function App() {
  return <Grid grid={grid} />   // re-renders reuse the same engine
}
```

> If you genuinely need to build the grid *inside* a component (for example the data only exists after a fetch), wrap it so it is created once — React's `useMemo`, or EliteGrid's own helper covered later. The rule is simply: **create the engine once, not on every render.**

:::

::: vue

## Why is this safe in `<script setup>`, unlike some other frameworks?

This trips up developers coming from frameworks where a component function re-runs on every render, so it's worth understanding *why* Vue is different.

A Vue `<script setup>` block runs **once** — when the component instance is created — not on every reactive update. Vue re-runs your **template** (or the render function it compiles to) when reactive state changes, but the plain `const grid = createGrid(...)` line at the top of your script only ever executes a single time for that component instance. There is no equivalent of "the engine gets rebuilt every render" to worry about here.

```vue
<script setup lang="ts">
// ✅ Runs once per component instance — no special handling needed
const grid = createGrid<Product>({ columns, data, modules: [AllModules] })
</script>

<template>
  <Grid :grid="grid" /> <!-- template re-renders reuse the same engine -->
</template>
```

> **When you *do* need to think about lifetime:** if the component holding the grid is itself created and destroyed repeatedly — a routed page, a modal, a tab that unmounts — the engine you built in `<script setup>` is destroyed along with the component instance, but nothing tears down its internal listeners automatically unless you ask it to. Use `useCreateGrid()` instead of `createGrid()` in that situation; it's identical, except it calls `grid.kernel.destroy()` for you in `onBeforeUnmount`:
>
> ```ts
> import { useCreateGrid } from '@elitegrid/vue'
>
> const grid = useCreateGrid<Product>({ columns, data }) // cleaned up automatically
> ```
>
> The rule of thumb: reach for `useCreateGrid()` by default inside components that come and go; use `createGrid()` at module scope only for a single grid meant to persist for the whole app's lifetime.

:::

::: vanilla

## Where should `createGrid()` and `mount()` live?

This is the question React/Vue developers spend a whole section worrying about ("don't call it inside the component!"). In vanilla JS the answer is refreshingly simple: **there is no re-render cycle**, so there's no way to accidentally rebuild the engine on every frame. Your script runs once, top to bottom.

The one thing worth being deliberate about is *scope*: declare `grid` (and the `dispose` function `mount()` returns — see below) somewhere you can still reach later, if you plan to call the Grid API or clean up:

```ts
// ✅ Module-level — reachable from anywhere else in this file
const grid = createGrid<Product>({ columns, data, modules: [AllModules] })
const dispose = mount(grid, document.getElementById('grid-container'))

// Later, elsewhere in the same module:
window.addEventListener('beforeunload', () => dispose())
```

If you're building a page that swaps grids in and out of the same container (a tab switcher, a modal that re-opens), see [Cleaning up](/docs/grid-api#cleaning-up) in The Grid API — that's the vanilla equivalent of the "don't leak the old engine" problem framework apps solve with `useCreateGrid`/`onBeforeUnmount`.

:::

::: svelte

## `useCreateGrid` or `createGrid`?

A Svelte component's `<script>` runs **once**, when the component is created — not on every update. Svelte re-runs only the markup and the `$derived` values that read changed state. So calling `useCreateGrid()` at the top level of `<script>` builds the engine exactly once per component instance.

Both functions take exactly the same options:

- **`useCreateGrid(...)`** — call it at the top level of a component's `<script>`. It destroys the grid when the component is destroyed. Use this one by default. Despite the name it is a plain function, not a `use:` action.
- **`createGrid(...)`** — for a grid that must outlive one component (for example, a grid held in a module shared between routes). You own its lifecycle: call `grid.kernel.destroy()` when you are done with it.

Never create the grid inside a `$derived` or `$effect`: those re-run, and each run would build a new engine and lose the page, selection and edit state.

**Options are not reactive.** Reassigning `data` after the grid is created does nothing. Call `api.setData(rows)` instead (see [The Grid API](/docs/grid-api)).

:::

::: angular

## `injectCreateGrid` or `createGrid`?

A component class is constructed **once**, so a field initialiser runs once per component instance — that is where the engine belongs.

Both functions take exactly the same options:

- **`injectCreateGrid(...)`** — call it in an injection context: a field initialiser or the constructor of a component or service. The grid is destroyed with that context. Use this one by default.
- **`createGrid(...)`** — for a grid that must outlive one component (shared between routes, held in a root service). You own its lifecycle: call `grid.kernel.destroy()` when you are done with it.

`injectCreateGrid` throws outside an injection context — in `ngOnInit` or an event handler. If the options only exist later (after a fetch), create the grid as a field anyway and call `api.setData(rows)` once the data arrives.

**Options are not reactive.** Changing `data` after the grid is created does nothing. Call `api.setData(rows)` instead (see [The Grid API](/docs/grid-api)).

:::

---

## What is `rowId`? (important)

The grid needs a **unique ID** for every row so it can track selection, edits, and re-renders. By default it looks for a field literally called `id`.

If your unique field is named something else, tell the grid:

```ts
const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [...],
  data: products,
  rowId: 'sku',          // a different field name
})
```

You can also pass a function if the ID is computed:

```ts
const grid = createGrid<Product>({
  modules: [AllModules],
  columns: [...],
  data: products,
  rowId: (row) => `${row.category}-${row.name}`,
})
```

> **Rule of thumb:** If your data has an `id` field, you can skip this. If not, always set `rowId` — otherwise selection and editing won't behave correctly.

---

## Common mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| Grid is invisible / 0 height | Parent has no height | Wrap in a `div` with a height |
| Grid looks unstyled | CSS not imported | `import '@elitegrid/react/styles.css'` |
| Grid resets on every keystroke / re-render | `createGrid()` called inside the component | Move it outside the component |
| Selection/edit acts on the wrong row | Missing/duplicate row IDs | Set `rowId` to a unique field |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| Grid is invisible / 0 height | Parent has no height | Wrap in a `div` with a height |
| Grid looks unstyled | CSS not imported | `import '@elitegrid/vue/styles.css'` |
| Grid resets or loses state unexpectedly | `createGrid()` was called inside a `computed`/`watchEffect` that re-runs, building a new engine each time | Call `createGrid()`/`useCreateGrid()` once, directly in `<script setup>`, not inside reactive code that re-executes |
| Selection/edit acts on the wrong row | Missing/duplicate row IDs | Set `rowId` to a unique field |
| "Grid components must be used inside `<Grid>`" error | A composable like `useGridContext()` was called outside the `<Grid>` component's tree | Only use grid composables in components rendered as children of `<Grid :grid="grid">` |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| Grid is invisible / 0 height | Parent has no height | Give the container a height, e.g. `style="height: 500px"` |
| Grid looks unstyled | CSS not imported | `import '@elitegrid/vanilla/styles.css'` |
| `mount() requires a non-null container element` error | Script ran before the container existed in the DOM | Move the `<script type="module">` tag after the container, or wrap the call in a `DOMContentLoaded` listener |
| Selection/edit acts on the wrong row | Missing/duplicate row IDs | Set `rowId` to a unique field |
| Old grid's rows/listeners linger after swapping containers | `dispose()` from a previous `mount()` was never called | Call the dispose function `mount()` returned before mounting a new grid into the same spot — see [The Grid API](/docs/grid-api#cleaning-up) |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| Grid is invisible / 0 height | Parent has no height | Wrap in a `div` with a height |
| Grid looks unstyled | CSS not imported | `import '@elitegrid/svelte/styles.css'` |
| Nothing sorts, filters or edits | No `modules` | Pass `modules: [AllModules]` or the modules you need |
| Changing `data` does nothing | Options are not reactive | Call `api.setData(rows)` |
| Error on load after an update | Svelte older than 5.57 | Update Svelte |
| Selection/edit acts on the wrong row | Missing/duplicate row IDs | Set `rowId` to a unique field |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| Grid is invisible / 0 height | Parent has no height | Wrap in a `div` with a height |
| Grid looks unstyled | CSS not added | Add `@elitegrid/angular/styles.css` to `styles` in `angular.json` |
| Nothing sorts, filters or edits | No `modules` | Pass `modules: [AllModules]` or the modules you need |
| Changing `data` does nothing | Options are not reactive | Call `api.setData(rows)` |
| `NG0203` / "inject() must be called from an injection context" | `injectCreateGrid` called in `ngOnInit` or a handler | Create the grid in a field initialiser or the constructor |
| Selection/edit acts on the wrong row | Missing/duplicate row IDs | Set `rowId` to a unique field |

:::

---

Next: [Modules](/docs/modules)
