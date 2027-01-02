# Aligned Grids

`alignGrids()` keeps two or more grids in line. Resize, move, hide or pin a column in one and the others follow. Scroll one sideways and the others scroll with it.

The usual reason is a **totals grid under the main one**, or two periods of the same report one above the other.

It is a plain function, not a module, and it is only in your bundle if you import it.

---

## A totals grid under the main grid

::: react

```tsx
import { useEffect } from 'react'
import { alignGrids, useCreateGrid, Grid, AllModules, type ColumnDef } from '@elitegrid/react'

interface Order { id: string; customer: string; net: number; tax: number }

const columns: ColumnDef<Order>[] = [
  { field: 'customer', header: 'Customer', size: { width: 220 } },
  { field: 'net', header: 'Net', size: { width: 140 } },
  { field: 'tax', header: 'Tax', size: { width: 140 } },
]

export function Orders({ rows, sum }: { rows: Order[]; sum: Order }) {
  const orders = useCreateGrid<Order>({ modules: [AllModules], columns, data: rows })
  const totals = useCreateGrid<Order>({
    modules: [AllModules],
    columns,
    data: [sum],
    appearance: { headerHeight: 0 }, // no second header
  })

  // Return the result: it is the function that stops the alignment.
  useEffect(() => alignGrids(orders, totals), [orders, totals])

  return (
    <>
      <div style={{ height: 400 }}><Grid grid={orders} /></div>
      <div style={{ height: 60 }}><Grid grid={totals} /></div>
    </>
  )
}
```

:::

::: vue

```vue
<script setup lang="ts">
import { alignGrids, useCreateGrid, Grid, AllModules, type ColumnDef } from '@elitegrid/vue'

interface Order { id: string; customer: string; net: number; tax: number }
const props = defineProps<{ rows: Order[]; sum: Order }>()

const columns: ColumnDef<Order>[] = [
  { field: 'customer', header: 'Customer', size: { width: 220 } },
  { field: 'net', header: 'Net', size: { width: 140 } },
  { field: 'tax', header: 'Tax', size: { width: 140 } },
]

const orders = useCreateGrid<Order>({ modules: [AllModules], columns, data: props.rows })
const totals = useCreateGrid<Order>({
  modules: [AllModules],
  columns,
  data: [props.sum],
  appearance: { headerHeight: 0 }, // no second header
})
alignGrids(orders, totals)
</script>

<template>
  <div style="height: 400px"><Grid :grid="orders" /></div>
  <div style="height: 60px"><Grid :grid="totals" /></div>
</template>
```

:::

::: svelte

```svelte
<script lang="ts">
  import { alignGrids, useCreateGrid, Grid, AllModules, type ColumnDef } from '@elitegrid/svelte'

  interface Order { id: string; customer: string; net: number; tax: number }
  let { rows, sum }: { rows: Order[]; sum: Order } = $props()

  const columns: ColumnDef<Order>[] = [
    { field: 'customer', header: 'Customer', size: { width: 220 } },
    { field: 'net', header: 'Net', size: { width: 140 } },
    { field: 'tax', header: 'Tax', size: { width: 140 } },
  ]

  const orders = useCreateGrid<Order>({ modules: [AllModules], columns, data: rows })
  const totals = useCreateGrid<Order>({
    modules: [AllModules],
    columns,
    data: [sum],
    appearance: { headerHeight: 0 }, // no second header
  })
  alignGrids(orders, totals)
</script>

<div style="height: 400px"><Grid grid={orders} /></div>
<div style="height: 60px"><Grid grid={totals} /></div>
```

:::

::: angular

```ts
import { Component } from '@angular/core'
import { alignGrids, injectCreateGrid, Grid, AllModules, type ColumnDef } from '@elitegrid/angular'

interface Order { id: string; customer: string; net: number; tax: number }

const columns: ColumnDef<Order>[] = [
  { field: 'customer', header: 'Customer', size: { width: 220 } },
  { field: 'net', header: 'Net', size: { width: 140 } },
  { field: 'tax', header: 'Tax', size: { width: 140 } },
]

const rows: Order[] = [
  { id: '1', customer: 'Acme', net: 1200, tax: 240 },
  { id: '2', customer: 'Globex', net: 800, tax: 160 },
]
const sum: Order = { id: 'total', customer: 'Total', net: 2000, tax: 400 }

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="height: 400px"><eg-grid [grid]="orders" /></div>
    <div style="height: 60px"><eg-grid [grid]="totals" /></div>
  `,
})
export class Orders {
  readonly orders = injectCreateGrid<Order>({ modules: [AllModules], columns, data: rows })
  readonly totals = injectCreateGrid<Order>({
    modules: [AllModules],
    columns,
    data: [sum],
    appearance: { headerHeight: 0 }, // no second header
  })

  constructor() {
    alignGrids(this.orders, this.totals)
  }
}
```

:::

::: vanilla

```ts
import { alignGrids, createGrid, mount, AllModules } from '@elitegrid/vanilla'

const columns = [
  { field: 'customer', header: 'Customer', size: { width: 220 } },
  { field: 'net', header: 'Net', size: { width: 140 } },
  { field: 'tax', header: 'Tax', size: { width: 140 } },
]

const orders = createGrid({ modules: [AllModules], columns, data: rows })
const totals = createGrid({
  modules: [AllModules],
  columns,
  data: [sum],
  appearance: { headerHeight: 0 }, // no second header
})

// <div id="orders" style="height: 400px"></div>
// <div id="totals" style="height: 60px"></div>
mount(orders, document.getElementById('orders'))
mount(totals, document.getElementById('totals'))
alignGrids(orders, totals)
```

:::

---

## What is shared, and what is not

| Shared | Each grid keeps its own |
| --- | --- |
| Column widths, order, visibility and pinning | Rows |
| Folded [column groups](/docs/columns#multi-level-column-groups) | Sort and filters |
| Sideways scroll position | Selection, editing and vertical scroll |

When you call it, the other grids take over the **first** grid's columns. After that, whichever grid the user changes leads.

Columns are matched by id, which is the `field` unless you set one. A column that only some of the grids have is left alone.

---

## Stopping

`alignGrids()` returns a function that ends the alignment:

```ts
const stop = alignGrids(orders, totals)
stop()
```

It also ends by itself when one of the grids is destroyed.

---

## Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| The columns are offset by a fixed amount | One grid has checkboxes or row numbers and the other does not | Give every aligned grid the same `selection.showCheckboxes` and `rowNumbers` |
| The second grid still shows a header | `headerHeight` is not `0` | Set `appearance: { headerHeight: 0 }` on it |
| You only need a fixed total row, not a second grid | — | Use [pinned rows](/docs/row-features#pinned-top-and-bottom-rows) |

---

Next: [Menus & Clipboard](/docs/menus-and-clipboard)
