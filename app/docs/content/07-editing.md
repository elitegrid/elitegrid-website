# 07 · Inline Editing

Inline editing lets users change cell values directly in the grid. You enable it **both** at the grid level (`editing` group) **and** per column (`edit` group on each column you want editable).

> **"Inline" means in place.** Instead of opening a separate form or modal to change a value, the cell itself turns into an input box where it sits. The user types, presses Enter, and the cell goes back to showing text — no page change.

> **The two switches.** Editing needs *both* a grid-level master switch (`editing.enabled`) **and** a per-column opt-in (`edit.enabled` on each column). This is deliberate: you almost never want *every* column editable (an ID or a computed total shouldn't be), so the grid makes you say which ones are.

### The edit lifecycle (start → commit → cancel)

Every edit moves through the same three stages. Knowing their names makes the events and API later in the chapter obvious:

1. **Start** — the editor opens on a cell (double-click, or your API call).
2. **Commit** — the user accepts the change (Enter or Tab). The new value is validated and, if valid, saved into the grid's copy of the data.
3. **Cancel** — the user backs out (Escape) and the old value is kept.

---

## Step 1 — Enable editing on the grid

```ts
const grid = createGrid<Employee>({
  modules: [EditModule],
  columns,
  data,
  editing: {
    enabled: true,
    trigger: 'doubleClick',  // or 'click'
  },
})
```

### Grid-level editing options

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `false` | Master switch for editing |
| `trigger` | `'click' \| 'doubleClick'` | `'doubleClick'` | How a user opens the editor |
| `confirmOnEnter` | `boolean` | `true` | **Enter** saves the cell |
| `cancelOnEscape` | `boolean` | `true` | **Escape** discards the change |
| `moveOnTab` | `boolean` | `true` | **Tab** saves and moves to the next editable cell |
| `undo` | `boolean` | `true` | Undo and redo with the keyboard. See [Undo and redo](#undo-and-redo) |

---

## Step 2 — Mark columns editable with the `edit` group

A cell is only editable if its column has `edit.enabled`. The editor `type` decides what UI appears.

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `enabled` | `boolean \| (row) => boolean` | `false` | Allow editing (can be per-row) |
| `type` | `'text' \| 'textarea' \| 'number' \| 'dropdown' \| 'date' \| 'boolean'` | `'text'` | Editor UI |
| `options` | `string[]` | — | Choices for `dropdown` type |
| `min` / `max` | `number` | — | Bounds for `number` type |
| `minDate` / `maxDate` | `Date` | — | Bounds for `date` type |
| `parser` | `(raw: string) => unknown` | — | Convert the typed string into your data type |
| `validator` | `(value, row) => string \| null \| Promise<...>` | — | Return an error message, or `null` if valid |

> **Why a `parser`?** Every `<input>` element hands you back a **string**, even for a number field — typing `42` gives you the text `"42"`, not the number `42`. A `parser` is a small function that converts that raw string into the shape your data actually uses, so `row.salary` stays a real number you can do math on. Without it you can end up with `"42"` (string) where you expected `42` (number), which breaks sorting and arithmetic.

### Text editor

```ts
{ field: 'name', header: 'Name', edit: { enabled: true, type: 'text' } }
```

### Number editor with bounds and a parser

The `parser` turns the typed string into a real number before it's stored:

```ts
{
  field: 'salary',
  header: 'Salary',
  edit: {
    enabled: true,
    type: 'number',
    min: 0,
    max: 1_000_000,
    parser: (raw) => Number(raw),
  },
}
```

> Number editors get **built-in validation** automatically: non-numbers and values outside `min`/`max` are rejected with a clear message before your own validator runs.

### Dropdown editor

```ts
{
  field: 'department',
  header: 'Department',
  edit: {
    enabled: true,
    type: 'dropdown',
    options: ['Engineering', 'Design', 'Marketing', 'HR'],
  },
}
```

### Date editor

Date editors use **local time** (so a date never shifts by a day across timezones) and respect `minDate`/`maxDate`:

```ts
{
  field: 'joinDate',
  header: 'Join Date',
  edit: {
    enabled: true,
    type: 'date',
    minDate: new Date('2010-01-01'),
    maxDate: new Date(),
  },
}
```

### Boolean editor

A boolean editor toggles the value on a single click — no extra UI:

```ts
{ field: 'active', header: 'Active', edit: { enabled: true, type: 'boolean' } }
```

---

### Textarea editor (multi-line)

```ts
{
  field: 'notes',
  header: 'Notes',
  edit: { enabled: true, type: 'textarea', maxLength: 500 },
}
```

**It commits on `Ctrl`/`Cmd`+`Enter`, not plain `Enter`** — plain `Enter` has to insert a newline. `Escape` still cancels.

Pair it with `display: { wrap: true }` if you want the committed text to be readable in the cell afterwards. See [Row Features](/docs/row-features#rows-that-size-themselves).

---

## Custom editors

When none of the six built-in types fits — a colour picker, an autocomplete, a currency control with a symbol — supply your own:

::: react

```tsx
import type { CellEditor } from '@elitegrid/react'

const CurrencyEditor: CellEditor<Invoice> = ({
  value,
  row,
  onChange,
  commit,
  cancel,
  isValid,
  validationError,
  colWidth,
}) => (
  <div style={{ width: colWidth }}>
    <input
      autoFocus
      value={String(value ?? '')}
      onChange={(e) => onChange(Number(e.target.value))}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit()
        if (e.key === 'Escape') cancel()
      }}
      aria-invalid={!isValid}
    />
    {validationError && <span role="alert">{validationError}</span>}
  </div>
)

{
  field: 'amount',
  header: 'Amount',
  edit: { enabled: true, type: 'number', min: 0, editor: CurrencyEditor },
}
```

:::

::: vue

```ts
import type { CellEditor } from '@elitegrid/__FW__'

const CurrencyEditor: CellEditor<Invoice> = defineComponent({
  // Declare only the params you use — they arrive as props.
  props: ['value', 'row', 'onChange', 'commit', 'cancel', 'isValid', 'validationError', 'colWidth'],
  setup(props) {
    return () =>
      h('div', { style: { width: `${props.colWidth}px` } }, [
        h('input', {
          value: String(props.value ?? ''),
          'aria-invalid': !props.isValid,
          onInput: (e: Event) =>
            props.onChange!(Number((e.target as HTMLInputElement).value)),
          onKeydown: (e: KeyboardEvent) => {
            if (e.key === 'Enter') props.commit!()
            if (e.key === 'Escape') props.cancel!()
          },
        }),
        props.validationError &&
          h('span', { role: 'alert' }, [props.validationError]),
      ])
  },
})

{
  field: 'amount',
  header: 'Amount',
  edit: { enabled: true, type: 'number', min: 0, editor: CurrencyEditor },
}
```

:::

::: vanilla

```ts
import type { CellEditor } from '@elitegrid/__FW__'

const CurrencyEditor: CellEditor<Invoice> = (params) => {
  const el = document.createElement('div')
  el.style.width = `${params.colWidth}px`

  const input = document.createElement('input')
  input.value = String(params.value ?? '')
  input.addEventListener('input', () => params.onChange(Number(input.value)))
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') params.commit()
    if (e.key === 'Escape') params.cancel()
  })

  const error = document.createElement('span')
  error.setAttribute('role', 'alert')

  el.append(input, error)
  input.focus()

  return {
    el,
    // Called on every value or validity change, so the error text and
    // aria-invalid stay in step with the engine's validators.
    update(next) {
      input.setAttribute('aria-invalid', String(!next.isValid))
      error.textContent = next.validationError ?? ''
    },
  }
}

{
  field: 'amount',
  header: 'Amount',
  edit: { enabled: true, type: 'number', min: 0, editor: CurrencyEditor },
}
```

:::

::: svelte

An editor is a Svelte component. Every param arrives as a prop — destructure only the ones you use:

```svelte
<!-- CurrencyEditor.svelte -->
<script lang="ts">
  import type { CellEditorParams } from '@elitegrid/svelte'

  let { value, onChange, commit, cancel, isValid, validationError, colWidth }: CellEditorParams<Invoice> =
    $props()
</script>

<div style:width="{colWidth}px">
  <!-- svelte-ignore a11y_autofocus -->
  <input
    autofocus
    value={String(value ?? '')}
    aria-invalid={!isValid}
    oninput={(e) => onChange(Number(e.currentTarget.value))}
    onkeydown={(e) => {
      if (e.key === 'Enter') commit()
      if (e.key === 'Escape') cancel()
    }}
  />
  {#if validationError}<span role="alert">{validationError}</span>{/if}
</div>
```

```ts
import CurrencyEditor from './CurrencyEditor.svelte'

{
  field: 'amount',
  header: 'Amount',
  edit: { enabled: true, type: 'number', min: 0, editor: CurrencyEditor },
}
```

:::

::: angular

An editor is a standalone component. Every param arrives as an `@Input()` of the same name — declare only the ones you use:

```ts
import { Component, Input } from '@angular/core'
import type { CellEditorParams } from '@elitegrid/angular'

@Component({
  selector: 'app-currency-editor',
  standalone: true,
  template: `
    <div [style.width.px]="colWidth">
      <input
        autofocus
        [value]="value ?? ''"
        [attr.aria-invalid]="!isValid"
        (input)="onChange(+$any($event.target).value)"
        (keydown.enter)="commit()"
        (keydown.escape)="cancel()"
      />
      @if (validationError) {
        <span role="alert">{{ validationError }}</span>
      }
    </div>
  `,
})
export class CurrencyEditor {
  @Input() value: unknown
  @Input() isValid = true
  @Input() validationError: string | null = null
  @Input() colWidth = 0
  @Input() onChange!: CellEditorParams<Invoice>['onChange']
  @Input() commit!: CellEditorParams<Invoice>['commit']
  @Input() cancel!: CellEditorParams<Invoice>['cancel']
}
```

```ts
{
  field: 'amount',
  header: 'Amount',
  edit: { enabled: true, type: 'number', min: 0, editor: CurrencyEditor },
}
```

> Use `@Input()` decorators, not signal `input()`: the grid sets inputs by name through `NgComponentOutlet`.

:::

### Pass the component, not a string

`editor` takes the component itself. Rename it and the compiler follows you.

### Keep `type` set

**`type` keeps governing validation; it stops deciding what is rendered.** A custom numeric editor should still set `type: 'number'` to inherit the `min`/`max` checks. Leave it unset and it falls back to `'text'`, where those never run.

### What the editor receives

| `params` | What it is |
| --- | --- |
| `value` | The live value — changes as the user types |
| `row` | The row being edited. Plain `TData` — no `._id` or `._data` to unwrap |
| `cell` | The cell's position |
| `isValid` / `validationError` | Validation state, owned by the grid |
| `colWidth` / `rowHeight` | Geometry of the cell being replaced, so you can size to it |
| `onChange(value)` | Push a new value into the engine. Triggers validation |
| `commit()` | Save and close |
| `cancel()` | Discard and close |
| `moveFocus('next' \| 'prev')` | Commit, then move the edit to the adjacent editable cell |

### The grid keeps the traps

`commit()` and `cancel()` are **no-ops if this edit session already committed**, and that guard lives in the grid rather than in your editor — so a custom editor cannot double-commit on blur-after-Tab. Tab traversal is handled for you too.

Calling `onChange` runs the same validator chain a built-in editor would, so `edit.validator` keeps working unchanged against your editor:

```ts
{
  field: 'amount',
  header: 'Amount',
  edit: {
    enabled: true,
    type: 'number',
    editor: CurrencyEditor,
    validator: (value) => (Number(value) > 1_000_000 ? 'Too large' : null),
  },
}
```

> A validator may return a promise, so an async uniqueness check is a `validator`, not something you wire into the editor yourself.

---

## Per-row editable cells

`edit.enabled` can be a **function** that receives the row and returns `true`/`false`. This lets you allow editing only on some rows — e.g. you can't edit the salary of an inactive employee:

```ts
{
  field: 'salary',
  header: 'Salary',
  edit: {
    enabled: (row) => row.active,   // only active employees are editable
    type: 'number',
  },
}
```

---

## Validation

**Validation** is checking that what the user typed is acceptable *before* it is saved. A `validator` is your function for that check. The convention is simple but easy to get backwards, so read it carefully:

- Return a **string** → that string is the **error message**, and the value is **rejected**.
- Return **`null`** → the value is **accepted**.

(Think "return the problem, or `null` if there's no problem.")

Validators can also be **async** — they may return a `Promise`. "Async" means the answer might not be ready immediately; for example you might call your server to check whether an email is already taken. The grid waits for the promise to resolve before deciding. While it waits, the editor stays open.

```ts
{
  field: 'name',
  header: 'Name',
  edit: {
    enabled: true,
    type: 'text',
    validator: (value) => {
      if (!value || String(value).trim() === '') return 'Name is required'
      if (String(value).length > 50) return 'Name is too long'
      return null  // valid
    },
  },
}
```

Cross-field validation is possible because the validator also receives the full `row`:

```ts
validator: (value, row) => {
  if (row.active && !value) return 'Active employees must have a value'
  return null
}
```

When validation fails, a red tooltip appears under the editor and the value is not saved.

---

## Reacting to edits

Three events fire across the edit lifecycle:

```ts
events: {
  onEditStart: (rowId, field) => {
    console.log(`Editing ${field} on row ${rowId}`)
  },
  onEditCommit: (rowId, field, value) => {
    console.log(`Saved ${field} = ${value} on row ${rowId}`)
    // 👉 This is where you'd persist the change to your server
  },
  onEditCancel: (rowId, field) => {
    console.log(`Cancelled editing ${field} on row ${rowId}`)
  },
}
```

> **Important:** Editing updates the grid's in-memory copy of the data so the UI stays in sync. To persist changes to a database, do it in `onEditCommit`.

---

## Undo and redo

Undo is **on by default** when editing is on:

| Key | Action |
| --- | --- |
| `Ctrl`/`Cmd`+`Z` | Undo the last cell edit, and scroll to it |
| `Ctrl`/`Cmd`+`Shift`+`Z`, or `Ctrl`+`Y` | Redo it |

The last 100 edits are kept. Sorting, filtering and turning the page do not lose them. Loading new data with `setData()` or `refreshData()` clears them.

### Your own undo buttons

```ts
api.undo()     // → false when there was nothing to undo
api.redo()
api.canUndo()  // → boolean
api.canRedo()

events: {
  // enable and disable your two buttons
  onEditHistoryChange: ({ canUndo, canRedo }) => {
    undoButton.disabled = !canUndo
    redoButton.disabled = !canRedo
  },
}
```

### Saving an undo to your server

An undo or redo also fires `onEditCommit`, so a handler that saves edits saves these too. The fourth argument says which it was:

```ts
onEditCommit: (rowId, field, value, source) => {
  save(rowId, field, value)                    // the same for all three
  if (source === 'undo') toast('Edit undone')  // 'undo', 'redo', or not passed
}
```

> **Does your app have its own undo?** Set `editing: { enabled: true, undo: false }`, or one keystroke undoes twice.

Only edits the user made in a cell are undone. Changes from `api.updateRow()` or `applyTransaction()` are not.

---

## Controlling the editor from code (the API)

```ts
api.startEditing('42', 'salary')  // open the editor on row 42's salary cell
api.stopEditing(true)             // close and SAVE
api.stopEditing(false)            // close and DISCARD
api.isEditing()                   // → boolean
api.getEditingCell()              // → { rowId, columnId, rowIndex, columnIndex } | null
```

---

## Keyboard shortcuts while editing

| Key | Action (when enabled) |
| --- | --- |
| **Enter** | Save the cell (`confirmOnEnter`) |
| **Escape** | Cancel the edit (`cancelOnEscape`) |
| **Tab** | Save and jump to the next editable cell (`moveOnTab`) |

---

## Live example

::: react

Double-click a cell to edit it. `salary` has a `validator` that rejects negative numbers; `department` uses a `dropdown` editor instead of free text.

```ts
import { createGrid, EditModule, Grid } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Employee {
  id: number
  name: string
  department: string
  salary: number
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', salary: 120000 },
  { id: 2, name: 'Alan Turing', department: 'Research', salary: 135000 },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', salary: 128000 },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', salary: 131000 },
  { id: 5, name: 'Katherine Johnson', department: 'Research', salary: 118000 },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', salary: 142000 },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', salary: 125000 },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', salary: 133000 },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', salary: 129000 },
  { id: 10, name: 'Radia Perlman', department: 'Research', salary: 121000 },
]

const grid = createGrid<Employee>({
  modules: [EditModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 }, edit: { enabled: true, type: 'text' } },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1.5 },
      edit: { enabled: true, type: 'dropdown', options: ['Engineering', 'Research', 'Product', 'Design'] },
    },
    {
      field: 'salary',
      header: 'Salary',
      display: { formatter: (v) => `$${Number(v).toLocaleString()}` },
      edit: {
        enabled: true,
        type: 'number',
        validator: (value) => (Number(value) < 0 ? 'Salary cannot be negative' : null),
      },
    },
  ],
  data: employees,
  editing: { enabled: true, trigger: 'doubleClick', confirmOnEnter: true, cancelOnEscape: true, moveOnTab: true },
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

Double-click a cell to edit it. `salary` has a `validator` that rejects negative numbers; `department` uses a `dropdown` editor instead of free text. Written as `defineComponent` + `h()`, per the note in [Getting Started](/docs/getting-started#try-it-live).

```ts
import { defineComponent, h } from 'vue'
import { createGrid, EditModule, Grid } from '@elitegrid/__FW__'

interface Employee {
  id: number
  name: string
  department: string
  salary: number
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', salary: 120000 },
  { id: 2, name: 'Alan Turing', department: 'Research', salary: 135000 },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', salary: 128000 },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', salary: 131000 },
  { id: 5, name: 'Katherine Johnson', department: 'Research', salary: 118000 },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', salary: 142000 },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', salary: 125000 },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', salary: 133000 },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', salary: 129000 },
  { id: 10, name: 'Radia Perlman', department: 'Research', salary: 121000 },
]

const grid = createGrid<Employee>({
  modules: [EditModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 }, edit: { enabled: true, type: 'text' } },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1.5 },
      edit: { enabled: true, type: 'dropdown', options: ['Engineering', 'Research', 'Product', 'Design'] },
    },
    {
      field: 'salary',
      header: 'Salary',
      display: { formatter: (v) => `$${Number(v).toLocaleString()}` },
      edit: {
        enabled: true,
        type: 'number',
        validator: (value) => (Number(value) < 0 ? 'Salary cannot be negative' : null),
      },
    },
  ],
  data: employees,
  editing: { enabled: true, trigger: 'doubleClick', confirmOnEnter: true, cancelOnEscape: true, moveOnTab: true },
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

Double-click a cell to edit it. `salary` has a `validator` that rejects negative numbers; `department` uses a `dropdown` editor instead of free text.

```ts
import { createGrid, EditModule, mount } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

interface Employee {
  id: number
  name: string
  department: string
  salary: number
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', salary: 120000 },
  { id: 2, name: 'Alan Turing', department: 'Research', salary: 135000 },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', salary: 128000 },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', salary: 131000 },
  { id: 5, name: 'Katherine Johnson', department: 'Research', salary: 118000 },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', salary: 142000 },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', salary: 125000 },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', salary: 133000 },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', salary: 129000 },
  { id: 10, name: 'Radia Perlman', department: 'Research', salary: 121000 },
]

const grid = createGrid<Employee>({
  modules: [EditModule],
  columns: [
    { field: 'name', header: 'Name', size: { flex: 1.5 }, edit: { enabled: true, type: 'text' } },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1.5 },
      edit: { enabled: true, type: 'dropdown', options: ['Engineering', 'Research', 'Product', 'Design'] },
    },
    {
      field: 'salary',
      header: 'Salary',
      display: { formatter: (v) => `$${Number(v).toLocaleString()}` },
      edit: {
        enabled: true,
        type: 'number',
        validator: (value) => (Number(value) < 0 ? 'Salary cannot be negative' : null),
      },
    },
  ],
  data: employees,
  editing: { enabled: true, trigger: 'doubleClick', confirmOnEnter: true, cancelOnEscape: true, moveOnTab: true },
})

const container = document.getElementById('grid-container')!
container.style.cssText = 'height:440px'
mount(grid, container)
```

[[LIVE_DEMO:vanilla:0]]

:::

::: svelte

Double-click a cell to edit it. `salary` has a `validator` that rejects negative numbers; `department` uses a `dropdown` editor instead of free text.

```svelte
<script lang="ts">
  import { useCreateGrid, EditModule, Grid } from '@elitegrid/svelte'

  interface Employee {
    id: number
    name: string
    department: string
    salary: number
  }

  const employees: Employee[] = [
    { id: 1, name: 'Ada Lovelace', department: 'Engineering', salary: 120000 },
    { id: 2, name: 'Alan Turing', department: 'Research', salary: 135000 },
    { id: 3, name: 'Grace Hopper', department: 'Engineering', salary: 128000 },
    { id: 4, name: 'Margaret Hamilton', department: 'Engineering', salary: 131000 },
    { id: 5, name: 'Katherine Johnson', department: 'Research', salary: 118000 },
    { id: 6, name: 'Linus Torvalds', department: 'Engineering', salary: 142000 },
    { id: 7, name: 'Tim Berners-Lee', department: 'Research', salary: 125000 },
    { id: 8, name: 'Barbara Liskov', department: 'Engineering', salary: 133000 },
    { id: 9, name: 'Dennis Ritchie', department: 'Engineering', salary: 129000 },
    { id: 10, name: 'Radia Perlman', department: 'Research', salary: 121000 },
  ]

  const grid = useCreateGrid<Employee>({
    modules: [EditModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 1.5 }, edit: { enabled: true, type: 'text' } },
      {
        field: 'department',
        header: 'Department',
        size: { flex: 1.5 },
        edit: { enabled: true, type: 'dropdown', options: ['Engineering', 'Research', 'Product', 'Design'] },
      },
      {
        field: 'salary',
        header: 'Salary',
        display: { formatter: (v) => `${Number(v).toLocaleString()}` },
        edit: {
          enabled: true,
          type: 'number',
          validator: (value) => (Number(value) < 0 ? 'Salary cannot be negative' : null),
        },
      },
    ],
    data: employees,
    editing: { enabled: true, trigger: 'doubleClick', confirmOnEnter: true, cancelOnEscape: true, moveOnTab: true },
  })
</script>

<div style="height: 440px">
  <Grid {grid} />
</div>
```

:::

::: angular

Double-click a cell to edit it. `salary` has a `validator` that rejects negative numbers; `department` uses a `dropdown` editor instead of free text.

```ts
import { Component } from '@angular/core'
import { Grid, injectCreateGrid, EditModule } from '@elitegrid/angular'

interface Employee {
  id: number
  name: string
  department: string
  salary: number
}

const employees: Employee[] = [
  { id: 1, name: 'Ada Lovelace', department: 'Engineering', salary: 120000 },
  { id: 2, name: 'Alan Turing', department: 'Research', salary: 135000 },
  { id: 3, name: 'Grace Hopper', department: 'Engineering', salary: 128000 },
  { id: 4, name: 'Margaret Hamilton', department: 'Engineering', salary: 131000 },
  { id: 5, name: 'Katherine Johnson', department: 'Research', salary: 118000 },
  { id: 6, name: 'Linus Torvalds', department: 'Engineering', salary: 142000 },
  { id: 7, name: 'Tim Berners-Lee', department: 'Research', salary: 125000 },
  { id: 8, name: 'Barbara Liskov', department: 'Engineering', salary: 133000 },
  { id: 9, name: 'Dennis Ritchie', department: 'Engineering', salary: 129000 },
  { id: 10, name: 'Radia Perlman', department: 'Research', salary: 121000 },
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
  readonly grid = injectCreateGrid<Employee>({
    modules: [EditModule],
    columns: [
      { field: 'name', header: 'Name', size: { flex: 1.5 }, edit: { enabled: true, type: 'text' } },
      {
        field: 'department',
        header: 'Department',
        size: { flex: 1.5 },
        edit: { enabled: true, type: 'dropdown', options: ['Engineering', 'Research', 'Product', 'Design'] },
      },
      {
        field: 'salary',
        header: 'Salary',
        display: { formatter: (v) => `${Number(v).toLocaleString()}` },
        edit: {
          enabled: true,
          type: 'number',
          validator: (value) => (Number(value) < 0 ? 'Salary cannot be negative' : null),
        },
      },
    ],
    data: employees,
    editing: { enabled: true, trigger: 'doubleClick', confirmOnEnter: true, cancelOnEscape: true, moveOnTab: true },
  })
}
```

:::

---

Next: [08 · Formatting Cell Values](/docs/formatting-values)
