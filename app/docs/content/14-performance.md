# 14 · Performance & Large Data

EliteGrid is designed to stay fast with very large datasets. This chapter explains how, and how to feed data from a server.

---

## Virtualization — how it renders a million rows

The grid only renders the rows that are actually visible in the scroll viewport (plus a small buffer above and below). Scrolling swaps which rows are drawn. This means the DOM stays tiny no matter how many rows you have, so 100, 100,000, or 1,000,000 rows all scroll smoothly.

You don't have to enable anything — virtualization is always on.

> **The terms behind this:**
>
> - **DOM** ("Document Object Model") is the browser's live, in-memory tree of the HTML elements currently on the page. Every visible element costs memory and time to lay out and paint. A table with a million `<div>` rows would mean a million DOM nodes — far too many, and the page would freeze.
> - **Viewport** is the visible window onto the data — the scrollable area you can actually see. Typically only a few dozen rows fit at once.
> - **Buffer** is a handful of extra rows rendered just *above and below* the viewport so that when you scroll, the next rows are already there instead of appearing as a blank flash.
>
> So instead of a million DOM nodes, the grid keeps roughly *(visible rows + buffer)* nodes — a few dozen — and reuses them as you scroll. That constant, tiny node count is what keeps it fast.

### Tuning the scroll buffer

The `scroll.bufferSize` controls how many extra rows are rendered just outside the viewport. Higher = less chance of a blank flash on fast scrolling, but slightly more DOM.

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `bufferSize` | `number` | `10` | Extra rows rendered above & below the viewport |

```ts
const grid = createGrid<Row>({
  modules: [AllModules],
  columns,
  data: millionRows,
  scroll: { bufferSize: 30 }, // smoother fast-scroll for heavy datasets
})
```

> The default of `10` is good for most apps. Raise it (e.g. 20–40) if you see blank rows flash during very fast scrolling. Lower it if your cells are heavy to render.

---

## Pagination vs. virtualization

You do **not** need pagination for performance — virtualization already handles huge datasets. Use pagination only if page-by-page navigation is the UX you want. See [Pagination](/docs/pagination).

---

## Server-side data with `dataSource`

So far we've assumed all your rows are already in the browser (the `data` array). That works wonderfully up to tens of thousands of rows. But some datasets are simply too big to download in one go — millions of records, or data that changes constantly on the server.

For those cases, provide a `dataSource` instead of `data`. Instead of you handing the grid an array, the grid calls your `getRows` function and shows what it returns.

When `getRows` runs depends on how the grid is set up:

| Setup | `getRows` is called |
| --- | --- |
| `dataSource` alone, or with pagination | Once on mount, and again on `api.refreshData()`. Changing page, sort or filter does **not** call it — the grid pages, sorts and filters the rows it already holds. |
| `dataSource` + `pagination: { enabled: true, server: true }` | For each page the user opens, and again from page 1 whenever the page size, sort, filter or search changes. See [Server-side pagination](/docs/pagination#server-side-pagination). |
| `dataSource` + `InfiniteScrollModule` | Once per block as the user scrolls near the end, and again from the first block whenever the sort, filter or search changes. See [Live & Streaming Data](/docs/live-data). |

So for a dataset too big to download at once, pick one of the last two: server-side pagination for page-by-page navigation, infinite scroll for one long list.

> **Who sorts and filters?** With `server: true` your server does, and the grid shows its rows exactly as they arrive. In the other setups the grid sorts and filters the rows it holds. With infinite scroll, honour `sortModel` and `filterModel` in `getRows` too, or the next block will not match the ones already loaded.

> **`async` and `Promise` (used below).** Fetching from a server takes time, so `getRows` is marked `async` and returns a `Promise` — a placeholder for "a value that will arrive later". The `await` keyword pauses inside the function until the network response comes back. The grid shows its loading overlay (see [Appearance & Theming](/docs/appearance#loading-state)) while it waits.

A data source is any object with a `getRows` method — no special class or import required:

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const serverData = {
  async getRows({ page, pageSize, sortModel, filterModel }) {
    const res = await fetch('/api/users?' + new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
      sort: JSON.stringify(sortModel),
      filter: JSON.stringify(filterModel),
    }))
    const json = await res.json()

    return {
      rows: json.rows,          // the rows for this request
      totalCount: json.total,   // total rows on the server
    }
  },
}

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  dataSource: serverData,   // ← use dataSource instead of data
})
```

The parameters your `getRows` receives:

| Field | Type | Meaning |
| --- | --- | --- |
| `page` | `number` | Which block to fetch |
| `pageSize` | `number` | Rows per block |
| `sortModel` | array | Current sort columns/directions |
| `filterModel` | object | Current filters |
| `search` | `string` | The global search text, `''` when there is none |

What you return:

| Field | Type | Meaning |
| --- | --- | --- |
| `rows` | `TData[]` | The rows for this request |
| `totalCount` | `number` | Total rows on the server. Server-side pagination counts its pages from it, and infinite scroll uses it to know when to stop |

To re-fetch (e.g. after an external change), call `api.refreshData()`.

---

## Performance tips checklist

::: react

- ✅ Create the grid **once** outside your component (the #1 mistake — see [Getting Started](/docs/getting-started)).
- ✅ Keep `formatter` functions cheap — they run for every visible cell on every scroll frame. Avoid heavy work or object allocation inside them.
- ✅ Set a unique `rowId` so the grid can track rows efficiently.
- ✅ For data too big to download at once, use a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks.
- ✅ Debounce `onScrollChange` if you do work in it — it fires very frequently.
- ✅ Selecting one row only re-renders that row, not the whole grid — so selection stays cheap even with huge datasets.

:::

::: vue

- ✅ Create the grid **once**, directly in `<script setup>` — not inside a `computed` or `watchEffect` that reruns (see [Getting Started](/docs/getting-started)).
- ✅ Keep `formatter` functions cheap — they run for every visible cell on every scroll frame. Avoid heavy work or object allocation inside them.
- ✅ Set a unique `rowId` so the grid can track rows efficiently.
- ✅ For data too big to download at once, use a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks.
- ✅ Debounce `onScrollChange` if you do work in it — it fires very frequently.
- ✅ Selecting one row only re-renders that row, not the whole grid — so selection stays cheap even with huge datasets.

:::

::: vanilla

- ✅ Call `createGrid()` **once** per page. Because there's no framework re-running your script, this is usually automatic — the one place to double check is a hand-rolled SPA that re-executes a "render this page" function on every route change; make sure that function doesn't call `createGrid()` again for a grid that's still mounted.
- ✅ Keep `formatter` functions cheap — they run for every visible cell on every scroll frame. Avoid heavy work or object allocation inside them.
- ✅ Set a unique `rowId` so the grid can track rows efficiently.
- ✅ For data too big to download at once, use a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks.
- ✅ Debounce `onScrollChange` if you do work in it — it fires very frequently.
- ✅ Selecting one row only re-renders that row, not the whole grid — so selection stays cheap even with huge datasets.
- ✅ Call `mount()`'s dispose function (with `{ destroyOnDispose: true }`) when a grid's container leaves the page — a leaked engine keeps its event bus and store subscriptions alive in memory. See [The Grid API](/docs/grid-api#cleaning-up).

:::

::: svelte

- ✅ Create the grid **once**, with `useCreateGrid()` in the component's `<script>` — not inside a `$derived` or `$effect` that reruns.
- ✅ Keep `formatter` functions cheap — they run for every visible cell on every scroll frame. Avoid heavy work or object allocation inside them.
- ✅ Set a unique `rowId` so the grid can track rows efficiently.
- ✅ For data too big to download at once, use a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks.
- ✅ Debounce `onScrollChange` if you do work in it — it fires very frequently.
- ✅ Selecting one row only re-renders that row, not the whole grid — so selection stays cheap even with huge datasets.

:::

::: angular

- ✅ Create the grid **once**, with `injectCreateGrid()` in a field initialiser — not inside a `computed()` or `effect()` that reruns.
- ✅ Keep `formatter` functions cheap — they run for every visible cell on every scroll frame. Avoid heavy work or object allocation inside them.
- ✅ Set a unique `rowId` so the grid can track rows efficiently.
- ✅ For data too big to download at once, use a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks.
- ✅ Debounce `onScrollChange` if you do work in it — it fires very frequently.
- ✅ Selecting one row only re-renders that row, not the whole grid — so selection stays cheap even with huge datasets.

:::

---

## Measuring instead of guessing

Before optimizing anything, confirm there's actually a problem and find where it is:

::: react

- **Browser DevTools → Performance tab.** Record a session while scrolling and interacting with the grid. Smooth scrolling shows up as a steady ~60 frames per second; janky scrolling shows long yellow ("scripting") bars between frames.
- **React DevTools → Profiler.** Record an interaction (a sort, a filter keystroke) and check which components re-rendered. If components far outside the grid re-render on every keystroke, look for state that's broader than it needs to be.
- **Suspect `formatter`/`cellClass`/`customFilter` first.** These run per-cell, per-row respectively, on every relevant render — they're the most common source of a slowdown that looks like "the grid is slow" but is actually "my function is slow." Comment one out temporarily to confirm before rewriting anything.

:::

::: vue

- **Browser DevTools → Performance tab.** Record a session while scrolling and interacting with the grid. Smooth scrolling shows up as a steady ~60 frames per second; janky scrolling shows long yellow ("scripting") bars between frames.
- **Vue DevTools → Component inspector / Performance tab.** Record an interaction (a sort, a filter keystroke) and check which components re-rendered. If components far outside the grid re-render on every keystroke, look for reactive state that's broader than it needs to be (e.g. a shared `reactive()` object more components depend on than necessary).
- **Suspect `formatter`/`cellClass`/`customFilter` first.** These run per-cell, per-row respectively, on every relevant render — they're the most common source of a slowdown that looks like "the grid is slow" but is actually "my function is slow." Comment one out temporarily to confirm before rewriting anything.

:::

::: vanilla

- **Browser DevTools → Performance tab.** Record a session while scrolling and interacting with the grid. Smooth scrolling shows up as a steady ~60 frames per second; janky scrolling shows long yellow ("scripting") bars between frames.
- **Browser DevTools → Memory tab.** If a page that repeatedly mounts/unmounts grids (a tab switcher, a modal) grows in memory over time, take two heap snapshots a few open/close cycles apart and diff them — a rising count of detached DOM nodes or listeners usually means a missing `dispose({ destroyOnDispose: true })` call (see [The Grid API](/docs/grid-api#cleaning-up)).
- **Suspect `formatter`/`cellClass`/`customFilter` first.** These run per-cell, per-row respectively, on every relevant render — they're the most common source of a slowdown that looks like "the grid is slow" but is actually "my function is slow." Comment one out temporarily to confirm before rewriting anything.

:::

::: svelte

- **Browser DevTools → Performance tab.** Record a session while scrolling and interacting with the grid. Smooth scrolling shows up as a steady ~60 frames per second; janky scrolling shows long yellow ("scripting") bars between frames.
- **Svelte DevTools / Performance tab.** Record an interaction (a sort, a filter keystroke). If parts of the page far outside the grid update on every keystroke, look for `$state` read in more places than it needs to be.
- **Suspect `formatter`/`cellClass`/`customFilter` first.** These run per-cell, per-row respectively, on every relevant render — they're the most common source of a slowdown that looks like "the grid is slow" but is actually "my function is slow." Comment one out temporarily to confirm before rewriting anything.

:::

::: angular

- **Browser DevTools → Performance tab.** Record a session while scrolling and interacting with the grid. Smooth scrolling shows up as a steady ~60 frames per second; janky scrolling shows long yellow ("scripting") bars between frames.
- **Angular DevTools → Profiler.** Record an interaction (a sort, a filter keystroke) and check how many change-detection cycles ran and which components they checked. Long cycles outside the grid usually mean default change detection where `OnPush` would do.
- **Suspect `formatter`/`cellClass`/`customFilter` first.** These run per-cell, per-row respectively, on every relevant render — they're the most common source of a slowdown that looks like "the grid is slow" but is actually "my function is slow." Comment one out temporarily to confirm before rewriting anything.

:::

---

## Common performance mistakes

::: react

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing in a filter box feels laggy | `debounceMs` too low, or a heavy `customFilter`/`formatter` | Raise `debounceMs` (see [Filtering](/docs/filtering)); keep formatters and custom filters cheap |
| Grid "freezes" briefly on first load with huge `data` | Loading the *entire* dataset into the browser at once | Switch to a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks as the user scrolls |
| Scrolling shows blank flashes | `scroll.bufferSize` too low for how fast users scroll | Raise `bufferSize` (see above) |
| App feels slow even when the grid is idle | Grid was re-created on every render (`createGrid` inside the component) | Move `createGrid()` to module scope — this is the single most common cause of *all* grid performance complaints |
| Selecting one row re-renders the whole page | Usually a symptom of the grid being rebuilt every render (see above), not a real selection issue | Same fix — once the engine is stable across renders, selection updates stay isolated to the affected row |

:::

::: vue

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing in a filter box feels laggy | `debounceMs` too low, or a heavy `customFilter`/`formatter` | Raise `debounceMs` (see [Filtering](/docs/filtering)); keep formatters and custom filters cheap |
| Grid "freezes" briefly on first load with huge `data` | Loading the *entire* dataset into the browser at once | Switch to a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks as the user scrolls |
| Scrolling shows blank flashes | `scroll.bufferSize` too low for how fast users scroll | Raise `bufferSize` (see above) |
| App feels slow even when the grid is idle | Grid was re-created repeatedly (`createGrid` called inside a `computed`/`watchEffect` that keeps re-running) | Call `createGrid()`/`useCreateGrid()` once, directly in `<script setup>` — this is the single most common cause of *all* grid performance complaints |
| Selecting one row re-renders the whole page | Usually a symptom of the grid being rebuilt repeatedly (see above), not a real selection issue | Same fix — once the engine is stable across renders, selection updates stay isolated to the affected row |

:::

::: vanilla

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing in a filter box feels laggy | `debounceMs` too low, or a heavy `customFilter`/`formatter` | Raise `debounceMs` (see [Filtering](/docs/filtering)); keep formatters and custom filters cheap |
| Grid "freezes" briefly on first load with huge `data` | Loading the *entire* dataset into the browser at once | Switch to a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks as the user scrolls |
| Scrolling shows blank flashes | `scroll.bufferSize` too low for how fast users scroll | Raise `bufferSize` (see above) |
| Memory grows every time a tab/modal with a grid is reopened | `mount()`'s dispose function was called without `{ destroyOnDispose: true }`, or wasn't called at all | Store the dispose function and call it with `destroyOnDispose: true` before mounting a fresh grid into the same spot |
| Selecting one row re-renders the whole page | Usually a symptom of the grid being rebuilt repeatedly (a stray extra `createGrid()` call), not a real selection issue | Confirm `createGrid()` is only called once for this grid's lifetime — once it's stable, selection updates stay isolated to the affected row |

:::

::: svelte

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing in a filter box feels laggy | `debounceMs` too low, or a heavy `customFilter`/`formatter` | Raise `debounceMs` (see [Filtering](/docs/filtering)); keep formatters and custom filters cheap |
| Grid "freezes" briefly on first load with huge `data` | Loading the *entire* dataset into the browser at once | Switch to a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks as the user scrolls |
| Scrolling shows blank flashes | `scroll.bufferSize` too low for how fast users scroll | Raise `bufferSize` (see above) |
| Memory grows every time a route/modal with a grid is reopened | The grid was built with plain `createGrid()` and never destroyed | Use `useCreateGrid()`, which destroys it with the component, or call `grid.kernel.destroy()` in `onDestroy` |

:::

::: angular

| Symptom | Cause | Fix |
| --- | --- | --- |
| Typing in a filter box feels laggy | `debounceMs` too low, or a heavy `customFilter`/`formatter` | Raise `debounceMs` (see [Filtering](/docs/filtering)); keep formatters and custom filters cheap |
| Grid "freezes" briefly on first load with huge `data` | Loading the *entire* dataset into the browser at once | Switch to a `dataSource` with `InfiniteScrollModule` so rows arrive in blocks as the user scrolls |
| Scrolling shows blank flashes | `scroll.bufferSize` too low for how fast users scroll | Raise `bufferSize` (see above) |
| Memory grows every time a route/dialog with a grid is reopened | The grid was built with plain `createGrid()` (e.g. in a service) and never destroyed | Use `injectCreateGrid()`, which destroys it with its injection context, or call `grid.kernel.destroy()` yourself |

:::

---

Next: [15 · Full Working Example](/docs/full-example)
