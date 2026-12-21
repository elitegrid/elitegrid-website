# 15 · Full Working Example

::: react

This chapter ties every feature together into one realistic, copy-pasteable component: an **Employee** grid with sorting, filtering, pagination, multiple selection, inline editing with validation, value formatting, CSV export, a custom toolbar driven by the Grid API, and event logging.

```ts
import { useEffect, useState } from 'react'
import { createGrid, AllModules, Grid } from '@elitegrid/__FW__'
import type { GridAPI } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

// ── 1. The data shape ────────────────────────────────────────────────
interface Employee {
  id: number
  name: string
  department: string
  salary: number
  active: boolean
  joinDate: string // ISO 'YYYY-MM-DD'
}

const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance']

const employees: Employee[] = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `Employee ${i + 1}`,
  department: DEPARTMENTS[i % DEPARTMENTS.length]!,
  salary: 50_000 + (i % 50) * 1_000,
  active: i % 3 !== 0,
  joinDate: new Date(2015, i % 12, (i % 28) + 1).toISOString().split('T')[0]!,
}))

// ── 2. Create the grid ONCE, outside the component ───────────────────
const grid = createGrid<Employee>({
  modules: [AllModules],
  // unique ID field — `id` is the default, shown here for clarity
  rowId: 'id',

  columns: [
    {
      field: 'name',
      header: 'Name',
      size: { flex: 2, minWidth: 140 },
      display: { pinned: 'left' },
      filter: { type: 'text' },
      edit: {
        enabled: true,
        type: 'text',
        validator: (value) =>
          !value || String(value).trim() === '' ? 'Name is required' : null,
      },
    },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1, minWidth: 110 },
      filter: { type: 'text' },
      edit: { enabled: true, type: 'dropdown', options: DEPARTMENTS },
    },
    {
      field: 'salary',
      header: 'Salary',
      size: { flex: 1, minWidth: 100 },
      filter: { type: 'number' },
      display: {
        formatter: (v) => `$${Number(v).toLocaleString()}`,
        exportFormatter: (v) => String(v),
        cellClass: (v) => (Number(v) > 90_000 ? 'salary-high' : ''),
      },
      // only active employees' salaries are editable
      edit: {
        enabled: (row) => row.active,
        type: 'number',
        min: 0,
        max: 1_000_000,
        parser: (raw) => Number(raw),
      },
    },
    {
      field: 'active',
      header: 'Active',
      size: { flex: 1, minWidth: 90 },
      filter: { type: 'boolean' },
      display: { formatter: (v) => (v ? '✓ Active' : '✗ Inactive') },
      edit: { enabled: true, type: 'boolean' },
    },
    {
      field: 'joinDate',
      header: 'Join Date',
      size: { flex: 1, minWidth: 120 },
      display: {
        formatter: (v) =>
          v ? new Date(v as string).toLocaleDateString() : '—',
      },
      edit: {
        enabled: true,
        type: 'date',
        minDate: new Date('2010-01-01'),
        maxDate: new Date(),
      },
    },
  ],

  data: employees,

  sorting: { enabled: true, multiSort: true },
  filtering: { enabled: true },
  pagination: { enabled: true, pageSize: 25, pageSizeOptions: [25, 50, 100] },
  selection: { mode: 'multiple', selectAllScope: 'page' },
  editing: { enabled: true, trigger: 'doubleClick', moveOnTab: true },
  appearance: { rowHeight: 44, headerHeight: 48, rowStriping: true },
  accessibility: { gridLabel: 'Employee data grid', announceFocus: false },
  export: { filename: 'employees', scope: 'filtered' },
})

// ── 3. The component ─────────────────────────────────────────────────
export default function EmployeeGrid() {
  const [api, setApi] = useState<GridAPI<Employee> | null>(null)
  const [selectedCount, setSelectedCount] = useState(0)

  // Register events that need React state via updateEvents (avoids stale closures)
  useEffect(() => {
    grid.updateEvents({
      onReady: (a) => setApi(a),
      onSelectionChange: (rows) => setSelectedCount(rows.length),
      onEditCommit: (rowId, field, value) => {
        console.log(`Saved row ${rowId}: ${field} = ${value}`)
        // 👉 persist to your backend here
      },
    })
  }, [])

  const exportSelected = () =>
    api?.exportCSV({ filename: 'selected', scope: 'selected' })

  const deleteSelected = () => {
    if (!api) return
    api.deleteRows([...api.getSelectedIds()])
    api.deselectAll()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24 }}>
      {/* Custom toolbar driven by the Grid API */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <strong>{selectedCount} selected</strong>
        <button disabled={!api} onClick={() => api?.selectAll()}>Select all</button>
        <button disabled={!api} onClick={() => api?.deselectAll()}>Clear</button>
        <button disabled={!selectedCount} onClick={exportSelected}>Export selected</button>
        <button disabled={!selectedCount} onClick={deleteSelected}>Delete selected</button>
        <button disabled={!api} onClick={() => api?.exportCSV()}>Export all (filtered)</button>
        <button disabled={!api} onClick={() => api?.clearFilters()}>Clear filters</button>
      </div>

      {/* The grid — note the fixed-height wrapper */}
      <div style={{ height: 520, border: '1px solid #e5e7eb', borderRadius: 8 }}>
        <Grid grid={grid} />
      </div>
    </div>
  )
}
```

Add this CSS to your app for the conditional `salary-high` styling:

```css
.salary-high { color: #16a34a; font-weight: 600; }
```

:::

::: vue

This chapter ties every feature together into one realistic, copy-pasteable component: an **Employee** grid with sorting, filtering, pagination, multiple selection, inline editing with validation, value formatting, CSV export, a custom toolbar driven by the Grid API, and event logging.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { createGrid, AllModules, Grid, useSelectionState } from '@elitegrid/__FW__'
import type { GridAPI } from '@elitegrid/__FW__'
import '@elitegrid/__FW__/styles.css'

// ── 1. The data shape ────────────────────────────────────────────────
interface Employee {
  id: number
  name: string
  department: string
  salary: number
  active: boolean
  joinDate: string // ISO 'YYYY-MM-DD'
}

const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance']

const employees: Employee[] = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `Employee ${i + 1}`,
  department: DEPARTMENTS[i % DEPARTMENTS.length]!,
  salary: 50_000 + (i % 50) * 1_000,
  active: i % 3 !== 0,
  joinDate: new Date(2015, i % 12, (i % 28) + 1).toISOString().split('T')[0]!,
}))

// ── 2. Create the grid — directly in <script setup>, which only runs once ──
const api = ref<GridAPI<Employee> | null>(null)

const grid = createGrid<Employee>({
  modules: [AllModules],
  // unique ID field — `id` is the default, shown here for clarity
  rowId: 'id',

  columns: [
    {
      field: 'name',
      header: 'Name',
      size: { flex: 2, minWidth: 140 },
      display: { pinned: 'left' },
      filter: { type: 'text' },
      edit: {
        enabled: true,
        type: 'text',
        validator: (value) =>
          !value || String(value).trim() === '' ? 'Name is required' : null,
      },
    },
    {
      field: 'department',
      header: 'Department',
      size: { flex: 1, minWidth: 110 },
      filter: { type: 'text' },
      edit: { enabled: true, type: 'dropdown', options: DEPARTMENTS },
    },
    {
      field: 'salary',
      header: 'Salary',
      size: { flex: 1, minWidth: 100 },
      filter: { type: 'number' },
      display: {
        formatter: (v) => `$${Number(v).toLocaleString()}`,
        exportFormatter: (v) => String(v),
        cellClass: (v) => (Number(v) > 90_000 ? 'salary-high' : ''),
      },
      // only active employees' salaries are editable
      edit: {
        enabled: (row) => row.active,
        type: 'number',
        min: 0,
        max: 1_000_000,
        parser: (raw) => Number(raw),
      },
    },
    {
      field: 'active',
      header: 'Active',
      size: { flex: 1, minWidth: 90 },
      filter: { type: 'boolean' },
      display: { formatter: (v) => (v ? '✓ Active' : '✗ Inactive') },
      edit: { enabled: true, type: 'boolean' },
    },
    {
      field: 'joinDate',
      header: 'Join Date',
      size: { flex: 1, minWidth: 120 },
      display: {
        formatter: (v) =>
          v ? new Date(v as string).toLocaleDateString() : '—',
      },
      edit: {
        enabled: true,
        type: 'date',
        minDate: new Date('2010-01-01'),
        maxDate: new Date(),
      },
    },
  ],

  data: employees,

  sorting: { enabled: true, multiSort: true },
  filtering: { enabled: true },
  pagination: { enabled: true, pageSize: 25, pageSizeOptions: [25, 50, 100] },
  selection: { mode: 'multiple', selectAllScope: 'page' },
  editing: { enabled: true, trigger: 'doubleClick', moveOnTab: true },
  appearance: { rowHeight: 44, headerHeight: 48, rowStriping: true },
  accessibility: { gridLabel: 'Employee data grid', announceFocus: false },
  export: { filename: 'employees', scope: 'filtered' },

  events: {
    onReady: (a) => {
      api.value = a
    },
    onEditCommit: (rowId, field, value) => {
      console.log(`Saved row ${rowId}: ${field} = ${value}`)
      // 👉 persist to your backend here
    },
  },
})

// ── 3. Selection count, read reactively instead of tracked by hand ────
const selection = useSelectionState(grid)

function exportSelected() {
  api.value?.exportCSV({ filename: 'selected', scope: 'selected' })
}

function deleteSelected() {
  if (!api.value) return
  api.value.deleteRows([...api.value.getSelectedIds()])
  api.value.deselectAll()
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px">
    <!-- Custom toolbar driven by the Grid API -->
    <div style="display: flex; gap: 8px; align-items: center">
      <strong>{{ selection.count }} selected</strong>
      <button :disabled="!api" @click="api?.selectAll()">Select all</button>
      <button :disabled="!api" @click="api?.deselectAll()">Clear</button>
      <button :disabled="!selection.count" @click="exportSelected">Export selected</button>
      <button :disabled="!selection.count" @click="deleteSelected">Delete selected</button>
      <button :disabled="!api" @click="api?.exportCSV()">Export all (filtered)</button>
      <button :disabled="!api" @click="api?.clearFilters()">Clear filters</button>
    </div>

    <!-- The grid — note the fixed-height wrapper -->
    <div style="height: 520px; border: 1px solid #e5e7eb; border-radius: 8px">
      <Grid :grid="grid" />
    </div>
  </div>
</template>
```

Add this CSS to your app for the conditional `salary-high` styling:

```css
.salary-high { color: #16a34a; font-weight: 600; }
```

:::

::: vanilla

This chapter ties every feature together into one realistic, copy-pasteable page: an **Employee** grid with sorting, filtering, pagination, multiple selection, inline editing with validation, value formatting, CSV export, a custom toolbar driven by the Grid API, and event logging.

```html
<!doctype html>
<html>
  <head>
    <link rel="stylesheet" href="/node_modules/@elitegrid/__FW__/src/style.css" />
    <style>
      body { font-family: system-ui, sans-serif; }
      .toolbar { display: flex; gap: 8px; align-items: center; padding: 24px 24px 12px; }
      .grid-wrap { height: 520px; margin: 0 24px 24px; border: 1px solid #e5e7eb; border-radius: 8px; }
      .salary-high { color: #16a34a; font-weight: 600; }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <strong id="selection-count">0 selected</strong>
      <button id="select-all">Select all</button>
      <button id="clear-selection">Clear</button>
      <button id="export-selected" disabled>Export selected</button>
      <button id="delete-selected" disabled>Delete selected</button>
      <button id="export-all">Export all (filtered)</button>
      <button id="clear-filters">Clear filters</button>
    </div>
    <div id="grid-container" class="grid-wrap"></div>

    <script type="module">
      import { createGrid, AllModules, mount, buildGridAPI } from '@elitegrid/__FW__'

      // ── 1. The data shape ────────────────────────────────────────────────
      // interface Employee {
      //   id: number
      //   name: string
      //   department: string
      //   salary: number
      //   active: boolean
      //   joinDate: string // ISO 'YYYY-MM-DD'
      // }

      const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance']

      const employees = Array.from({ length: 200 }, (_, i) => ({
        id: i + 1,
        name: `Employee ${i + 1}`,
        department: DEPARTMENTS[i % DEPARTMENTS.length],
        salary: 50_000 + (i % 50) * 1_000,
        active: i % 3 !== 0,
        joinDate: new Date(2015, i % 12, (i % 28) + 1).toISOString().split('T')[0],
      }))

      // ── 2. Create the grid ─────────────────────────────────────────────
      const grid = createGrid({
        modules: [AllModules],
        // unique ID field — `id` is the default, shown here for clarity
        rowId: 'id',

        columns: [
          {
            field: 'name',
            header: 'Name',
            size: { flex: 2, minWidth: 140 },
            display: { pinned: 'left' },
            filter: { type: 'text' },
            edit: {
              enabled: true,
              type: 'text',
              validator: (value) =>
                !value || String(value).trim() === '' ? 'Name is required' : null,
            },
          },
          {
            field: 'department',
            header: 'Department',
            size: { flex: 1, minWidth: 110 },
            filter: { type: 'text' },
            edit: { enabled: true, type: 'dropdown', options: DEPARTMENTS },
          },
          {
            field: 'salary',
            header: 'Salary',
            size: { flex: 1, minWidth: 100 },
            filter: { type: 'number' },
            display: {
              formatter: (v) => `$${Number(v).toLocaleString()}`,
              exportFormatter: (v) => String(v),
              cellClass: (v) => (Number(v) > 90_000 ? 'salary-high' : ''),
            },
            // only active employees' salaries are editable
            edit: {
              enabled: (row) => row.active,
              type: 'number',
              min: 0,
              max: 1_000_000,
              parser: (raw) => Number(raw),
            },
          },
          {
            field: 'active',
            header: 'Active',
            size: { flex: 1, minWidth: 90 },
            filter: { type: 'boolean' },
            display: { formatter: (v) => (v ? '✓ Active' : '✗ Inactive') },
            edit: { enabled: true, type: 'boolean' },
          },
          {
            field: 'joinDate',
            header: 'Join Date',
            size: { flex: 1, minWidth: 120 },
            display: {
              formatter: (v) => (v ? new Date(v).toLocaleDateString() : '—'),
            },
            edit: {
              enabled: true,
              type: 'date',
              minDate: new Date('2010-01-01'),
              maxDate: new Date(),
            },
          },
        ],

        data: employees,

        sorting: { enabled: true, multiSort: true },
        filtering: { enabled: true },
        pagination: { enabled: true, pageSize: 25, pageSizeOptions: [25, 50, 100] },
        selection: { mode: 'multiple', selectAllScope: 'page' },
        editing: { enabled: true, trigger: 'doubleClick', moveOnTab: true },
        appearance: { rowHeight: 44, headerHeight: 48, rowStriping: true },
        accessibility: { gridLabel: 'Employee data grid', announceFocus: false },
        export: { filename: 'employees', scope: 'filtered' },

        events: {
          onEditCommit: (rowId, field, value) => {
            console.log(`Saved row ${rowId}: ${field} = ${value}`)
            // 👉 persist to your backend here
          },
        },
      })

      // ── 3. Build the API immediately — no need to wait for onReady ──────
      const api = buildGridAPI(grid)

      // ── 4. Wire up the custom toolbar ────────────────────────────────────
      const selectionCountEl = document.getElementById('selection-count')
      const exportSelectedBtn = document.getElementById('export-selected')
      const deleteSelectedBtn = document.getElementById('delete-selected')

      function renderSelection(state) {
        selectionCountEl.textContent = `${state.count} selected`
        exportSelectedBtn.disabled = state.count === 0
        deleteSelectedBtn.disabled = state.count === 0
      }

      renderSelection(grid.kernel.store.read('selection'))
      grid.kernel.store.subscribe('selection', renderSelection)

      document.getElementById('select-all').addEventListener('click', () => api.selectAll())
      document.getElementById('clear-selection').addEventListener('click', () => api.deselectAll())
      document.getElementById('export-selected').addEventListener('click', () =>
        api.exportCSV({ filename: 'selected', scope: 'selected' })
      )
      document.getElementById('delete-selected').addEventListener('click', () => {
        api.deleteRows([...api.getSelectedIds()])
        api.deselectAll()
      })
      document.getElementById('export-all').addEventListener('click', () => api.exportCSV())
      document.getElementById('clear-filters').addEventListener('click', () => api.clearFilters())

      // ── 5. Mount the grid ────────────────────────────────────────────────
      mount(grid, document.getElementById('grid-container'))
    </script>
  </body>
</html>
```

:::

::: svelte

This chapter ties every feature together into one realistic, copy-pasteable component: an **Employee** grid with sorting, filtering, pagination, multiple selection, inline editing with validation, value formatting, CSV export, a custom toolbar driven by the Grid API, and event logging.

```svelte
<script lang="ts">
  import { useCreateGrid, AllModules, Grid, storeNamespace } from '@elitegrid/svelte'
  import type { GridAPI } from '@elitegrid/svelte'
  import '@elitegrid/svelte/styles.css'

  // ── 1. The data shape ────────────────────────────────────────────────
  interface Employee {
    id: number
    name: string
    department: string
    salary: number
    active: boolean
    joinDate: string // ISO 'YYYY-MM-DD'
  }

  const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance']

  const employees: Employee[] = Array.from({ length: 200 }, (_, i) => ({
    id: i + 1,
    name: `Employee ${i + 1}`,
    department: DEPARTMENTS[i % DEPARTMENTS.length]!,
    salary: 50_000 + (i % 50) * 1_000,
    active: i % 3 !== 0,
    joinDate: new Date(2015, i % 12, (i % 28) + 1).toISOString().split('T')[0]!,
  }))

  // ── 2. Create the grid — once, during component initialisation ─────
  let api = $state<GridAPI<Employee> | null>(null)

  const grid = useCreateGrid<Employee>({
    modules: [AllModules],
    // unique ID field — `id` is the default, shown here for clarity
    rowId: 'id',

    columns: [
      {
        field: 'name',
        header: 'Name',
        size: { flex: 2, minWidth: 140 },
        display: { pinned: 'left' },
        filter: { type: 'text' },
        edit: {
          enabled: true,
          type: 'text',
          validator: (value) =>
            !value || String(value).trim() === '' ? 'Name is required' : null,
        },
      },
      {
        field: 'department',
        header: 'Department',
        size: { flex: 1, minWidth: 110 },
        filter: { type: 'text' },
        edit: { enabled: true, type: 'dropdown', options: DEPARTMENTS },
      },
      {
        field: 'salary',
        header: 'Salary',
        size: { flex: 1, minWidth: 100 },
        filter: { type: 'number' },
        display: {
          formatter: (v) => `$${Number(v).toLocaleString()}`,
          exportFormatter: (v) => String(v),
          cellClass: (v) => (Number(v) > 90_000 ? 'salary-high' : ''),
        },
        // only active employees' salaries are editable
        edit: {
          enabled: (row) => row.active,
          type: 'number',
          min: 0,
          max: 1_000_000,
          parser: (raw) => Number(raw),
        },
      },
      {
        field: 'active',
        header: 'Active',
        size: { flex: 1, minWidth: 90 },
        filter: { type: 'boolean' },
        display: { formatter: (v) => (v ? '✓ Active' : '✗ Inactive') },
        edit: { enabled: true, type: 'boolean' },
      },
      {
        field: 'joinDate',
        header: 'Join Date',
        size: { flex: 1, minWidth: 120 },
        display: {
          formatter: (v) =>
            v ? new Date(v as string).toLocaleDateString() : '—',
        },
        edit: {
          enabled: true,
          type: 'date',
          minDate: new Date('2010-01-01'),
          maxDate: new Date(),
        },
      },
    ],

    data: employees,

    sorting: { enabled: true, multiSort: true },
    filtering: { enabled: true },
    pagination: { enabled: true, pageSize: 25, pageSizeOptions: [25, 50, 100] },
    selection: { mode: 'multiple', selectAllScope: 'page' },
    editing: { enabled: true, trigger: 'doubleClick', moveOnTab: true },
    appearance: { rowHeight: 44, headerHeight: 48, rowStriping: true },
    accessibility: { gridLabel: 'Employee data grid', announceFocus: false },
    export: { filename: 'employees', scope: 'filtered' },

    events: {
      onReady: (a) => (api = a),
      onEditCommit: (rowId, field, value) => {
        console.log(`Saved row ${rowId}: ${field} = ${value}`)
        // 👉 persist to your backend here
      },
    },
  })

  // ── 3. Live state for the toolbar ────────────────────────────────────
  const selection = storeNamespace(grid, 'selection')
  const selectedCount = $derived(selection.current.count)

  function deleteSelected() {
    if (!api) return
    api.deleteRows([...api.getSelectedIds()])
    api.deselectAll()
  }
</script>

<div style="display: flex; flex-direction: column; gap: 12px; padding: 24px">
  <!-- Custom toolbar driven by the Grid API -->
  <div style="display: flex; gap: 8px; align-items: center">
    <strong>{selectedCount} selected</strong>
    <button disabled={!api} onclick={() => api?.selectAll()}>Select all</button>
    <button disabled={!api} onclick={() => api?.deselectAll()}>Clear</button>
    <button disabled={!selectedCount} onclick={() => api?.exportCSV({ filename: 'selected', scope: 'selected' })}>Export selected</button>
    <button disabled={!selectedCount} onclick={deleteSelected}>Delete selected</button>
    <button disabled={!api} onclick={() => api?.exportCSV()}>Export all (filtered)</button>
    <button disabled={!api} onclick={() => api?.clearFilters()}>Clear filters</button>
  </div>

  <!-- The grid — note the fixed-height wrapper -->
  <div style="height: 520px; border: 1px solid #e5e7eb; border-radius: 8px">
    <Grid {grid} />
  </div>
</div>
```

Add this CSS to your app for the conditional `salary-high` styling:

```css
.salary-high { color: #16a34a; font-weight: 600; }
```

:::

::: angular

This chapter ties every feature together into one realistic, copy-pasteable component: an **Employee** grid with sorting, filtering, pagination, multiple selection, inline editing with validation, value formatting, CSV export, a custom toolbar driven by the Grid API, and event logging.

Import the stylesheet once, in `angular.json` (see [Getting Started](/docs/getting-started)).

```ts
import { Component, signal } from '@angular/core'
import { Grid, injectCreateGrid, injectSelectionState, AllModules } from '@elitegrid/angular'
import type { GridAPI } from '@elitegrid/angular'

// ── 1. The data shape ────────────────────────────────────────────────
interface Employee {
  id: number
  name: string
  department: string
  salary: number
  active: boolean
  joinDate: string // ISO 'YYYY-MM-DD'
}

const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance']

const employees: Employee[] = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `Employee ${i + 1}`,
  department: DEPARTMENTS[i % DEPARTMENTS.length]!,
  salary: 50_000 + (i % 50) * 1_000,
  active: i % 3 !== 0,
  joinDate: new Date(2015, i % 12, (i % 28) + 1).toISOString().split('T')[0]!,
}))

@Component({
  selector: 'app-employee-grid',
  standalone: true,
  imports: [Grid],
  template: `
    <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px">
      <!-- Custom toolbar driven by the Grid API -->
      <div style="display: flex; gap: 8px; align-items: center">
        <strong>{{ selection().count }} selected</strong>
        <button [disabled]="!api()" (click)="api()?.selectAll()">Select all</button>
        <button [disabled]="!api()" (click)="api()?.deselectAll()">Clear</button>
        <button [disabled]="!selection().count" (click)="exportSelected()">Export selected</button>
        <button [disabled]="!selection().count" (click)="deleteSelected()">Delete selected</button>
        <button [disabled]="!api()" (click)="api()?.exportCSV()">Export all (filtered)</button>
        <button [disabled]="!api()" (click)="api()?.clearFilters()">Clear filters</button>
      </div>

      <!-- The grid — note the fixed-height wrapper -->
      <div style="height: 520px; border: 1px solid #e5e7eb; border-radius: 8px">
        <eg-grid [grid]="grid" />
      </div>
    </div>
  `,
})
export class EmployeeGrid {
  readonly api = signal<GridAPI<Employee> | null>(null)

  // ── 2. Create the grid — once, in a field initialiser ────────────────
  readonly grid = injectCreateGrid<Employee>({
    modules: [AllModules],
    // unique ID field — `id` is the default, shown here for clarity
    rowId: 'id',

    columns: [
      {
        field: 'name',
        header: 'Name',
        size: { flex: 2, minWidth: 140 },
        display: { pinned: 'left' },
        filter: { type: 'text' },
        edit: {
          enabled: true,
          type: 'text',
          validator: (value) =>
            !value || String(value).trim() === '' ? 'Name is required' : null,
        },
      },
      {
        field: 'department',
        header: 'Department',
        size: { flex: 1, minWidth: 110 },
        filter: { type: 'text' },
        edit: { enabled: true, type: 'dropdown', options: DEPARTMENTS },
      },
      {
        field: 'salary',
        header: 'Salary',
        size: { flex: 1, minWidth: 100 },
        filter: { type: 'number' },
        display: {
          formatter: (v) => `$${Number(v).toLocaleString()}`,
          exportFormatter: (v) => String(v),
          cellClass: (v) => (Number(v) > 90_000 ? 'salary-high' : ''),
        },
        // only active employees' salaries are editable
        edit: {
          enabled: (row) => row.active,
          type: 'number',
          min: 0,
          max: 1_000_000,
          parser: (raw) => Number(raw),
        },
      },
      {
        field: 'active',
        header: 'Active',
        size: { flex: 1, minWidth: 90 },
        filter: { type: 'boolean' },
        display: { formatter: (v) => (v ? '✓ Active' : '✗ Inactive') },
        edit: { enabled: true, type: 'boolean' },
      },
      {
        field: 'joinDate',
        header: 'Join Date',
        size: { flex: 1, minWidth: 120 },
        display: {
          formatter: (v) =>
            v ? new Date(v as string).toLocaleDateString() : '—',
        },
        edit: {
          enabled: true,
          type: 'date',
          minDate: new Date('2010-01-01'),
          maxDate: new Date(),
        },
      },
    ],

    data: employees,

    sorting: { enabled: true, multiSort: true },
    filtering: { enabled: true },
    pagination: { enabled: true, pageSize: 25, pageSizeOptions: [25, 50, 100] },
    selection: { mode: 'multiple', selectAllScope: 'page' },
    editing: { enabled: true, trigger: 'doubleClick', moveOnTab: true },
    appearance: { rowHeight: 44, headerHeight: 48, rowStriping: true },
    accessibility: { gridLabel: 'Employee data grid', announceFocus: false },
    export: { filename: 'employees', scope: 'filtered' },

    events: {
      onReady: (a) => this.api.set(a),
      onEditCommit: (rowId, field, value) => {
        console.log(`Saved row ${rowId}: ${field} = ${value}`)
        // 👉 persist to your backend here
      },
    },
  })

  // ── 3. Live state for the toolbar ────────────────────────────────────
  readonly selection = injectSelectionState(this.grid)

  exportSelected() {
    this.api()?.exportCSV({ filename: 'selected', scope: 'selected' })
  }

  deleteSelected() {
    const api = this.api()
    if (!api) return
    api.deleteRows([...api.getSelectedIds()])
    api.deselectAll()
  }
}
```

Add this CSS to your app for the conditional `salary-high` styling:

```css
.salary-high { color: #16a34a; font-weight: 600; }
```

:::

---

## Reading the example top to bottom

::: react

If the file looks like a lot at once, here is the same code explained in plain English. It is organised into the **three numbered sections** from the comments.

**① The data shape (`interface Employee`)** We first describe what one row looks like — an `id`, a `name`, a `salary`, and so on. Passing this type to `createGrid<Employee>` is what makes `field: 'name'` autocomplete and rejects typos. The `Array.from({ length: 200 }, …)` line just fabricates 200 fake employees so there's something to scroll; in a real app this is the data you fetched from your server. (See [Getting Started](/docs/getting-started).)

**② Create the grid once, outside the component** This is the big `createGrid({ … })` call. Notice it sits at module scope, *above* the component — the single most important rule (see [Getting Started](/docs/getting-started#why-must-creategrid-live-outside-the-component)). Inside it, each column turns on the features from earlier chapters:

:::

::: vue

If the file looks like a lot at once, here is the same code explained in plain English. It is organised into the **three numbered sections** from the comments.

**① The data shape (`interface Employee`)** We first describe what one row looks like — an `id`, a `name`, a `salary`, and so on. Passing this type to `createGrid<Employee>` is what makes `field: 'name'` autocomplete and rejects typos. The `Array.from({ length: 200 }, …)` line just fabricates 200 fake employees so there's something to scroll; in a real app this is the data you fetched from your server. (See [Getting Started](/docs/getting-started).)

**② Create the grid, directly in `<script setup>`** This is the big `createGrid({ … })` call. Because `<script setup>` runs once per component instance, there's no need to hoist it outside anything — see [Getting Started](/docs/getting-started#why-is-this-safe-in-script-setup-unlike-some-other-frameworks). Inside it, each column turns on the features from earlier chapters:

:::

::: vanilla

If the file looks like a lot at once, here is the same code explained in plain English. It is organised into the **five numbered sections** from the comments.

**① The data shape** We first describe what one row looks like — an `id`, a `name`, a `salary`, and so on (shown as a comment above since this file is plain JavaScript; in a `.ts` file this would be a real `interface Employee` passed as `createGrid<Employee>`, which makes `field: 'name'` autocomplete and reject typos). The `Array.from({ length: 200 }, …)` line just fabricates 200 fake employees so there's something to scroll; in a real app this is the data you fetched from your server. (See [Getting Started](/docs/getting-started).)

**② Create the grid** This is the big `createGrid({ … })` call. Because vanilla JS has no re-render cycle, there's no hoisting concern to think about — see [Getting Started](/docs/getting-started#where-should-creategrid-and-mount-live). Inside it, each column turns on the features from earlier chapters:

:::

::: svelte

If the file looks like a lot at once, here is the same code explained in plain English. It is organised into the **three numbered sections** from the comments.

**① The data shape (`interface Employee`)** We first describe what one row looks like — an `id`, a `name`, a `salary`, and so on. Passing this type to `useCreateGrid<Employee>` is what makes `field: 'name'` autocomplete and rejects typos.

**② Create the grid once** `useCreateGrid({ … })` runs once, when the component is created, and destroys the grid with it. The `onReady` handler stores the Grid API in a `$state` variable. Inside it, each column turns on the features it needs, and the grid-level groups (`sorting`, `filtering`, `pagination`, `selection`, `editing`, `appearance`, `accessibility`, `export`) switch on each feature. Every one of these has its own chapter if you want the details.

:::

::: angular

If the file looks like a lot at once, here is the same code explained in plain English. It is organised into the **three numbered sections** from the comments.

**① The data shape (`interface Employee`)** We first describe what one row looks like — an `id`, a `name`, a `salary`, and so on. Passing this type to `injectCreateGrid<Employee>` is what makes `field: 'name'` autocomplete and rejects typos.

**② Create the grid once** `injectCreateGrid({ … })` runs once, as a field initialiser, and destroys the grid with the component. The `onReady` handler stores the Grid API in a signal. Inside it, each column turns on the features it needs, and the grid-level groups (`sorting`, `filtering`, `pagination`, `selection`, `editing`, `appearance`, `accessibility`, `export`) switch on each feature. Every one of these has its own chapter if you want the details.

:::

- `name` is pinned left, text-filterable, and editable with a "required" validator ([Ch 07](/docs/editing)).
- `salary` is number-filtered, formatted as currency for display but exported as a plain number, colour-coded with `cellClass`, and editable **only for active employees** via the function form of `edit.enabled` ([Ch 08](/docs/formatting-values), [Ch 07](/docs/editing)).
- `active` uses a boolean filter and a single-click boolean editor.
- `joinDate` is formatted for humans and edited with a bounded date picker.

::: react

Below the columns, the grid-level groups (`sorting`, `filtering`, `pagination`, `selection`, `editing`, `appearance`, `accessibility`, `export`) switch on each feature. Every one of these has its own chapter if you want the details.

**③ The component** The React component is deliberately thin. It does three things:

1. Keeps the **Grid API** and a `selectedCount` in React state.
2. Uses `grid.updateEvents(...)` inside a `useEffect` so the event handlers always see fresh React state — the stale-closure fix from [Events](/docs/events#stale-closures-use-updateevents-for-handlers-that-read-react-state).
3. Renders a **custom toolbar** whose buttons simply call API methods (`api.selectAll()`, `api.exportCSV(...)`, `api.deleteRows(...)`), followed by the `<Grid>` itself inside a **fixed-height wrapper** (the grid fills its parent, so the parent must have a height).

That's the whole pattern: *configure once, control via the API, mirror state via events.* Everything else is just which options you turn on.

:::

::: vue

Below the columns, the grid-level groups (`sorting`, `filtering`, `pagination`, `selection`, `editing`, `appearance`, `accessibility`, `export`) switch on each feature. Every one of these has its own chapter if you want the details. The `events.onReady` handler stashes the API in a `ref` so the template can call it.

**③ The component** The `<script setup>` block does three things:

1. Keeps the **Grid API** in a `ref` (`api`), captured from `onReady`.
2. Reads the selected-row count **reactively** with `useSelectionState(grid)` instead of manually tracking it through an event handler — one line replaces what would otherwise be its own bit of local state.
3. The template renders a **custom toolbar** whose buttons simply call API methods (`api.selectAll()`, `api.exportCSV(...)`, `api.deleteRows(...)`), followed by the `<Grid>` itself inside a **fixed-height wrapper** (the grid fills its parent, so the parent must have a height).

That's the whole pattern: *configure once, control via the API, mirror state via reactive composables.* Everything else is just which options you turn on.

:::

::: vanilla

Below the columns, the grid-level groups (`sorting`, `filtering`, `pagination`, `selection`, `editing`, `appearance`, `accessibility`, `export`) switch on each feature. Every one of these has its own chapter if you want the details.

**③ Build the API** `buildGridAPI(grid)` gets us a fully working `api` object immediately — no need to wait for `onReady` since we're wiring up plain DOM buttons that already exist ([The Grid API](/docs/grid-api)).

**④ Wire up the custom toolbar** The selected-row count is read **live** by subscribing to the `'selection'` namespace on `grid.kernel.store` — one small function replaces what would otherwise be its own hand-rolled bit of state tracking ([The Grid API](/docs/grid-api#the-data-store-advanced)). Every button in the toolbar just calls an API method (`api.selectAll()`, `api.exportCSV(...)`, `api.deleteRows(...)`) — the pattern is the same everywhere: *look up the element once, add a click listener, call the API inside it.*

**⑤ Mount the grid** `mount()` draws the grid into the fixed-height `<div class="grid-wrap">` (the grid fills its parent, so the parent must have a height).

That's the whole pattern: *configure once, control via the API, mirror state via the store.* Everything else is just which options you turn on.

:::

::: svelte

**③ Live state for the toolbar** `storeNamespace(grid, 'selection')` gives the selected-row count reactively, so the toolbar needs no event handler to track it. The buttons simply call API methods (`api.selectAll()`, `api.exportCSV(...)`, `api.deleteRows(...)`), followed by the `<Grid>` itself inside a **fixed-height wrapper** (the grid fills its parent, so the parent must have a height).

That's the whole pattern: *configure once, control via the API, mirror state reactively.* Everything else is just which options you turn on.

:::

::: angular

**③ Live state for the toolbar** `injectSelectionState(this.grid)` gives the selected-row count as a signal, so the toolbar needs no event handler to track it. The buttons simply call API methods (`api.selectAll()`, `api.exportCSV(...)`, `api.deleteRows(...)`), followed by `<eg-grid>` itself inside a **fixed-height wrapper** (the grid fills its parent, so the parent must have a height).

That's the whole pattern: *configure once, control via the API, mirror state with signals.* Everything else is just which options you turn on.

:::

---

## What this example demonstrates

::: react

| Feature | Where |
| --- | --- |
| Typed columns | `createGrid<Employee>` + `field` autocomplete |
| Pinned column | `name` → `display.pinned: 'left'` |
| Flexible widths | `size.flex` + `minWidth` |
| Sorting (multi) | `sorting.multiSort` |
| Filtering (per type) | `filter.type` on each column |
| Pagination | `pagination` group |
| Multiple selection | `selection.mode` |
| Inline editing | `editing` + per-column `edit` |
| Per-row editable | `salary.edit.enabled` is a function |
| Validation | `name.edit.validator` |
| Value formatting | `salary`/`active`/`joinDate` formatters |
| Conditional styling | `salary.display.cellClass` |
| CSV export (scopes) | `api.exportCSV(...)` |
| Custom toolbar via API | `api.selectAll`, `deleteRows`, `clearFilters` |
| Events without stale state | `grid.updateEvents(...)` in `useEffect` |
| Accessibility | `accessibility.gridLabel` |

:::

::: vue

| Feature | Where |
| --- | --- |
| Typed columns | `createGrid<Employee>` + `field` autocomplete |
| Pinned column | `name` → `display.pinned: 'left'` |
| Flexible widths | `size.flex` + `minWidth` |
| Sorting (multi) | `sorting.multiSort` |
| Filtering (per type) | `filter.type` on each column |
| Pagination | `pagination` group |
| Multiple selection | `selection.mode` |
| Inline editing | `editing` + per-column `edit` |
| Per-row editable | `salary.edit.enabled` is a function |
| Validation | `name.edit.validator` |
| Value formatting | `salary`/`active`/`joinDate` formatters |
| Conditional styling | `salary.display.cellClass` |
| CSV export (scopes) | `api.exportCSV(...)` |
| Custom toolbar via API | `api.selectAll`, `deleteRows`, `clearFilters` |
| Reactive selection count | `useSelectionState(grid)` |
| Accessibility | `accessibility.gridLabel` |

:::

::: vanilla

| Feature | Where |
| --- | --- |
| Typed columns | `createGrid<Employee>` + `field` autocomplete (TypeScript projects) |
| Pinned column | `name` → `display.pinned: 'left'` |
| Flexible widths | `size.flex` + `minWidth` |
| Sorting (multi) | `sorting.multiSort` |
| Filtering (per type) | `filter.type` on each column |
| Pagination | `pagination` group |
| Multiple selection | `selection.mode` |
| Inline editing | `editing` + per-column `edit` |
| Per-row editable | `salary.edit.enabled` is a function |
| Validation | `name.edit.validator` |
| Value formatting | `salary`/`active`/`joinDate` formatters |
| Conditional styling | `salary.display.cellClass` |
| CSV export (scopes) | `api.exportCSV(...)` |
| Custom toolbar via API | `api.selectAll`, `deleteRows`, `clearFilters` |
| Live selection count | `grid.kernel.store.subscribe('selection', ...)` |
| Accessibility | `accessibility.gridLabel` |

:::

::: svelte

| Feature | Where |
| --- | --- |
| Typed columns | `<Employee>` + `field` autocomplete |
| Pinned column | `name` → `display.pinned: 'left'` |
| Flexible widths | `size.flex` + `minWidth` |
| Sorting (multi) | `sorting.multiSort` |
| Filtering (per type) | `filter.type` on each column |
| Pagination | `pagination` group |
| Multiple selection | `selection.mode` |
| Inline editing | `editing` + per-column `edit` |
| Per-row editable | `salary.edit.enabled` is a function |
| Validation | `name.edit.validator` |
| Value formatting | `salary`/`active`/`joinDate` formatters |
| Conditional styling | `salary.display.cellClass` |
| CSV export (scopes) | `api.exportCSV(...)` |
| Custom toolbar via API | `api.selectAll`, `deleteRows`, `clearFilters` |
| Reactive selection count | `storeNamespace(grid, 'selection')` |
| Accessibility | `accessibility.gridLabel` |

:::

::: angular

| Feature | Where |
| --- | --- |
| Typed columns | `<Employee>` + `field` autocomplete |
| Pinned column | `name` → `display.pinned: 'left'` |
| Flexible widths | `size.flex` + `minWidth` |
| Sorting (multi) | `sorting.multiSort` |
| Filtering (per type) | `filter.type` on each column |
| Pagination | `pagination` group |
| Multiple selection | `selection.mode` |
| Inline editing | `editing` + per-column `edit` |
| Per-row editable | `salary.edit.enabled` is a function |
| Validation | `name.edit.validator` |
| Value formatting | `salary`/`active`/`joinDate` formatters |
| Conditional styling | `salary.display.cellClass` |
| CSV export (scopes) | `api.exportCSV(...)` |
| Custom toolbar via API | `api.selectAll`, `deleteRows`, `clearFilters` |
| Selection count as a signal | `injectSelectionState(this.grid)` |
| Accessibility | `accessibility.gridLabel` |

:::

---

That's the whole adapter. Go back to the [manual index](/docs) to revisit any chapter, or open the [Glossary](/docs/glossary) for definitions of any term used in this manual.

---

Next: [16 · Glossary](/docs/glossary)
