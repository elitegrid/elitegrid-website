# Modules

Every feature in this manual is one of two kinds: **mandatory** — you get it whether you ask or not — or a **module**, which only exists in your app if you name it.

This chapter is short, and it is the one to read before the others. If a feature from another chapter does nothing when you try it, you are almost certainly missing its module, and this is the page that tells you which one.

---

## The one-line version

If you want everything, and you do not want to think about it:

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<User>({
  modules: [AllModules],
  columns,
  data,
})
```

That is the whole upgrade path from `0.1.x`. `AllModules` behaves — and weighs — exactly the way the grid did before modules existed. Nothing in this chapter is work you *must* do; trimming the list is opt-in.

> **Coming from an older version?** Before modules, `createGrid({ columns, data })` gave you sorting, filtering, pagination, selection, editing and export automatically. It no longer does. Adding `modules: [AllModules]` restores that exactly. Every code sample in this manual includes a `modules` line for the same reason.

---

## Why features are opt-in

A runtime flag like `sorting: { enabled: false }` turns a feature **off**. It does not remove the sorting code from the JavaScript your users download — the code still ships, it just sits there deciding not to run.

A module is different. `SortModule` is a value you import. If you never import it, the bundler can see that nothing references the sort plugin, and it drops the whole thing. That is a thing no flag can do.

The payoff is real and measured:

| What you register | Gzipped | Saving |
| --- | ---: | ---: |
| Everything (`[AllModules]`) | 110.4 kB | — |
| Nothing (`modules: []`) | 76.8 kB | **33.6 kB less** |

Both figures are gzipped and measured on the React adapter by the benchmark harness at 0.4.0, not estimated. Trimming to `modules: []` saves you about 34 kB — worth having, and the reason the system exists, but notice that the grid is still 76.8 kB. That floor is the mandatory half, described below.

::: react

> **Jargon check — "tree-shaking":** The bundler's ability to delete code nothing references. It only works when the bundler can *prove* the code is unused, which is why modules are plain values you import rather than strings you configure. A string like `'sort'` tells the bundler nothing.

:::

::: vue

> **Jargon check — "tree-shaking":** The bundler's ability to delete code nothing references. It only works when the bundler can *prove* the code is unused, which is why modules are plain values you import rather than strings you configure. A string like `'sort'` tells the bundler nothing.

:::

::: vanilla

> **Jargon check — "tree-shaking":** The bundler's ability to delete code nothing references. It only works when the bundler can *prove* the code is unused, which is why modules are plain values you import rather than strings you configure. A string like `'sort'` tells the bundler nothing.
>
> **A note if you are using a `<script>` tag rather than a bundler.** Tree-shaking is something your build tool does. If you load EliteGrid from a CDN as a prebuilt bundle, that file already contains everything and `modules` only selects which features are *active* — you get the behaviour benefits of this chapter but not the size ones. The size argument applies when you install from npm and build with Vite, Rollup, webpack or esbuild.

:::

::: svelte

> **Jargon check — "tree-shaking":** The bundler's ability to delete code nothing references. It only works when the bundler can *prove* the code is unused, which is why modules are plain values you import rather than strings you configure. A string like `'sort'` tells the bundler nothing.

:::

::: angular

> **Jargon check — "tree-shaking":** The bundler's ability to delete code nothing references. It only works when the bundler can *prove* the code is unused, which is why modules are plain values you import rather than strings you configure. A string like `'sort'` tells the bundler nothing.

:::

---

## What you always get

Eight modules are mandatory. `createGrid` adds them itself, you cannot remove them, and you never name them:

| Module | Why it is not optional |
| --- | --- |
| `DataSourceModule` | Holds your rows |
| `RowModelModule` | Row identity — which row is which |
| `ColumnModelModule` | Your column definitions |
| `CellValueModule` | Resolves the value for every cell drawn |
| `PipelineBridgeModule` | Connects raw → filtered → sorted → paginated |
| `ViewportModule` | Virtualization and scrolling |
| `FocusModule` | Keyboard navigation |
| `AnnouncementModule` | Screen-reader announcements |

The first six are structural: without rows, identity, columns, a viewport or cell-value resolution there is nothing to render at all.

The last two are a deliberate product decision rather than a technical limit. Focus and Announcement are as removable as Sort or Filter — but making accessibility opt-in means that in practice almost nobody opts in, and "the grid announces sort, filter and page changes to a screen reader" quietly stops being true for most installs. **Keyboard navigation and screen-reader support are not features you should have to know to enable**, so they are in the floor.

---

## The modules you can register

```ts
import {
  createGrid,
  SortModule,
  FilterModule,
  SearchModule,
  GroupModule,
  PaginationModule,
  SelectionModule,
  EditModule,
  ExportModule,
  MenuModule,
  ColumnReorderModule,
  PrintModule,
  InfiniteScrollModule,
} from '@elitegrid/__FW__'
```

| Module | Turns on | Chapter |
| --- | --- | --- |
| `SortModule` | Clicking a header to sort; sort arrows | [Sorting](/docs/sorting) |
| `FilterModule` | The funnel icon, filter popovers, floating filters | [Filtering](/docs/filtering) |
| `SearchModule` | Global quick-filter across all columns | [Filtering](/docs/filtering) |
| `GroupModule` | Row grouping, aggregation, group heading rows | [Row Grouping](/docs/grouping) |
| `PaginationModule` | The pagination bar and page state | [Pagination](/docs/pagination) |
| `SelectionModule` | Checkboxes and row selection | [Row Selection](/docs/selection) |
| `EditModule` | Double-click-to-edit, the cell editor, undo and redo | [Inline Editing](/docs/editing) |
| `ExportModule` | `api.exportCSV()` and CSV generation | [Exporting to CSV](/docs/export) |
| `MenuModule` | The header `⋮` menu and the right-click context menu | [Menus & Clipboard](/docs/menus-and-clipboard) |
| `ColumnReorderModule` | Moving columns by dragging a header or with `Shift`+arrow | [Columns](/docs/columns#letting-users-move-columns) |
| `PrintModule` | `api.print()`, and printing the whole table on `Ctrl`+`P` | [Printing](/docs/printing) |
| `InfiniteScrollModule` | Load-as-you-scroll instead of pages | [Live & Streaming Data](/docs/live-data#infinite-scroll) |

`AllModules` contains all of them except the last. **`InfiniteScrollModule` is deliberately not in it** — see below.

### Picking a list

Register what you use. A read-only report with sortable columns and a CSV button:

```ts
import { createGrid, SortModule, ExportModule } from '@elitegrid/__FW__'

const grid = createGrid<Row>({
  modules: [SortModule, ExportModule],
  columns,
  data,
})
```

Order does not matter — each module sorts itself into the pipeline by its own internal priority, so you can list them however reads best.

A genuinely minimal grid is legal too. `modules: []` gives you a scrolling, virtualized, keyboard-navigable, screen-reader-friendly table with no sort, filter, paging, selection, editing or export:

```ts
const grid = createGrid<Row>({ modules: [], columns, data })
```

---

## When you forget one

This is the failure mode worth recognising, because the grid does not crash — **a missing module hides its affordance rather than breaking**. That is intentional: nothing renders a control that would silently do nothing.

| You forgot | What you see |
| --- | --- |
| `SortModule` | Headers render, clicking one does nothing, no sort arrow |
| `FilterModule` | No funnel icon anywhere |
| `PaginationModule` | No pagination bar; every row on one page |
| `SelectionModule` | No checkboxes, even with `selection: { mode: 'multiple' }` |
| `EditModule` | Double-clicking a cell does nothing, even with `edit` configured |
| `ExportModule` | `api.exportCSV()` is a no-op |
| `MenuModule` | No `⋮` button and no right-click menu |
| `ColumnReorderModule` | Headers cannot be dragged. Move left / Move right stay in the column menu |
| `PrintModule` | `api.print()` does nothing, and `Ctrl`+`P` prints only the rows on screen |

So the diagnosis is always the same: *the control I expected is not there* → the module is not registered.

### Import modules from the adapter, not from core

::: react

This one is worth care, because it is the only way to get a module that is *half* working. Several modules own a piece of UI — `GroupModule` owns the group heading row, `EditModule` the cell editor, `PaginationModule` the pagination bar, `FilterModule` the filter surfaces, `MenuModule` both menus. The copy that carries the component lives in **`@elitegrid/react`**. `@elitegrid/core` exports a bare copy that registers the behaviour and renders nothing.

```ts
// ✅ correct — carries the React components
import { GroupModule, EditModule } from '@elitegrid/__FW__'

// ❌ wrong — groups and edits correctly, renders no group rows and no editor
import { GroupModule, EditModule } from '@elitegrid/core'
```

:::

::: vue

This one is worth care, because it is the only way to get a module that is *half* working. Several modules own a piece of UI — `GroupModule` owns the group heading row, `EditModule` the cell editor, `PaginationModule` the pagination bar, `FilterModule` the filter surfaces, `MenuModule` both menus. The copy that carries the component lives in **`@elitegrid/vue`**. `@elitegrid/core` exports a bare copy that registers the behaviour and renders nothing.

```ts
// ✅ correct — carries the Vue components
import { GroupModule, EditModule } from '@elitegrid/__FW__'

// ❌ wrong — groups and edits correctly, renders no group rows and no editor
import { GroupModule, EditModule } from '@elitegrid/core'
```

:::

::: vanilla

This one is worth care, because it is the only way to get a module that is *half* working. Several modules own a piece of UI — `GroupModule` owns the group heading row, `EditModule` the cell editor, `PaginationModule` the pagination bar, `FilterModule` the filter surfaces, `MenuModule` both menus. The copy that carries the renderer lives in **`@elitegrid/vanilla`**. `@elitegrid/core` exports a bare copy that registers the behaviour and renders nothing.

```ts
// ✅ correct — carries the DOM renderers
import { GroupModule, EditModule } from '@elitegrid/__FW__'

// ❌ wrong — groups and edits correctly, renders no group rows and no editor
import { GroupModule, EditModule } from '@elitegrid/core'
```

:::

::: svelte

This one is worth care, because it is the only way to get a module that is *half* working. Several modules own a piece of UI — `GroupModule` owns the group heading row, `EditModule` the cell editor, `PaginationModule` the pagination bar, `FilterModule` the filter surfaces, `MenuModule` both menus. The copy that carries the component lives in **`@elitegrid/svelte`**. `@elitegrid/core` exports a bare copy that registers the behaviour and renders nothing.

```ts
// ✅ correct — carries the Svelte components
import { GroupModule, EditModule } from '@elitegrid/__FW__'

// ❌ wrong — groups and edits correctly, renders no group rows and no editor
import { GroupModule, EditModule } from '@elitegrid/core'
```

:::

::: angular

This one is worth care, because it is the only way to get a module that is *half* working. Several modules own a piece of UI — `GroupModule` owns the group heading row, `EditModule` the cell editor, `PaginationModule` the pagination bar, `FilterModule` the filter surfaces, `MenuModule` both menus. The copy that carries the component lives in **`@elitegrid/angular`**. `@elitegrid/core` exports a bare copy that registers the behaviour and renders nothing.

```ts
// ✅ correct — carries the Angular components
import { GroupModule, EditModule } from '@elitegrid/__FW__'

// ❌ wrong — groups and edits correctly, renders no group rows and no editor
import { GroupModule, EditModule } from '@elitegrid/core'
```

:::

You do not have to remember this, because the grid tells you in development:

```
[EliteGrid] GroupModule is registered but its "groupRow" component is missing,
so its output will not render. Import GroupModule from your adapter package
(@elitegrid/__FW__, @elitegrid/__FW__, @elitegrid/__FW__) rather than from
@elitegrid/core — the adapter's copy is the one that carries the component.
```

::: react

The short rule: **everything comes from `@elitegrid/react`.** You should never need to import from `@elitegrid/core` directly.

:::

::: vue

The short rule: **everything comes from `@elitegrid/vue`.** You should never need to import from `@elitegrid/core` directly.

:::

::: vanilla

The short rule: **everything comes from `@elitegrid/vanilla`.** You should never need to import from `@elitegrid/core` directly.

:::

::: svelte

The short rule: **everything comes from `@elitegrid/svelte`.** You should never need to import from `@elitegrid/core` directly.

:::

::: angular

The short rule: **everything comes from `@elitegrid/angular`.** You should never need to import from `@elitegrid/core` directly.

:::

---

## Two modules with a quirk

### `InfiniteScrollModule` is not in `AllModules`

Infinite scroll and pagination are mutually exclusive — one replaces pages with endless scrolling, the other provides the pages. `AllModules` contains `PaginationModule`, so if it also contained `InfiniteScrollModule` every grid built with `AllModules` would warn about the conflict and then disable one of them.

It is also the kind of feature that must never switch on by surprise: an upgrade that silently turned a paginated server-side grid into an endlessly scrolling one would be a bug, not a gift. So you name it explicitly, and you drop pagination when you do:

```ts
const grid = createGrid<Row>({
  modules: [SortModule, InfiniteScrollModule],
  columns,
  dataSource,
  infiniteScroll: { pageSize: 100 },
})
```

### `MenuModule` carries no behaviour

::: react

Every other module registers a plugin. `MenuModule` registers nothing — it exists purely as a bundling key for the column menu and the context menu components. Its only job is to let you leave two fairly large UI trees out of your bundle.

:::

::: vue

Every other module registers a plugin. `MenuModule` registers nothing — it exists purely as a bundling key for the column menu and the context menu components. Its only job is to let you leave two fairly large UI trees out of your bundle.

:::

::: vanilla

Every other module registers a plugin. `MenuModule` registers nothing — it exists purely as a bundling key for the column menu and the context menu renderers. Its only job is to let you leave two fairly large UI trees out of your bundle.

:::

::: svelte

Every other module registers a plugin. `MenuModule` registers nothing — it exists purely as a bundling key for the column menu and the context menu components. Its only job is to let you leave two fairly large UI trees out of your bundle.

:::

::: angular

Every other module registers a plugin. `MenuModule` registers nothing — it exists purely as a bundling key for the column menu and the context menu components. Its only job is to let you leave two fairly large UI trees out of your bundle.

:::

That means a hand-picked list must name it explicitly to keep the menus, even if you have configured them:

```ts
const grid = createGrid<Row>({
  modules: [SortModule, MenuModule], // without MenuModule, no ⋮ and no right-click menu
  columns,
  data,
  columnMenu: { enabled: true },
})
```

If you configure a menu without registering the module, you get a warning rather than silence:

```
[EliteGrid] The column menu and context menu need MenuModule, which is not
registered, so the ⋮ button and the right-click menu will not render. Add
MenuModule to `modules` (it is already in AllModules), or set
`columnMenu: { enabled: false }` to silence this.
```

---

## Writing your own module

If you are building a package on top of EliteGrid and want to ship your own plugin, `defineModule` is the supported entry point:

```ts
import { createGrid, defineModule, defineBundle } from '@elitegrid/__FW__'

const AuditModule = defineModule({
  id: 'audit-log',
  key: 'audit',
  order: 90,
  create: (ctx) => new AuditPlugin(ctx.options),
})

// Several of your own modules under one name
const MyGridBundle = defineBundle({
  id: 'my-company-grid',
  dependsOn: [SortModule, FilterModule, AuditModule],
})

const grid = createGrid<Row>({ modules: [MyGridBundle], columns, data })
```

::: react

Use `withUI` if your module also owns a React component that the renderer should pick up, the same way `GroupModule` supplies its group row.

:::

::: vue

Use `withUI` if your module also owns a Vue component that the renderer should pick up, the same way `GroupModule` supplies its group row.

:::

::: vanilla

Use `withUI` if your module also owns a renderer that the grid should pick up, the same way `GroupModule` supplies its group row.

:::

::: svelte

Use `withUI` if your module also owns a Svelte component that the renderer should pick up, the same way `GroupModule` supplies its group row.

:::

::: angular

Use `withUI` if your module also owns a Angular component that the renderer should pick up, the same way `GroupModule` supplies its group row.

:::

> **One caveat if you care about bundle size in your own package:** declare your bundles as *object literals* where you can. A call like `defineBundle({ … })` at the top level of a file is something a bundler cannot prove is harmless, so it keeps the call — and keeping the call keeps everything you passed to it. This matters for library authors, not for application code.

---

## Checklist

::: react

- Want the old behaviour with no thought? `modules: [AllModules]`.
- A feature does nothing? Its module is not in your list.
- A feature behaves but renders nothing? You imported it from `@elitegrid/core` instead of `@elitegrid/react`.
- Using the column or context menu with a hand-picked list? Add `MenuModule`.
- Using infinite scroll? Name `InfiniteScrollModule` and drop `PaginationModule`.
- Keyboard navigation and screen-reader support need no module and cannot be removed.

:::

::: vue

- Want the old behaviour with no thought? `modules: [AllModules]`.
- A feature does nothing? Its module is not in your list.
- A feature behaves but renders nothing? You imported it from `@elitegrid/core` instead of `@elitegrid/vue`.
- Using the column or context menu with a hand-picked list? Add `MenuModule`.
- Using infinite scroll? Name `InfiniteScrollModule` and drop `PaginationModule`.
- Keyboard navigation and screen-reader support need no module and cannot be removed.

:::

::: vanilla

- Want the old behaviour with no thought? `modules: [AllModules]`.
- A feature does nothing? Its module is not in your list.
- A feature behaves but renders nothing? You imported it from `@elitegrid/core` instead of `@elitegrid/vanilla`.
- Using the column or context menu with a hand-picked list? Add `MenuModule`.
- Using infinite scroll? Name `InfiniteScrollModule` and drop `PaginationModule`.
- Keyboard navigation and screen-reader support need no module and cannot be removed.

:::

::: svelte

- Want the old behaviour with no thought? `modules: [AllModules]`.
- A feature does nothing? Its module is not in your list.
- A feature behaves but renders nothing? You imported it from `@elitegrid/core` instead of `@elitegrid/svelte`.
- Using the column or context menu with a hand-picked list? Add `MenuModule`.
- Using infinite scroll? Name `InfiniteScrollModule` and drop `PaginationModule`.
- Keyboard navigation and screen-reader support need no module and cannot be removed.

:::

::: angular

- Want the old behaviour with no thought? `modules: [AllModules]`.
- A feature does nothing? Its module is not in your list.
- A feature behaves but renders nothing? You imported it from `@elitegrid/core` instead of `@elitegrid/angular`.
- Using the column or context menu with a hand-picked list? Add `MenuModule`.
- Using infinite scroll? Name `InfiniteScrollModule` and drop `PaginationModule`.
- Keyboard navigation and screen-reader support need no module and cannot be removed.

:::

Next: [Columns](/docs/columns) covers what you can do with a column definition.
