# 16 · Glossary

A plain-English dictionary of every term used in this manual. Skim it once, then come back whenever a word in another chapter is unfamiliar. Terms are grouped: **EliteGrid concepts** first, then **general web/JavaScript terms**, then terms specific to the framework you picked above.

---

## EliteGrid concepts

::: react

**Adapter** The framework-specific package you install (`@elitegrid/react`). It wraps the shared **core engine** so the grid feels native to React. There is a matching Vue adapter with the same features.

**Core engine / kernel** The framework-agnostic "brain" that actually holds your data and runs sorting, filtering, pagination, selection, and editing. `createGrid()` builds one. The adapter draws it on screen. Also called the **engine** or **kernel**.

**`createGrid(options)`** The function that builds the engine from your `columns`, `data`, and feature options. Call it **once**, at module scope (outside the component), so it isn't rebuilt on every render. (See [Getting Started](/docs/getting-started).)

**`<Grid>`** The single React component you render. It takes the engine via `grid={grid}` and draws the header, rows, scrollbars, and pagination bar. It fills its parent, so the parent needs a height.

**Grid API** The "remote control" object full of methods (`api.setPage()`, `api.exportCSV()`, …) for driving the grid from your own code. You receive it from the `onReady` event. (See [The Grid API](/docs/grid-api).)

:::

::: vue

**Adapter** The framework-specific package you install (`@elitegrid/vue`). It wraps the shared **core engine** so the grid feels native to Vue. There is a matching React adapter with the same features.

**Core engine / kernel** The framework-agnostic "brain" that actually holds your data and runs sorting, filtering, pagination, selection, and editing. `createGrid()` builds one. The adapter draws it on screen. Also called the **engine** or **kernel**.

**`createGrid(options)`** The function that builds the engine from your `columns`, `data`, and feature options. Safe to call directly in `<script setup>` — it only runs once per component instance. (See [Getting Started](/docs/getting-started).)

**`useCreateGrid(options)`** The same as `createGrid()`, but it also destroys the engine automatically when the component unmounts — the recommended default for grids inside components that come and go (routes, modals, tabs).

**`<Grid>`** The single Vue component you render, bound to the engine via `:grid="grid"`. It draws the header, rows, scrollbars, and pagination bar. It fills its parent, so the parent needs a height.

**Grid API** The "remote control" object full of methods (`api.setPage()`, `api.exportCSV()`, …) for driving the grid from your own code. You receive it from the `onReady` event. (See [The Grid API](/docs/grid-api).)

:::

::: vanilla

**Core (`@elitegrid/core`)** The framework-agnostic engine every adapter — `@elitegrid/react`, `@elitegrid/vue`, and `@elitegrid/vanilla` — wraps internally. It has no dependency on React, Vue, or any framework and talks directly to the DOM, but you never install or import it yourself; even this manual documents `@elitegrid/vanilla`, not core directly (see **Adapter**, next).

**Adapter** A package that wraps the framework-agnostic core engine and exposes it in the shape natural to a given environment: `@elitegrid/react` adds a `<Grid>` component and hooks, `@elitegrid/vue` adds a `<Grid>` component and composables, and **`@elitegrid/vanilla`** — the one this manual documents — adds `createGrid()`/`mount()` for plain DOM usage. Every environment gets one; "no framework" doesn't mean "no adapter."

**Core engine / kernel** The "brain" that holds your data and runs sorting, filtering, pagination, selection, and editing. `createGrid()` builds one. `mount()` draws it on screen. Also called the **engine** or **kernel**, and reachable at `grid.kernel`.

**`createGrid(options)`** The function that builds the engine from your `columns`, `data`, and feature options. Returns a plain `GridInstance` object — call it once, wherever your script starts. (See [Getting Started](/docs/getting-started).)

**`mount(grid, container)`** The function that draws the engine into a DOM element — the header, rows, scrollbars, and pagination bar. It fills its container, so the container needs a height. Returns a **dispose function**. (See [Getting Started](/docs/getting-started).)

**Dispose function** The function `mount()` returns. Calling it removes the grid's DOM and view listeners; pass `{ destroyOnDispose: true }` to `mount()` if you also want it to tear down the engine itself. (See [The Grid API](/docs/grid-api#cleaning-up).)

**`buildGridAPI(grid)`** Builds a [Grid API](/docs/grid-api) object directly from a `GridInstance`, synchronously, any time — the alternative to waiting for `onReady`. (See [The Grid API](/docs/grid-api).)

**Grid API** The "remote control" object full of methods (`api.setPage()`, `api.exportCSV()`, …) for driving the grid from your own code. Get it via `buildGridAPI(grid)` or the `onReady` event. (See [The Grid API](/docs/grid-api).)

**Event bus (`grid.kernel.eventBus`)** The engine's internal publish/subscribe system. `.on(event, handler)` subscribes and returns an `unsubscribe` function; `GridEvent` is the enum of event names it emits. The `events` object passed to `createGrid()` is a friendlier layer on top of a subset of these. (See [Events](/docs/events#going-lower-level-the-event-bus).)

**Data store (`grid.kernel.store`)** The engine's state container, split into **namespaces** (`selection`, `paginated`, `sorted`, …). `.read(namespace)` gives a one-off snapshot; `.subscribe(namespace, callback)` calls you back on every change and returns an `unsubscribe` function. The vanilla way to keep your own UI in sync with grid state. (See [The Grid API](/docs/grid-api#the-data-store-advanced).)

:::

::: svelte

**Adapter** The framework-specific package you install (`@elitegrid/svelte`). It wraps the shared **core engine** so the grid feels native to Svelte 5. React, Vue, Angular and vanilla adapters share the same options.

**Core engine / kernel** The framework-agnostic "brain" that actually holds your data and runs sorting, filtering, pagination, selection, and editing. `createGrid()` builds one. The adapter draws it on screen. Also called the **engine** or **kernel**.

**`useCreateGrid(options)`** Builds the engine from your `columns`, `data`, and feature options, and destroys it when the component is destroyed. Call it during component initialisation. (See [Getting Started](/docs/getting-started).)

**`createGrid(options)`** The same, without the automatic teardown — for a grid that must outlive one component. Destroy it yourself with `grid.kernel.destroy()`.

**`<Grid>`** The single Svelte component you render, as `<Grid {grid} />`. It draws the header, rows, scrollbars, and pagination bar. It fills its parent, so the parent needs a height.

**Grid API** The "remote control" object full of methods (`api.setPage()`, `api.exportCSV()`, …) for driving the grid from your own code. You receive it from the `onReady` event. (See [The Grid API](/docs/grid-api).)

:::

::: angular

**Adapter** The framework-specific package you install (`@elitegrid/angular`). It wraps the shared **core engine** so the grid feels native to Angular: standalone components, `OnPush`, and signals. React, Vue, Svelte and vanilla adapters share the same options.

**Core engine / kernel** The framework-agnostic "brain" that actually holds your data and runs sorting, filtering, pagination, selection, and editing. `createGrid()` builds one. The adapter draws it on screen. Also called the **engine** or **kernel**.

**`injectCreateGrid(options)`** Builds the engine from your `columns`, `data`, and feature options, and destroys it with the injection context that created it. Call it in a field initialiser or the constructor. (See [Getting Started](/docs/getting-started).)

**`createGrid(options)`** The same, without the automatic teardown — for a grid that lives in a service or must outlive one component. Destroy it yourself with `grid.kernel.destroy()`.

**`<eg-grid>`** The single Angular component you render, as `<eg-grid [grid]="grid" />`. Import `Grid` into your standalone component to use it. It draws the header, rows, scrollbars, and pagination bar. It fills its parent, so the parent needs a height.

**Grid API** The "remote control" object full of methods (`api.setPage()`, `api.exportCSV()`, …) for driving the grid from your own code. You receive it from the `onReady` event. (See [The Grid API](/docs/grid-api).)

:::

**Column definition (`ColumnDef`)** One object in the `columns` array describing a single column. Uses **grouped config**: related settings live under `size`, `display`, `sort`, `filter`, `edit`, and `value`. (See [Columns](/docs/columns).)

**Grouped config** EliteGrid's style of nesting a column's many settings into named groups so autocomplete stays tidy. `size: { width: 80 }` rather than a flat `width: 80`.

**`field`** The property name a column reads from each row (`row.salary`). It doubles as the column's **unique ID** in API calls. Every column needs a distinct `field`.

**`rowId`** Tells the grid which field uniquely identifies a row (defaults to `id`). Used to track selection, edits, and re-renders. Can be a field name or a function. (See [Getting Started](/docs/getting-started#what-is-rowid-important).)

**Pinning (freezing)** Sticking a column to the left or right edge so it stays put while the rest scroll sideways — like "freeze panes" in a spreadsheet.

**`flex`** A column width that grows/shrinks to share leftover space, weighted against other flex columns (`flex: 2` gets twice the share of `flex: 1`). The counterpart to a fixed pixel `width`.

**Comparator** A function `(a, b) => number` that decides the order of two values when sorting: negative if `a` comes first, positive if `b` does, `0` if equal. Used for custom sort orders. (See [Sorting](/docs/sorting).)

**Sort model** An array of `{ columnId, direction }` describing the current sort. The array order is the priority (primary sort first, then tie-breakers).

**Operator** The *kind* of comparison a filter performs: *contains*, *equals*, *greater than*, *between*, etc. Different data types offer different operators.

**Filter model** An object keyed by column `field` describing the active filters, each `{ type, operator, value }`. (See [Filtering](/docs/filtering).)

**Popover** The small floating panel anchored to the funnel icon that holds a column's filter controls.

**Debounce** Waiting until the user stops typing before reacting, so the grid filters once instead of on every keystroke. Controlled by `filtering.debounceMs`.

**Page / page size** A *page* is one screenful of rows; *page size* is how many rows per page. Pagination splits the data into pages with navigation controls. (See [Pagination](/docs/pagination).)

**Selection** The grid's private list of which row IDs are currently ticked. Reading it lets you act on chosen rows (delete, export, etc.). Modes: `none`, `single`, `multiple`. (See [Row Selection](/docs/selection).)

**Inline editing** Changing a cell's value in place — the cell becomes an input — rather than in a separate form. Has a **start → commit → cancel** lifecycle. (See [Inline Editing](/docs/editing).)

**Parser** An editor function that converts the raw string from an `<input>` into your data's real type (e.g. `"42"` → `42`). Without it, number fields can end up as strings.

**Validator** An editor function that checks a typed value before saving. Return an **error string** to reject, or **`null`** to accept. May be async (return a `Promise`).

**Formatter** A `display` function that turns the underlying *value* into the *display* text (`49.99` → `"$49.99"`). Affects only what's shown — sorting/filtering still use the real value.

**`exportFormatter`** A separate formatter used only for CSV export, for when the on-screen format is bad for spreadsheets (`$50,000` → `50000`).

**Getter / setter (`value` group)** A `getter` reads a value out of a row (for nested or computed columns); a `setter` writes one back (for editing nested data). (See [Formatting Cell Values](/docs/formatting-values).)

**Pipeline** The internal sequence your rows pass through: *raw → filter → sort → paginate → displayed*. `getData()` reads the start; `getDisplayedRows()` reads the end.

**Virtualization** Rendering only the rows visible in the viewport (plus a buffer) and recycling them as you scroll, so even a million rows stay fast. Always on. (See [Performance & Large Data](/docs/performance).)

**Viewport** The visible, scrollable window onto the data — usually a few dozen rows.

**Buffer (`scroll.bufferSize`)** Extra rows rendered just outside the viewport so scrolling doesn't flash blank.

**`dataSource`** An object with a `getRows` method used instead of `data` when rows are too large to load at once. `getRows` runs on mount and on `refreshData()`; with `pagination.server` it also runs once per page, and with `InfiniteScrollModule` once per block as the user scrolls. (See [Performance & Large Data](/docs/performance#server-side-data-with-datasource).)

**Announcement** A short spoken message pushed to a screen reader when something changes ("Sorted by name, ascending"). Configurable and translatable. (See [Accessibility](/docs/accessibility).)

**Empty state / loading state / error state** Full-grid **overlays** shown when there are no rows, while data is loading, or when a data source fails. (See [Appearance & Theming](/docs/appearance).)

::: vanilla

**`VanillaNode`** The type used for anything you hand the grid to render as an icon or overlay content: an `HTMLElement`, a plain `string`, or `null`/`undefined`. No render function or virtual DOM involved — build a real element and pass it in.

**`VanillaRenderer`** The type used for custom empty/loading/error UI (`emptyStateComponent`, `loadingComponent`, `errorComponent`): a plain function `(container, ...args) => void` that paints directly into the container element the grid gives it.

:::


---

## General web & JavaScript terms

**TypeScript `interface` / `type`** A description of an object's shape (its properties and their types). Exists only to help the compiler catch mistakes; produces no runtime code.

**Generic type argument (`<Product>`)** Extra type information you pass to a function, e.g. `createGrid<Product>(...)`, so it knows the shape of your data and can autocomplete and type-check.

**Autocomplete / IntelliSense** The dropdown of suggestions your editor shows as you type, powered by TypeScript types.

**Callback / event handler** A function you give to something else so it can call you *back* at the right moment (e.g. `onRowClick`). You define what happens; the grid decides when.

**Signature** The shape of a function's inputs and output, written as an arrow type, e.g. `(row, event) => void`. `void` means "returns nothing useful".

**Async / `Promise` / `await`** "Async" means a result arrives later, not immediately (e.g. a network request). A `Promise` is the placeholder for that future value; `await` pauses until it arrives.

::: react

**Closure** The bundle of surrounding variables a function "remembers" from when it was created. A **stale** closure is one still holding old values after those variables changed.

:::

::: vue

**Closure** The bundle of surrounding variables a function "remembers" from when it was created.

:::

::: vanilla

**Closure** The bundle of surrounding variables a function "remembers" from when it was created. In vanilla JS, since a script only ever runs once, a closure over a `let` variable always sees the current value — there's no framework re-creating the function with a stale copy.

:::

::: svelte

**Closure** The bundle of surrounding variables a function "remembers" from when it was created. A closure over a Svelte `$state` variable always reads the current value, so grid event handlers never go stale.

:::

::: angular

**Closure** The bundle of surrounding variables a function "remembers" from when it was created. An arrow-function handler that reads `this.someField` or a signal always reads the current value, so grid event handlers never go stale.

:::

**Immutability ("copy, don't mutate")** Producing a *new* object with changes applied (often via the `...` spread) instead of modifying the existing one. Helps the grid detect changes reliably.

**DOM (Document Object Model)** The browser's live tree of the HTML elements on the page. Each element costs memory and layout time, which is why virtualization keeps the count tiny.

**CSS class** A name attached to an element so a matching stylesheet rule styles it. `cellClass` attaches one to cells.

**CSS custom property ("CSS variable")** A reusable named value in CSS, starting with `--` (e.g. `--eg-accent`). EliteGrid themes itself with these, all prefixed `--eg-`. Override them to re-skin the grid.

**`localStorage`** A small browser store for strings that survives page reloads. Used to remember things like saved column layouts (`JSON.stringify` to save, `JSON.parse` to read).

**Serializable** Able to be turned into a string (via `JSON.stringify`) and back, so it can be stored or sent over the network. The column-state object is serializable.

**CSV (Comma-Separated Values)** A plain-text table format — one line per row, cells separated by commas — that every spreadsheet program opens. (See [Exporting to CSV](/docs/export).)

**Delimiter** The character placed between cells in a CSV (a comma by default; sometimes `;` or a tab `\t`).

**`Set`** A JavaScript collection of unique values. `getSelectedIds()` returns one; spread it into an array (`[...set]`) to use array methods like `.map`.

**ascending / descending** Sort directions. *Ascending* (`asc`) goes small→large (A→Z, 0→9); *descending* (`desc`) is the reverse.

**Locale** The user's language/region setting. `toLocaleString()` formats numbers and dates to match it.

---

## Accessibility terms

**a11y** Shorthand for *accessibility* ("a" + 11 letters + "y").

**i18n** Shorthand for *internationalization* ("i" + 18 letters + "n") — supporting multiple languages and regions.

**Screen reader** Software (VoiceOver, NVDA, JAWS) that reads the interface aloud for blind and low-vision users.

**ARIA** HTML attributes (like `role="grid"`, `aria-label`) that tell assistive technology what an element is and how it behaves.

**Assistive technology (AT)** Umbrella term for screen readers and similar tools.

**`prefers-reduced-motion`** A browser setting indicating the user wants less animation. EliteGrid honours it automatically.

---

::: react

## React-specific terms

**Component** A function that returns JSX describing UI. React re-runs it on every render — which is why `createGrid()` must live *outside* it.

**Render** One execution of a component to produce its UI. Can happen many times per second; state changes trigger re-renders.

**JSX** The HTML-like syntax inside React components (`<Grid grid={grid} />`).

**Hook** A function whose name starts with `use…` that taps into React features. EliteGrid's state hooks (`usePaginationState`, …) let you read live grid state.

**`useState` / `useEffect`** Core React hooks. `useState` stores component state; `useEffect` runs code after render (used here to capture the API and to call `updateEvents`).

**`useMemo`** A hook that remembers a computed value across renders — one way to create a grid *inside* a component without rebuilding it every render.

**`updateEvents`** A grid method that re-registers event handlers, used to fix **stale closures** so handlers always see current React state. (See [Events](/docs/events).)

**`updateAppearance`** A grid method that changes `appearance` options (theme, density, row height, …) after the grid has already been created — handy for syncing the grid to an app-wide theme toggle. (See [Appearance & Theming](/docs/appearance#following-the-sites-own-theme-toggle).)

**Reactive** A value that automatically re-renders your component when it changes (as opposed to a one-off snapshot from an API `get…` method).

:::

::: vue

## Vue-specific terms

**Component** A reusable unit of UI. In this manual, usually a **Single-File Component** (a `.vue` file with `<script setup>`, `<template>`, and optionally `<style>` blocks).

**Single-File Component (SFC)** A `.vue` file combining a component's script, template, and styles in one place.

**Composition API** Vue's function-based way of writing components (`ref`, `computed`, `watch`, composables…), used throughout this manual via `<script setup>`. The older, alternative style is the Options API, not used here.

**`<script setup>`** The concise syntax for writing a component's Composition API code. Crucially, it runs **once** per component instance — not on every re-render — which is why `createGrid()` is safe to call directly inside it. (See [Getting Started](/docs/getting-started#why-is-this-safe-in-script-setup-unlike-some-other-frameworks).)

**`ref`** A small reactive container with a `.value` property. Templates unwrap it automatically (`{{ myRef }}` instead of `{{ myRef.value }}`); script code must use `.value` explicitly. Because a `ref` is a container rather than a raw value, closures that read `.value` always see the current data — see [Events](/docs/events#reading-component-state-inside-a-handler--vue-makes-this-easy).

**`computed`** A `ref`-like value derived from other reactive state, recalculated automatically when its dependencies change.

**`reactive`** A way to make a whole object (not just one value) trigger updates when its properties change, as an alternative to a `ref` of an object.

**`watch` / `watchEffect`** Composition API functions that run a callback when reactive state changes — Vue's equivalent of "run this side effect when X updates".

**`onMounted` / `onBeforeUnmount`** Lifecycle hooks that run code after the component is inserted into the page, or just before it's removed — used here to subscribe to and unsubscribe from grid events (see [Accessibility](/docs/accessibility#listening-to-announcements-yourself)).

**Composable** A function whose name conventionally starts with `use…` that packages up reactive logic for reuse — EliteGrid's state composables (`usePaginationState`, `useSelectionState`, …) let you read live grid state. Vue's version of what other frameworks call a "hook".

**Props** The typed inputs a component accepts from its parent, declared with `defineProps<...>()` in `<script setup>`.

**Fallthrough attributes** Attributes or listeners passed to a component that aren't declared as props — Vue automatically applies them to the component's root element (e.g. a `class` or `style` you put on `<Grid>`).

**Reactive** A value that automatically updates your template when it changes (as opposed to a one-off snapshot from an API `get…` method).

:::

::: vanilla

## Vanilla JS / DOM terms

**`<script type="module">`** The modern way to load JavaScript that supports `import`/`export` directly in the browser, with no bundler required. Every code sample in this manual assumes ES module syntax.

**`document.getElementById` / `querySelector`** Standard DOM methods for finding an element already on the page, so you can pass it to `mount()` or attach event listeners.

**`addEventListener`** The standard DOM method for running a function when something happens to an element (a click, a keypress). The vanilla equivalent of a framework's `@click`/`onClick` prop — you wire it up by hand once, on the element itself.

**`DOMContentLoaded`** A browser event that fires once the initial HTML has been parsed, before images/styles finish loading. Useful for deferring a `mount()` call until a container element is guaranteed to exist.

**Bundler** A build tool (Vite, webpack, esbuild, …) that combines your JavaScript files and `npm` dependencies into files a browser can load efficiently. Optional — `@elitegrid/vanilla` also ships a browser-ready build for use without one.

**Namespace (store)** One named slice of `grid.kernel.store`'s state — `selection`, `paginated`, `sorted`, and so on — each independently readable and subscribable. (See [The Grid API](/docs/grid-api#the-data-store-advanced).)

**Subscribe / unsubscribe** Registering a callback to be called every time a piece of state changes (`store.subscribe`, `eventBus.on`), and the matching call to stop (`unsubscribe()`, `off()`). Always pair the two — an unsubscribe you never call is a small, permanent memory leak.

:::

::: svelte

## Svelte-specific terms

**Component** A `.svelte` file combining a `<script>` block, markup, and optionally `<style>`. Its `<script>` runs **once** per component instance, which is why `useCreateGrid()` is safe to call there.

**Runes** Svelte 5's reactivity primitives: `$state`, `$derived`, `$effect`, `$props`. EliteGrid's adapter is written with them and needs Svelte 5.

**`$state`** A reactive variable. Reading it in markup or a `$derived` keeps that place up to date when it changes.

**`$derived`** A value computed from other reactive state and recalculated when its inputs change.

**`$effect`** Code that runs after the component mounts and again when the state it reads changes. A function returned from it runs as cleanup — used here to unsubscribe from grid events.

**`$props`** How a component declares the inputs its parent passes it. Custom cell editors receive their params this way.

**Snippet** A reusable piece of markup declared with `{#snippet name(args)}`. A `cellRenderer` can return one to render a cell.

**`storeNamespace(grid, name)`** EliteGrid's helper for reading live grid state. It returns an object whose `.current` always holds the latest value. (See [The Grid API](/docs/grid-api).)

:::

::: angular

## Angular-specific terms

**Standalone component** A component that declares its own `imports` instead of belonging to an NgModule. EliteGrid's components are all standalone; add `Grid` to your component's `imports`.

**Injection context** The places where `inject()` works: field initialisers, the constructor, and code run with an explicit `Injector`. `injectCreateGrid()` and the `inject…State` functions must run in one, or be passed `{ injector }`.

**Signal** A reactive value read by calling it (`count()`). Templates that read a signal update when it changes. EliteGrid's state functions return read-only signals.

**`@Input()`** How a component declares a value its parent binds. Custom cell editors and floating filters receive each param as an `@Input` of the same name.

**`OnPush`** A change-detection strategy that checks a component only when its inputs change or a signal it reads changes. EliteGrid uses it everywhere.

**Zone.js / zoneless** Zone.js patches browser APIs so Angular knows when to check for changes. Zoneless apps rely on signals instead. EliteGrid works in both; its callbacks run inside the zone.

**`DestroyRef`** An injectable that runs cleanup when its component or service is destroyed — used here to unsubscribe from grid events.

**`<ng-template>`** A block of template markup Angular renders on demand. Some EliteGrid slots, such as `errorComponent`, accept one.

:::

---

Back to the [manual index](/docs).
