# Angular Manual

> A step-by-step guide to **`@elitegrid/angular`**, the Angular adapter for EliteGrid. Released in 0.3.0.

`@elitegrid/angular` is a set of standalone, OnPush components that render through signals, so the grid works in zone.js apps and in zoneless apps alike. It takes the same options object and hands you the same Grid API as the React, Vue, Svelte and vanilla adapters. One shared test suite runs against all five adapters, so a configuration that works in one works the same way in the others.

Coming from React? `useCreateGrid` becomes `injectCreateGrid`, and `<Grid grid={grid} />` becomes `<eg-grid [grid]="grid" />`. Everything else carries over.

---

## What this manual covers

| # | Chapter | What you'll learn |
| --- | --- | --- |
| 01 | [Getting Started](./01-getting-started.md) | Install, render your first grid, modules, events, the Grid API and reading grid state as signals |

The Angular manual is one chapter for now. Everything after the first grid is **configuration**, and the configuration is identical in every adapter. The React manual's chapters describe each option in depth, and the option objects in them work unchanged in Angular. Only the component syntax around them differs:

- [Columns](/docs/react/columns), [Sorting](/docs/react/sorting), [Filtering](/docs/react/filtering), [Pagination](/docs/react/pagination)
- [Row Selection](/docs/react/selection), [Inline Editing](/docs/react/editing), [Formatting Cell Values](/docs/react/formatting-values)
- [Row Grouping](/docs/react/grouping), [Row Features](/docs/react/row-features), [Menus & Clipboard](/docs/react/menus-and-clipboard)
- [Events](/docs/react/events), [The Grid API](/docs/react/grid-api), [Modules](/docs/react/modules)

---

## The 30-second version

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, AllModules } from '@elitegrid/angular'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 400px">
      <eg-grid [grid]="grid" />
    </div>
  `,
})
export class App {
  readonly grid = injectCreateGrid({
    modules: [AllModules],
    columns: [
      { field: 'name', header: 'Name' },
      { field: 'email', header: 'Email' },
    ],
    data: [
      { id: '1', name: 'Ada Lovelace', email: 'ada@example.com' },
      { id: '2', name: 'Alan Turing', email: 'alan@example.com' },
    ],
  })
}
```

Add `@elitegrid/angular/styles.css` to the `styles` array in `angular.json` once.

---

## Requirements

- **Angular 18 or later.** The packed package was tested on Angular 18.2, 19.0, 19.2, 20.0, 20.1, 20.2 and 22.3, in zone.js and zoneless apps, and under server rendering.
- The stylesheet, added once (see [Getting Started](/docs/angular/getting-started)).

---

Ready? Start with [Chapter 01 — Getting Started](/docs/angular/getting-started).
