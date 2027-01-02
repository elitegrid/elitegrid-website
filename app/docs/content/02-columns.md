# 02 · Columns

Columns are the heart of the grid. Each column is one object in the `columns` array. EliteGrid uses a **grouped config** style: related settings live together in named groups (`size`, `display`, `sort`, `filter`, `edit`, `value`) so your autocomplete stays clean.

```ts
{
  field: 'price',     // required — the data key
  header: 'Price',    // required — the header text

  size:    { /* width settings */ },
  display: { /* look & formatting */ },
  sort:    { /* sort behaviour */ },
  filter:  { /* filter behaviour */ },
  edit:    { /* editing behaviour */ },
  value:   { /* custom data access */ },
}
```

This chapter covers `field`, `header`, `size`, and `display`. The other groups have their own chapters (sorting, filtering, editing, formatting).

> **Why "grouped config"?** A column can have *dozens* of settings. If they were all flat (`width`, `minWidth`, `pinned`, `sortable`, `filterType`, …) the autocomplete list your editor pops up would be a wall of unrelated options. By nesting them under `size`, `display`, `sort`, etc., typing `size: {` only shows you width-related options. It is purely an organisational convenience — it does not change what the grid can do.
>
> **"Autocomplete"** (also called IntelliSense) is the dropdown of suggestions your code editor shows as you type. It is powered by the TypeScript types, which is another reason passing `<Product>` to `createGrid` is worthwhile.

---

## `field` and `header` (required)

- **`field`** — the property name on your row. Type-checked against your data type. This is also the column's unique ID.
- **`header`** — the label shown at the top of the column.

```ts
{ field: 'firstName', header: 'First Name' }
```

> **`field` is doing two jobs.** First, it tells the grid *which value to read* from each row (`row.firstName`). Second, it becomes that column's **unique ID** — the string you pass to API calls like `api.setColumnWidth('firstName', 300)` or `api.moveColumn('firstName', 0)`. Because of this, every column needs a distinct `field`. (If you ever need two columns reading the same field — say a "computed" column — see [Formatting Cell Values](/docs/formatting-values), which uses `value.getter` to read a field without colliding on the ID.)

---

## Column width — the `size` group

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `width` | `number` | `150` | Fixed width in pixels |
| `minWidth` | `number` | `50` | Smallest the user can drag it |
| `maxWidth` | `number` | — | Largest the user can drag it |
| `flex` | `number` | — | Flexible width weight (see below) |
| `resizable` | `boolean` | `true` | Can the user drag to resize? |

### Fixed width

```ts
{ field: 'id', header: 'ID', size: { width: 80 } }
```

### Fixed (`width`) vs. flexible (`flex`) — which to use?

- Use **`width`** when a column should always be the same number of pixels regardless of screen size — an ID, an icon, a short status badge.
- Use **`flex`** when a column should grow and shrink to fill whatever space is left after the fixed columns are placed — names, emails, descriptions.

You can freely mix the two: give the narrow columns a `width` and let the wide ones share the rest with `flex`.

### Flexible width with `flex`

`flex` makes columns share leftover space proportionally, like CSS flexbox. A column with `flex: 2` gets twice the space of a column with `flex: 1`.

```ts
columns: [
  { field: 'name',  header: 'Name',  size: { flex: 2, minWidth: 120 } },
  { field: 'email', header: 'Email', size: { flex: 3, minWidth: 160 } },
  { field: 'role',  header: 'Role',  size: { flex: 1 } },
]
```

**Worked example.** Suppose the grid is 600px wide and none of the three columns above has a fixed `width`. The flex weights are `2 + 3 + 1 = 6` total parts, so each "part" is `600 / 6 = 100px`. The columns therefore become 200px, 300px, and 100px. If you later add a fixed `width: 120` column, that 120px is subtracted first and the remaining 480px is split by the same 2:3:1 ratio.

> **Tip:** Always pair `flex` with a `minWidth` so columns never collapse to nothing on small screens. Without it, a `flex: 1` column on a very narrow grid can shrink until its text is unreadable.

### Lock a column from resizing

```ts
{ field: 'id', header: 'ID', size: { width: 60, resizable: false } }
```

---

## The `display` group

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `pinned` | `'left' \| 'right' \| null` | `null` | Freeze the column to a side |
| `visible` | `boolean` | `true` | Show or hide the column |
| `cellClass` | `string \| (value, row) => string` | — | CSS class for body cells |
| `headerClass` | `string` | — | CSS class for the header cell |
| `formatter` | `(value, row) => string` | — | Format the displayed text (see [Formatting Cell Values](/docs/formatting-values)) |
| `exportFormatter` | `(value, row) => string` | — | Separate format for CSV export |

### Pinning (frozen columns)

**Pinning** (also called *freezing*) keeps a column stuck to the left or right edge while the rest of the table scrolls sideways underneath it. It is the same idea as "freeze panes" in a spreadsheet. This is most useful when you have many columns: pin an ID or name column to the left so the user always knows which row they are looking at, and pin an "actions" column to the right so buttons stay reachable.

```ts
{ field: 'name', header: 'Name', display: { pinned: 'left' } }
{ field: 'actions', header: '', display: { pinned: 'right' } }
```

> Pin sparingly. Every pinned column is one fewer column's worth of space for the scrolling area in the middle.

### Hiding a column

Hidden columns still exist (and still export to CSV if you want) but aren't drawn. This is different from simply leaving the column out of the array: a hidden column can be **toggled back on at runtime** with the API (`api.setColumnVisible`), which is how you build a "show/hide columns" menu.

```ts
{ field: 'internalNotes', header: 'Notes', display: { visible: false } }
```

### Conditional cell styling with `cellClass`

A **CSS class** is a name you attach to an element so a matching rule in your stylesheet (e.g. `.cell-danger { … }`) styles it. `cellClass` lets you attach one to body cells.

`cellClass` can be a plain string (applied to every cell in the column), or a **function** that runs once per cell and returns a class name based on that cell's value — perfect for colour-coding. The function receives the cell `value` and the whole `row`, so you can branch on either.

```ts
{
  field: 'status',
  header: 'Status',
  display: {
    cellClass: (value) =>
      value === 'overdue' ? 'cell-danger' : 'cell-normal',
  },
}
```

```css
/* your app's CSS — EliteGrid does not define these names; you do */
.cell-danger { color: #dc2626; font-weight: 600; }
```

---

### Custom cell content with `cellRenderer`

`formatter` returns a **string**. When you need a real node — a badge, a link, an avatar, a progress bar — use `cellRenderer`:

::: react

```tsx
{
  field: 'status',
  header: 'Status',
  display: {
    cellRenderer: (value, row) => (
      <Badge tone={value === 'overdue' ? 'danger' : 'neutral'}>
        {String(value)} {row.escalated && '⚠'}
      </Badge>
    ),
  },
}
```

:::

::: vue

```ts
{
  field: 'status',
  header: 'Status',
  display: {
    cellRenderer: (value, row) =>
      h(Badge, { tone: value === 'overdue' ? 'danger' : 'neutral' }, [
        `${String(value)} ${row.escalated ? '⚠' : ''}`,
      ]),
  },
}
```

:::

::: vanilla

```ts
{
  field: 'status',
  header: 'Status',
  display: {
    cellRenderer: (value, row) => {
      const el = document.createElement('span')
      el.className =
        value === 'overdue' ? 'badge badge--danger' : 'badge'
      el.textContent = `${String(value)} ${row.escalated ? '⚠' : ''}`
      return el
    },
  },
}
```

:::

::: svelte

A renderer returns a **snippet** or a **component**. Either one receives the renderer's arguments — `{ value, row }` — so a one-line badge needs no file of its own:

```svelte
<script lang="ts">
  import Badge from './Badge.svelte'

  const columns = [
    {
      field: 'status',
      header: 'Status',
      display: { cellRenderer: () => status },
    },
  ]
</script>

{#snippet status({ value, row })}
  <Badge tone={value === 'overdue' ? 'danger' : 'neutral'}>
    {String(value)} {row.escalated ? '⚠' : ''}
  </Badge>
{/snippet}
```

A component works the same way: `cellRenderer: () => StatusBadge`, where `StatusBadge` declares `let { value, row } = $props()`.

:::

::: angular

```ts
{
  field: 'status',
  header: 'Status',
  display: {
    cellRenderer: (value, row) => `${String(value)}${row.escalated ? ' ⚠' : ''}`,
  },
}
```

> **Angular, as of 0.4.0:** a renderer may also return a standalone component class or an `<ng-template>`, but the grid renders it **without inputs or template context**, so it cannot read the cell's value. Return a string for value-dependent content, and use `cellClass` for styling it.

:::

It takes over rendering entirely, replacing the auto-generated text span.

> **`formatter` still governs CSV export.** Export never runs through `cellRenderer` — a node is not a cell value. Keep `formatter` (or `exportFormatter`) on a column that has both, or its CSV column will hold raw values.
>
> **You own the rendered node's accessibility.** The grid cannot inspect what you returned, so a tooltip or an `aria-label` is yours to add.

### Custom header content with `headerRenderer`

::: react

```tsx
{
  field: 'amount',
  header: 'Amount',
  display: {
    headerRenderer: (column) => (
      <span>
        {column.header} <InfoIcon title="Net of tax" />
      </span>
    ),
  },
}
```

:::

::: vue

```ts
{
  field: 'amount',
  header: 'Amount',
  display: {
    headerRenderer: (column) =>
      h('span', null, [column.header, ' ', h(InfoIcon, { title: 'Net of tax' })]),
  },
}
```

:::

::: vanilla

```ts
{
  field: 'amount',
  header: 'Amount',
  display: {
    headerRenderer: (column) => {
      const el = document.createElement('span')
      el.textContent = column.header

      const info = document.createElement('abbr')
      info.title = 'Net of tax'
      info.textContent = 'ⓘ'

      el.append(' ', info)
      return el
    },
  },
}
```

:::

::: svelte

```svelte
<script lang="ts">
  import InfoIcon from './InfoIcon.svelte'

  const columns = [
    {
      field: 'amount',
      header: 'Amount',
      display: { headerRenderer: () => amountHeader },
    },
  ]
</script>

{#snippet amountHeader({ column })}
  <span>{column.header} <InfoIcon title="Net of tax" /></span>
{/snippet}
```

:::

::: angular

```ts
{
  field: 'amount',
  header: 'Amount',
  display: {
    headerRenderer: (column) => `${column.header} ⓘ`,
  },
}
```

As with cell renderers, a component returned here receives no inputs in 0.4.0, so build the label as a string.

:::

The header cell keeps `aria-label` pinned to the plain `header` string, so a screen reader still gets the real name even when your node carries no text of its own.

---

## Tooltips

```ts
{ field: 'notes', header: 'Notes' }                          // truncated text only
{ field: 'notes', header: 'Notes', display: { tooltip: true } }  // always
{ field: 'notes', header: 'Notes', display: { tooltip: false } } // never
```

| `display.tooltip` | Behaviour |
| --- | --- |
| unset | The display value, shown **only when the text is truncated** |
| `false` | Never |
| `true` | The display value, always — even when it already fits |
| a function | Your own content, always |

The default text is the **displayed** text — `display.formatter` if set, otherwise the raw value — so a column shown as `$1,234` tooltips as `$1,234` with nothing written.

```ts
{
  field: 'amount',
  header: 'Amount',
  display: {
    tooltip: (value, row) =>
      row.overdue ? `${value} — overdue since ${row.dueDate}` : String(value),
  },
}
```

Because the function already receives the row, "a different tooltip for overdue invoices" is an `if` inside it.

Header tooltips take the same ladder minus the row:

```ts
{ field: 'ltv', header: 'LTV', display: { headerTooltip: 'Lifetime value' } }
```

Two things worth knowing:

- An **explicit** tooltip (`true` or a function) always shows, ignoring `appearance.tooltip.mode` — "only when clipped" is meaningless for content that is not the cell's own text.
- A **`cellRenderer` column with no explicit tooltip gets none.** A node has no text to fall back to and nothing to measure.

---

## Auto-sizing columns to their content

```ts
api.autoSizeColumns()                                  // every eligible column
api.autoSizeColumns({ columns: ['name', 'email'] })    // just these
api.autoSizeColumns({ includeHeader: false })          // ignore the header label
api.autoSizeColumns({ sample: 'rendered' })            // cheap, viewport only
```

Users get it too: double-click a column's resize handle to fit that column, or use "Auto-size" in the [column menu](/docs/menus-and-clipboard#the-column-menu).

| Option | Default | Meaning |
| --- | --- | --- |
| `columns` | every visible column whose `size.autoSize` is not `false` | Which columns |
| `includeHeader` | `true` | Include the header label and room for its affordances |
| `sample` | `'all'` | `'all'` measures every row in the current view model — filtered and searched, before pagination. `'rendered'` measures only the viewport window |

`sample: 'all'` is the default because a display string does not need its row to be on screen to be measured, so the correct answer is also the available one. `'rendered'` is the escape hatch for a row count where the one-shot pass is measurably too slow.

> `includeHeader` defaults to `true` because a column narrower than its own header is a visible defect.

### Opting a column out

```ts
{
  field: 'description',
  header: 'Description',
  size: { width: 200, autoSize: false },
}
```

The case this exists for is a column whose content is deliberately clipped — a long description that should stay 200px wide regardless of what is in it. It can still be dragged by the user, and still sized with `api.setColumnWidth()`.

> Stated positively, so opting in is not a double negative.

---

## Wrapping text instead of clipping it

```ts
{ field: 'description', header: 'Description', display: { wrap: true } }
```

One flag: the text wraps **and** the row grows to fit. See [Row Features](/docs/row-features#rows-that-size-themselves) for capping the result.

> One flag rather than two, because wrapping text and growing the row to fit it are never useful apart.

A `cellRenderer` column can set it too; its height comes from measuring what it actually rendered.

---

## Multi-level column groups

Banded header rows above the normal header row:

```
|          | Amounts               | Dates            |
| Customer | Net   | Tax   | Gross | Issued | Due     |
```

`columns` accepts a group anywhere it accepts a column:

```ts
const columns: ColumnDefInput<Invoice>[] = [
  { field: 'customer', header: 'Customer' },
  {
    header: 'Amounts',
    children: [
      { field: 'net', header: 'Net' },
      { field: 'tax', header: 'Tax' },
      { field: 'gross', header: 'Gross' },
    ],
  },
]
```

A group holds the **real column objects**, not string references to their fields — so renaming a column is a rename the compiler follows, rather than a column silently dropping out of its band.

Groups nest, and `children` is the discriminant — there is no tag field to remember.

| Field | Meaning |
| --- | --- |
| `header` | The band label |
| `children` | Columns and nested groups, in display order |
| `id` | Stable id for `api.setColumnGroupCollapsed()` and saved views. Defaults to a slug of `header` |
| `headerClass` | CSS class on the band cell |
| `collapsible` | Let the user fold this group. Default `false` |
| `collapsed` | Start folded. Default `false`; ignored unless `collapsible` |
| `headerRenderer` | Replace the band label with your own node |

> Set `id` explicitly when two groups share a label, or when the label is translated and a saved view must survive the translation.

### Collapsible groups

```ts
{
  header: 'Amounts',
  collapsible: true,
  collapsed: true,
  children: [
    { field: 'gross', header: 'Gross', display: { groupShow: 'always' } },
    { field: 'net', header: 'Net', display: { groupShow: 'expanded' } },
    { field: 'tax', header: 'Tax', display: { groupShow: 'expanded' } },
  ],
}
```

`display.groupShow` decides which children survive the fold:

| `groupShow` | Visible when |
| --- | --- |
| `'always'` *(default)* | Expanded and collapsed alike |
| `'expanded'` | Only while the group is expanded |
| `'collapsed'` | Only while the group is collapsed — the summary column |

If no child survives the fold, the **first child is promoted** to `'always'` and the grid warns. A group that collapses to nothing has no UI route back.

> Two keys rather than one, because "can it fold" and "does it start folded" are independent facts. And `groupShow` names the *column's* visibility rather than the group's state, so `'collapsed'` reads as "visible while collapsed" and means exactly that.

Band height is `appearance.groupHeaderHeight` (default 36) per level. `appearance.stickyGroupLabels` (default `true`) keeps a band label on screen while its columns scroll under it.

> **`display.groupShow` is COLUMN grouping — the banded headers. `ColumnDef.group` is ROW grouping.** The two words collide and nothing else in the API does; see [Row Grouping](/docs/grouping).

---

## Letting users move columns

With `ColumnReorderModule` registered (`AllModules` contains it), users can rearrange the columns themselves. It is **on by default**.

| How | What it does |
| --- | --- |
| Drag a header | A line shows where the column will land |
| Drag a column group's heading | Moves the whole group |
| Drop a column on the pinned area | Pins it. Dragging it out unpins it |
| `Shift`+`←` / `Shift`+`→` on a focused header | Moves the column one place |
| **Move left** / **Move right** in the [column menu](/docs/menus-and-clipboard#the-column-menu) | The same, and the way to do it on a touch screen |

A column stays inside its [column group](#multi-level-column-groups). When nothing is pinned yet there is no pinned area to drop on, so pin the first column from the column menu.

```ts
columnReorder: false                                          // off for the whole grid
{ field: 'id', header: 'ID', display: { movable: false } }    // off for one column
```

`onColumnReorder` in [Events](/docs/events#column-state-changes) reports the new order. To remember it between visits, see [Grid state](/docs/localization-and-state#grid-state).

---

## Letting the grid make the columns

Leave `columns` out and the grid makes one per field, from the first 100 rows:

```ts
import { createGrid, AllModules } from '@elitegrid/__FW__'

const grid = createGrid({ modules: [AllModules], data })
```

- `firstName` and `first_name` both become the header "First Name".
- Number, date and boolean fields get the matching [filter](/docs/filtering#filter-types--the-filter-group-on-a-column).
- A nested object becomes a [column group](#multi-level-column-groups).

To adjust the result, call `generateColumns` yourself:

```ts
import { createGrid, generateColumns, AllModules } from '@elitegrid/__FW__'

const grid = createGrid<Employee>({
  modules: [AllModules],
  columns: generateColumns(data, {
    salary: { header: 'Pay' }, // change one column
    internalNote: false,       // leave one out
  }),
  data,
})
```

> The columns are made **once**, when the first rows arrive. Rows that arrive later with new fields do not add columns. Use `api.setColumns(generateColumns(rows))` for that.
>
> `columns: []` is not the same as leaving `columns` out. An empty list means "no columns".

---

## Merged and wide cells

### One tall cell for equal values

```ts
{ field: 'department', header: 'Department', display: { mergeRows: true } }
```

Neighbouring rows with the same value show as one tall cell, and its label stays in view while you scroll through a long block. **Only neighbours merge, so sort by the column first.** Blank cells never merge.

For a rule of your own, pass a function. It receives two rows that are next to each other:

```ts
display: {
  mergeRows: (above, row) =>
    above.company === row.company && above.department === row.department,
}
```

> **Only the picture is merged.** Every row keeps its own value and its own cell. An edit changes one row, the arrow keys move one row at a time, and copy and CSV export include the value on every row.

Change the line around a block with the `--eg-merge-border` CSS variable.

### One wide cell across columns

```ts
{
  field: 'name',
  header: 'Name',
  display: { spanTo: (row) => (row.isSubtotal ? 'status' : null) },
}
```

`spanTo` returns the **id of the last column to cover**, or `null` for an ordinary cell. Because you name a column instead of counting, the cell still ends in the same place when the user hides a column in between. A wide cell never crosses a pinned edge.

---

## Very large whole numbers (BigInt)

JavaScript numbers lose accuracy above 9,007,199,254,740,991. If your IDs or amounts go past that, use `BigInt` values. They need no setup:

```ts
const data = [
  { id: 1, account: 9007199254740993n },
  { id: 2, account: 9007199254740994n },
]

columns: [{ field: 'account', header: 'Account', filter: { type: 'number' } }]
```

Showing, sorting, filtering, editing, and the `sum`, `min` and `max` totals are all exact. Plain numbers and BigInts can sit in the same column.

---

## Column virtualization

Only the columns near the viewport are in the DOM, which is what keeps an 80-column grid fast. On by default.

```ts
scroll: {
  bufferSize: 10,        // extra ROWS either side — default 10
  columnBufferSize: 1,   // extra COLUMNS either side — default 1
  virtualizeColumns: true, // default
}
```

`columnBufferSize` is deliberately far smaller than `bufferSize`: a column is much wider than a row is tall, so one per side is a comparable pixel cushion.

Turn `virtualizeColumns` off when an off-screen cell must still exist in the DOM — a test that queries every cell, or a CSS selector that spans the whole row.

> Named positively on purpose: `virtualizeColumns: true` means columns *are* virtualized, so turning it off reads as what it does. And `columnBufferSize` means a grid that flickers on fast horizontal scroll can widen the cushion instead of giving up virtualization entirely.

---

## Changing columns at runtime

Passing a different `columns` array to your component does not change a grid that already exists. Use the [Grid API](/docs/grid-api).

### Replacing or adding columns

```ts
api.setColumns(orderColumns) // replace them all

api.setColumns((current) => [...current, { field: 'email', header: 'Email' }]) // add one
```

The list you give is the whole list. A column that is not in it is removed, together with its sort, filter and grouping.

For a column that stays, **what the user changed is kept**: its width, order, pinning, visibility, sort and filter. The exception is a setting you changed yourself in the new definition, where yours wins. Columns are matched by id, which is the `field` unless you set one.

> A column that is removed and added again later is a new column. To take one away for a while, hide it with `setColumnVisible()`.

### Changing one setting

```ts
api.setColumnVisible('internalNotes', true) // show a hidden column
api.setColumnWidth('name', 300)             // resize programmatically
api.setColumnPinned('name', 'left')         // pin/unpin
api.moveColumn('email', 0)                  // reorder to first position
```

You can also save and restore the whole column layout (widths, order, pinning, visibility):

```ts
const layout = api.getColumnState()   // save (e.g. to localStorage)
api.applyColumnState(layout)          // restore later
```

> **Why this matters:** `getColumnState()` returns a plain, serializable object describing how the user has arranged their columns. "Serializable" means it can be turned into a string with `JSON.stringify` and stored anywhere — most commonly the browser's `localStorage`. On the next visit you read it back and call `applyColumnState()` so the user's preferred layout is remembered:
>
> ```ts
> // Save whenever the layout changes
> localStorage.setItem('grid-layout', JSON.stringify(api.getColumnState()))
>
> // Restore on startup
> const saved = localStorage.getItem('grid-layout')
> if (saved) api.applyColumnState(JSON.parse(saved))
> ```

---

## Full example — a well-configured column set

```ts
const grid = createGrid<Employee>({
  modules: [AllModules],
  columns: [
    {
      field: 'id',
      header: 'ID',
      size: { width: 70, resizable: false },
      display: { pinned: 'left' },
    },
    {
      field: 'name',
      header: 'Name',
      size: { flex: 2, minWidth: 140 },
      display: { pinned: 'left' },
    },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1, minWidth: 110 },
    },
    {
      field: 'email',
      header: 'Email',
      size: { flex: 3, minWidth: 180 },
    },
    {
      field: 'internalRating',
      header: 'Rating',
      display: { visible: false }, // hidden until toggled on
    },
  ],
  data: employees,
})
```

---

Next: [03 · Sorting](/docs/sorting)
