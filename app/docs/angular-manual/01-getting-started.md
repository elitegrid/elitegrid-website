# 01 · Getting Started

This chapter gets a working grid on screen in an Angular app and explains the moving parts.

---

## Step 1 — Install

```bash
npm install @elitegrid/angular
# or: pnpm add @elitegrid/angular
# or: yarn add @elitegrid/angular
```

You need **Angular 18 or later**. zone.js is optional: the grid renders through signals, so a zoneless app needs nothing extra.

---

## Step 2 — Add the stylesheet (once)

Add it to the `styles` array in `angular.json`:

```json
"styles": ["@elitegrid/angular/styles.css", "src/styles.css"]
```

Or import it from your global stylesheet:

```css
@import '@elitegrid/angular/styles.css';
```

Without it, the grid renders unstyled.

---

## Step 3 — Your first grid

Create the grid **once, as a field**, with `injectCreateGrid`, and render it with `<eg-grid [grid]="grid" />` inside a container that has a **height**:

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

interface Employee {
  id: string
  name: string
  department: string
  salary: number
}

// A plain array of objects. Each row needs a unique `id`
// (see "Row IDs" below to use a different field).
const data: Employee[] = [
  { id: '1', name: 'Alice', department: 'Engineering', salary: 90000 },
  { id: '2', name: 'Bob', department: 'Marketing', salary: 75000 },
  { id: '3', name: 'Carol', department: 'Engineering', salary: 95000 },
]

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [Grid],
  // Rows are virtualized, so the grid must know how tall it is.
  template: `
    <div style="height: 500px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class Employees {
  // Runs in the injection context and is destroyed with the component.
  readonly grid = injectCreateGrid<Employee>({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'department', header: 'Department' },
      { field: 'salary', header: 'Salary' },
    ],
    data,
  })
}
```

That is a sortable, filterable, virtualized grid.

> **Most common mistake:** no height on the container. If the grid shows nothing or collapses to a thin line, give its parent a height (`height: 500px`, or a flex layout that sizes it).

---

## `injectCreateGrid` or `createGrid`?

Both take exactly the same options.

- **`injectCreateGrid(...)`** — call it in an injection context: a field initializer or a constructor of a component or service. The grid is destroyed with that context. Use this one by default.
- **`createGrid(...)`** — for a grid that must outlive one component (shared between routes, held in a root service). You own its lifecycle: call `grid.kernel.destroy()` when you are done with it.

---

## Modules — which features exist

Sorting, filtering, pagination, selection, editing and export are **modules**. A module you never import never reaches your bundle, and neither does its Angular UI. Options then configure the features you registered:

```ts
import { injectCreateGrid, SortModule, FilterModule, PaginationModule } from '@elitegrid/angular'

readonly grid = injectCreateGrid({
  columns,
  data,
  // 1) Which features exist at all
  modules: [SortModule, FilterModule, PaginationModule],
  // 2) How they behave
  sorting: { enabled: true, multiSort: true },
  filtering: { enabled: true },
  pagination: { enabled: true, pageSize: 25 },
})
```

`[AllModules]` registers every feature, and is the right default while you are getting started. Leaving `modules` out gives you a read-only grid and a development-mode console warning saying so; pass `modules: []` if a read-only grid is what you want.

The other modules are `SelectionModule`, `EditModule`, `ExportModule`, `GroupModule`, `MenuModule`, `SearchModule` and `InfiniteScrollModule`. [Modules](/docs/react/modules) explains each one and what it costs in bytes.

---

## Events

Pass callbacks in `events`. They are plain functions, so an arrow function declared on the component sees its current state:

```ts
readonly grid = injectCreateGrid({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (api) => console.log('grid ready', api),
    onSelectionChange: (rows) => console.log('selected rows:', rows),
    onSortChange: (model) => console.log('sort changed:', model),
    onRowUpdate: (id, changes) => console.log('row edited:', id, changes),
  },
})
```

Callbacks run **inside Angular's zone**. In a zone.js app, a plain field written from a callback shows up in a default change-detection template. In a zoneless app, write to a signal. The full list of events is in [Events](/docs/react/events).

---

## The Grid API — control the grid from code

`onReady` hands you the Grid API. It is delivered a microtask after the first render, so setting a template field from it does not throw `ExpressionChangedAfterItHasBeenCheckedError`.

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules, type GridAPI } from '@elitegrid/angular'

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [Grid],
  template: `
    <button (click)="exportCsv()">Export CSV</button>
    <div style="height: 500px"><eg-grid [grid]="grid" /></div>
  `,
})
export class Employees {
  private api?: GridAPI<Employee>

  readonly grid = injectCreateGrid<Employee>({
    modules: [AllModules],
    columns,
    data,
    events: { onReady: (api) => (this.api = api) },
  })

  exportCsv() {
    this.api?.exportCSV({ filename: 'employees' })
  }
}
```

**Options are not reactive.** Changing `data` after the grid is created does nothing. Call `api.setData(rows)` instead — the same rule as in every other EliteGrid adapter. The other methods (`addRow`, `deleteRow`, `selectRow`, `setPage`, `setSortModel` and more) are listed in [The Grid API](/docs/react/grid-api).

---

## Reading grid state as signals

For a toolbar or status line outside the grid, read engine state as read-only signals:

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, injectPaginationState, AllModules } from '@elitegrid/angular'

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 500px"><eg-grid [grid]="grid" /></div>
    <p>Page {{ pagination().currentPage }} of {{ pagination().totalPages }}</p>
  `,
})
export class Employees {
  readonly grid = injectCreateGrid({
    modules: [AllModules],
    columns,
    data,
    pagination: { enabled: true, pageSize: 25 },
  })
  readonly pagination = injectPaginationState(this.grid)
}
```

Each signal follows one slice of state: `injectViewportState`, `injectColumnsState`, `injectPaginationState`, `injectSortedState`, `injectFilteredState`, `injectRawState`, `injectSelectionState`, `injectEditState`, `injectFocusState` and `injectGroupedState`. Call them in an injection context, or pass `{ injector }` as the second argument.

---

## Custom icons and empty, loading and error states

Where the React adapter takes a `ReactNode` or a component, the Angular adapter takes a standalone component class, an `<ng-template>`, or, for icons, plain text:

```ts
import { Component, Input } from '@angular/core'

@Component({
  selector: 'app-load-error',
  standalone: true,
  template: `Couldn't load: {{ error.message }}`,
})
export class LoadError {
  @Input() error!: Error // errorComponent receives the error as an input
}

readonly grid = injectCreateGrid({
  modules: [AllModules],
  columns,
  dataSource,
  filtering: { filterIcon: '⚲' },
  appearance: {
    emptyState: { title: 'No employees yet', description: 'Add someone to get started' },
    errorComponent: LoadError,
  },
})
```

An `<ng-template>` passed as `errorComponent` receives the error as its context (`let-error`).

---

## Row IDs

EliteGrid identifies rows by an `id` field. If your data uses a different key, name it:

```ts
injectCreateGrid({
  modules: [AllModules],
  columns,
  data, // rows have `userId` instead of `id`
  rowId: 'userId',
})
```

Selection, editing and every Grid API method that takes a row id use this field.

---

## Common mistakes

- **No height on the container.** The grid fills its parent. A parent with no height gives it nothing to fill.
- **No stylesheet.** Add `@elitegrid/angular/styles.css` once.
- **No `modules`.** The grid renders but nothing sorts, filters or edits. Pass `[AllModules]` or the modules you need.
- **Changing `data` and expecting a re-render.** Use `api.setData(rows)`.
- **Calling `injectCreateGrid` outside an injection context** — in `ngOnInit` or an event handler. Create the grid in a field initializer or the constructor.

---

## Next steps

Every option from here on is the same in every adapter. Continue with [Columns](/docs/react/columns), [Sorting](/docs/react/sorting) and [Filtering](/docs/react/filtering) in the React manual: the option objects work unchanged in Angular.
