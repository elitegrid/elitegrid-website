# Printing

A grid keeps only the rows near the visible area in the page, so a plain browser print would show one screenful. With **`PrintModule`** registered, EliteGrid prints the whole table instead, with the header repeated on every sheet.

`AllModules` contains `PrintModule`. If you list modules yourself, add it by name.

---

## Two ways to print

| The user or your code | What comes out |
| --- | --- |
| `api.print()` | The table and nothing else on the page. Every row after filter and sort, with no row limit |
| `Ctrl`/`Cmd`+`P`, or the browser's Print menu | Your page as designed, with the full table in the grid's place. Up to 5,000 rows, and only the current page if the grid is paged |

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Employee>({
  modules: [AllModules],
  columns,
  data,
  events: {
    onReady: (api) => {
      document.querySelector('#print')?.addEventListener('click', () => {
        api.print({ title: 'Employees' })
      })
    },
  },
})
```

---

## `api.print()` options

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `scope` | `'all' \| 'filtered' \| 'page' \| 'selected'` | `'filtered'` | Which rows to print. The same four scopes as [`exportCSV`](/docs/export#scopes-explained) |
| `columns` | `string[]` | the visible columns | Column ids, in the order to print |
| `title` | `string` | — | Printed above the table, and the file name the browser suggests for "Save as PDF" |

```ts
api.print()                                        // every row after filter and sort
api.print({ scope: 'selected' })                   // only the ticked rows
api.print({ columns: ['name', 'department'] })     // two columns, in this order
```

> **Saving as PDF.** There is no separate PDF export. The browser's print dialog has "Save as PDF", and `title` becomes the suggested file name.

---

## Turning off `Ctrl`+`P`

The shortcut is **on by default** wherever `PrintModule` is registered. If your app has a print layout of its own, turn it off:

```ts
print: { shortcut: false }
```

`api.print()` still works.

The 5,000-row limit applies to the shortcut only. A page cannot cancel the browser's own print command, so a very large grid would freeze the tab for someone who only wanted the page around it. When rows are left out, the last line says so: "First 5,000 of 100,000 rows".

---

## What is on the paper

- Cell text as it is formatted on screen, in the current sort order.
- Column groups, group headings with their totals, and pinned rows. A closed group prints as its heading alone.
- Dark text on white, in the dark theme too.

Left out: checkboxes, row numbers, filter icons, menus, the page bar and open detail panels.

> **Custom cell renderers print as text.** A column with a `cellRenderer` prints its `display.formatter` text, or the raw value when there is no formatter. Add a formatter to any column whose raw value would look wrong on paper.

Columns share the width of the sheet in the proportions they have on screen, and long text wraps. Paper size and orientation stay in the browser's print dialog.

---

## Common printing mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `api.print()` does nothing and warns in the console | `PrintModule` is not registered | Add it to `modules`, or use `[AllModules]` |
| `Ctrl`+`P` prints one page of a paged grid | That is what the grid is showing | Call `api.print()`, which ignores paging |
| A status badge prints as `1` or `true` | The column has a `cellRenderer` and no `formatter` | Add `display.formatter` |
| Only the loaded rows print | The grid uses [server-side pagination](/docs/pagination#server-side-pagination) or infinite scroll, so the browser holds no others | Build the full report on your server |

---

Next: [Aligned Grids](/docs/aligned-grids)
