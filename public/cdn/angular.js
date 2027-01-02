import*as x from"@angular/core";import{Injectable as jn,reflectComponentType as _i,TemplateRef as Un,Input as M,ChangeDetectionStrategy as J,Component as ee,signal as U,inject as W,DestroyRef as ve,ElementRef as we,computed as B,afterNextRender as ue,Directive as Kn,effect as zt,ViewChild as at,EventEmitter as Gt,Output as _t,Injector as wt,NgZone as yt,untracked as ni,ViewEncapsulation as bl}from"@angular/core";import{NgComponentOutlet as se,NgTemplateOutlet as Ie,DOCUMENT as Qt}from"@angular/common";var wi=Symbol.for("@elitegrid/group-row");function ne(e){return e!==null&&typeof e=="object"&&e[wi]===!0}function fe(e){if(typeof e=="function")return i=>String(e(i));let t=e??"id";return i=>{let o=i?.[t];return o==null?void 0:String(o)}}function gt(e,t){return e.selection?t.selection?.mode??"none":"none"}function xl(e,t){return t.sorting?.multiSort===!1||!e?!1:(t.sorting?.multiSortKey??"shift")==="ctrl"?!!(e.ctrlKey||e.metaKey):!!e.shiftKey}function Cl(e,t){let i=e.plugins,o=i.selection;if(!o||gt(i,e.options)==="none"||(e.options.grouping?.selectsChildren??!0)===!1||t.level<0||t.leaves.length===0)return null;let n=Il(e,t);if(n.length===0)return null;let r=0;for(let l of n)o.isSelected(l)&&r++;return{checked:r===n.length,indeterminate:r>0&&r<n.length,leafCount:n.length,setSelected(l){o.setRowsSelected(n,l)}}}function Il(e,t){let i=e.plugins.rowModel,o=fe(e.options.rowId),n=[];for(let r of t.leaves){if(ne(r))continue;let l=i?i.getIdForData(r):o(r);l!=null&&n.push(String(l))}return n}var Sl="yg-sticky-groups",xo=new WeakMap;function kl(e,t){let i=xo.get(e);if(i!==void 0)return i;let o=[],n=[];for(let r=0;r<t.length;r++)o.push({index:r-t.length,level:t[r].level,endIndex:e.length-1,parent:r===0?-1:r-1,row:t[r]}),n.push(r);for(let r=0;r<e.length;r++){let l=e[r];if(ne(l)){for(;n.length>0&&o[n[n.length-1]].level>=l.level;)o[n.pop()].endIndex=r-1;o.push({index:r,level:l.level,endIndex:e.length-1,parent:n.length>0?n[n.length-1]:-1}),n.push(o.length-1)}}return xo.set(e,o),o}function El(e,t){let i=0,o=e.length-1,n=-1;for(;i<=o;){let r=i+o>>1;e[r].index<=t?(n=r,i=r+1):o=r-1}for(;n>=0&&e[n].endIndex<t;)n=e[n].parent;return n}function Ml(e){let t=e.plugins.group;if(!t)return[];if(e.options.grouping?.stickyGroups===!1)return[];let{rows:i}=e.kernel.store.read("paginated");if(i.length===0)return[];let o=kl(i,t.ancestorsOf(i[0]));if(o.length===0)return[];let n=e.plugins.viewport,{scrollTop:r}=e.kernel.store.read("viewport"),l=n.getRowAtScrollPosition(r),s=El(o,l);if(s<0)return[];let a=[];for(;s>=0;)a.unshift(o[s]),s=o[s].parent;let u=[],c=0;for(let p of a){let h=p.row!==void 0,f=h?p.row:i[p.index];if(!ne(f))continue;let b=h?n.getRowHeight():n.getScrollPositionForRow(p.index+1)-n.getScrollPositionForRow(p.index);if(!h&&n.getScrollPositionForRow(p.index)>=r)continue;let g=n.getScrollPositionForRow(p.endIndex+1)-r,m=Math.round(Math.min(c,g-b));c=m+b,!(m+b<=0)&&u.push({row:f,rowIndex:p.index,top:m,height:b})}return u}var Rl="yg-group-panel";function Dl(e){if(!e.plugins.group)return null;let t=e.options.grouping?.panel??"whenGrouped";if(t===!1)return null;let i=e.kernel.store.read("grouped").model;return t!==!0&&i.length===0?null:i.map((o,n)=>({columnId:o,label:e.plugins.columnModel.getColumn(o)?.header??o,index:n}))}function Co(e,t,i){let o=e.plugins.group;if(!o)return!1;let n=o.getModel();if(t===i||t<0||t>=n.length||i<0||i>=n.length)return!1;let r=[...n];return r.splice(i,0,...r.splice(t,1)),o.setModel(r),!0}function Pl(e,t){let i=e.plugins.group;i&&i.setModel(i.getModel().filter(o=>o!==t))}var Tl="yg-group-cell--share";function Al(e,t,i,o){let n=e.options.grouping?.collapsedPreview;if(!n||!e.plugins.group||t.expanded||t.level<0)return null;let r=e.kernel.store.read("sorted").rows.length,l=r>0?Math.max(0,Math.min(1,t.count/r)):0;return n==="share"?{share:l}:{share:l,node:n({group:t,label:i,toggle:o,leafRows:t.leaves,share:l})}}function Xn(e){return e.plugins.infiniteScroll?.hasMoreRows()??!1}function ht(){return typeof ngDevMode<"u"?ngDevMode:!0}var Vi=typeof globalThis<"u"&&globalThis.console?globalThis.console:{warn:()=>{},error:()=>{}};function D(e){ht()&&Vi.warn(e)}function Yn(e){if(ht())throw new Error(e);Vi.error(e)}function Wi(e,t){ht()&&Vi.error(e,t)}function yi(e){return Array.isArray(e.children)}function Ol(e){let t=e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return t.length>0?t:"group"}var Io=new Set,So=new Set;function ko(e){let t=[],i=[],o=new Set,n=0,r=a=>{for(let u of a)yi(u)&&(u.id&&o.add(u.id),r(u.children))};r(e);let l=a=>{if(a.id)return a.id;let u=Ol(a.header);if(!o.has(u))return o.add(u),u;let c=2;for(;o.has(`${u}_${c}`);)c++;let p=`${u}_${c}`;return o.add(p),p},s=(a,u,c)=>{for(let p of a){if(!yi(p)){let g=p.display?.groupShow??"always";if(g==="collapsed"&&u.length>0&&!u.some(m=>i.some(v=>v.id===m&&v.collapsible))){g="always";let m=`${u.join("/")}|${p.field??p.header}`;So.has(m)||(So.add(m),D(`[EliteGrid] Column "${p.header}" sets \`display.groupShow: 'collapsed'\`, but no group above it is \`collapsible\`, so it could never be shown. It has been kept visible. Set \`collapsible: true\` on the group, or drop \`groupShow\` from the column.`))}t.push({def:p,groupPath:u,groupShow:g});continue}let h=l(p),f=u.length;f+1>n&&(n=f+1),i.push({id:h,header:p.header,depth:f,parentId:c,collapsible:p.collapsible??!1,collapsed:(p.collapsible??!1)&&(p.collapsed??!1),headerClass:p.headerClass});let b=t.length;s(p.children,[...u,h],h),(p.collapsible??!1)&&t.length>b&&!t.slice(b).some(g=>g.groupShow==="always"||g.groupShow==="collapsed")&&(t[b].groupShow="always",Io.has(h)||(Io.add(h),D(`[EliteGrid] Column group "${p.header}" is \`collapsible\` but every column under it sets \`display.groupShow: 'expanded'\`, so collapsing it would remove the group's own header and leave no way to expand it again. "${t[b].def.header}" has been kept visible. Mark the column that should survive the fold with \`display.groupShow: 'collapsed'\` (a summary column) or \`'always'\`.`)))}};return s(e,[],null),{columns:t,groups:i,depth:n}}function rt(e){let t=new Set;for(let n of e)n.id&&t.add(n.id);let i=new Set,o=n=>{let r=2;for(;t.has(`${n}_${r}`)||i.has(`${n}_${r}`);)r++;return`${n}_${r}`};return e.map(n=>{if(n.id){if(!i.has(n.id))return i.add(n.id),n.id;let s=o(n.id);return D(`[EliteGrid] Two columns declare the same \`id\` "${n.id}". Each column needs a unique id \u2014 the engine's column map, the cell-value and editor registrations and saved column state are all keyed by it. The later column is using "${s}" instead.`),i.add(s),s}let r=n.field;if(!t.has(r)&&!i.has(r))return t.add(r),i.add(r),r;let l=o(r);return t.add(l),i.add(l),l})}function Vt(e){let t=e?.filter?.type;if(t)return t;let i=e?.edit?.type;return i==="date"||i==="number"||i==="boolean"?i:"text"}function Qn(e){let t=rt(e);return new Map(e.map((i,o)=>[t[o],i]))}function Zn(e,t,i,o,n){return e.map((r,l)=>({id:i[l],field:r.field,header:r.header,width:r.size?.width,minWidth:r.size?.minWidth,maxWidth:r.size?.maxWidth,flex:r.size?.flex,resizable:r.size?.resizable??!0,pinned:r.display?.pinned??null,visible:r.display?.visible??!0,groupPath:o?.[l],groupShow:n?.[l],sortable:r.sort?.enabled??t.sorting?.enabled??!0,filterable:r.filter?.enabled??t.filtering?.enabled??!0,comparator:r.sort?.comparator,editable:t.editing?.enabled!==!1&&r.edit?.enabled?typeof r.edit.enabled=="function"?!0:r.edit.enabled:!1}))}var V=(e=>(e.DATA_SET="data:set",e.DATA_CHANGED="data:changed",e.DATA_LOADING="data:loading",e.DATA_LOAD_ERROR="data:loadError",e.DATA_REFRESH_REQUESTED="data:refreshRequested",e.ROW_ADDED="data:rowAdded",e.ROW_UPDATED="data:rowUpdated",e.ROW_DELETED="data:rowDeleted",e.ROW_ORDER_CHANGED="data:rowOrderChanged",e.TRANSACTION_APPLIED="data:transactionApplied",e.ROWS_APPENDED="data:rowsAppended",e.LOAD_MORE_ERROR="data:loadMoreError",e.SORT_REQUESTED="sort:requested",e.SORT_COMPLETED="sort:completed",e.FILTER_REQUESTED="filter:requested",e.FILTER_COMPLETED="filter:completed",e.SEARCH_REQUESTED="search:requested",e.SEARCH_COMPLETED="search:completed",e.GROUP_MODEL_REQUESTED="group:modelRequested",e.GROUP_EXPAND_REQUESTED="group:expandRequested",e.GROUP_COMPLETED="group:completed",e.GROUP_MODEL_CHANGED="group:modelChanged",e.GROUP_EXPANDED_CHANGED="group:expandedChanged",e.PAGE_CHANGED="pagination:pageChanged",e.PAGE_SIZE_CHANGED="pagination:pageSizeChanged",e.PAGINATED_DATA_CHANGED="pagination:dataChanged",e.ROW_CLICK_SELECTION="selection:rowClick",e.CHECKBOX_ROW_CHANGED="selection:checkboxRow",e.SELECT_ALL_TOGGLED="selection:selectAllToggled",e.SELECTION_CHANGED="selection:changed",e.SELECT_ALL_CHANGED="selection:selectAllChanged",e.EDIT_START_REQUESTED="edit:startRequested",e.EDIT_VALUE_CHANGED="edit:valueChanged",e.EDIT_COMMIT_REQUESTED="edit:commitRequested",e.EDIT_CANCEL_REQUESTED="edit:cancelRequested",e.EDIT_STARTED="edit:started",e.EDIT_COMMITTED="edit:committed",e.EDIT_HISTORY_CHANGED="edit:historyChanged",e.EDIT_CANCELLED="edit:cancelled",e.EDIT_VALIDATION_FAILED="edit:validationFailed",e.COLUMN_VISIBILITY_CHANGED="column:visibilityChanged",e.COLUMN_RESIZED="column:resized",e.COLUMN_REORDERED="column:reordered",e.COLUMN_PINNED_CHANGED="column:pinnedChanged",e.COLUMN_GROUP_COLLAPSED="column:groupCollapsed",e.COLUMNS_REPLACE_REQUESTED="column:replaceRequested",e.COLUMNS_REPLACED="column:replaced",e.ROW_EXPAND_REQUESTED="rowDetail:expandRequested",e.ROW_EXPANDED_CHANGED="rowDetail:expandedChanged",e.CONTAINER_RESIZED="viewport:containerResized",e.VIEWPORT_CHANGED="viewport:changed",e.SCROLL_CHANGED="viewport:scrollChanged",e.SCROLL_REQUESTED="viewport:scrollRequested",e.FOCUS_SET_REQUESTED="focus:setRequested",e.FOCUS_MOVE_REQUESTED="focus:moveRequested",e.FOCUS_CHANGED="focus:changed",e.FOCUS_CLEARED="focus:cleared",e.EXPORT_REQUESTED="export:requested",e.EXPORT_STARTED="export:started",e.EXPORT_COMPLETED="export:completed",e.CLIPBOARD_COPIED="clipboard:copied",e.ANNOUNCE="a11y:announce",e.GRID_READY="lifecycle:ready",e.GRID_DESTROYED="lifecycle:destroyed",e))(V||{}),Jn="column-model",Z="__group__",Fl=class{constructor(){this.id=Jn,this.config={columns:[]},this.columnMap=new Map,this.columnOrder=[],this.groupMap=new Map,this.groupOrder=[],this.groupDepth=0,this.renderedGroupDepth=0,this.warnedPinWholeGroup=!1,this.warnedPinTooWide={left:!1,right:!1},this.replacing=!1,this.autoIdCounter=0,this.cleanups=[]}configure(e){this.config=e}init(e){this.context=e,this.buildFromConfig(),this.syncToStore()}buildFromConfig(){this.columnMap.clear(),this.columnOrder=[],this.autoIdCounter=0,this.groupMap=new Map,this.groupOrder=[],this.groupDepth=0;for(let l of this.config.groups??[])this.groupMap.set(l.id,{...l}),this.groupOrder.push(l.id),l.depth+1>this.groupDepth&&(this.groupDepth=l.depth+1);let{columns:e,defaultWidth:t=150,defaultMinWidth:i=50,defaultResizable:o=!0,defaultSortable:n=!0,defaultFilterable:r=!0}=this.config;e.forEach(l=>{let s=l.id??this.generateId(l.field),a=l.minWidth??i,u=l.maxWidth,c=l.flex!=null&&l.flex>0?void 0:l.width??t,p=c==null?void 0:Math.min(u??1/0,Math.max(a,c)),h=l.visible??!0,f=h&&this.isHiddenByCollapse(l.groupPath,l.groupShow),b={id:s,field:l.field,header:l.header,width:p,minWidth:a,maxWidth:u,flex:l.flex,visible:h&&!f,pinned:l.pinned??null,resizable:l.resizable??o,sortable:l.sortable??n,filterable:l.filterable??r,editable:l.editable??!1,groupPath:l.groupPath,groupShow:l.groupShow,hiddenByCollapse:f||void 0};this.columnMap.set(s,b),this.columnOrder.push(s)}),this.enforceGroupContiguity()}replaceColumns(e,t,i){let o=new Map(this.columnMap),n=this.columnOrder,r=this.groupMap,l=new Map(this.config.columns.map(g=>[g.id,g])),s=new Map(this.config.groups?.map(g=>[g.id,g])),a={...this.config,columns:e,groups:t},u=new Map;for(let{id:g,pinned:m,groupPath:v}of e){let y=o.get(g),d=v?.[0];!d||!y||l.get(g)?.pinned!==m||y.pinned!==(m??null)&&u.set(d,y.pinned)}this.config={...a,groups:t.map(g=>{let m=s.get(g.id),v=r.get(g.id);return m&&v&&g.collapsible&&m.collapsed===g.collapsed?{...g,collapsed:v.collapsed}:g}),columns:e.map(g=>{let m=l.get(g.id),v=o.get(g.id);if(!m||!v){let y=u.get(g.groupPath?.[0]??"");return y===void 0?g:{...g,pinned:y}}return{...g,visible:m.visible===g.visible?v.visible||!!v.hiddenByGroup||!!v.hiddenByCollapse:g.visible,pinned:m.pinned===g.pinned?v.pinned:g.pinned}})},this.buildFromConfig(),this.config=a;for(let{id:g,width:m,flex:v}of e){let y=l.get(g),d=o.get(g);if(!y||!d||y.width!==m||y.flex!==v)continue;let w=this.columnMap.get(g);this.columnMap.set(g,{...w,width:d.width===void 0?void 0:Math.min(w.maxWidth??1/0,Math.max(w.minWidth??0,d.width)),flex:d.flex})}let c=e.map(g=>g.id),p=c.filter(g=>l.has(g)),h=[...l.keys()].filter(g=>this.columnMap.has(g)),f=p.some((g,m)=>g!==h[m]),b=o.get(Z);if(b&&(this.columnMap.set(Z,b),this.columnOrder.unshift(Z)),!f){let g=n.filter(m=>this.columnMap.has(m));c.forEach((m,v)=>{if(l.has(m))return;let y=v>0?g.indexOf(c[v-1])+1:g[0]===Z?1:0;g.splice(y,0,m)}),this.columnOrder=g}this.enforceGroupContiguity(),this.replacing=!0,i?.(),this.replacing=!1,this.syncToStore()}isHiddenByCollapse(e,t){if(!e||e.length===0)return!1;let i=t??"always";if(i==="always")return!1;let o=e.some(n=>this.groupMap.get(n)?.collapsed===!0);return i==="expanded"?o:!o}topGroupOf(e){return this.columnMap.get(e)?.groupPath?.[0]??null}parentGroupOf(e){let t=this.columnMap.get(e)?.groupPath;return t&&t.length>0?t[t.length-1]:null}columnsInGroup(e){return this.columnOrder.filter(t=>this.columnMap.get(t)?.groupPath?.includes(e))}enforceGroupContiguity(){if(this.groupMap.size===0)return;let e=[...this.groupOrder].sort((t,i)=>(this.groupMap.get(i)?.depth??0)-(this.groupMap.get(t)?.depth??0));for(let t of e){let i=this.columnsInGroup(t);if(i.length<2)continue;let o=new Set(i),n=this.columnOrder.findIndex(l=>o.has(l)),r=this.columnOrder.filter(l=>!o.has(l));this.columnOrder=[...r.slice(0,n),...i,...r.slice(n)]}}setGroupCollapsed(e,t){let i=this.groupMap.get(e);if(!i){D(`[EliteGrid] setColumnGroupCollapsed('${e}') \u2014 no column group with that id. Known groups: ${this.groupOrder.length>0?this.groupOrder.join(", "):"(none)"}.`);return}if(!i.collapsible){D(`[EliteGrid] Column group "${i.header}" is not \`collapsible\`, so setColumnGroupCollapsed('${e}', ${t}) did nothing. Set \`collapsible: true\` on the group.`);return}i.collapsed!==t&&(this.groupMap.set(e,{...i,collapsed:t}),this.applyCollapseVisibility(),this.syncToStore(),this.context.eventBus.emit("column:groupCollapsed",{groupId:e,collapsed:t}))}applyCollapseVisibility(){this.columnMap.forEach((e,t)=>{if(e.synthetic)return;let i=this.isHiddenByCollapse(e.groupPath,e.groupShow);i&&!e.hiddenByCollapse&&e.visible?this.columnMap.set(t,{...e,visible:!1,hiddenByCollapse:!0}):!i&&e.hiddenByCollapse&&this.columnMap.set(t,{...e,visible:!0,hiddenByCollapse:void 0})})}getGroupDepth(){return this.renderedGroupDepth}visibleGroupDepth(){if(this.groupDepth===0)return 0;let e=0;return this.columnMap.forEach(t=>{if(!t.visible)return;let i=t.groupPath?.length??0;i>e&&(e=i)}),Math.min(e,this.groupDepth)}getColumnGroups(){return this.groupOrder.map(e=>this.toGroupModel(this.groupMap.get(e)))}toGroupModel(e){return{...e,columnIds:this.columnsInGroup(e.id)}}getColumnGroupState(){return this.groupOrder.map(e=>this.groupMap.get(e)).filter(e=>e.collapsible).map(e=>({groupId:e.id,collapsed:e.collapsed}))}applyColumnGroupState(e){let t=[];for(let{groupId:i,collapsed:o}of e){let n=this.groupMap.get(i);!n||!n.collapsible||n.collapsed===o||(this.groupMap.set(i,{...n,collapsed:o}),t.push({groupId:i,collapsed:o}))}if(t.length!==0){this.applyCollapseVisibility(),this.syncToStore();for(let i of t)this.context.eventBus.emit("column:groupCollapsed",i)}}syncToStore(){let e=this.columnOrder.map(r=>this.columnMap.get(r));this.renderedGroupDepth=this.visibleGroupDepth();let t=new Map,i=new Map,o=new Map;this.columnMap.forEach((r,l)=>{t.set(l,r.width??150),i.set(l,r.visible),o.set(l,r.pinned)});let n=new Map;for(let r of this.groupOrder)n.set(r,this.toGroupModel(this.groupMap.get(r)));this.context.store.write("columns",{definitions:e,order:[...this.columnOrder],widths:t,visibility:i,pinState:o,groups:n,groupDepth:this.renderedGroupDepth})}generateId(e){return this.columnMap.has(e)?`${e}_${++this.autoIdCounter}`:e}getColumn(e){return this.columnMap.get(e)??null}getAllColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>!e.synthetic)}getVisibleColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>e.visible)}getPinnedColumns(e){return this.columnOrder.map(t=>this.columnMap.get(t)).filter(t=>t.pinned===e&&t.visible)}getCenterColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>e.pinned===null&&e.visible)}getColumnCount(){return this.columnMap.size}hasColumn(e){return this.columnMap.has(e)}applyGroupModel(e,t={}){let{keepGroupedColumns:i=!1,displayType:o="singleColumn",groupColumn:n={}}=t,r=new Set(e),l=!1;this.columnMap.forEach((u,c)=>{if(u.synthetic)return;let p=!i&&r.has(c);p&&!u.hiddenByGroup&&u.visible?(this.columnMap.set(c,{...u,visible:!1,hiddenByGroup:!0}),l=!0):!p&&u.hiddenByGroup&&(this.columnMap.set(c,{...u,visible:!0,hiddenByGroup:!1}),l=!0)});let s=e.length>0&&o==="singleColumn",a=this.columnMap.has(Z);if(s&&!a){let u=n.minWidth??120;this.columnMap.set(Z,{id:Z,field:"",header:n.header??"Group",width:Math.max(u,n.width??220),minWidth:u,maxWidth:void 0,flex:void 0,visible:!0,pinned:null,resizable:!0,sortable:!1,filterable:!1,editable:!1,synthetic:!0}),this.columnOrder.unshift(Z),l=!0}else if(!s&&a)this.columnMap.delete(Z),this.columnOrder=this.columnOrder.filter(u=>u!==Z),l=!0;else if(s&&a&&n.header!==void 0){let u=this.columnMap.get(Z);u.header!==n.header&&(this.columnMap.set(Z,{...u,header:n.header}),l=!0)}!l||this.replacing||(this.syncToStore(),this.context.eventBus.emit("column:visibilityChanged",{columnId:Z,visible:s}))}setVisible(e,t){let i=this.columnMap.get(e);i&&(this.columnMap.set(e,{...i,visible:t}),this.syncToStore(),this.context.eventBus.emit("column:visibilityChanged",{columnId:e,visible:t}))}setWidth(e,t,i){this.setWidths([{columnId:e,width:t}],i)}setWidths(e,t){let i=e.filter(r=>this.columnMap.has(r.columnId));if(i.length===0)return;let o=[],n=new Set(i.map(r=>r.columnId));if(t!=null&&t>0){let{definitions:r}=this.context.store.read("columns"),l=r.filter(u=>u.visible!==!1&&u.width!=null).reduce((u,c)=>u+(c.width??0),0),s=r.filter(u=>u.visible!==!1&&u.width==null),a=s.filter(u=>!n.has(u.id));if(a.length>0){let u=Math.max(0,t-l),c=s.reduce((p,h)=>p+(h.flex??1),0);a.forEach(p=>{let h=(p.flex??1)/c*u,f=Math.max(p.minWidth??50,Math.floor(h)),b={...p,width:f};this.columnMap.set(p.id,b)})}}for(let{columnId:r,width:l}of i){let s=this.columnMap.get(r),a=Math.min(s.maxWidth??1/0,Math.max(s.minWidth??0,l));this.columnMap.set(r,{...s,width:a}),o.push({columnId:r,width:a})}if(o.length!==0){this.syncToStore();for(let{columnId:r,width:l}of o)this.context.eventBus.emit("column:resized",{columnId:r,width:l})}}setPinned(e,t){let i=this.columnMap.get(e);if(!i)return;let o=this.topGroupOf(e),n=o===null?[e]:this.columnsInGroup(o);o!==null&&n.length>1&&!this.warnedPinWholeGroup&&(this.warnedPinWholeGroup=!0,D(`[EliteGrid] Pinning "${i.header}" also pinned the ${n.length} columns of its column group "${this.groupMap.get(o)?.header??o}". A column group is pinned as a unit, because a group split across the pinned edge renders its header band twice.`));let r=!1;for(let l of n){let s=this.columnMap.get(l);!s||s.pinned===t||(this.columnMap.set(l,{...s,pinned:t}),r=!0)}if(r){this.warnIfPinnedStripTooWide(t),this.syncToStore();for(let l of n)this.context.eventBus.emit("column:pinnedChanged",{columnId:l,pinned:t})}}warnIfPinnedStripTooWide(e){if(e===null||this.warnedPinTooWide[e])return;let{containerWidth:t}=this.context.store.read("viewport");if(t<=0)return;let i=0;this.columnMap.forEach(o=>{o.visible&&o.pinned===e&&(i+=o.width??150)}),!(i<=t*.6)&&(this.warnedPinTooWide[e]=!0,D(`[EliteGrid] The ${e}-pinned columns are now ${Math.round(i)}px wide in a ${Math.round(t)}px grid, so the scrolling columns have ${Math.max(0,Math.round(t-i))}px left and some of them cannot be reached. Pinning one column of a column group pins the whole group, so this is easy to reach by accident \u2014 unpin the group, or pin a column that is not in one.`))}moveColumn(e,t){if(this.columnOrder.indexOf(e)===-1)return;let i=Math.min(Math.max(0,t),this.columnOrder.length-1),o=this.parentGroupOf(e);if(o!==null){let n=this.columnsInGroup(o);if(n.length>1){let r=n.map(u=>this.columnOrder.indexOf(u)),l=Math.min(...r),s=Math.max(...r),a=Math.min(Math.max(i,l),s);a!==i&&(D(`[EliteGrid] moveColumn('${e}', ${t}) was clamped to ${a}: the column belongs to column group "${this.groupMap.get(o)?.header??o}" and a group's columns stay together, or its header band would render twice. Move the group's columns among themselves, or take the column out of the group in your \`columns\` definition.`),i=a)}}this.moveColumns([e],i)}moveColumns(e,t,i){let o=this.columnOrder.filter(l=>e.includes(l)),n=this.columnOrder.filter(l=>!e.includes(l));this.columnOrder=[...n.slice(0,t),...o,...n.slice(t)];let r=i===void 0?[]:o.filter(l=>this.columnMap.get(l).pinned!==i);for(let l of r)this.columnMap.set(l,{...this.columnMap.get(l),pinned:i});r.length>0&&this.warnIfPinnedStripTooWide(i),this.syncToStore();for(let l of r)this.context.eventBus.emit("column:pinnedChanged",{columnId:l,pinned:i});this.context.eventBus.emit("column:reordered",{columnIds:[...this.columnOrder]})}getColumnState(){return this.columnOrder.map((e,t)=>({id:e,index:t})).filter(({id:e})=>!this.columnMap.get(e).synthetic).map(({id:e,index:t})=>{let i=this.columnMap.get(e);return{columnId:e,width:i.width??null,flex:i.flex,visible:i.visible,pinned:i.pinned,index:t}})}applyColumnState(e){e.forEach(({columnId:i,width:o,flex:n,visible:r,pinned:l})=>{let s=this.columnMap.get(i);s&&this.columnMap.set(i,{...s,width:o===null?void 0:o??s.width,flex:n!==void 0?n:s.flex,visible:r??s.visible,pinned:l!==void 0?l:s.pinned})});let t=e.filter(i=>i.index!==void 0).sort((i,o)=>(i.index??0)-(o.index??0));if(t.length>0){let i=t.map(r=>r.columnId).filter(r=>this.columnMap.has(r)),o=new Set(i),n=this.columnOrder.filter(r=>!o.has(r));this.columnOrder=[...i,...n]}this.enforceGroupContiguity(),this.syncToStore()}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnMap.clear(),this.columnOrder=[],this.groupMap.clear(),this.groupOrder=[],this.groupDepth=0,this.renderedGroupDepth=0}},pe="cell-value",$l=class{constructor(){this.id=pe,this.columnConfigs=new Map}init(e){this.context=e}registerColumnConfig(e,t){this.columnConfigs.set(e,t)}unregisterColumnConfig(e){this.columnConfigs.delete(e)}clearColumnConfigs(){this.columnConfigs.clear()}getColumnConfig(e){return this.columnConfigs.get(e)}getRawValue(e,t){let i=this.columnConfigs.get(t);if(i?.getter)return i.getter(e);let o=this.getField(t);if(o)return ot(e,o)}getDisplayValue(e,t){let i=this.getRawValue(e,t),o=this.columnConfigs.get(t);return o?.formatter?o.formatter(i,e):Wt(i)}getExportValue(e,t){if(ne(e))return t===Z||t===e.columnId?e.key:bi(e.aggregates[t]);let i=this.getRawValue(e,t),o=this.columnConfigs.get(t);return o?.exportFormatter?o.exportFormatter(i,e):o?.formatter?o.formatter(i,e):bi(i)}parseValue(e,t){let i=this.columnConfigs.get(t);return i?.parser?i.parser(e):e}setValue(e,t,i){let o=this.columnConfigs.get(t);if(o?.setter)return o.setter(e,i);let n=this.getField(t);return n?Bt(e,n,i):e}getDisplayRow(e,t){let i={};for(let o of t)i[o]=this.getDisplayValue(e,o);return i}getExportRow(e,t){let i={};for(let o of t)i[o]=this.getExportValue(e,o);return i}getField(e){let{definitions:t}=this.context.store.read("columns");return t.find(i=>i.id===e)?.field}destroy(){this.columnConfigs.clear()}};function ot(e,t){if(e==null||!t)return;let i=t.split("."),o=e;for(let n of i){if(o==null||typeof o!="object")return;o=o[n]}return o}function Bt(e,t,i){let o=t.split(".");function n(r,l){let s=l[0],a=l.slice(1),u=r!==null&&typeof r=="object"?r:{};return a.length===0?{...u,[s]:i}:{...u,[s]:n(u[s],a)}}return n(e,o)}function bi(e){if(e instanceof Date){if(isNaN(e.getTime()))return"";let t=l=>String(l).padStart(2,"0"),i=e.getFullYear(),o=t(e.getMonth()+1),n=t(e.getDate()),r=`${i}-${o}-${n}`;return e.getHours()!==0||e.getMinutes()!==0||e.getSeconds()!==0||e.getMilliseconds()!==0?`${r}T${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}`:r}return Wt(e)}function Wt(e){if(e==null)return"";if(typeof e=="string")return e;if(typeof e=="number"||typeof e=="boolean"||typeof e=="bigint")return String(e);if(e instanceof Date)return isNaN(e.getTime())?"":e.toLocaleDateString();try{return JSON.stringify(e)}catch{return""}}var Eo=100,zl=5,Bl=/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;function ri(e){if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype}function Ll(e){return e.replace(/([\p{Ll}\d])(\p{Lu})/gu,"$1 $2").replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu,"$1 $2").split(/[\s_\-.]+/).filter(Boolean).map(t=>/^id$/i.test(t)?"ID":t[0].toUpperCase()+t.slice(1)).join(" ")||e}function Nl(e){let t=o=>typeof o=="number"||typeof o=="bigint"?"number":typeof o=="boolean"?"boolean":o instanceof Date||typeof o=="string"&&Bl.test(o)?"date":void 0,i=t(e[0]);return e.every(o=>t(o)===i)?i:void 0}function xi(e,t={}){let i=new Map(Object.entries(t)),o=(l,s,a,u)=>{let c=new Map;for(let h of l)for(let f of Object.keys(h)){let b=c.get(f);b||c.set(f,b=[]),h[f]!=null&&b.push(h[f])}let p=[];for(let[h,f]of c){let b=s+h,g=i.get(b);if(i.delete(b),g===!1||f.some(d=>a.includes(d)))continue;let m=Ll(h);if(f.length>0&&f.every(ri)){let d=u<zl?o(f,`${b}.`,[...a,...f],u+1):[];d.length>0&&p.push({header:g?.header??m,children:d});continue}if(f.some(d=>typeof d=="function"||typeof d=="symbol"||Array.isArray(d)&&d.some(w=>w!==null&&typeof w=="object")))continue;let v={field:b,header:m},y=Nl(f);y&&(v.edit={type:y}),f.some(Array.isArray)&&(v.display={formatter:d=>Array.isArray(d)?d.join(", "):String(d??"")}),h.includes(".")&&(v.value={getter:d=>(s?ot(d,s.slice(0,-1)):d)?.[h]});for(let[d,w]of Object.entries(g??{}))v[d]=ri(w)&&ri(v[d])?{...v[d],...w}:w;p.push(v)}return p},n=e.slice(0,Eo).filter(l=>typeof l=="object"&&l!==null&&!Array.isArray(l)),r=o(n,"",n,0);return n.length>0&&i.size>0&&D(`[EliteGrid] generateColumns() was given settings for ${[...i.keys()].map(l=>`"${l}"`).join(", ")}, but the first ${Eo} rows have no such field, so they do nothing. Check the spelling, or write that column by hand.`),r}var Hl="yg-header-group",Gl="yg-header-band",kt="yg-header-band-cell",Mo=".yg-header, .yg-header-group";function _l(e){if(e.pinned==="left")return e.columnIds[0];if(e.pinned==="right")return e.columnIds[e.columnIds.length-1]}function er(e){return e.appearance?.groupHeaderHeight??36}function Vl(e,t){let i=t.columnModel.getGroupDepth();return i===0?0:i*er(e)}function tr(e,t,i){let{groups:o,groupDepth:n,definitions:r}=e.kernel.store.read("columns"),l=er(e.options),s=e.options.appearance?.stickyGroupLabels??!0,{visibleColumnIds:a,renderedColumnIds:u,leftPinnedCount:c,rightPinnedCount:p,offsetLeft:h,offsetRight:f}=e.kernel.store.read("viewport"),b=new Map;for(let S of r)b.set(S.id,S.pinned);let g=u.slice(0,c).reduce((S,P)=>S+(t.get(P)??0),0),m={rows:[],depth:0,rowHeight:l,totalHeight:0,stickyLeft:i+g,stickyLabels:s};if(n===0||o.size===0)return m;let v=new Map;a.forEach((S,P)=>v.set(S,P));let y=u.length-p,d=[...u.slice(0,c).map(S=>({kind:"col",id:S})),{kind:"spacer",key:"__band_spacer_left",width:h},...u.slice(c,y).map(S=>({kind:"col",id:S})),{kind:"spacer",key:"__band_spacer_right",width:f},...u.slice(y).map(S=>({kind:"col",id:S}))],w=new Map(r.map(S=>[S.id,S])),E=(S,P)=>{let R=w.get(S)?.groupPath?.[P];return R===void 0?void 0:o.get(R)},k=[];for(let S=0;S<n;S++){let P=[],R=null,T=new Map,$=()=>{R&&P.push(R),R=null};for(let A of d){if(A.kind==="spacer"){$(),A.width>0&&P.push({kind:"spacer",key:`${A.key}_${S}`,header:"",width:A.width,ariaColIndex:0,span:0,columnIds:[],pinned:null,collapsible:!1,collapsed:!1});continue}let L=t.get(A.id)??0,O=E(A.id,S),_=b.get(A.id)??null,H=O?"group":"blank",K=O?.id;if(R!==null&&R.kind===H&&R.groupId===K&&R.pinned===_){R.width+=L,R.span+=1,R.columnIds.push(A.id);continue}$();let N=K??"__blank",q=T.get(N)??0;T.set(N,q+1),R={kind:H,key:K===void 0?`${S}:__blank:${A.id}`:`${S}:${K}:${q}`,groupId:K,header:O?.header??"",headerClass:O?.headerClass,width:L,ariaColIndex:(v.get(A.id)??0)+1,span:1,columnIds:[A.id],pinned:_,collapsible:O?.collapsible??!1,collapsed:O?.collapsed??!1}}$(),k.push({depth:S,cells:P})}return{rows:k,depth:n,rowHeight:l,totalHeight:n*l,stickyLeft:i+g,stickyLabels:s}}var Wl=400,ql=100;function qi(e){let t=e.appearance?.tooltip;return{enabled:t?.enabled??!0,mode:t?.mode??"whenTruncated",showDelay:t?.showDelay??Wl,hideDelay:t?.hideDelay??ql,native:t?.native??!1}}function jl(e,t,i,o,n,r){if(!n.enabled)return null;let l=e?.display?.tooltip;if(l===!1)return null;if(typeof l=="function"){let s=l(t,i);return s==null||s===""?null:(ir(s,n,r),{content:s,always:!0})}return l===!0?o?{content:o,always:!0}:null:e?.display?.cellRenderer||!o?null:{content:o,always:n.mode==="always"}}function Ul(e,t,i,o){if(!i.enabled)return null;let n=e?.display?.headerTooltip;return n===!1?null:n===!0?t?{content:t,always:!0}:null:n!=null&&n!==""?(ir(n,i,o),{content:n,always:!0}):e?.display?.headerRenderer||!t?null:{content:t,always:i.mode==="always"}}var Ro=new WeakMap;function ir(e,t,i="<unknown>"){if(!t.native||typeof e=="string")return;let o=Ro.get(t);o||(o=new Set,Ro.set(t,o)),!o.has(i)&&(o.add(i),D(`[EliteGrid] Column "${i}" has a tooltip that returns a node, but \`appearance.tooltip.native\` is true. Native tooltips are the browser's \`title\` attribute, which can only show plain text, so the node will not render. Drop \`native\` to use the grid's own tooltip, or return a string.`))}function Kl(e){if(e.appearance?.tooltip?.enabled!==!1)return;let t=e.columns.find(i=>i.display?.tooltip!==void 0||i.display?.headerTooltip!==void 0);t&&D(`[EliteGrid] Column "${t.id??t.field}" configures a tooltip, but \`appearance.tooltip.enabled\` is false, so no tooltip is shown anywhere in the grid.`)}var li=600;function or(e){let t=e.appearance?.flash;return t===!0?{enabled:!0,duration:li,onEdit:!1}:t===!1||t===void 0?{enabled:!1,duration:li,onEdit:!1}:{enabled:t.enabled??!0,duration:t.duration??li,onEdit:t.onEdit??!1}}function Xl(e,t){let i=e?.display?.flash;return i===!1?!1:i==="up-down"?"up-down":i===!0||t.enabled?"neutral":!1}var Do=new Set;function si(e,t,i){if(e==null||t===null||t===void 0)return"neutral";let o=Po(e),n=Po(t);return o===null||n===null?(Do.has(i)||(Do.add(i),D(`display.flash: 'up-down' on column "${i}" compares numbers, numeric strings, Date objects and ISO-8601 date strings, but got ${To(e)} \u2192 ${To(t)}. Falling back to a neutral flash for this column. Use display.flash: true if the column holds none of those.`)),"neutral"):n>o?"up":n<o?"down":"neutral"}var Yl=/^\d{4}-\d{2}(-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?)?$/;function Po(e){if(typeof e=="bigint")return e;if(typeof e=="number")return Number.isFinite(e)?e:null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e=="string"&&e.trim()!==""){let t=e.trim(),i=Number(t);if(Number.isFinite(i))return i;if(Yl.test(t)){let o=Date.parse(t);return Number.isFinite(o)?o:null}return null}return null}function To(e){return e===null?"null":e===void 0?"undefined":typeof e}var Ql="\0";function ai(e,t){return`${e}${Ql}${t}`}function Zl(e){if(e===null)return"";let t=`yg-cell--flash yg-cell--flash-${e.state}`;return e.cycle===1?`${t} yg-cell--flash-b`:t}function Jl(e){return e===null||e.elapsed<=0?"":`-${Math.round(e.elapsed)}ms`}function es(e){let t=new Map,i=new Set,o=null,n=null,r=!1,l=null,s={get schedule(){return l},set schedule(c){l=c,c!==null&&(r=!1)},flash(c,p,h){if(r)return;let f=Date.now(),b=ai(c,p),g=t.get(b),m=g!==void 0&&g.until>f,v=f+e.duration;t.set(b,{state:h,until:v,startedAt:f,cycle:m&&g.cycle===0?1:0}),u(v),a()},stateFor(c,p){let h=t.get(ai(c,p));return h===void 0||h.until<=Date.now()?null:h.state},paintFor(c,p){let h=t.get(ai(c,p));if(h===void 0)return null;let f=Date.now();return h.until<=f?null:{state:h.state,cycle:h.cycle,elapsed:Math.max(0,f-h.startedAt)}},isActive(){return t.size>0},subscribe(c){return i.add(c),()=>{i.delete(c)}},sweep(c=Date.now()){o!==null&&o();let p=!1;t.forEach((f,b)=>{f.until<=c&&(t.delete(b),p=!0)}),n=null,o=null;let h=Number.POSITIVE_INFINITY;t.forEach(f=>{f.until<h&&(h=f.until)}),h!==Number.POSITIVE_INFINITY&&u(h),p&&a()},dispose(){r=!0,o!==null&&o(),o=null,n=null,t.clear(),i.clear()}};function a(){i.forEach(c=>{c()})}function u(c){if(s.schedule===null||n!==null&&n<=c)return;o!==null&&o(),n=c;let p=Math.max(0,c-Date.now());o=s.schedule(()=>{s.sweep()},p)}return s}var re={filterOpContains:"Contains",filterOpNotContains:"Does not contain",filterOpEquals:"Equals",filterOpNotEquals:"Does not equal",filterOpStartsWith:"Starts with",filterOpEndsWith:"Ends with",filterOpIsEmpty:"Is empty",filterOpIsNotEmpty:"Is not empty",filterOpGreaterThan:"Greater than",filterOpGreaterThanOrEqual:"Greater than or equal",filterOpLessThan:"Less than",filterOpLessThanOrEqual:"Less than or equal",filterOpBetween:"Between",filterOpBefore:"Before",filterOpAfter:"After",filterTitle:"Filter",filterClose:"Close filter",filterConditionLabel:"Condition",filterValueLabel:"Value",filterFromLabel:"From",filterToLabel:"To",filterValuePlaceholder:"Filter value...",filterFromPlaceholder:"From...",filterToPlaceholder:"To...",filterTrue:"True",filterFalse:"False",filterApply:"Apply",filterClear:"Clear",filterBetweenRequired:'Both "From" and "To" values are required',filterFromAfterTo:'"From" must be less than or equal to "To"',filterFromDateAfterTo:'"From" date must be before or equal to "To" date',floatingFilterPlaceholder:"Filter\u2026",floatingFilterLabel:e=>`Filter ${e}`,floatingFilterButton:e=>`More filters for ${e}`,floatingFilterAll:"All",floatingFilterRange:(e,t)=>`${e} \u2013 ${t}`,setFilterSummary:e=>`${e} selected`,setFilterAllExcept:e=>`All except ${e}`,setFilterSearchPlaceholder:"Search values\u2026",setFilterSelectAll:"Select all",setFilterBlanks:"(Blanks)",setFilterNoMatches:"No matching values",setFilterLoading:"Loading values\u2026",setFilterMore:(e,t)=>`Showing ${e.toLocaleString()} of ${t.toLocaleString()} \u2014 type to narrow`,setFilterOptionLabel:(e,t)=>`${e}, ${t} rows`,paginationRowCount:(e,t,i)=>`Showing ${e}\u2013${t} of ${i.toLocaleString()}`,paginationRowsPerPage:"Rows per page",paginationFirstPage:"First page",paginationPreviousPage:"Previous page",paginationNextPage:"Next page",paginationLastPage:"Last page",paginationPage:e=>`Page ${e}`,groupColumnHeader:"Group",groupCount:(e,t)=>`(${e.toLocaleString()}${t?"+":""})`,groupCountPartial:"Counts and totals cover the rows loaded so far \u2014 more are still being fetched",groupExpand:e=>`Expand ${e}`,groupCollapse:e=>`Collapse ${e}`,groupExpandAll:"Expand all",groupCollapseAll:"Collapse all",printLimited:(e,t)=>`First ${e.toLocaleString()} of ${t.toLocaleString()} rows`,grandTotal:"Total",groupBy:e=>`Group by ${e}`,ungroupBy:e=>`Stop grouping by ${e}`,groupPanelLabel:"Grouped by",groupPanelEmpty:"Group by a column from its header menu",groupPanelReorder:e=>`Reorder ${e}`,emptyTitle:"No data",emptyDescription:"No rows to display",filteredEmptyTitle:"No matching results",filteredEmptyDescription:"Try adjusting your filters",errorTitle:"Failed to load data",headerSelectAll:"Select all rows",headerFilterColumn:e=>`Filter ${e}`,headerColumnMenu:e=>`${e} column menu`,headerResizeHandle:"Double-click to fit column",headerGroupCollapse:e=>`Collapse ${e}`,headerGroupExpand:e=>`Expand ${e}`,rowSelect:e=>`Select row ${e}`,groupSelect:(e,t)=>`Select ${t.toLocaleString()} rows in ${e}`,rowNumber:()=>"#",rowExpand:e=>`Expand details for row ${e}`,rowCollapse:e=>`Collapse details for row ${e}`,rowExpanded:e=>`Row ${e} details expanded`,rowCollapsed:e=>`Row ${e} details collapsed`,rowDragHandle:e=>`Reorder row ${e}. Press space to grab.`,rowDragSortedTitle:"Rows cannot be reordered while a sort is active. Clear the sort first.",rowGrabbed:(e,t)=>`Row ${e} of ${t} grabbed. Use arrow keys to move, enter to drop, escape to cancel.`,rowMovedTo:(e,t)=>`Row moved to position ${e} of ${t}`,rowDropped:(e,t)=>`Row dropped at position ${e} of ${t}`,columnMoved:(e,t,i)=>`${e} moved to column ${t} of ${i}`,rowDragCancelled:(e,t)=>`Reorder cancelled. Row returned to position ${e} of ${t}`,pinnedRowsTop:"Pinned top rows",pinnedRowsBottom:"Pinned bottom rows",loadingMore:"Loading more rows\u2026",searchPlaceholder:"Search\u2026",searchClear:"Clear search",exportButton:"Export CSV",exportButtonTitle:"Export visible rows as CSV",rowsExported:(e,t)=>`Exported ${e.toLocaleString()} ${e===1?"row":"rows"} to ${t.toUpperCase()}`,groupsExpanded:e=>`Expanded ${e.toLocaleString()} ${e===1?"group":"groups"}`,groupsCollapsed:e=>`Collapsed ${e.toLocaleString()} ${e===1?"group":"groups"}`,gridLabel:"Data grid",columnMenuSortAsc:"Sort ascending",columnMenuSortDesc:"Sort descending",columnMenuClearSort:"Clear sort",columnMenuFilter:"Filter\u2026",columnMenuPinLeft:"Pin left",columnMenuPinRight:"Pin right",columnMenuUnpin:"Unpin",columnMenuMoveLeft:"Move left",columnMenuMoveRight:"Move right",columnMenuMoveGroupLeft:"Move group left",columnMenuMoveGroupRight:"Move group right",columnMenuAutoSizeThis:"Size to fit content",columnMenuAutoSizeAll:"Size all columns to fit",columnMenuHide:"Hide column",columnMenuColumns:"Columns",contextMenuLabel:"Grid actions",contextMenuCopy:"Copy",contextMenuCopyWithHeaders:"Copy with headers",contextMenuExport:"Export to CSV",contextMenuExportSelection:"Export selected rows",contextMenuExpandAll:"Expand all groups",contextMenuCollapseAll:"Collapse all groups",contextMenuMoveToTop:"Move to top",contextMenuMoveToBottom:"Move to bottom",editInvalidValue:"Invalid value",editMustBeNumber:"Must be a valid number",editMustBeDate:"Must be a valid date",editMustBeOption:"Must be a valid option",editMinValue:e=>`Must be at least ${e}`,editMaxValue:e=>`Must be at most ${e}`,editMinDate:e=>`Date must be after ${e}`,editMaxDate:e=>`Date must be before ${e}`};function ts(e,t){if(!e)return re;let i={...re};for(let o of Object.keys(e)){let n=e[o];n!==void 0&&Object.assign(i,{[o]:n})}return t&&is(e),i}var Ao=!1;function is(e){if(Ao)return;let t=Object.keys(re).filter(i=>e[i]===void 0);t.length!==0&&(Ao=!0,D(`localeStrict: ${t.length} of ${Object.keys(re).length} locale keys are not translated and will render in English:
  ${t.join(", ")}
Set localeStrict: false to silence this.`))}var Oo=!1,Fo={gridLabel:"accessibility.gridLabel",emptyTitle:"appearance.emptyState.title",emptyDescription:"appearance.emptyState.description",filteredEmptyTitle:"appearance.filteredEmptyState.title",filteredEmptyDescription:"appearance.filteredEmptyState.description",searchPlaceholder:"filtering.searchPlaceholder"};function os(e,t){if(!(Oo||!t))for(let i of Object.keys(Fo)){if(e[i]===void 0||t[i]===void 0)continue;let o=Fo[i];Oo=!0,D(`Both \`${o}\` and \`locale.${i}\` are set. \`${o}\` wins \u2014 it is the more specific option and it predates \`locale\`, so an app-wide translation never silently replaces a string you set for one grid. Remove \`${o}\` to let the locale apply.`);return}}var ns={sortAsc:"columnMenuSortAsc",sortDesc:"columnMenuSortDesc",clearSort:"columnMenuClearSort",groupBy:"groupBy",ungroup:"ungroupBy",filter:"columnMenuFilter",pinLeft:"columnMenuPinLeft",pinRight:"columnMenuPinRight",unpin:"columnMenuUnpin",moveLeft:"columnMenuMoveLeft",moveRight:"columnMenuMoveRight",moveGroupLeft:"columnMenuMoveGroupLeft",moveGroupRight:"columnMenuMoveGroupRight",autoSizeThis:"columnMenuAutoSizeThis",autoSizeAll:"columnMenuAutoSizeAll",hide:"columnMenuHide",columns:"columnMenuColumns"};function rs(e,t){return e[ns[t]]}var ls={contains:"filterOpContains",notContains:"filterOpNotContains",equals:"filterOpEquals",notEquals:"filterOpNotEquals",startsWith:"filterOpStartsWith",endsWith:"filterOpEndsWith",isEmpty:"filterOpIsEmpty",isNotEmpty:"filterOpIsNotEmpty",greaterThan:"filterOpGreaterThan",greaterThanOrEqual:"filterOpGreaterThanOrEqual",lessThan:"filterOpLessThan",lessThanOrEqual:"filterOpLessThanOrEqual",between:"filterOpBetween",before:"filterOpBefore",after:"filterOpAfter"};function nr(e,t){return e[ls[t]]}var ji=e=>typeof e=="string"?[e]:e;function rr(e,t){return e.kernel.store.read("columns").definitions.filter(i=>i.groupPath?.includes(t)).map(i=>i.id)}function Ci(e,t){if(e.options.columnReorder===!1)return!1;let i=ji(t);return i.length>0&&i.every(o=>{let n=et(e.options.columns,o);return!!n&&n.display?.movable!==!1})}function Ii(e,t,i=!1){let{order:o,definitions:n}=e.kernel.store.read("columns"),r=new Map(n.map(m=>[m.id,m])),l=new Set(ji(t)),s=o.find(m=>l.has(m)&&r.get(m)?.visible);if(s===void 0)return[];let a=r.get(s).pinned,u=o.filter(m=>!l.has(m)),c=m=>m!==void 0&&r.get(m)?.groupPath||[],p=[...l].flatMap(c),h=m=>{let v=c(u[m-1]),y=c(u[m]);return v.every(d=>p.includes(d)||!y.includes(d))&&p.every(d=>v.includes(d)||y.includes(d)||!u.some(w=>c(w).includes(d)))},f=i&&!u.some(m=>c(m).some(v=>p.includes(v))),b=[],g=m=>{let v=o.filter(w=>{let E=r.get(w);return!!E?.visible&&E.pinned===m}),y=v.indexOf(s),d=v.filter(w=>!l.has(w));for(let w=0;w<=d.length;w++){let E=d[w-1]??null,k=d[w]??null;if(w===y){b.push({toIndex:o.slice(0,o.indexOf(s)).filter(P=>!l.has(P)).length,prev:E,next:k,pinned:m,current:!0});continue}if(k!==null&&r.get(k)?.synthetic)continue;let S=[...E===null?[]:[u.indexOf(E)+1],...k===null?[]:[u.indexOf(k)]].find(h);S!==void 0&&b.push({toIndex:S,prev:E,next:k,pinned:m,current:!1})}};for(let m of["left",null,"right"])(m===a||f)&&g(m);return b}function Si(e,t,i,o){let{plugins:n,kernel:r}=e,l=ji(t);n.columnModel.moveColumns(l,i.toIndex,i.pinned);let{visibleColumnIds:s}=r.store.read("viewport");n.announcement.announce(e.locale.columnMoved(o??r.store.read("columns").definitions.find(a=>a.id===l[0])?.header??l[0],s.findIndex(a=>l.includes(a))+1,s.length))}function lr(e,t){return e[e.findIndex(i=>i.current)+t]}re.columnMenuSortAsc,re.columnMenuSortDesc,re.columnMenuClearSort,re.columnMenuFilter,re.columnMenuPinLeft,re.columnMenuPinRight,re.columnMenuUnpin,re.columnMenuMoveLeft,re.columnMenuMoveRight,re.columnMenuMoveGroupLeft,re.columnMenuMoveGroupRight,re.columnMenuAutoSizeThis,re.columnMenuAutoSizeAll,re.columnMenuHide,re.columnMenuColumns;function et(e,t){let i=rt(e).indexOf(t);return i===-1?void 0:e[i]}var $o=!1;function ss(e,t,i,o){let{options:n,plugins:r,kernel:l}=e,{definitions:s}=l.store.read("columns"),a=s.find(k=>k.id===t);if(!a)return[];let u=et(n.columns,t),c=[],p=(k,S)=>{c.push({id:k,label:rs(e.locale,k),...S})},h=r.sort;if(h&&a.sortable&&n.sorting?.enabled!==!1){let k=i.getSortModel().find(S=>S.columnId===t)?.direction??null;p("sortAsc",{checked:k==="asc",action:()=>h.addSort(t,"asc")}),p("sortDesc",{checked:k==="desc",action:()=>h.addSort(t,"desc")}),k!==null&&p("clearSort",{action:()=>h.removeSort(t)})}let f=r.group;if(f&&u?.group?.enabled!==!1){let k=f.getModel(),S=k.includes(t);c.push({id:S?"ungroup":"groupBy",label:S?e.locale.ungroupBy(a.header):e.locale.groupBy(a.header),separator:c.length>0,checked:S,action:()=>f.setModel(S?k.filter(P=>P!==t):[...k,t])})}r.filter&&a.filterable&&n.filtering?.enabled!==!1&&p("filter",{separator:c.length>0,action:()=>{o.close(),o.openFilter(t)}});let b=a.pinned;p("pinLeft",{separator:c.length>0,checked:b==="left",action:()=>i.setColumnPinned(t,"left")}),p("pinRight",{checked:b==="right",action:()=>i.setColumnPinned(t,"right")}),b!==null&&p("unpin",{action:()=>i.setColumnPinned(t,null)});let g=(k,S,P,R)=>{if(!Ci(e,P))return;let T=Ii(e,P);for(let[$,A]of[[k,-1],[S,1]]){let L=lr(T,A);p($,{separator:A===-1,disabled:!L,action:()=>L&&Si(e,P,L,R)})}};g("moveLeft","moveRight",t);let m=a.groupPath?.[0];m!==void 0&&g("moveGroupLeft","moveGroupRight",rr(e,m),e.kernel.store.read("columns").groups.get(m)?.header),u?.size?.autoSize!==!1&&p("autoSizeThis",{separator:!0,action:()=>i.autoSizeColumns({columns:[t]})}),p("autoSizeAll",{separator:u?.size?.autoSize===!1,action:()=>i.autoSizeColumns()});let v=s.filter(k=>k.visible).length;p("hide",{separator:!0,disabled:v<=1,action:()=>{o.close(),i.setColumnVisible(t,!1)}});let y=n.columnMenu?.showColumnChooser!==!1;y&&p("columns",{separator:!0,columns:as(e,i)});let d=c,w=n.columnMenu?.items,E=u?.menu?.items;if(u){let k=S=>({column:u,columnId:t,defaultItems:S,api:i});w&&(d=w(k(d))),E&&(d=E(k(d)))}return!y&&!$o&&d.some(k=>k.id==="hide")&&($o=!0,D(`[EliteGrid] columnMenu.showColumnChooser is false while the menu still offers "Hide column". A user who hides a column has no way to restore it \u2014 the header that held the menu is gone. Either keep the chooser, or drop the hide item too:
  columnMenu: { items: ({ defaultItems }) => defaultItems.filter((i) => i.id !== 'hide') }`)),d}function as(e,t){let{definitions:i}=e.kernel.store.read("columns"),o=i.filter(n=>n.visible).length;return i.map(n=>({columnId:n.id,label:n.header,checked:n.visible,disabled:n.visible&&o<=1,toggle:()=>t.setColumnVisible(n.id,!n.visible)}))}var zo={top:-9999,left:-9999},Et=4,xe=8,ds=64;function us(e,t,i,o="auto"){let n=i.height-e.bottom-Et-xe,r=e.top-Et-xe,l=o==="top"||o==="auto"&&t.height>n&&r>n,s=Math.max(ds,Math.min(t.height,l?r:n)),a=l?e.top-s-Et:e.bottom+Et;return{top:Math.max(xe,Math.min(a,i.height-s-xe)),left:Math.min(e.left,i.width-t.width-xe),maxHeight:s}}function cs(e,t,i){let o=e.x+t.width+xe>i.width,n=e.y+t.height+xe>i.height,r=o?e.x-t.width:e.x,l=n?e.y-t.height:e.y;return{left:Math.max(xe,Math.min(r,i.width-t.width-xe)),top:Math.max(xe,Math.min(l,i.height-t.height-xe))}}function Bo(e){let t=e.options.contextMenu;return{enabled:t?.enabled!==!1,openColumnMenuOnHeader:t?.openColumnMenuOnHeader!==!1}}function hs(e,t,i){if(t===null||i===null)return{kind:"blank"};let o=e.kernel.store.read("paginated").rows[t];if(o===void 0)return{kind:"blank"};let n=et(e.options.columns,i);if(ne(o))return{kind:"groupRow",group:o,columnId:i,column:n};let r=fe(e.options.rowId)(o);return{kind:"cell",row:o,rowId:r??String(t),columnId:i,column:n,value:e.plugins.cellValue.getRawValue(o,i)}}function ps(e,t){if(t.kind!=="cell")return!1;let i=e.plugins.edit?.getEditingCell();return i?i.rowId===t.rowId&&i.columnId===t.columnId:!1}function gs(e,t){if(t.kind!=="cell")return"focused";let i=e.plugins.selection;if(!i)return"focused";let o=i.getSelectedIds();return o.length===0?"focused":o.includes(t.rowId)?"selected":"focused"}var Lo=!1;function fs(e,t,i){let{options:o,plugins:n,locale:r}=e,l=[],s=gs(e,t);if(l.push({id:"copy",label:r.contextMenuCopy,action:()=>{i.copyToClipboard({scope:s})}}),s==="selected"&&l.push({id:"copyWithHeaders",label:r.contextMenuCopyWithHeaders,action:()=>{i.copyToClipboard({scope:s,includeHeaders:!0})}}),n.export&&(l.push({id:"export",label:r.contextMenuExport,separator:!0,action:()=>i.exportCSV()}),gt(n,o)!=="none"&&(n.selection?.getSelectedIds().length??0)>0&&l.push({id:"exportSelection",label:r.contextMenuExportSelection,action:()=>i.exportCSV({scope:"selected"})})),n.group&&i.getGroupModel().length>0&&(l.push({id:"expandAll",label:r.contextMenuExpandAll,separator:!0,action:()=>i.expandAllGroups()}),l.push({id:"collapseAll",label:r.contextMenuCollapseAll,action:()=>i.collapseAllGroups()})),t.kind==="cell"&&e.rowDrag.enabled&&e.rowDrag.blockerFor(t.row)==="ok"&&i.getSortModel().length===0){let f=e.kernel.store.read("raw").rows,b=fe(e.options.rowId),g=f.findIndex(v=>!ne(v)&&b(v)===t.rowId),m=f.length-1;l.push({id:"moveToTop",label:r.contextMenuMoveToTop,separator:!0,disabled:g===0,action:()=>i.moveRow(t.rowId,0)}),l.push({id:"moveToBottom",label:r.contextMenuMoveToBottom,disabled:g===m,action:()=>i.moveRow(t.rowId,m)})}l.push({id:"autoSizeAll",label:r.columnMenuAutoSizeAll,separator:!0,action:()=>i.autoSizeColumns()});let a=l,u=(f,b)=>{try{return f({target:t,defaultItems:a,api:i})}catch(g){return D(`[EliteGrid] ${b} threw while building the context menu, so the browser's own menu will appear instead: ${g instanceof Error?g.stack||g.message:String(g)}`),[]}},c=o.contextMenu?.items;c&&(a=u(c,"contextMenu.items"));let p=t.kind==="blank"?void 0:t.column,h=p?.menu?.contextItems;return h&&(a=u(h,`column.menu.contextItems for '${String(p?.field??"")}'`)),a.length===0&&!Lo&&!c&&!h&&(Lo=!0,D("[EliteGrid] The context menu resolved to zero items with no items callback configured. The browser's own menu will appear instead. This is a bug \u2014 'copy' and 'autoSizeAll' are ungated.")),a}function Zt(e){let t=e.appearance?.theme??"light",i=e.appearance?.density??"normal";return`yg-grid yg-theme-${t} yg-density-${i}`}function ms(){let e=null;return{register(t){e=t},unregister(){e=null},resolve(){return e?e():null},warned:new Set}}var sr=2,vs=90;function ws(e,t,i){let o=i?.includeHeader??!0,n=i?.sample??"all",r=i?.columns?new Set(i.columns):null,l=n==="rendered"?e.renderedRows:e.allRows,s=new Map;for(let a of e.columns){if(!a.visible||!a.autoSize||r&&!r.has(a.id))continue;let u;a.hasRenderer?u=bs(e,t,a):u=ys(e,t,a,l);let c=u==null?null:u+t.chrome.cell;if(o){let p=t.measure(a.header,"header")+sr+t.chrome.header;a.hasFloatingFilter&&(p=Math.max(p,vs+(t.chrome.floatingFilter??t.chrome.header))),c=c==null?p:Math.max(c,p)}c!=null&&s.set(a.id,Lt(Math.ceil(c),a))}return s}function ys(e,t,i,o){if(o.length===0)return null;let n=new Set;for(let l of o)n.add(e.getDisplayValue(l,i.id));let r=0;for(let l of n){if(l==="")continue;let s=t.measure(l,"cell");s>r&&(r=s)}return r===0?null:r+sr}function bs(e,t,i){return e.warned.has(i.id)||(e.warned.add(i.id),D(`[EliteGrid] Column "${i.id}" has a \`display.cellRenderer\`, so auto-size measured its rendered cells instead of its values. The fitted width therefore covers only the rows currently rendered, not the whole column. Set \`size.width\` if you need an exact width.`)),t.measureRenderedColumn?.(i.id)??null}function Lt(e,t){return Math.min(t.maxWidth??1/0,Math.max(t.minWidth??0,e))}function xs(e,t,i){let o=e.filter(f=>f.visible),n=new Map;if(o.length===0||i<=0)return n;let r=new Map,l=0;for(let f of o){let b=Math.max(1,t.get(f.id)??f.minWidth??1);r.set(f.id,b),l+=b}let s=new Map,a=[...o],u=i,c=l;for(let f=0;f<o.length&&a.length>0;f++){let b=[],g=!1;for(let m of a){let v=r.get(m.id)/c*u,y=Lt(v,m);y!==v?(s.set(m.id,y),g=!0):b.push(m)}if(!g)break;u=i,c=0;for(let m of b)c+=r.get(m.id);for(let m of s.values())u-=m;if(a=b,u<=0||c<=0)break}for(let f of a){let b=c>0?r.get(f.id)/c*u:u/a.length;s.set(f.id,Lt(b,f))}let p=0;for(let[f,b]of s){let g=Math.floor(b);n.set(f,g),p+=g}let h=Math.floor(i)-p;if(h>0&&a.length>0){let f=a.reduce((g,m)=>(n.get(g.id)??0)>=(n.get(m.id)??0)?g:m),b=n.get(f.id)+h;n.set(f.id,Lt(b,f))}return n}var Cs=typeof globalThis<"u"&&globalThis.console?globalThis.console:{error:()=>{}},No=new Set;function ar(e,t){No.has(e)||(No.add(e),Cs.error(`[EliteGrid] ${e} threw \u2014 the grid carried on without it.`,t))}function Ce(e,t,i){return(...o)=>{try{return t(...o)}catch(n){return ar(e,n),i(...o)}}}function dr(e){if(!e)return null;let t=e.split("-").map(Number);if(t.length!==3||t.some(r=>isNaN(r)))return null;let[i,o,n]=t;return new Date(i,o-1,n)}function ki(e){if(!e)return"";let t;if(e instanceof Date?t=e:typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)?t=dr(e):t=new Date(e),!t||isNaN(t.getTime()))return"";let i=t.getFullYear(),o=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${i}-${o}-${n}`}function ur(e,t){let i=e.kernel.get(pe);return e.kernel.store.read("raw").rows.some(o=>typeof i?.getRawValue(o,t)=="bigint")}function dt(e,t,i){let o=i.trim();return o===""?null:/^-?\d+$/.test(o)&&ur(e,t)?BigInt(o):Number(o)}var Is=34;function Ui(e,t){return{enabled:!!t.filter&&e.filtering?.enabled!==!1&&(e.filtering?.floatingFilters===!0||e.columns.some(i=>i.filter?.floating===!0)),height:e.appearance?.floatingFilterHeight??Is,showButton:e.filtering?.floatingFilterButton!==!1}}var Ho=!1;function Ss(e){Ho||!(e.filtering?.floatingFilters===!0||e.columns.some(t=>t.filter?.floating===!0))||e.locale?.floatingFilterPlaceholder!==void 0&&e.columns.some(t=>t.filter?.floatingPlaceholder!==void 0)&&(Ho=!0,D("[EliteGrid] Both `column.filter.floatingPlaceholder` and `locale.floatingFilterPlaceholder` are set. The column option wins \u2014 it is the more specific intent, so an app-wide translation never silently replaces a placeholder you set for one column."))}function ks(e,t){return e?.filter?.defaultOperator||(t==="text"?"contains":"equals")}var Es=new Set(["between","isEmpty","isNotEmpty"]);function Ms(e,t,i,o,n,r,l){if(!o.enabled)return null;let s=Vt(e),a=ks(e,s),u=r.floatingFilterLabel(i),c=r.floatingFilterButton(i),p={columnId:t,type:s,control:"none",inputType:"text",placeholder:e?.filter?.floatingPlaceholder??r.floatingFilterPlaceholder,label:u,buttonLabel:c,showButton:!1,value:"",readOnly:!1,summary:null,operator:a},h=e?.filter?.floating??!0;if(!l||!h)return p;if(e?.filter?.customFilter&&!e.filter.floatingFilter)return D(`[EliteGrid] Column "${t}" has \`filter.customFilter\`, so its floating filter is left empty \u2014 a built-in control cannot drive a custom predicate. Supply \`filter.floatingFilter\` to give it one, or \`filter.floating: false\` to hide it.`),p;let f=n.columns[t];return s==="set"||e?.filter?.component&&!e.filter.floatingFilter?{...p,control:"input",inputType:"text",showButton:o.showButton,readOnly:!0,summary:f?_o(f,r,e):null}:f&&(f.type==="custom"||Es.has(f.operator)||f.customFilter||f.operator!==a)&&f?{...p,control:s==="boolean"?"select":"input",inputType:Go(s),showButton:o.showButton,readOnly:!0,summary:_o(f,r,e)}:{...p,control:s==="boolean"?"select":"input",inputType:Go(s),showButton:o.showButton,value:f?cr(f):""}}function Go(e){return e==="number"?"number":e==="date"?"date":"text"}function cr(e){if(e.type==="date")return ki(e.value);if(e.type==="boolean")return String(e.value);let t=e.value;return t==null?"":String(t)}function _o(e,t,i){if(e.type==="custom")return i?.filter?.describe?.(e.model)??"";if(e.type==="set"){let n=e.values??[];return e.operator==="notIn"&&n.length===1?t.setFilterAllExcept(n[0]):t.setFilterSummary(n.length)}let o=nr(t,e.operator);if(e.operator==="isEmpty"||e.operator==="isNotEmpty")return o;if(e.operator==="between"){let n=e,r=n.type==="date"?ki(n.value):String(n.value??""),l=n.type==="date"?ki(n.valueTo):String(n.valueTo??"");return t.floatingFilterRange(r,l)}return`${o}: ${cr(e)}`}function Rs(e,t,i,o,n=""){if(i.trim()==="")return null;if(e==="number"){let r=o?dt(o,n,i):Number(i);return Number.isNaN(r)?null:{type:"number",operator:t,value:r}}if(e==="date"){let r=dr(i);return r?{type:"date",operator:t,value:r}:null}return e==="boolean"?{type:"boolean",operator:"equals",value:i==="true"}:{type:"text",operator:t,value:i}}function Vo(e,t,i,o){let n={...t.columns};o===null?delete n[i]:n[i]=o,e.filter?.setFilterModel({columns:n})}var qt="yg-pinned-rows",Ds=6,Wo=new Set;function Ps(e,t){Wo.has(e)||(Wo.add(e),D(`[EliteGrid] pinnedRows.${e} contains ${t} row(s) whose rowId is already used by an earlier row in the same band. Each duplicate now renders under an index-based key so no row is dropped, but the keyed diff can no longer follow those rows across a reorder. Give every pinned row a unique id.`))}function Ts(e){return e+1}function As(e){let{pinnedTopRows:t,pinnedBottomRows:i}=e.kernel.store.read("viewport"),{startRow:o,totalRows:n}=e.kernel.store.read("paginated"),r=Ts(e.plugins.columnModel.getGroupDepth()),l=fe(e.options.rowId),s=(c,p,h)=>{let f=new Set,b=0,g=c.map((m,v)=>{let y=ne(m),d=y?`__pinned_${p}_group_${m.id}`:`__pinned_${p}_${l(m)??v}`,w=d;if(f.has(w)){b++;let E=v;for(;f.has(`${d}__${E}`);)E++;w=`${d}__${E}`}return f.add(w),{row:m,key:w,ariaRowIndex:h+v,isGroup:y}});return b>0&&Ps(p,b),g},a=s(t,"top",r+1),u=s(i,"bottom",r+a.length+n+1);return{top:a,bottom:u,topCount:a.length,bodyOffset:r+a.length+o-1,headerRows:r,ariaRowCount:r+n+a.length+u.length}}function di(e,t){return t+e+1}function Os(e,t){return e-1-t}function Jt(e,t){let i=e.appearance?.headerHeight??44,o=Ui(e,t);return Vl(e,t)+i+(o.enabled?o.height:0)}function hr(e){let{pinnedTopRows:t,pinnedBottomRows:i,rowHeight:o}=e.kernel.store.read("viewport");return{top:Jt(e.options,e.plugins)+t.length*o,bottom:i.length*o}}var qo=new WeakMap;function jo(e){return e==null||e===""}function Fs(e,t){return jo(e)||jo(t)?!1:e instanceof Date&&t instanceof Date?e.getTime()===t.getTime():Object.is(e,t)}function pr(e){let{columns:t}=e.options,i=qo.get(t);if(i)return i;let o=rt(t),n={merge:new Map,span:new Map,ids:new Set(o),warned:new Set};return t.forEach((r,l)=>{let s=o[l],{mergeRows:a,spanTo:u}=r.display??{};if(typeof a=="function")n.merge.set(s,Ce(`display.mergeRows of column "${s}"`,a,()=>!1));else if(a){let c=r.field;n.merge.set(s,(p,h)=>Fs(ot(p,c),ot(h,c)))}u&&n.span.set(s,Ce(`display.spanTo of column "${s}"`,u,()=>null))}),qo.set(t,n),n}function Ki(e,t){let{span:i,ids:o,warned:n}=pr(e);if(i.size===0||ne(t))return null;let{visibleColumnIds:r,leftPinnedCount:l,rightPinnedCount:s}=e.kernel.store.read("viewport"),{order:a}=e.kernel.store.read("columns"),u=r.length-s,c=null,p=-1;for(let h=0;h<r.length;h++){let f=r[h],b=i.get(f);if(!b||h<=p)continue;let g=b(t);if(g==null)continue;if(!o.has(g)){n.has(g)||(n.add(g),D(`[EliteGrid] display.spanTo on column "${f}" returned "${g}", which is not a column id. The cell was not widened.`));continue}let m=a.indexOf(g),v=h<l?l:h<u?u:r.length,y=h;for(;y+1<v&&a.indexOf(r[y+1])<=m;)y++;y!==h&&(c??(c=new Map),c.set(f,y),p=y)}return c}function Xi(e,t,i){let o=Ki(e,t);if(!o)return null;let{visibleColumnIds:n}=e.kernel.store.read("viewport"),r=n.indexOf(i);for(let[l,s]of o)if(r>n.indexOf(l)&&r<=s)return l;return null}function $s(e,t,i,o){let n=Ki(e,t);if(!n)return null;let{visibleColumnIds:r,renderedColumnIds:l,leftPinnedCount:s,rightPinnedCount:a}=e.kernel.store.read("viewport"),u=new Set(l),c=r.length-a,p=b=>i.get(b)??150,h={renderedColumnIds:[],leftPinnedCount:0,rightPinnedCount:0,offsetLeft:0,offsetRight:0,spans:new Map},f=!1;for(let b=0;b<r.length;){let g=r[b],m=n.get(g)??b,v=0,y=!1;for(let d=b;d<=m;d++){let w=r[d];v+=p(w),u.has(w)&&(y=!0)}if(y){if(h.renderedColumnIds.push(g),b<s?h.leftPinnedCount++:b>=c?h.rightPinnedCount++:f=!0,m>b){let d=o.get(g),w=o.get(r[m]);h.spans.set(g,{width:v,count:m-b+1,placement:d&&w?{side:d.side,offset:d.side==="left"?d.offset:w.offset,isEdge:d.isEdge||w.isEdge}:void 0})}}else f?h.offsetRight+=v:h.offsetLeft+=v;b=m+1}return h}var Uo=new WeakMap;function zs(e,t){if(e.size!==t.size)return!1;for(let[i,o]of e)if(t.get(i)!==o)return!1;return!0}function Bs(e){let{merge:t}=pr(e);if(t.size===0)return null;let{visibleRows:i,renderedColumnIds:o,rowHeight:n,rowHeights:r,expandedRows:l}=e.kernel.store.read("viewport"),s=fe(e.options.rowId),a=i,u=a.map(b=>ne(b)?void 0:s(b)),c=new Map,p=(b,g,m)=>{let v=c.get(b);v||c.set(b,v=new Map),v.set(g,m)};for(let b of o){let g=t.get(b);if(!g)continue;let m=null,v=0;for(let y=0;y<a.length;y++){let d=a[y],w=u[y];if(w===void 0||gr(e,d,b)){m=null;continue}let E=l?.has(w)??!1;m!==null&&g(a[y-1],d)?(v+=(r?.[y]??n)-(E?e.rowDetail.panelHeightFor(w):0),p(w,b,0),p(m,b,v)):(m=w,v=0),E&&(m=null)}}let h=Uo.get(e.kernel),f=new Map;for(let[b,g]of c){let m=h?.get(b);f.set(b,m&&zs(m,g)?m:g)}return Uo.set(e.kernel,f),f}function gr(e,t,i){return(Ki(e,t)?.has(i)??!1)||Xi(e,t,i)!==null}var fr="yg-cell--covered";function Ls(e,t){return t||Jt(e.options,e.plugins)===0?"size paint style":"strict"}var Ns="--yg-merge-top";function Hs(e,t){return`${e-t}px`}function Gs(e,t,i){if(e===void 0)return{};let o=t?"3":"1";return e>0?{zIndex:o,overflow:"visible"}:i?{zIndex:o,backgroundColor:"transparent",backgroundImage:"none"}:{}}function _s(e){return{alignSelf:"flex-start",flex:"1 1 0",minWidth:"0px",height:`calc(100% + ${e}px)`,pointerEvents:"none"}}function Vs(e,t){return{position:"sticky",top:`var(${Ns}, 0px)`,display:"flex",alignItems:t?"flex-start":"center",...t?null:{height:`calc(100% - ${e}px)`},overflow:"hidden"}}function Ws(e){return{position:"absolute",zIndex:"-1",top:"-1px",boxSizing:"border-box",borderTop:"var(--eg-merge-border, var(--eg-cell-border))",borderBottom:"var(--eg-merge-border, var(--eg-cell-border))",insetInlineStart:"0px",insetInlineEnd:"0px",height:`calc(100% + ${e+1}px)`,backgroundColor:"var(--yg-merge-bg, var(--eg-row-bg))",backgroundImage:"inherit",pointerEvents:"none"}}var qs={position:"absolute",inset:"0px",boxSizing:"border-box"};function mr(e){D(`[EliteGrid] api.${e}() did nothing: the grid has not rendered yet, so there is no font to measure against. Call it after the first paint (e.g. from a layout effect or a requestAnimationFrame in onReady) rather than during it.`)}function vr(e){let t=rt(e.options.columns),i=new Map(e.options.columns.map((r,l)=>[t[l],r])),{definitions:o}=e.kernel.store.read("columns"),n=Ui(e.options,e.plugins);return o.map(r=>{let l=i.get(r.id);return{id:r.id,header:r.header,minWidth:r.minWidth,maxWidth:r.maxWidth,visible:r.visible!==!1,autoSize:l?.size?.autoSize??!0,hasRenderer:l?.display?.cellRenderer!=null,hasFloatingFilter:n.enabled&&l?.filter?.enabled!==!1&&(l?.filter?.floating??!0)}})}function js(e){return{columns:vr(e),allRows:e.kernel.store.read("sorted").rows,renderedRows:e.kernel.store.read("viewport").visibleRows,getDisplayValue:(t,i)=>gr(e,t,i)?"":e.plugins.cellValue.getDisplayValue(t,i),warned:e.autoSize.warned}}function wr(e,t){let i=e.autoSize.resolve();if(!i)return mr("autoSizeColumns");let o=ws(js(e),i,t);o.size!==0&&e.plugins.columnModel.setWidths([...o].map(([n,r])=>({columnId:n,width:r})),e.kernel.store.read("viewport").containerWidth)}function Us(e){if(!e.autoSize.resolve())return mr("sizeColumnsToFit");let t=e.kernel.store.read("viewport").containerWidth;if(!t||t<=0)return;let{widths:i}=e.kernel.store.read("columns"),o=xs(vr(e),i,t);o.size!==0&&e.plugins.columnModel.setWidths([...o].map(([n,r])=>({columnId:n,width:r})),t)}function Ks(e){let t=null,i=!1,o=()=>{if(i||t===null)return;let n=e();n&&(i=!0,n(t))};return{arm(n){t=n,o()},flush:o}}var Xs=500,Ko=10;function Ys(e,t,i){if(!e||t<=0||e.indexOf(`
`)===-1&&i(e,"cell")<=t)return 1;let o=0;for(let n of e.split(`
`))o+=Qs(n,t,i);return Math.max(1,o)}function Qs(e,t,i){let o=e.split(/\s+/).filter(Boolean);if(o.length===0)return 1;let n=1,r="";for(let l of o){let s=r?`${r} ${l}`:l;if(i(s,"cell")<=t){r=s;continue}r!==""&&(n++,r="");let a=i(l,"cell");if(a<=t){r=l;continue}n+=Math.ceil(a/t)-1,r=""}return n}function Zs(e,t){let i=null,o=new Map,n=new Map,r=0,l=0,s=0,a=!1,u=null,c=()=>{r++,u=null},p=()=>s>0?l/s:e.baseHeight,h=(v,y)=>{let d=o.get(v);d!==y&&(d!==void 0&&(l-=d,s--),o.set(v,y),l+=y,s++,r++)},f=v=>{let y=Math.max(e.baseHeight,v);return e.maxHeight!=null&&e.maxHeight>0?y=Math.min(y,e.maxHeight):!a&&y>e.baseHeight*Ko&&(a=!0,D(`[EliteGrid] a row auto-sized to ${Math.round(y)}px, more than ${Ko}\xD7 appearance.rowHeight (${e.baseHeight}px). That is usually one very long value in a display.wrap column. Set appearance.maxRowHeight to cap it \u2014 auto-height is deliberately uncapped by default, because silently clipping content is worse than one tall row.`)),y},b=(v,y)=>{if(!e.getRowHeight)return;let d=ne(v)?{kind:"group",group:v,index:y}:{kind:"row",row:v,index:y},w=e.getRowHeight(d);return typeof w=="number"&&w>0?f(w):void 0},g=(v,y,d,w)=>{let E=b(v,y);if(E!==void 0)return E;if(ne(v)||!d||w.length===0)return e.baseHeight;let k=e.baseHeight;for(let S of w){if(S.hasRenderer)continue;let P=e.getDisplayValue(v,S.id),R=S.width-d.horizontalChrome,T=Ys(P,R,d.measure)*d.lineHeight+d.verticalChrome;T>k&&(k=T)}return f(k)},m=v=>t()?Xs:v;return{register(v){i=v,o.clear(),l=0,s=0,c()},unregister(){i=null},source:{get uniform(){return!t()&&!e.getRowHeight&&n.size===0&&!e.detail?.anyExpanded},get version(){return r+(e.detail?.version??0)},ensure(v,y,d){if(this.uniform)return;let w=v.length<=m(v.length),E=w?0:Math.max(0,y),k=w?v.length-1:Math.min(v.length-1,d);if(u&&u.rows===v&&E>=u.from&&k<=u.to)return;let S=i?i():null,P=e.wrapColumns();for(let R=E;R<=k;R++){let T=v[R],$=e.rowIdOf(T);$!==void 0&&(n.has($)||o.has($)||h($,g(T,R,S,P)))}u={rows:v,from:E,to:k}},heightOf(v){if(this.uniform)return e.baseHeight;let y=e.rowIdOf(v);if(y!==void 0){let d=e.detail?.panelHeightFor(y)??0,w=n.get(y);if(w!==void 0)return w+d;let E=o.get(y);return E!==void 0?E+d:p()+d}return p()}},heightForId(v){let y=n.get(v)??o.get(v);if(y===void 0&&e.rowExists?.(v)===!1){D(`[EliteGrid] api.getRowHeight('${v}') \u2014 no row with that id. Returning undefined. Ids come from the configured \`rowId\`, the same ones setRowHeight(), flashCells() and \`data-rowid\` use.`);return}return(y??p())+(e.detail?.panelHeightFor(v)??0)},setOverride(v,y){if(y===null){if(!n.delete(v))return}else{let w=Math.max(1,y);if(n.get(v)===w)return;n.set(v,w)}let d=o.get(v);d!==void 0&&(o.delete(v),l-=d,s--),c()},invalidateAll(){if(o.size===0){c();return}o.clear(),l=0,s=0,c()},invalidateRows(v){let y=!1;for(let d of v){let w=o.get(d);w!==void 0&&(o.delete(d),l-=w,s--,y=!0)}y&&c()},verifyRendered(v){let y=i?i():null;if(!y?.measureRenderedRow)return!1;let d=!1;for(let w of v){if(n.has(w))continue;let E=y.measureRenderedRow(w);if(E===null||!Number.isFinite(E))continue;let k=f(E);Math.abs((o.get(w)??0)-k)<1||(h(w,k),d=!0)}return d&&(u=null),d}}}var Js=200,ea=1e3,Xo=!1;function ta(e){let t=new Set,i=new Map,o=null,n=0,r=!1,l=()=>{n++};return{get enabled(){return e.enabled},config:e,get version(){return n},register(s){o=s,l()},unregister(){o=null},isExpanded(s){return t.has(s)},expandedIds(){return Array.from(t)},get anyExpanded(){return t.size>0},setExpanded(s,a){return!e.enabled||a===t.has(s)?!1:(a?(e.single&&t.clear(),t.add(s)):t.delete(s),l(),!0)},toggle(s){return this.setExpanded(s,!t.has(s))},expandAll(s,a){if(!e.enabled)return!1;let u=[];for(let p of s){let h=a(p);h!==void 0&&(e.isExpandable&&!e.isExpandable(p)||u.push(h))}if(e.single){D("[EliteGrid] expandAllRows() does nothing useful with rowDetail.single: true \u2014 only one row can be open at a time. The last expandable row was opened.");let p=u[u.length-1];return p===void 0?!1:this.setExpanded(p,!0)}!r&&u.length>ea&&(r=!0,D(`[EliteGrid] expandAllRows() opened ${u.length} detail panels. Every one of them becomes a measured row height, so the grid will be slow to settle and will use a lot of memory. This is usually a mistake on a large grid \u2014 consider rowDetail.single, or expanding only the rows you need.`));let c=!1;for(let p of u)t.has(p)||(t.add(p),c=!0);return c&&l(),c},collapseAll(){return t.size===0?!1:(t.clear(),l(),!0)},panelHeightFor(s){return t.has(s)?i.get(s)??e.estimatedHeight:0},verifyRendered(s){if(!o||t.size===0)return!1;let a=!1;for(let u of s){if(!t.has(u))continue;let c=o(u);c===null||!Number.isFinite(c)||c<=0||Math.abs((i.get(u)??0)-c)<1||(i.set(u,c),a=!0)}return a&&l(),a},pruneTo(s){let a=!1;for(let u of Array.from(t))s.has(u)||(t.delete(u),a=!0);for(let u of Array.from(i.keys()))s.has(u)||i.delete(u);return a&&l(),a},restore(s){if(!e.enabled)return!1;let a=e.single?s.slice(-1):s;if(a.length===t.size&&a.every(u=>t.has(u)))return!1;t.clear();for(let u of a)t.add(u);return l(),!0}}}function ia(e,t){return t&&e?.toggle==="none"&&!Xo&&(Xo=!0,D("[EliteGrid] rowDetail.toggle: 'none' removes the expand chevron, which is the only built-in way to open a row \u2014 with a pointer or with the keyboard. Expansion is now reachable ONLY through api.expandRow() / api.toggleRowExpanded(), so render your own control and wire it to one of those. If you did not mean to opt out of the built-in chevron, drop the `toggle` option.")),{enabled:t,isExpandable:e?.isExpandable,estimatedHeight:typeof e?.estimatedHeight=="number"&&e.estimatedHeight>0?e.estimatedHeight:Js,single:e?.single===!0,toggle:e?.toggle??"first-column"}}function oa(e){return e==="Enter"||e===" "||e==="Spacebar"}function na(e){let{shift:t,rowIndex:i,columnIndex:o,rowCount:n,columnCount:r,ownPanelTabbable:l,prevPanelTabbable:s}=e,a=i===0&&o===0,u=i===n-1&&o===r-1;return!!((t?a:u)||!t&&o===r-1&&l||t&&o===0&&s)}function ra(e){return e.key==="Escape"?"toChevron":e.key!=="Tab"||!e.hasFocusedCell?"release":e.shift?e.atFirstStop?"exitBackward":"release":e.atLastStop?"exitForward":"release"}var Ei=".yg-row-detail",la=".yg-row-detail-toggle";function sa(e){if(!(e.ctrlKey||e.metaKey)||e.altKey)return null;let t=e.key.toLowerCase();return t==="z"?e.shiftKey?"redo":"undo":t==="y"&&!e.shiftKey?"redo":null}function Mi(e,t,i=!1){let{kernel:o,plugins:n}=e,r=n.edit?.replay(t);if(!r)return null;let{rowId:l,columnId:s}=r,a=h=>h.findIndex(f=>String(n.rowModel.getIdForData(f))===l),u=a(o.store.read("paginated").rows),c=(n.group?.getModel().length??0)>0;if(u===-1&&n.pagination&&!c){let{pageSize:h}=o.store.read("paginated"),f=a(o.store.read("sorted").rows);f!==-1&&h>0&&(n.pagination.setPage(Math.floor(f/h)+1),u=a(o.store.read("paginated").rows))}if(u===-1)return r;n.viewport.revealRow(u),n.viewport.scrollToColumn(s);let p=o.store.read("viewport").visibleColumnIds.indexOf(s);return i&&p!==-1&&o.eventBus.emit("focus:setRequested",{cell:{rowId:l,columnId:s,rowIndex:u,columnIndex:p}}),r}var Ri=48,jt=56,aa={slots:[],width:0};function Yi(e){return gt(e.plugins,e.options)!=="none"&&(e.options.selection?.showCheckboxes??!0)}function yr(e){return e.options.rowNumbers!=null&&e.options.rowNumbers!==!1}function br(e){let t=e.options.rowNumbers;return t==null||t===!1?0:t===!0?jt:t.width??jt}function xr(e){let t=yr(e),i=Yi(e);if(!t&&!i)return aa;let o=[],n=0;if(t){let r=br(e);o.push({kind:"row-number",width:r,offset:n}),n+=r}return i&&(o.push({kind:"checkbox",width:Ri,offset:n}),n+=Ri),{slots:o,width:n}}function bt(e){return Yi(e)?1:0}function Di(e){return(yr(e)?br(e):0)+(Yi(e)?Ri:0)}var Yo=new WeakMap;function Cr(e,t){let i=e.rowNumbers;return i==null||i===!1?null:i===!0?{count:"result",start:1,width:t,header:void 0}:{count:i.count==="page"||i.count==="source"?i.count:"result",start:i.start??1,width:i.width??t,header:i.header,format:i.format}}function da(e,t){let i=Cr(e.options,t);if(!i)return null;let o=e.kernel.store,n=i.count==="result"?o.read("paginated").startRow:1,r=o.read("grouped"),l=r.groupCount>0,s=i.count==="result",a=null,u=h=>{if(a===null){let b=s?r.rows:o.read("paginated").rows,g=new Array(b.length),m=0;for(let v=0;v<b.length;v++)g[v]=m,ne(b[v])||m++;a=g}let f=s?n-1+h:h;return a[f]??f},c=null,p=h=>{if(c===null){let b=o.read("raw").rows,g=Yo.get(b);if(g===void 0||g.rowId!==e.options.rowId){let m=new Map,v=fe(e.options.rowId);for(let y=0;y<b.length;y++){let d=v(b[y]);d!==void 0&&!m.has(d)&&m.set(d,y)}g={rowId:e.options.rowId,map:m},Yo.set(b,g)}c=g.map}let f=c.get(h);return f===void 0?null:f};return{config:i,textFor(h,f,b){if(ne(f))return null;let g;if(i.count==="source"){let m=p(b);if(m===null)return null;g=i.start+m}else{let m=l?u(h):h+(s?n-1:0);g=i.start+m}return i.format?i.format({row:f,rowId:b,number:g,rowIndex:h}):String(g)}}}function ua(e){let t=typeof e=="object"&&e!==null?e:void 0;return t?.handle==="row"&&D("[EliteGrid] rowDrag: `handle: 'row'` is not implemented, so no drag handle was rendered and the grid cannot be reordered by pointer. Use the default `handle: 'first-column'`, or `handle: { column: '<id>' }` to put the grip in one specific column."),{enabled:e===!0||t!==void 0,handle:t?.handle??"first-column",isDraggable:t?.isDraggable,canDrop:t?.canDrop,whenSorted:t?.whenSorted==="clear-sort"?"clear-sort":"disable"}}function ui(e,t,i){return e.enabled?t.groupingActive?"grouped":t.streaming?"streaming":t.sortActive&&e.whenSorted==="disable"?"sorted":i!==void 0&&e.isDraggable?.(i)===!1?"row":"ok":"off"}function Qo(e){let{rawIndexOf:t,draggedId:i,targetId:o,position:n}=e,r=t(i),l=t(o);if(r===void 0||l===void 0)return null;let s=n==="above"?l:l+1,a=s>r?s-1:s;return a===r?null:a}function ca(e,t,i){let o=0,n=null,r=null,l=!1,s=!1,a=()=>{o++},u=()=>{let m=new Map;return t.rawRows().forEach((v,y)=>{let d=t.idOf(v);d!==""&&!m.has(d)&&m.set(d,y)}),v=>m.get(v)},c=m=>{if(m!=="")return t.rawRows().find(v=>t.idOf(v)===m)},p=m=>t.displayIds().indexOf(m)+1,h=(m,v,y,d=!1)=>{let w=m[0];if(w===void 0)return!1;let E=c(w);if(E===void 0)return!1;let k=u()(w);if(k===void 0)return!1;let S={row:E,rowId:w,fromIndex:k,toIndex:v};return!d&&e.canDrop?.(S)===!1||y!=="api"&&t.state().sortActive||!t.commit(m,v)?!1:(t.onMoved({...S,source:y}),!0)},f=m=>{let v=c(m);if(v===void 0)return m===""&&b(),null;let y=ui(e,t.state(),v);return y!=="ok"?(y==="sorted"&&g(),null):(t.state().sortActive&&e.whenSorted==="clear-sort"&&t.freezeSortedOrder(),v)},b=()=>{s||(s=!0,D("[EliteGrid] rowDrag: a row was dragged but it has no resolvable id, so the grid cannot say which row moved. Set `rowId` to a field your rows actually carry, or to a function returning a stable id."))},g=()=>{l||(l=!0,D("[EliteGrid] rowDrag: a row was dragged while a sort is active, so the drop was refused \u2014 reordering the data cannot change an order the sort recomputes. Set `rowDrag: { whenSorted: 'clear-sort' }` to freeze the visible order and drop the sort on the first drag instead."))};return{get enabled(){return e.enabled},config:e,get version(){return o},get draggingId(){return n},get grabbedId(){return r===null?null:r.rowId},get blocker(){return ui(e,t.state())},blockerFor(m){return ui(e,t.state(),m)},pointerStart(m){return f(m)===null?!1:(n=m,a(),!0)},pointerDrop(m,v){let y=n;if(n=null,a(),y===null||m===y)return!1;let d=Qo({rawIndexOf:u(),draggedId:y,targetId:m,position:v});return d===null?!1:h([y],d,"drag")},pointerCancel(){n!==null&&(n=null,a())},keyboardGrab(m){if(f(m)===null)return!1;let v=u()(m);return v===void 0?!1:(r={rowId:m,originalIndex:v},a(),t.announce(i.grabbed(p(m),t.displayIds().length)),!0)},keyboardMove(m){if(r===null)return!1;let v=t.displayIds(),y=v.indexOf(r.rowId);if(y===-1)return!1;let d=v[y+m];if(d===void 0)return!1;let w=Qo({rawIndexOf:u(),draggedId:r.rowId,targetId:d,position:m===-1?"above":"below"});return w===null||!h([r.rowId],w,"keyboard")?!1:(a(),t.announce(i.movedTo(p(r.rowId),v.length)),!0)},keyboardDrop(){if(r===null)return;let{rowId:m}=r;r=null,a(),t.announce(i.dropped(p(m),t.displayIds().length))},keyboardCancel(){if(r===null)return;let{rowId:m,originalIndex:v}=r;r=null;let y=u()(m);y!==void 0&&y!==v&&h([m],v,"keyboard",!0),a(),t.announce(i.cancelled(p(m),t.displayIds().length))},move(m,v){return h(m,v,"api")},reset(){n=null,r=null,a()}}}function xt(e){return!!(e.pagination?.server&&e.pagination.enabled&&e.dataSource&&e.data===void 0)}function ha(e,t){if(!e.pagination?.server||!t.pagination)return;if(!xt(e)){D("[EliteGrid] `pagination.server` has no effect. It needs `pagination.enabled: true` and a `dataSource`, and no `data`.");return}let i=(l,s)=>D(`[EliteGrid] \`${l}\` is off with \`pagination.server\`: ${s}`),{grouping:o,rowDrag:n,selection:r}=e;(o?.model?.length||o?.panel===!0)&&i("grouping","group counts and totals would cover one page only."),n&&i("rowDrag","the server owns the row order."),r?.selectAllScope==="all"&&i("selection.selectAllScope: 'all'","the grid has never seen the rows on other pages, so the header checkbox selects the current page.")}var pa=500,ga=220;function Ir(e,t){return{enabled:t?.filter?.type==="set",showSearch:t?.filter?.showSearch!==!1,showCounts:t?.filter?.showCounts!==!1&&!xt(e),listLimit:e.filtering?.setFilterListLimit??pa,scope:e.filtering?.setFilterScope??"unfilteredByThisColumn"}}function fa(e,t,i){let o=e.value===""?i.setFilterBlanks:e.value;return t.showCounts?i.setFilterOptionLabel(o,e.count):o}function ft(e,t){if(!e)return!0;let i=e.values.includes(t);return e.operator==="notIn"?!i:i}function Sr(e){return e&&e.type==="set"?e:null}function ma(e){let{rows:t,keyOf:i,active:o,providedValues:n,comparator:r}=e,l=new Map;for(let s of t){let a=i(s);l.set(a,(l.get(a)??0)+1)}return n?n.map(s=>({value:s,count:l.get(s)??0,checked:ft(o,s)})):[...l.keys()].sort(r??xa).map(s=>({value:s,count:l.get(s)??0,checked:ft(o,s)}))}function va(e,t){return e.map(i=>({...i,checked:ft(t,i.value)}))}function wa(e,t,i){let{plugins:o,kernel:n,options:r}=e;if(!o.filter)return[];let l=kr(r.columns,t),s=Ir(r,l).scope==="all"?n.store.read("raw").rows:ba(e,o.filter.getRowsExcludingColumn(t)),a=o.filter.getFilterModel();return ma({rows:s,keyOf:o.filter.makeSetKeyGetter(t),active:Sr(a.columns?.[t]),providedValues:i,comparator:l?.filter?.valueComparator})}var Zo=new WeakMap,Jo=new WeakMap;function ya(e){let t=Zo.get(e);return t||(t=[...e],Zo.set(e,t)),t}async function Qi(e,t){if(!e.plugins.filter)return[];let i=kr(e.options.columns,t)?.filter?.values,{rows:o,serverPaged:n,totalCount:r}=e.kernel.store.read("raw"),l=n?o.length<r:e.plugins.infiniteScroll?.hasMoreRows();if(i===void 0&&l){let a=Jo.get(e);a||(a=new Set,Jo.set(e,a)),a.has(t)||(a.add(t),D(`[EliteGrid] The set filter on column "${t}" lists only the values in the rows loaded so far \u2014 the data source has more, and a value that first appears in one of them is not in the list. Give the column a \`filter.values\` function that returns the server's distinct values for it.`))}let s;if(typeof i=="function")try{s=await i()}catch(a){return D(`[EliteGrid] The \`filter.values\` function on column "${t}" rejected, so its set filter list is empty. ${String(a)}`),[]}else i&&(s=ya(i));return wa(e,t,s)}function ba(e,t){return e.plugins.search?e.plugins.search.applyTo(t):t}function kr(e,t){let i=rt(e).indexOf(t);return i===-1?void 0:e[i]}function xa(e,t){return e===t?0:e===""?-1:t===""?1:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function Er(e,t,i,o){let n=new Set(t),r=new Set(o.filter(s=>n.has(s)?i:ft(e,s)));if(r.size===o.length)return null;if(r.size===0)return{type:"set",operator:"in",values:[]};let l=o.filter(s=>!r.has(s));return l.length<r.size?{type:"set",operator:"notIn",values:l}:{type:"set",operator:"in",values:o.filter(s=>r.has(s))}}function Ca(e,t,i){return Er(e,[t],!ft(e,t),i)}function Ia(e,t){let i=t.trim().toLowerCase();return i===""?e:e.filter(o=>o.value.toLowerCase().includes(i))}function Sa(e){if(e.length===0)return"none";let t=0;for(let i of e)i.checked&&t++;return t===0?"none":t===e.length?"all":"some"}function ka(e,t,i){return t<=i?null:`[EliteGrid] The set filter on "${e}" has ${t} distinct values, past the ${i} painted at once. The search box reaches all of them, but a list this long is usually a sign the column wants \`filter.type: 'text'\`, or \`filter.values\` to supply a shorter domain. Raise \`filtering.setFilterListLimit\` to paint more.`}function Ea(e,t,i,o){let n=e.plugins.filter,r=n?.getFilterModel().columns[t]??null,l=r,s=a=>{if(!n)return;let u={...n.getFilterModel().columns};a===null?delete u[t]:u[t]=a,n.setFilterModel({columns:u})};return{columnId:t,filterType:i,filter:r,onChange(a){l=a},apply(){s(l),o()},clear(){s(null),o()},close:o,getColumnValues:()=>Qi(e,t)}}var Pi=1,Ma={sort:"SortModule",filters:"FilterModule",search:"SearchModule",grouping:"GroupModule",pagination:"PaginationModule",selection:"SelectionModule"},en=new WeakMap;function Zi(e,t,i){let o=en.get(e);o||(o=new Set,en.set(e,o)),!o.has(t)&&(o.add(t),D(i))}function Mr(e){let{plugins:t}=e,i={schema:Pi};i.columns=t.columnModel.getColumnState();let o=t.columnModel.getColumnGroupState();o.length>0&&(i.columnGroups=o),t.sort&&(i.sort=Pa(e,t.sort.getSortModel())),t.filter&&(i.filters=Ta(e,t.filter.getFilterModel())),t.search&&(i.search=t.search.getSearch()),t.group&&(i.grouping={model:t.group.getModel(),expanded:t.group.getExpandedPaths()}),t.pagination&&(i.pagination={page:t.pagination.getCurrentPage(),pageSize:t.pagination.getPageSize()}),t.selection&&(i.selection={ids:[...t.selection.getSelectedIds()]}),e.rowDetail.enabled&&(i.rowDetail={expanded:e.rowDetail.expandedIds()});let n=t.viewport.getViewportState(),r=n.scrollTop??0,l=Ra(e,r);return i.scroll={top:r,left:n.scrollLeft??0,...l?{anchor:l}:{}},i}function Rr(e,t){if(ne(e))return{rowId:e.id,group:!0};let i=t(e);return i===void 0?null:{rowId:i}}function Ra(e,t){let i=e.kernel.store.read("paginated").rows;if(i.length===0)return;let o=e.plugins.viewport.getRowAtScrollPosition(t),n=i[o];if(n===void 0)return;let r=Rr(n,fe(e.options.rowId));if(r)return{...r,offset:t-e.plugins.viewport.getScrollPositionForRow(o)}}function Da(e,t){let i=t.anchor;if(!i)return t.top;let o=e.kernel.store.read("paginated").rows,n=fe(e.options.rowId),r=o.findIndex(l=>{let s=Rr(l,n);return s!==null&&s.rowId===i.rowId&&!!s.group==!!i.group});return r===-1?t.top:e.plugins.viewport.getScrollPositionForRow(r)+i.offset}function Pa(e,t){return t.map(i=>(i.comparator&&Zi(e,`sort:${i.columnId}`,`[EliteGrid] getState(): the comparator on sort for column "${i.columnId}" is a function and cannot be serialised, so it is not in the saved state. A comparator declared on the column (\`sort.comparator\`) is re-attached on restore; one passed to api.setSortModel() must be passed again.`),{columnId:i.columnId,direction:i.direction,...i.nullsFirst!==void 0?{nullsFirst:i.nullsFirst}:{}}))}function Ta(e,t){let i={};for(let[o,n]of Object.entries(t.columns??{}))n.customFilter&&Zi(e,`filter:${o}`,`[EliteGrid] getState(): the customFilter on column "${o}" is a function and cannot be serialised, so it is not in the saved state. One declared on the column (\`filter.customFilter\`) is re-attached on restore; one passed to api.setColumnFilter() must be passed again.`),n.type==="date"?i[o]={type:"date",operator:n.operator,value:nn(n.value),...n.valueTo!==void 0?{valueTo:nn(n.valueTo)}:{}}:n.type==="number"?i[o]={type:"number",operator:n.operator,value:tn(n.value),...n.valueTo!==void 0?{valueTo:tn(n.valueTo)}:{}}:n.type==="boolean"?i[o]={type:"boolean",operator:n.operator,value:n.value}:n.type==="set"?i[o]={type:"set",operator:n.operator,values:[...n.values??[]]}:n.type==="custom"?i[o]={type:"custom",model:n.model}:i[o]={type:"text",operator:n.operator,value:n.value,...n.caseSensitive!==void 0?{caseSensitive:n.caseSensitive}:{}};return{columns:i}}function tn(e){return typeof e=="bigint"?String(e):e}function on(e){return typeof e=="string"&&/^-?\d+$/.test(e)?BigInt(e):Number(e)}function nn(e){return e instanceof Date?e.toISOString():String(e)}var Nt=["columns","filters","search","sort","grouping","pagination","selection","rowDetail","scroll"];function Ti(e,t,i){let o={applied:[],skipped:[]},n=i?.only?new Set(i.only):null,r=(l,s,a)=>o.skipped.push({slice:l,reason:s});if(!t||typeof t!="object"){D("[EliteGrid] api.setState() was called with no state object.");for(let l of Nt)r(l,"not-in-state");return o}if(t.schema!==Pi){D(`[EliteGrid] api.setState(): saved state has schema ${String(t.schema)} but this grid reads schema ${Pi}. The state was discarded and the grid left in its current arrangement.`);for(let l of Nt)t[l]!==void 0&&r(l,"schema-mismatch");return o}for(let l of Nt){if(n&&!n.has(l)){t[l]!==void 0&&r(l,"excluded");continue}Aa(e,t,l,o)}return o}function Aa(e,t,i,o){let{plugins:n}=e,r=(u,c)=>o.skipped.push({slice:i,reason:u,...c?{detail:c}:{}}),l=()=>o.applied.push(i);if(t[i]===void 0){r("not-in-state");return}let s=Ma[i],a={sort:n.sort,filters:n.filter,search:n.search,grouping:n.group,pagination:n.pagination,selection:n.selection};if(s&&!a[i]){Zi(e,`restore-module:${i}`,`[EliteGrid] The saved state carries a \`${i}\` slice but ${s} is not in the \`modules\` list, so it was skipped. Add ${s} to restore it.`),r("absent-module",`${s} is not registered`);return}switch(i){case"columns":t.columnGroups&&n.columnModel.applyColumnGroupState(t.columnGroups),n.columnModel.applyColumnState(t.columns);break;case"filters":n.filter.setFilterModel(Fa(e,t.filters));break;case"search":n.search.setSearch(t.search);break;case"sort":n.sort.setSortModel(Oa(e,t.sort));break;case"grouping":n.group.setModel(t.grouping.model),n.group.setExpandedPaths(t.grouping.expanded);break;case"pagination":n.pagination.setPageSize(t.pagination.pageSize),n.pagination.setPage(t.pagination.page);break;case"selection":n.selection.setSelectedIds(e.kernel.store.read("raw").serverPaged?t.selection.ids:sn(e,t.selection.ids));break;case"rowDetail":if(!e.rowDetail.enabled){r("absent-module","no rowDetail.renderer is configured");return}e.rowDetail.restore(sn(e,t.rowDetail.expanded)),n.viewport.setRowHeightSource(e.rowHeight.source);break;case"scroll":n.viewport.scrollTo({top:Da(e,t.scroll),left:t.scroll.left});break}l()}function Oa(e,t){let i=e.options.columns;return t.filter(o=>et(i,o.columnId)!==void 0).map(o=>{let n=et(i,o.columnId);return{columnId:o.columnId,direction:o.direction,...o.nullsFirst!==void 0?{nullsFirst:o.nullsFirst}:{},...n?.sort?.comparator?{comparator:n.sort.comparator}:{}}})}function Fa(e,t){let i=e.options.columns,o={};for(let[n,r]of Object.entries(t.columns??{})){let l=et(i,n);if(!l)continue;let s=r.type==="date"?{type:"date",operator:r.operator,value:new Date(r.value),...r.valueTo!==void 0?{valueTo:new Date(r.valueTo)}:{}}:r.type==="number"?{...r,...r.value!==void 0?{value:on(r.value)}:{},...r.valueTo!==void 0?{valueTo:on(r.valueTo)}:{}}:r.type==="set"?{type:"set",operator:r.operator,values:[...r.values??[]]}:r;o[n]={...s,...l.filter?.customFilter?{customFilter:l.filter.customFilter}:{}}}return{columns:o}}function $a(e,t){if(!t)return e;let i=new Set(t),o={schema:e.schema};for(let n of Nt){if(!i.has(n))continue;let r=e[n];r!==void 0&&(o[n]=r)}return o}function za(e,t){let i;try{i=e.getItem(t)}catch{return null}if(i==null)return null;try{let o=JSON.parse(i);if(!o||typeof o!="object")throw new Error("not an object");return o}catch{D(`[EliteGrid] state.key "${t}" holds a value that is not readable grid state. It has been discarded and the grid left in its default arrangement.`);try{e.removeItem(t)}catch{}return null}}function Ba(e,t,i){try{e.setItem(t,JSON.stringify(i))}catch{D(`[EliteGrid] could not persist grid state under key "${t}" \u2014 storage rejected the write (quota or private mode).`)}}var La=["sort:completed","filter:completed","search:completed","pagination:pageChanged","pagination:pageSizeChanged","selection:changed","column:resized","column:reordered","column:visibilityChanged","column:pinnedChanged","viewport:scrollChanged","group:modelChanged","group:expandedChanged","rowDetail:expandedChanged"],rn=["columns","filters","search","sort"],Na=["grouping","pagination","selection","rowDetail","scroll"],Ha=200;function Ga(e,t){let i=e.options.state,o=t.storage??null,n=i?.key,r=[];i?.key&&!o&&D(`[EliteGrid] state.key "${i.key}" is set but this grid has no storage \u2014 nothing will be persisted or restored.`);let l=(o&&n?za(o,n):null)??i?.initial??null;if(l&&Dr(e,r,ln,["column:replaced"],()=>{let{serverPaged:s}=e.kernel.store.read("raw"),a=s?[...rn,"pagination"]:rn;Ti(e,l,{only:a}),_a(e,r,()=>{Ti(e,l,{only:Na.filter(u=>!a.includes(u))})})}),!!(o&&n||e.options.events?.onStateChange)){let s=i?.debounce??Ha,a=null,u=()=>{if(a=null,!ln(e))return;let p=$a(Mr(e),i?.include);o&&n&&Ba(o,n,p),e.options.events?.onStateChange?.(p)},c=()=>{a?.(),a=t.schedule(u,s)};for(let p of La)r.push(e.kernel.eventBus.on(p,c));r.push(()=>{a?.(),a=null})}return()=>{for(let s of r.splice(0))s()}}function _a(e,t,i){Dr(e,t,()=>{let{rows:o,serverPaged:n,loading:r}=e.kernel.store.read("raw");return o.length>0&&!(n&&r)},["data:set","data:changed"],i)}var ln=e=>e.plugins.columnModel.getAllColumns().length>0;function Dr(e,t,i,o,n){if(i(e)){n();return}let r=o.map(l=>e.kernel.eventBus.on(l,()=>{i(e)&&(r.forEach(s=>s()),n())}));t.push(...r)}function sn(e,t){if(t.length===0)return t;let i=fe(e.options.rowId),o=e.kernel.store.read("raw").rows,n=new Set(o.map(r=>i(r)??""));return t.filter(r=>n.has(r))}var Va=/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;function an(e,t=","){if(e==null)return"";let i=String(e);return/^[=+\-@]/.test(i)&&!Va.test(i)&&(i=`'${i}`),i.includes(t)||i.includes('"')||i.includes(`
`)||i.includes("\r")?`"${i.replace(/"/g,'""')}"`:i}function Ai(e){let{rows:t,columnIds:i,definitions:o,getValue:n,delimiter:r,includeHeader:l,bom:s,lineEnding:a=`\r
`}=e,u=[];l&&u.push(i.map(c=>{let p=o.find(h=>h.id===c);return an(p?.header??c,r)}).join(r));for(let c of t)u.push(i.map(p=>an(n(c,p),r)).join(r));return(s?"\uFEFF":"")+u.join(a)}var Wa=fe(void 0);function Pr(e,t){let{store:i}=t;switch(e){case"all":return i.read("raw").rows;case"filtered":return t.getGroupedRows?.(t.exportGroups===!0)??i.read("sorted").rows;case"page":return qa(i.read("paginated").rows,t);case"selected":return Ji(t)}}function Tr(e,t,i,o){let{serverPaged:n,totalCount:r}=e.read("raw");if(!n||t==="page")return;let l=t==="selected"?e.read("selection").count:r;i>=l||D(`[EliteGrid] ${o} has ${i} of ${l} rows. With \`pagination.server\` only the current page is in the browser. Build the full file on the server, or pass \`scope: 'page'\`.`)}function qa(e,t){return t.exportGroups===!0?e:e.filter(i=>!ne(i))}function Ji(e){let{store:t,getSelectedIds:i,getIdForData:o,getRowId:n}=e,r=t.read("sorted").rows,l=i?new Set(i().map(String)):new Set([...t.read("selection").selectedIds].map(String));if(l.size===0)return[];let s=o?p=>o(p)??"":n??Wa,a=r.filter(p=>l.has(String(s(p)??"")));if(e.includeHiddenSelected!==!0||a.length>=l.size)return a;let u=new Set(a),c=t.read("raw").rows.filter(p=>!u.has(p)&&l.has(String(s(p)??"")));return a.concat(c)}function Ar(e,t={}){let{definitions:i}=e.read("columns"),o=l=>t.exportGroups===!0?!0:i.find(s=>s.id===l)?.synthetic!==!0,{visibleColumnIds:n}=e.read("viewport"),r=n.length>0?n.filter(o):e.read("columns").order.filter(l=>i.find(s=>s.id===l)?.visible!==!1&&o(l));return ja(e,r)}function ja(e,t){let{model:i}=e.read("grouped");if(i===void 0||i.length===0)return t;let o=i.filter(r=>!t.includes(r));if(o.length===0)return t;let n=t[0]===Z?1:0;return[...t.slice(0,n),...o,...t.slice(n)]}var Ua="	";function Or(e){let t=e.options.clipboard;return{enabled:t?.enabled!==!1,includeHeaders:t?.includeHeaders===!0,delimiter:t?.delimiter??Ua}}function Ka(e){return Or(e).enabled}function Oi(e){let t=e.plugins,i=t.selection,o=t.rowModel;return{store:e.kernel.store,getSelectedIds:i?()=>i.getSelectedIds():void 0,getIdForData:o?n=>o.getIdForData(n):void 0,getRowId:fe(e.options.rowId),exportGroups:e.options.grouping?.exportGroups??!1,getGroupedRows:t.group?n=>t.group.getExportRows(n):void 0}}var dn=new WeakSet;function un(e,t){if(dn.has(e))return;let i=t.filter(o=>{let n=e.options.columns.find(r=>r.id===o);return!!n?.display?.cellRenderer&&!n.display?.formatter&&!n.display?.exportFormatter});i.length!==0&&(dn.add(e),D(`[EliteGrid] Copying column(s) ${i.map(o=>`"${o}"`).join(", ")} which render with display.cellRenderer but have no formatter. A rendered node has no text, so the copied value is the underlying data. Set display.exportFormatter to control what is copied (it governs CSV export too).`))}function Xa(e,t={}){let i=Or(e),o=t.delimiter??i.delimiter,n=t.includeHeaders??i.includeHeaders,r=t.scope??"auto",l=e.kernel.store,{definitions:s}=e.kernel.store.read("columns"),a=e.plugins.cellValue,u=(f,b)=>a.getExportValue(f,b),c=t.columns??Ar(l,{exportGroups:e.options.grouping?.exportGroups??!1});if(c.length===0)return null;let p=()=>{let f=e.plugins.focus.getFocusedCell();if(!f||!c.includes(f.columnId))return null;let b=e.kernel.store.read("paginated").rows[f.rowIndex];return b===void 0?null:(un(e,[f.columnId]),{text:Ai({rows:[b],columnIds:[f.columnId],definitions:s,getValue:u,delimiter:o,includeHeader:!1,bom:!1}),rowCount:1,columnCount:1})},h=f=>f.length===0?null:(un(e,c),{text:Ai({rows:f,columnIds:c,definitions:s,getValue:u,delimiter:o,includeHeader:n,bom:!1}),rowCount:f.length,columnCount:c.length});switch(r){case"focused":return p();case"auto":{let f=Ji(Oi(e));return f.length>0?h(f):p()}default:return h(Pr(r,Oi(e)))}}function Mt(e,t){return e.kernel.eventBus.emit("clipboard:copied",t),t}async function Fr(e,t={}){let i=Xa(e,t);if(!i)return Mt(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"empty"});let o=e.clipboard;return o?await o.write(i.text)?Mt(e,{ok:!0,...i}):Mt(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"denied"}):Mt(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"unavailable"})}function it(e){return typeof e=="bigint"?e:Number(e)}function Fi(e,t){return e<t?-1:e>t?1:0}function $r(e,t){return typeof t=="bigint"?`${t}n`:t}var eo="group",Ya=class{constructor(){this.id=eo,this.config={},this.model=[],this.defaultExpanded=!1,this.explicit=new Map,this.columnConfigs=new Map,this.warned=new Set,this.cleanups=[],this.handleSortCompleted=e=>{this.applyGrouping(e?.filterModelChanged??!1)},this.handleModelRequested=e=>{let t=[...e.model??[]];id(t,this.model)||(this.model=t,this.defaultExpanded=this.config.expandedByDefault??!1,this.syncColumns(),this.applyGrouping(!0),this.context.eventBus.emit("group:modelChanged",{model:[...this.model]}))},this.handleExpandRequested=e=>{let{path:t,expanded:i,subtree:o=!1}=e;if(t===null)this.explicit.clear(),this.defaultExpanded=i;else{let n=ci(t);if(!o&&this.resolveExpandedById(n,t.length-1)===i)return;if(this.explicit.set(n,i),o){let r=this.findNode(t);r&&this.markSubtree(r.children,i)}}this.recentExpansion=t!==null&&i?{id:ci(t),at:Date.now()}:null,this.reflatten(),this.context.eventBus.emit("group:expandedChanged",{path:t,expanded:i})},this.lastTree=[],this.lastLeafCount=0,this.lastFilterModelChanged=!1,this.decorations=new WeakMap,this.headings=new Map,this.recentExpansion=null,this.aggregatedCache=null}configure(e){this.config=e,this.model=[...e.model??[]],this.defaultExpanded=e.expandedByDefault??!1}registerColumnConfig(e,t){this.columnConfigs.set(e,t),this.aggregatedCache=null}clearColumnConfigs(){this.columnConfigs.clear(),this.aggregatedCache=null}keepColumns(e){let t=this.model.filter(e),i=t.length<this.model.length;return i&&(this.model=t,this.defaultExpanded=this.config.expandedByDefault??!1),this.syncColumns(),i}init(e){this.context=e,this.cleanups.push(e.eventBus.on("sort:completed",this.handleSortCompleted)),this.cleanups.push(e.eventBus.on("group:modelRequested",this.handleModelRequested)),this.cleanups.push(e.eventBus.on("group:expandRequested",this.handleExpandRequested)),this.syncColumns(),this.applyGrouping(!1)}syncColumns(){let e=this.context.getPlugin(Jn);e&&e.applyGroupModel(this.model,{keepGroupedColumns:this.config.keepGroupedColumns,displayType:this.config.displayType,groupColumn:this.config.groupColumn})}findNode(e){let t=this.lastTree,i=null;for(let o of e){if(i=t.find(n=>n.key===o)??null,i===null)return null;t=i.children}return i}markSubtree(e,t){for(let i of e)this.explicit.set(i.id,t),this.markSubtree(i.children,t)}resolveExpandedById(e,t){let i=this.explicit.get(e);if(i!==void 0)return i;let o=this.defaultExpanded;return typeof o=="number"?t<o:o}applyGrouping(e){let{rows:t}=this.context.store.read("sorted");if(this.model.length===0){this.decorations=new WeakMap,this.write(t,[],new Set,0,t.length,this.grandTotalRow(t)),this.emitCompleted(e);return}let i=this.buildTree(t,0,[]);this.lastTree=i,this.lastFilterModelChanged=e,this.flattenAndWrite(i,t.length,e)}reflatten(){this.model.length!==0&&this.flattenAndWrite(this.lastTree,this.lastLeafCount,this.lastFilterModelChanged)}flattenAndWrite(e,t,i){let o=[],n=new Set,r=0,l=new WeakMap,s=new Map,a=null,u=(p,h)=>{p===null||typeof p!="object"||(l.set(p,h),a=p)},c=(p,h,f)=>{for(let b=0;b<p.length;b++){let g=p[b],m=g.level===0?b%2:h,v=this.resolveExpandedById(g.id,g.level);v&&n.add(g.id);let y=this.toGroupRow(g,v);if(o.push(y),s.set(g.id,y),r++,u(y,{depth:g.level,band:m,endsAt:g.level,groupId:f}),v)if(g.children.length>0)c(g.children,m,g.id);else for(let d of g.leaves)o.push(d),u(d,{depth:g.level+1,band:m,endsAt:g.level+1,groupId:g.id});if(a!==null){let d=l.get(a);d!==void 0&&g.level<d.endsAt&&l.set(a,{...d,endsAt:g.level})}}};c(e,0,""),this.decorations=l,this.headings=s,this.lastLeafCount=t,this.write(o,e,n,r,t,this.grandTotalRow(this.allLeaves(e))),this.emitCompleted(i)}allLeaves(e){let t=[];for(let i of e)t.push(...i.leaves);return t}write(e,t,i,o,n,r){this.context.store.write("grouped",{rows:e,tree:t,model:[...this.model],expanded:i,groupCount:o,leafCount:n,grandTotal:r})}emitCompleted(e){let{groupCount:t,leafCount:i}=this.context.store.read("grouped");this.context.eventBus.emit("group:completed",{model:[...this.model],groupCount:t,leafCount:i,filterModelChanged:e})}buildTree(e,t,i){let o=this.model[t],n=new Map;for(let s of e){let a=this.groupKey(s,o),u=n.get(a);u?u.push(s):n.set(a,[s])}let r=[...n.keys()];r.sort(this.keyComparator(o));let l=t===this.model.length-1;return r.map(s=>{let a=n.get(s),u=[...i,s];return{path:u,id:ci(u),columnId:o,key:s,level:t,leaves:a,children:l?[]:this.buildTree(a,t+1,u),aggregates:this.aggregatesFor(a)}})}groupKey(e,t){let i=this.columnConfigs.get(t);if(i?.valueGetter)return String(i.valueGetter(e)??"");let o=this.context.getPlugin(pe);if(!o)return"";let n=o.getDisplayValue(e,t);return i?.hasCellRenderer?this.warnOnce(`renderer:${t}`,`[EliteGrid] Grouping by "${t}", which has a display.cellRenderer. A rendered node has no text, so the group key falls back to the raw value stringified. Set \`group.valueGetter\` on the column to control it.`):o.getRawValue(e,t)instanceof Date&&this.warnOnce(`date:${t}`,`[EliteGrid] Grouping by "${t}", which holds Date values. Every distinct date becomes its own group, ordered as a localized string. Set \`group.valueGetter\` to bucket them (e.g. \`(row) => String(row.date.getFullYear())\`).`),n}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),D(t))}keyComparator(e){let t=this.columnConfigs.get(e)?.comparator??Lr,{sortModel:i}=this.context.store.read("sorted");return i.find(o=>o.columnId===e)?.direction==="desc"?(o,n)=>t(n,o):t}aggregatesFor(e){if(this.aggregatedColumns.length===0)return Qa;let t=this.context.getPlugin(pe),i={};for(let o of this.aggregatedColumns){let n=this.columnConfigs.get(o).aggregate,r=t?e.map(l=>t.getRawValue(l,o)):[];i[o]=typeof n=="function"?n(r,e):Ja(n,r)}return i}get aggregatedColumns(){if(this.aggregatedCache)return this.aggregatedCache;let e=[];return this.columnConfigs.forEach((t,i)=>{t.aggregate!==void 0&&e.push(i)}),this.aggregatedCache=e,e}grandTotalRow(e){let t=this.config.grandTotal;return t?{row:{[wi]:!0,path:[],id:Za,columnId:"",key:this.config.grandTotalLabel??"Total",level:-1,count:e.length,aggregates:this.aggregatesFor(e),expanded:!0,leaves:e},position:t}:null}toGroupRow(e,t){return{[wi]:!0,path:e.path,id:e.id,columnId:e.columnId,key:e.key,level:e.level,count:e.leaves.length,aggregates:e.aggregates,expanded:t,leaves:e.leaves}}setModel(e){this.context.eventBus.emit("group:modelRequested",{model:[...e??[]]})}getModel(){return[...this.model]}getExportGroups(){return this.config.exportGroups??!1}getExportRows(e){if(this.model.length===0)return null;let t=[],i=o=>{for(let n of o)if(e&&t.push(this.toGroupRow(n,!0)),n.children.length>0)i(n.children);else for(let r of n.leaves)t.push(r)};return i(this.lastTree),t}setExpanded(e,t,i){this.context.eventBus.emit("group:expandRequested",{path:[...e],expanded:t,subtree:i?.subtree??!1})}decorationFor(e){if(!(e===null||typeof e!="object"))return this.decorations.get(e)}headingById(e){return this.headings.get(e)}ancestorsOf(e){let t=[],i=this.decorationFor(e)?.groupId??"";for(;i!=="";){let o=this.headings.get(i);if(o===void 0)break;t.unshift(o),i=this.decorationFor(o)?.groupId??""}return t}getRecentExpansion(){return this.recentExpansion}expandAll(){this.context.eventBus.emit("group:expandRequested",{path:null,expanded:!0})}collapseAll(){this.context.eventBus.emit("group:expandRequested",{path:null,expanded:!1})}getExpandedPaths(){return[...this.context.store.read("grouped").expanded]}setExpandedPaths(e){this.explicit.clear(),this.defaultExpanded=!1;for(let t of e)this.explicit.set(t,!0);this.reflatten()}getTree(){return this.context.store.read("grouped").tree}refresh(){this.aggregatedCache=null,this.applyGrouping(!1)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnConfigs.clear(),this.explicit.clear(),this.warned.clear(),this.lastTree=[]}};function zr(e){return e==null?"":typeof e=="number"?Number.isFinite(e)?e.toLocaleString():"":typeof e=="bigint"?e.toLocaleString():String(e)}var Qa=Object.freeze({}),Za="__grand_total__";function ci(e){return e.join("\0")}function Ja(e,t){if(e==="count")return t.length;if(e==="first")return t.length>0?t[0]:void 0;if(e==="last")return t.length>0?t[t.length-1]:void 0;if(e==="min"||e==="max")return td(e,t);let i=t.filter(n=>typeof n=="bigint");if(e==="sum"&&i.length>0&&t.every(n=>typeof n=="bigint"||Br(n)))return i.reduce((n,r)=>n+r,0n);let o=[];for(let n of t)if(typeof n=="bigint")o.push(Number(n));else if(typeof n=="number"&&Number.isFinite(n))o.push(n);else if(typeof n=="string"&&n.trim()!==""){let r=Number(n);Number.isFinite(r)&&o.push(r)}if(o.length!==0)return e==="sum"?o.reduce((n,r)=>n+r,0):o.reduce((n,r)=>n+r,0)/o.length}function Br(e){return e==null?!0:typeof e=="number"?!Number.isFinite(e):typeof e=="string"?e.trim()==="":e instanceof Date?!Number.isFinite(e.getTime()):!1}var ed=/^[^\d]*[-+]?\d[\d,\s]*(?:\.\d+)?[^\d]*$/;function hi(e){if(typeof e=="number"||typeof e=="bigint")return e;if(e instanceof Date)return e.getTime();if(typeof e!="string")return NaN;let t=Number(e);return Number.isFinite(t)?t:ed.test(e)?Number(e.replace(/[^\d.-]/g,"")):NaN}function td(e,t){let i=t.filter(r=>!Br(r));if(i.length===0)return;let o=i.every(r=>{let l=hi(r);return typeof l=="bigint"||Number.isFinite(l)})?(r,l)=>Fi(hi(r),hi(l)):(r,l)=>Lr(String(r),String(l)),n=i[0];for(let r=1;r<i.length;r++){let l=o(i[r],n);(e==="min"?l<0:l>0)&&(n=i[r])}return n}function id(e,t){if(e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!==t[i])return!1;return!0}function Lr(e,t){return e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function nt(e,t){let i=new Map,o=e.filter(c=>c.visible!==!1),n=o.filter(c=>c.width!=null),r=o.filter(c=>c.width==null),l=0;for(let c of n){let p=c.width??0;i.set(c.id,p),l+=p}if(r.length===0)return i;let s=c=>c.minWidth??50,a=t-l,u=r.reduce((c,p)=>c+(p.flex??1),0);if(a>0&&u>0)for(let c of r){let p=(c.flex??1)/u*a;i.set(c.id,Math.max(s(c),Math.floor(p)))}else for(let c of r)i.set(c.id,s(c));return i}var od=5e3;function nd(e,t){let{store:i}=e.kernel;switch(t){case"all":return i.read("raw").rows;case"page":return i.read("paginated").rows;case"selected":return Ji({...Oi(e),includeHiddenSelected:!0});case"filtered":return i.read("grouped").rows}}function cn(e,t={},i=1/0){let{kernel:o,plugins:n,locale:r}=e,l=t.scope??"filtered",s=o.store.read("viewport"),{definitions:a}=o.store.read("columns"),{visibleColumnIds:u}=s,c=u;t.columns&&(c=t.columns,u.includes(Z)&&(c=[Z,...c.filter(R=>R!==Z)]));let p=nt(a,s.containerWidth),h=R=>p.get(R)??150,f=c.reduce((R,T)=>R+h(T),0),b=nd(e,l);Tr(o.store,l,b.length,"print()");let g=l!=="selected",m=[...g?s.pinnedTopRows:[],...b.length>i?b.slice(0,i):b,...g?s.pinnedBottomRows:[]],v=e.options.grouping?.showCounts??!0,y=Xn(e),d=e.options.columns.some(R=>R.display?.spanTo),w=c.includes(Z),E=m.map(R=>{if(ne(R)){let A=v?`${R.key} ${r.groupCount(R.count,y)}`:R.key;return{level:R.level,cells:w?c.map(L=>({text:L===Z?A:zr(R.aggregates[L]),colSpan:1})):[{text:A,colSpan:c.length}]}}let T=[],$=null;for(let A of c){if(d&&$!==null&&Xi(e,R,A)===$){T[T.length-1].colSpan++;continue}$=A,T.push({text:A===Z?"":n.cellValue.getDisplayValue(R,A),colSpan:1})}return{cells:T}}),k={read:R=>R==="viewport"?{...s,renderedColumnIds:c,leftPinnedCount:0,rightPinnedCount:0,offsetLeft:0,offsetRight:0}:o.store.read(R)},S=tr({options:e.options,kernel:{store:k}},p,0),P=new Map(a.map(R=>[R.id,R.header]));return{head:[...S.rows.map(R=>R.cells.map(T=>({text:T.header,colSpan:T.span}))),c.map(R=>({text:P.get(R)??R,colSpan:1}))],body:E,widths:c.map(R=>100*h(R)/f),note:b.length>i?r.printLimited(i,b.length):null}}var rd=class{constructor(){this.handlers=new Map}on(e,t){return this.handlers.has(e)||this.handlers.set(e,new Set),this.handlers.get(e).add(t),()=>{this.off(e,t)}}once(e,t){let i=o=>{this.off(e,i),t(o)};this.on(e,i)}emit(e,t){let i=this.handlers.get(e);if(!i||i.size===0)return;let o=Array.from(i);for(let n of o)try{n(t)}catch(r){Wi(`[EliteGrid] EventBus handler for "${e}" threw:`,r)}}off(e,t){let i=this.handlers.get(e);i&&(i.delete(t),i.size===0&&this.handlers.delete(e))}clear(e){this.handlers.delete(e)}clearAll(){this.handlers.clear()}};function hn(){return{raw:{rows:[],totalCount:0,loading:!1,error:null,appending:!1,serverPaged:!1},filtered:{rows:[],matchCount:0,filterModel:{columns:{}}},searched:{rows:[],matchCount:0,search:""},sorted:{rows:[],sortModel:[]},grouped:{rows:[],tree:[],model:[],expanded:new Set,groupCount:0,leafCount:0,grandTotal:null},paginated:{rows:[],currentPage:1,pageSize:25,totalPages:0,totalRows:0,startRow:0,endRow:0,hasNextPage:!1,hasPreviousPage:!1},columns:{definitions:[],order:[],widths:new Map,visibility:new Map,pinState:new Map,groups:new Map,groupDepth:0},viewport:{visibleRows:[],pinnedTopRows:[],pinnedBottomRows:[],visibleColumnIds:[],renderedColumnIds:[],startRowIndex:0,endRowIndex:0,startColumnIndex:0,endColumnIndex:0,offsetTop:0,offsetLeft:0,offsetRight:0,leftPinnedCount:0,rightPinnedCount:0,totalHeight:0,totalWidth:0,scrollTop:0,scrollLeft:0,containerWidth:0,containerHeight:0,rowHeight:40,rowHeights:null,expandedRows:null},selection:{selectedIds:new Set,mode:"none",isAllSelected:!1,isIndeterminate:!1,count:0,anchorId:null},editing:{isEditing:!1,editingCell:null,originalValue:null,currentValue:null,isValid:!0,validationError:null},focus:{focusedCell:null,previousCell:null}}}var ld=class{constructor(){this.state=hn(),this.subscribers=new Map,this.rowSubscribers=new Map,this.namespaceOwners=new Map}registerOwner(e,t){if(ht()){if(this.namespaceOwners.has(e)){let i=this.namespaceOwners.get(e);i!==t&&D(`[EliteGrid] Dev warning: Plugin "${t}" is trying to own namespace "${e}" but it is already owned by "${i}". One plugin must own one namespace \u2014 no exceptions.`);return}this.namespaceOwners.set(e,t)}}read(e){return{...this.state[e]}}write(e,t,i){if(ht()&&i!==void 0){let o=this.namespaceOwners.get(e);o!==void 0&&o!==i&&D(`[EliteGrid] Dev warning: Plugin "${i}" is writing to namespace "${e}" which is owned by "${o}". Only the owning plugin should write to its namespace.`)}this.state[e]={...this.state[e],...t},this.notify(e)}subscribe(e,t){this.subscribers.has(e)||this.subscribers.set(e,new Set);let i=this.subscribers.get(e);return i.add(t),()=>{i.delete(t),i.size===0&&this.subscribers.delete(e)}}snapshot(){return{...this.state}}clear(){this.subscribers.clear(),this.rowSubscribers.clear(),this.namespaceOwners.clear(),this.state=hn()}notify(e){let t=this.subscribers.get(e);if(!t||t.size===0)return;let i=this.state[e];for(let o of t)try{o(i)}catch(n){Wi(`[EliteGrid] DataStore subscriber for "${e}" threw:`,n)}}subscribeToRow(e,t){this.rowSubscribers.has(e)||this.rowSubscribers.set(e,new Set);let i=this.rowSubscribers.get(e);return i.add(t),()=>{i.delete(t),i.size===0&&this.rowSubscribers.delete(e)}}notifyRow(e,t){let i=this.rowSubscribers.get(e);if(!(!i||i.size===0))for(let o of i)o(t)}},sd=class{constructor(){this.plugins=new Map,this.initialized=!1,this.eventBus=new rd,this.store=new ld}register(e){if(this.initialized)throw new Error(`[EliteGrid] Cannot register plugin "${e.id}" after kernel is initialized. Register all plugins before calling kernel.init()`);if(this.plugins.has(e.id))throw new Error(`[EliteGrid] Plugin "${e.id}" is already registered. Each plugin must have a unique ID.`);this.plugins.set(e.id,e)}init(){if(this.initialized)throw new Error("[EliteGrid] Kernel is already initialized. Call kernel.init() only once.");let e={eventBus:this.eventBus,store:this.store,getPlugin:i=>this.plugins.get(i)||null},t=[];try{this.plugins.forEach(i=>{i.init(e),t.push(i)})}catch(i){throw[...t].reverse().forEach(o=>{try{o.destroy()}catch{}}),this.plugins.clear(),this.initialized=!1,i}this.initialized=!0,this.eventBus.emit("lifecycle:ready")}get(e){if(!this.initialized)throw new Error(`[EliteGrid] Cannot call kernel.get("${e}") before kernel.init(). Call kernel.init() first, then access plugins.`);return this.plugins.get(e)||null}destroy(){this.eventBus.emit("lifecycle:destroyed"),[...this.plugins.values()].reverse().forEach(e=>{try{e.destroy()}catch(t){Wi(`[EliteGrid] Plugin "${e.id}" threw during destroy:`,t)}}),this.eventBus.clearAll(),this.store.clear(),this.plugins.clear(),this.initialized=!1}};function Vc(e){return e}function Wc(e){return{id:e.id,order:0,dependsOn:e.includes}}function ad(e=[]){let t=new Map,i=new Set,o=n=>{let r=t.get(n.id);if(r){r!==n&&D(`[EliteGrid] Two different modules are both registered as "${n.id}". This usually means two copies of the package are installed. The first one wins.`);return}i.has(n.id)||(i.add(n.id),n.dependsOn?.forEach(o),i.delete(n.id),t.set(n.id,n))};return e.forEach(o),[...t.values()].filter(n=>n.create!==void 0).sort((n,r)=>n.order-r.order)}function Ut(e){return JSON.stringify([e.read("sorted").sortModel.map(t=>[t.columnId,t.direction]),e.read("filtered").filterModel.columns??{},e.read("searched").search],$r)}var ei="pagination",dd=class{constructor(){this.id=ei,this.currentPage=1,this.pageSize=25,this.enabled=!0,this.query="",this.cleanups=[],this.handleUpstreamCompleted=e=>{if(this.isServerPaged()){let t=Ut(this.context.store);return t===this.query?this.applyPagination():(this.query=t,this.fetchPage(),this.resetToFirstPage())}e?.filterModelChanged?this.resetToFirstPage():this.applyPagination()}}configure(e){this.enabled=e.enabled??!0;let t=e.pageSize??25;!Number.isFinite(t)||t<=0?(D(`[EliteGrid] pagination.pageSize (${t}) is invalid \u2014 page size must be a positive integer. Falling back to 25.`),this.pageSize=25):this.pageSize=t}init(e){this.context=e,this.cleanups.push(e.eventBus.on("group:completed",this.handleUpstreamCompleted)),this.query=Ut(e.store),this.applyPagination()}isServerPaged(){return this.context.store.read("raw").serverPaged}fetchPage(){this.isServerPaged()&&this.context.getPlugin(ti)?.loadPage()}resetToFirstPage(){let e=this.currentPage===1;this.currentPage=1,this.applyPagination(),e||this.context.eventBus.emit("pagination:pageChanged",{page:1,pageSize:this.pageSize})}applyPagination(){let{rows:e}=this.context.store.read("grouped"),t=this.context.store.read("raw"),i=t.serverPaged,o=i?t.totalCount:e.length,n=o===0?0:Math.ceil(o/this.pageSize),r=this.currentPage;i?!t.loading&&!t.error&&this.currentPage>n&&(this.currentPage=Math.max(1,n),n>0&&this.currentPage!==r&&this.fetchPage()):n>0&&this.currentPage>n&&(this.currentPage=n);let l=o===0?0:(this.currentPage-1)*this.pageSize+1,s=Math.min(this.currentPage*this.pageSize,o),a=(this.currentPage-1)*this.pageSize,u=a+this.pageSize,c=this.enabled&&!i?e.slice(a,u):e;this.context.store.write("paginated",{rows:c,currentPage:this.currentPage,pageSize:this.pageSize,totalPages:n,totalRows:o,startRow:l,endRow:s,hasNextPage:this.currentPage<n,hasPreviousPage:this.currentPage>1}),this.context.eventBus.emit("pagination:dataChanged"),this.currentPage!==r&&this.context.eventBus.emit("pagination:pageChanged",{page:this.currentPage,pageSize:this.pageSize})}setPage(e){let{totalPages:t}=this.context.store.read("paginated"),{serverPaged:i,loading:o,error:n}=this.context.store.read("raw"),r=i&&(o||n)?1/0:Math.max(1,t),l=Math.min(Math.max(1,e),r);l!==this.currentPage&&(this.currentPage=l,this.fetchPage(),this.applyPagination(),this.context.eventBus.emit("pagination:pageChanged",{page:this.currentPage,pageSize:this.pageSize}))}setPageSize(e){if(e<=0){D(`[EliteGrid] setPageSize(${e}) ignored \u2014 page size must be a positive integer.`);return}e!==this.pageSize&&(this.pageSize=e,this.currentPage=1,this.fetchPage(),this.applyPagination(),this.context.eventBus.emit("pagination:pageSizeChanged",{pageSize:e}))}nextPage(){let{hasNextPage:e}=this.context.store.read("paginated");e&&this.setPage(this.currentPage+1)}previousPage(){let{hasPreviousPage:e}=this.context.store.read("paginated");e&&this.setPage(this.currentPage-1)}firstPage(){this.setPage(1)}lastPage(){let{totalPages:e}=this.context.store.read("paginated");this.setPage(e)}getPaginationState(){return this.context.store.read("paginated")}getCurrentPage(){return this.currentPage}getPageSize(){return this.pageSize}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},ge="row-model",ud=class{constructor(){this.id=ge,this.config={},this.rowMap=new Map,this.rowOrder=[],this.dataToId=new WeakMap,this.autoIdCounter=0,this.cleanups=[],this.handleDataSet=()=>{let{rows:e}=this.context.store.read("raw");this.buildFromRows(e)},this.handleRowAdded=e=>{let t=this.normalizeRow(e.row,e.index);if(this.rowMap.has(t._id)){D(`[EliteGrid] Duplicate row ID on add: "${t._id}". Each row must have a unique ID. The added row will be ignored. Check your data or rowId config.`);return}this.rowMap.set(t._id,t),e.row!==null&&typeof e.row=="object"&&this.dataToId.set(e.row,t._id),e.index>=this.rowOrder.length?this.rowOrder.push(t._id):this.rowOrder.splice(e.index,0,t._id)},this.handleRowUpdated=e=>{let t=this.rowMap.get(e.rowId);if(!t)return;let i=e.row!==void 0?e.row:e.changes!==void 0?{...t._data,...e.changes}:t._data;this.rowMap.set(e.rowId,{...t,_data:i}),i!==null&&typeof i=="object"&&this.dataToId.set(i,e.rowId)},this.handleRowDeleted=e=>{this.rowMap.delete(e.rowId);let t=this.rowOrder.indexOf(e.rowId);t!==-1&&this.rowOrder.splice(t,1)}}configure(e){this.config=e}init(e){this.context=e,this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowAdded",this.handleRowAdded)),this.cleanups.push(e.eventBus.on("data:rowUpdated",this.handleRowUpdated)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted));let{rows:t}=e.store.read("raw");t.length>0&&this.buildFromRows(t)}adoptRowData(e,t){let i=this.rowMap.get(e);!i||i._data===t||(this.rowMap.set(e,{...i,_data:t}),t!==null&&typeof t=="object"&&this.dataToId.set(t,e))}buildFromRows(e){this.rowMap.clear(),this.rowOrder=[],this.autoIdCounter=0,this.dataToId=new WeakMap,e.forEach((t,i)=>{let o=this.normalizeRow(t,i);if(this.rowMap.has(o._id)){D(`[EliteGrid] Duplicate row ID detected: "${o._id}". Each row must have a unique ID. The second occurrence (index ${i}) will be ignored. Check your data or rowId config.`);return}this.rowMap.set(o._id,o),this.rowOrder.push(o._id),t!==null&&typeof t=="object"&&this.dataToId.set(t,o._id)})}normalizeRow(e,t){return{_id:this.extractId(e),_index:t,_data:e}}extractId(e){let{rowId:t}=this.config;if(typeof t=="function")return t(e);let i=t??"id",o=e;return o[i]!==void 0&&o[i]!==null?String(o[i]):`__row_${++this.autoIdCounter}`}getRow(e){return this.rowMap.get(e)??null}getIdForData(e){return e===null||typeof e!="object"?null:this.dataToId.get(e)??null}getRowData(e){let t=this.rowMap.get(e);return t?t._data:null}getAllRows(){return this.rowOrder.map(e=>this.rowMap.get(e))}getAllRowData(){return this.rowOrder.map(e=>this.rowMap.get(e)._data)}getRowIndex(e){return this.rowOrder.indexOf(e)}getRowCount(){return this.rowMap.size}hasRow(e){return this.rowMap.has(e)}getRowIds(){return[...this.rowOrder]}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.rowMap.clear(),this.rowOrder=[]}},ti="data-source";function pn(e){return{pageSize:e,nextPage:2,nextToAppend:2,buffered:new Map,inFlight:0,fetchedCount:0,serverTotal:0,localDelta:0,exhausted:!1,retainedRemovals:new Set}}var cd={"duplicate-id":"A row with that id is already in the grid. Each row must have a unique id.","unknown-id":"No row with that id is in the grid \u2014 check that the ids in your transaction match the `rowId` you configured.","unresolvable-id":"The configured `rowId` could not derive an id from this partial. Include the id field in each update entry \u2014 and if `rowId` is a function, include every field it reads.","invalid-entry":"`remove` takes row IDS (strings), and `add`/`update` take objects. If you are moving from AG Grid, note that its `remove` takes row objects and ours does not."},hd=class{constructor(){this.id=ti,this.config={},this.generation=0,this.mutationEpoch=0,this.append=null,this.pendingPage=null,this.reloading=!1,this.cleanups=[],this.handleRefresh=()=>{this.load()}}configure(e){this.config=e}init(e){if(this.context=e,this.cleanups.push(e.eventBus.on("data:refreshRequested",this.handleRefresh)),this.config.serverPaged&&e.getPlugin(ei)!==null){e.store.write("raw",{serverPaged:!0}),this.loadPage();return}this.load()}async load(e){let{data:t,dataSource:i}=this.config,{serverPaged:o,error:n}=this.context.store.read("raw");if(o)return n||(this.reloading=!0),this.loadPage();if(t!==void 0){this.loadStatic(t);return}if(i!==void 0){await this.loadAsync(i,e);return}this.context.store.write("raw",{rows:[],totalCount:0,loading:!1,error:null,appending:!1})}loadPage(){return this.pendingPage??(this.pendingPage=Promise.resolve().then(async()=>{this.pendingPage=null;let{dataSource:e}=this.config;this.generation!==Number.MAX_SAFE_INTEGER&&(!e||!this.context.store.read("raw").serverPaged||(await this.loadAsync(e),await this.pendingPage))})),this.context.store.write("raw",{loading:!0}),this.pendingPage}invalidatePendingLoad(){this.generation++,this.append&&(this.append=pn(this.append.pageSize))}onLocalMutation(){this.mutationEpoch++}retainRemovals(e){let t=this.append;t&&e.forEach(i=>{i.removedIds.forEach(o=>t.retainedRemovals.add(o)),i.result.skipped.forEach(o=>{o.op==="remove"&&o.reason==="unknown-id"&&o.id!==void 0&&t.retainedRemovals.add(o.id)})})}loadStatic(e){if(this.invalidatePendingLoad(),e==null){let t=`[EliteGrid] DataSource received ${e} as static data. Pass an empty array [] to show an empty grid, not null or undefined.`;Yn(t),e=[]}this.context.store.write("raw",{rows:e,totalCount:e.length,loading:!1,error:null,appending:!1,serverPaged:!1}),this.context.eventBus.emit("data:set",{totalCount:e.length})}async loadAsync(e,t){this.invalidatePendingLoad();let i=this.generation,o=this.mutationEpoch,{serverPaged:n}=this.context.store.read("raw"),r=()=>i!==this.generation||!n&&o!==this.mutationEpoch;this.context.store.write("raw",{loading:!0,error:null,appending:!1}),this.context.eventBus.emit("data:loading");try{let l=this.checkedResult(await e.getRows(this.buildParams(t)));if(r())return;n&&this.warnOnOversizedPage(l.rows.length),this.context.store.write("raw",{rows:l.rows,totalCount:l.totalCount,loading:!1,error:null,appending:!1}),this.append&&(this.append.fetchedCount=l.rows.length,this.append.serverTotal=l.totalCount,this.append.exhausted=l.rows.length===0||this.append.fetchedCount>=l.totalCount);let s=n&&!this.reloading;this.reloading=!1,this.context.eventBus.emit("data:set",{totalCount:l.totalCount,...s?{keepSelection:s}:{}})}catch(l){if(r())return;this.context.store.write("raw",{loading:!1,appending:!1,error:l instanceof Error?l:new Error(String(l))}),this.context.eventBus.emit("data:loadError",{error:l})}}warnOnOversizedPage(e){let{pageSize:t}=this.context.store.read("paginated");e<=t||D(`[EliteGrid] dataSource.getRows() returned ${e} rows for a page of ${t}. With \`pagination.server\` it must return only the requested page, and the size of the whole result in \`totalCount\`. To load every row once and page in the browser, remove \`server\`.`)}buildParams(e){let{currentPage:t,pageSize:i}=this.context.store.read("paginated"),{sortModel:o}=this.context.store.read("sorted"),{filterModel:n}=this.context.store.read("filtered"),{search:r}=this.context.store.read("searched");return{page:e?.page??(this.append?1:t),pageSize:e?.pageSize??this.append?.pageSize??i,sortModel:e?.sortModel??o,filterModel:e?.filterModel??n,search:e?.search??r}}enableAppend(e){this.append=pn(e)}isAppendEnabled(){return this.append!==null}getLoadedRowCount(){let e=this.append;return e?e.fetchedCount:this.context.store.read("raw").rows.length}hasMoreRows(){let e=this.append;return!e||e.exhausted?!1:e.fetchedCount<e.serverTotal}isAppending(){return this.append!==null&&this.append.inFlight>0}async loadMore(){let e=this.append,{dataSource:t}=this.config;if(!e||t===void 0||e.exhausted)return;let i=e.nextPage++;e.inFlight++;let o=this.generation;this.syncAppending();try{let n=this.checkedResult(await t.getRows(this.buildParams({page:i,pageSize:e.pageSize})));if(o!==this.generation)return;this.receivePage(i,n)}catch(n){if(o!==this.generation)return;let r=n instanceof Error?n:new Error(String(n));e.nextPage=Math.min(e.nextPage,i),this.context.eventBus.emit("data:loadMoreError",{error:r,page:i})}finally{e.inFlight=Math.max(0,e.inFlight-1),o===this.generation&&this.syncAppending()}}checkedResult(e){if(Array.isArray(e?.rows)&&Number.isFinite(e?.totalCount))return e;throw D("[EliteGrid] dataSource.getRows() resolved without a `{ rows, totalCount }` page, so it is being treated as a failed fetch. The usual cause is a `fetch` whose response was not checked: an HTTP error body still parses as JSON. Reject (or throw) on `!response.ok`."),new Error("dataSource.getRows() resolved without a { rows, totalCount } page")}receivePage(e,t){let i=this.append;if(!i)return;i.buffered.set(e,t.rows);let o=i.nextToAppend,n=[];for(;i.buffered.has(i.nextToAppend);)n.push({page:i.nextToAppend,rows:i.buffered.get(i.nextToAppend)}),i.buffered.delete(i.nextToAppend),i.nextToAppend++;let r=n.flatMap(h=>h.rows);i.serverTotal=t.totalCount;let l=i.serverTotal+i.localDelta;if(i.nextToAppend===o){this.context.store.write("raw",{totalCount:l});return}let s=i.retainedRemovals.size===0?n:n.map(h=>({page:h.page,rows:h.rows.filter(f=>!i.retainedRemovals.has(this.extractRowId(f)))})),a=i.retainedRemovals.size===0?r:s.flatMap(h=>h.rows),u=this.context.store.read("raw").rows,c=a.length===0?u:[...u,...a];if(i.fetchedCount+=r.length,this.context.store.write("raw",{rows:c,totalCount:l,loading:!1,error:null,appending:i.inFlight>1}),i.exhausted=r.length===0||i.fetchedCount>=i.serverTotal,a.length===0)return;a.forEach((h,f)=>{this.context.eventBus.emit("data:rowAdded",{row:h,index:u.length+f,appended:!0})}),this.context.eventBus.emit("data:changed",{type:"add"});let p=u.length;for(let h of s)h.rows.length!==0&&(p+=h.rows.length,this.context.eventBus.emit("data:rowsAppended",{page:h.page,count:h.rows.length,loadedCount:p,totalCount:l}))}syncAppending(){let e=this.append!==null&&this.append.inFlight>0;this.context.store.read("raw").appending!==e&&this.context.store.write("raw",{appending:e})}setData(e){this.config.data=e,this.loadStatic(e)}addRow(e,t){this.runTransaction({add:[e],addIndex:t,changeType:"add"})}updateRow(e,t){if(e===""){D("[EliteGrid] updateRow() called with an empty row id \u2014 ignored. Pass the row's id (e.g. from getSelectedIds or the rowId field).");return}this.runTransaction({updates:[{id:e,changes:t,index:0}],changeType:"update",changedRowId:e})}deleteRow(e){if(e===""){D("[EliteGrid] deleteRow() called with an empty row id \u2014 ignored. Pass the row's id (e.g. from getSelectedIds or the rowId field).");return}this.runTransaction({remove:[e],changeType:"delete",changedRowId:e})}moveRows(e,t){let i=this.context.store.read("raw").rows;if(i.length===0)return!1;let o=this.buildIdIndex(i),n=[],r=new Set,l=0;for(let p of e){if(typeof p!="string"||p===""){l++;continue}if(r.has(p))continue;let h=o.get(p);if(h===void 0){l++;continue}r.add(p),n.push(h)}if(l>0&&D(`[EliteGrid] moveRows: ${l} of ${e.length} ids could not be resolved and were ignored. Pass ids as returned by api.getRowOrder() or api.getSelectedIds().`),n.length===0)return!1;n.sort((p,h)=>p-h);let s=new Set(n),a=n.map(p=>i[p]),u=i.filter((p,h)=>!s.has(h)),c=Math.min(Math.max(0,t),u.length);return this.applyOrder([...u.slice(0,c),...a,...u.slice(c)])}setRowOrder(e){return this.applyOrder([...e])}applyOrder(e){let t=this.context.store.read("raw").rows;return e.length===t.length&&e.every((i,o)=>i===t[o])?!1:(this.onLocalMutation(),this.context.store.write("raw",{rows:e,loading:!1,error:null}),this.context.eventBus.emit("data:changed",{type:"reorder"}),!0)}applyTransaction(e){return this.runTransaction(this.normalize(e))}applyTransactionBatch(e){if(e.length===0)return[];let t=this.context.store.read("raw").rows,i=e.map(o=>{let n=this.computeTransaction(t,this.normalize(o));return t=n.rows,n});return this.commit(t,i,"transaction",void 0),i.map(o=>o.result)}normalize(e){let t=[],i=[];return(e.update??[]).forEach((o,n)=>{if(o===null||typeof o!="object"){t.push({op:"update",reason:"invalid-entry",index:n});return}let r=this.extractRowId(o);if(r===""){t.push({op:"update",reason:"unresolvable-id",index:n});return}i.push({id:r,changes:o,index:n})}),{add:e.add,addIndex:e.addIndex,updates:i,remove:e.remove===void 0?void 0:[...e.remove],preSkipped:t,changeType:"transaction",announce:!0}}runTransaction(e){let t=this.context.store.read("raw").rows,i=this.computeTransaction(t,e);return this.commit(i.rows,[i],e.changeType,e.changedRowId),i.result}computeTransaction(e,t){let i=[],o=[],n=[],r=[...t.preSkipped??[]],l=e,s=new Set;if(t.remove!==void 0&&t.remove.length>0){let p=this.buildIdIndex(l);t.remove.forEach((h,f)=>{if(typeof h!="string"){r.push({op:"remove",reason:"invalid-entry",index:f});return}let b=p.get(h);if(b===void 0){r.push({op:"remove",id:h,reason:"unknown-id",index:f});return}s.has(h)||(s.add(h),n.push(l[b]))})}s.size>0?l=l.filter(p=>!s.has(this.extractRowId(p))):(t.add!==void 0&&t.add.length>0||t.updates!==void 0)&&(l=[...l]);let a=[];if(t.add!==void 0&&t.add.length>0){let p=new Set(this.buildIdIndex(l).keys()),h=t.addIndex;t.add.forEach((f,b)=>{if(f===null||typeof f!="object"){r.push({op:"add",reason:"invalid-entry",index:b});return}let g=this.extractRowId(f);if(g!==""&&p.has(g)){r.push({op:"add",id:g,reason:"duplicate-id",index:b});return}if(g!==""&&p.add(g),h!==void 0){let m=Math.max(0,Math.min(h,l.length));l.splice(m,0,f),a.push({row:f,index:m}),h=m+1}else l.push(f),a.push({row:f,index:l.length-1});i.push(f)})}let u=[];if(t.updates!==void 0&&t.updates.length>0){let p=this.buildIdIndex(l);t.updates.forEach(({id:h,changes:f,index:b})=>{let g=p.get(h);if(g===void 0){r.push({op:"update",id:h,reason:"unknown-id",index:b});return}let m=l[g],v={...m,...f};l[g]=v,o.push(v),u.push({id:h,changes:f,row:v,previous:m})})}let c=i.length>0||o.length>0||n.length>0;return r.length>0&&this.warnSkips(r),{rows:l,addedAt:a,updatedRows:u,removedIds:n.map(p=>this.extractRowId(p)),countChanged:i.length>0||n.length>0,announce:t.announce,result:{added:i,updated:o,removed:n,skipped:r,applied:c}}}commit(e,t,i,o){if(this.retainRemovals(t),!t.some(r=>r.result.applied))return;this.onLocalMutation();let n={rows:e,loading:!1,error:null};t.some(r=>r.countChanged)&&(this.append?(this.append.localDelta+=t.reduce((r,l)=>r+l.addedAt.length-l.removedIds.length,0),n.totalCount=Math.max(e.length,this.append.serverTotal+this.append.localDelta)):n.totalCount=e.length),this.context.store.write("raw",n),t.forEach(r=>{r.removedIds.forEach(l=>{this.context.eventBus.emit("data:rowDeleted",{rowId:l})}),r.addedAt.forEach(({row:l,index:s})=>{this.context.eventBus.emit("data:rowAdded",{row:l,index:s})}),r.updatedRows.forEach(({id:l,changes:s,row:a,previous:u})=>{this.context.eventBus.emit("data:rowUpdated",{rowId:l,changes:s,row:a,previous:u})})}),this.context.eventBus.emit("data:changed",{type:i,...o!==void 0?{rowId:o}:{}}),t.forEach(r=>{r.announce&&r.result.applied&&this.context.eventBus.emit("data:transactionApplied",r.result)})}buildIdIndex(e){let t=new Map;return e.forEach((i,o)=>{let n=this.extractRowId(i);n!==""&&!t.has(n)&&t.set(n,o)}),t}warnSkips(e){let t=new Map;e.forEach(i=>{if(this.append&&i.op==="remove"&&i.reason==="unknown-id")return;let o=`${i.op}:${i.reason}`,n=t.get(o);n?n.push(i):t.set(o,[i])}),t.forEach(i=>{let o=i[0],n=o.id!==void 0?`index ${o.index}, id "${o.id}"`:`index ${o.index}`;D(`[EliteGrid] applyTransaction: ${i.length} ${o.op} ${i.length===1?"entry was":"entries were"} skipped (${o.reason}). First: ${n}. ${cd[o.reason]}`)})}extractRowId(e){let t=this.context.getPlugin(ge);if(t){let r=t.getIdForData(e);if(r!=null)return String(r)}let{rowId:i}=this.config;if(typeof i=="function")return i(e);let o=i??"id",n=e;return n[o]!==void 0&&n[o]!==null?String(n[o]):""}destroy(){this.generation=Number.MAX_SAFE_INTEGER,this.append=null,this.cleanups.forEach(e=>e()),this.cleanups=[]}};function $i(e){return!e||e.length===0?"":e.map(t=>`${t.columnId}:${t.direction}`).join(",")}var pd=class{constructor(e){this.count=e.length,this.offsets=new Float64Array(e.length+1);let t=0;for(let i=0;i<e.length;i++){this.offsets[i]=t;let o=e[i];t+=Number.isFinite(o)&&o>0?o:0}this.offsets[e.length]=t}total(){return this.offsets[this.count]}heightOf(e){return e<0||e>=this.count?0:this.offsets[e+1]-this.offsets[e]}offsetOf(e){return e<=0?0:e>=this.count?this.total():this.offsets[e]}indexAt(e){if(this.count===0||e<=0)return 0;if(e>=this.total())return this.count-1;let t=0,i=this.count-1;for(;t<i;){let o=t+i+1>>1;this.offsets[o]<=e?t=o:i=o-1}return t}countToCover(e,t){if(this.count===0||t<=0)return 0;let i=this.offsetOf(e)+t,o=this.indexAt(Math.min(i,this.total()));return Math.max(1,o-e+1)}};function gd(e,t){let i=new Float64Array(e.length);for(let o=0;o<e.length;o++)i[o]=t.heightOf(e[o],o);return new pd(i)}var Nr="viewport",fd=2560;function pi(e,t){if(e===void 0)return[];if(!Array.isArray(e))return D(`[EliteGrid] ${t} expects an array of row objects, received ${e===null?"null":typeof e}.`),null;let i=e.filter(o=>typeof o=="object"&&o!==null);return i.length!==e.length&&D(`[EliteGrid] ${t} dropped ${e.length-i.length} of ${e.length} entries that are not row objects. A pinned row is read field by field like any other row, so a primitive or null renders an empty strip rather than content.`),i}function gn(e){return e==="top"||e==="bottom"}var md=class{constructor(){this.id=Nr,this.containerWidth=0,this.containerHeight=0,this.scrollTop=0,this.scrollLeft=0,this.lastPage=1,this.lastSortKey="",this.rowHeight=40,this.headerHeight=44,this.bufferSize=3,this.columnBufferSize=1,this.virtualizeColumns=!0,this.pinnedTopRows=[],this.pinnedBottomRows=[],this.rowHeightSource=null,this.rowIndexCache=null,this.cleanups=[],this.handleContainerResized=e=>{this.containerWidth=e.width,this.containerHeight=e.height,this.calculateViewport()},this.handleScrollChanged=e=>{this.scrollTop=Math.max(0,e.scrollTop),this.scrollLeft=Math.max(0,e.scrollLeft),this.calculateViewport()},this.handleSortCompleted=e=>{let t=$i(e?.sortModel);t!==this.lastSortKey&&(this.lastSortKey=t,this.scrollTop=0)},this.handleFilterCompleted=e=>{e?.filterModelChanged&&(this.scrollTop=0)},this.handlePaginationChanged=()=>{let{currentPage:e}=this.context.store.read("paginated");e!==this.lastPage&&(this.lastPage=e,this.scrollTop=0),this.calculateViewport()},this.handleColumnChanged=()=>{this.calculateViewport()}}configure(e){let t=e.rowHeight??40;if(t<=0){let i=`[EliteGrid] rowHeight must be greater than 0 (received ${t}). A zero or negative rowHeight causes infinite virtualization loops. Falling back to 40px.`;Yn(i),this.rowHeight=40}else this.rowHeight=t;this.headerHeight=e.headerHeight??44,this.bufferSize=e.bufferSize??3,this.columnBufferSize=Math.max(0,e.columnBufferSize??1),this.virtualizeColumns=e.virtualizeColumns??!0,this.pinnedTopRows=pi(e.pinnedTopRows,"pinnedRows.top")??[],this.pinnedBottomRows=pi(e.pinnedBottomRows,"pinnedRows.bottom")??[]}setPinnedRows(e,t){if(!gn(e)){D(`[EliteGrid] setPinnedRows(): unknown position ${JSON.stringify(e)} \u2014 expected 'top' or 'bottom'. No band was changed.`);return}let i=pi(t,`setPinnedRows('${e}')`);i!==null&&(e==="top"?this.pinnedTopRows=i:this.pinnedBottomRows=i,this.calculateViewport())}getPinnedRows(e){return gn(e)?[...e==="top"?this.pinnedTopRows:this.pinnedBottomRows]:(D(`[EliteGrid] getPinnedRows(): unknown position ${JSON.stringify(e)} \u2014 expected 'top' or 'bottom'. Returning an empty band.`),[])}setRowHeightSource(e){this.rowHeightSource=e,this.rowIndexCache=null,this.calculateViewport()}variableSource(){let e=this.rowHeightSource;return e&&!e.uniform?e:null}rowIndexFor(e,t){let i=this.rowIndexCache;if(i&&i.rows===e&&i.version===t.version)return i.index;let o=gd(e,t);return this.rowIndexCache={rows:e,version:t.version,index:o},o}init(e){this.context=e,this.cleanups.push(e.eventBus.on("viewport:containerResized",this.handleContainerResized)),this.cleanups.push(e.eventBus.on("viewport:scrollChanged",this.handleScrollChanged)),this.cleanups.push(e.eventBus.on("pagination:dataChanged",this.handlePaginationChanged)),this.cleanups.push(e.eventBus.on("sort:completed",this.handleSortCompleted)),this.cleanups.push(e.eventBus.on("filter:completed",this.handleFilterCompleted)),this.cleanups.push(e.eventBus.on("column:visibilityChanged",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:reordered",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:pinnedChanged",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:groupCollapsed",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:resized",this.handleColumnChanged)),this.calculateViewport()}computeColumnWindow(e,t,i){let o={start:0,end:e.length-1,offsetLeft:0,offsetRight:0};if(!this.virtualizeColumns||e.length===0)return o;let n=i>0?i:fd,r=g=>t.get(g)??0,l=e.reduce((g,m)=>g+r(m),0);if(l<=n)return o;let s=this.scrollLeft,a=this.scrollLeft+n,u=-1,c=-1,p=0,h=[];for(let g=0;g<e.length;g++){h.push(p);let m=p+r(e[g]);m>s&&p<a&&(u===-1&&(u=g),c=g),p=m}u===-1&&(u=e.length-1,c=u),u=Math.max(0,u-this.columnBufferSize),c=Math.min(e.length-1,c+this.columnBufferSize);let f=h[u],b=l-(h[c]+r(e[c]));return{start:u,end:c,offsetLeft:f,offsetRight:b}}computeRowWindow(e,t,i){if(!e){let l=i>0?Math.ceil(i/this.rowHeight):0,s=this.rowHeight>0?Math.floor(this.scrollTop/this.rowHeight):0,a=Math.max(0,s-this.bufferSize);return{startRowIndex:a,endRowIndex:Math.min(t-1,s+l+this.bufferSize),offsetTop:a*this.rowHeight,totalHeight:t*this.rowHeight}}let o=e.indexAt(this.scrollTop),n=e.countToCover(o,i),r=Math.max(0,o-this.bufferSize);return{startRowIndex:r,endRowIndex:Math.min(t-1,o+n+this.bufferSize),offsetTop:e.offsetOf(r),totalHeight:e.total()}}calculateViewport(){let{rows:e}=this.context.store.read("paginated"),{definitions:t,order:i}=this.context.store.read("columns"),o=e.length,n=nt(t,this.containerWidth),r=0;for(let O of n.values())r+=O;let{grandTotal:l}=this.context.store.read("grouped"),s=l?.position==="top"?[l.row,...this.pinnedTopRows]:this.pinnedTopRows,a=l?.position==="bottom"?[...this.pinnedBottomRows,l.row]:this.pinnedBottomRows,u=(s.length+a.length)*this.rowHeight,c=Math.max(0,this.containerHeight-this.headerHeight-u),p=this.variableSource(),h=p?this.rowIndexFor(e,p):null,f=this.computeRowWindow(h,o,c);if(p){let O=p.version;p.ensure(e,f.startRowIndex,f.endRowIndex),p.version!==O&&(h=this.rowIndexFor(e,p),f=this.computeRowWindow(h,o,c))}let{startRowIndex:b,endRowIndex:g,offsetTop:m,totalHeight:v}=f,y=new Map(t.map(O=>[O.id,O])),d=i.filter(O=>y.get(O)?.visible??!0),w=O=>y.get(O)?.pinned??null,E=d.filter(O=>w(O)==="left"),k=d.filter(O=>w(O)==null),S=d.filter(O=>w(O)==="right"),P=[...E,...k,...S],R=[...E,...S].reduce((O,_)=>O+(n.get(_)??0),0),T=this.computeColumnWindow(k,n,this.containerWidth-R),$=k.length===0?P:[...E,...k.slice(T.start,T.end+1),...S],A=e.slice(b,g+1),L=h?Array.from({length:A.length},(O,_)=>h.heightOf(b+_)):null;this.context.store.write("viewport",{visibleRows:A,rowHeights:L,pinnedTopRows:s,pinnedBottomRows:a,visibleColumnIds:P,renderedColumnIds:$,startRowIndex:b,endRowIndex:g,startColumnIndex:E.length+T.start,endColumnIndex:E.length+T.end,leftPinnedCount:E.length,rightPinnedCount:S.length,offsetTop:m,offsetLeft:T.offsetLeft,offsetRight:T.offsetRight,totalHeight:v,totalWidth:r,scrollTop:this.scrollTop,scrollLeft:this.scrollLeft,containerWidth:this.containerWidth,containerHeight:this.containerHeight,rowHeight:this.rowHeight}),this.context.eventBus.emit("viewport:changed",{startRowIndex:b,endRowIndex:g,startColumnIndex:E.length+T.start,endColumnIndex:E.length+T.end})}scrollToRow(e){let{rows:t}=this.context.store.read("paginated"),i=t.length===0?0:Math.min(Math.max(0,e),t.length-1);this.scrollTop=this.offsetForRow(t,i),this.requestScroll(),this.calculateViewport()}revealRow(e){let{rows:t}=this.context.store.read("paginated"),{pinnedTopRows:i,pinnedBottomRows:o}=this.context.store.read("viewport"),n=this.containerHeight-this.headerHeight-(i.length+o.length)*this.rowHeight,r=this.offsetForRow(t,e),l=this.offsetForRow(t,e+1);r>=this.scrollTop&&l<=this.scrollTop+n||this.scrollToRow(e)}rowOnePageFrom(e,t,i){let{rows:o}=this.context.store.read("paginated"),n=this.offsetForRow(o,e),r;if(t===1)r=Math.max(e+1,this.getRowAtScrollPosition(n+i));else{let l=Math.max(0,n-i);r=this.getRowAtScrollPosition(l),this.offsetForRow(o,r)<l&&r++,r=Math.min(e-1,r)}return Math.min(o.length-1,Math.max(0,r))}scrollPage(e,t,i){let{rows:o}=this.context.store.read("paginated"),n=this.offsetForRow(o,t),r=this.offsetForRow(o,t+1),l=this.scrollTop+n-this.offsetForRow(o,e),s=Math.min(n,Math.max(r-i,l));this.scrollTo({top:Math.min(s,this.getTotalHeight()-i)})}requestScroll(){this.context.eventBus.emit("viewport:scrollRequested",{scrollTop:this.scrollTop,scrollLeft:this.scrollLeft})}scrollTo(e){e.top!==void 0&&(this.scrollTop=Math.max(0,e.top)),e.left!==void 0&&(this.scrollLeft=Math.max(0,e.left)),this.requestScroll(),this.calculateViewport()}scrollToColumn(e,t="auto"){let{definitions:i}=this.context.store.read("columns"),o=nt(i,this.containerWidth),n=new Map(i.map(v=>[v.id,v])),r=i.filter(v=>v.visible!==!1).map(v=>v.id),l=v=>n.get(v)?.pinned??null,s=r.filter(v=>l(v)==="left"),a=r.filter(v=>l(v)==null),u=r.filter(v=>l(v)==="right");if(l(e)!=null)return;let c=a.indexOf(e);if(c===-1)return;let p=v=>o.get(v)??0,h=0;for(let v=0;v<c;v++)h+=p(a[v]);let f=p(e),b=[...s,...u].reduce((v,y)=>v+p(y),0),g=Math.max(0,this.containerWidth-b),m;if(t==="start")m=h;else if(t==="end")m=h+f-g;else if(h<this.scrollLeft)m=h;else if(h+f>this.scrollLeft+g)m=h+f-g;else return;this.scrollLeft=Math.max(0,m),this.requestScroll(),this.calculateViewport()}getViewportState(){return this.context.store.read("viewport")}getRowHeight(){return this.rowHeight}offsetForRow(e,t){let i=this.variableSource();return i?this.rowIndexFor(e,i).offsetOf(t):t*this.rowHeight}getTotalHeight(){let{rows:e}=this.context.store.read("paginated"),t=this.variableSource();return t?this.rowIndexFor(e,t).total():e.length*this.rowHeight}getRowAtScrollPosition(e){let t=this.variableSource();if(!t)return Math.floor(e/this.rowHeight);let{rows:i}=this.context.store.read("paginated");return this.rowIndexFor(i,t).indexAt(e)}getScrollPositionForRow(e){let{rows:t}=this.context.store.read("paginated");return this.offsetForRow(t,e)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},vd="focus",wd=class{constructor(){this.id=vd,this.cleanups=[],this.coveringColumn=null,this.caught=null,this.pageHeight=0,this.handleDataChanged=()=>{let e=this.getFocusedCell();if(!e)return;let t=this.context.getPlugin(ge),i=this.getRowIds();if(!(t?t.hasRow(e.rowId):i.includes(e.rowId))){this.clearFocus();return}let o=i.indexOf(e.rowId);o!==-1&&o!==e.rowIndex&&this.context.store.write("focus",{focusedCell:{...e,rowIndex:o}})}}setColumnSpans(e){this.coveringColumn=e}init(e){this.context=e,e.store.write("focus",{focusedCell:null,previousCell:null}),this.cleanups.push(e.eventBus.on("focus:setRequested",t=>{let{cell:i}=t;this.setFocus(i)})),this.cleanups.push(e.eventBus.on("focus:moveRequested",t=>{let{direction:i,editableOnly:o,pageHeight:n}=t;this.moveFocus(i,o??!1,n)})),this.cleanups.push(e.eventBus.on("data:set",()=>this.clearFocus())),this.cleanups.push(e.eventBus.on("data:changed",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("pagination:pageChanged",()=>this.clearFocus()))}getFocusedCell(){return this.context.store.read("focus").focusedCell}setFocus(e){let t=this.getFocusedCell(),i=this.coveringColumn?.(e.rowId,e.columnId);i&&(e={...e,columnId:i,columnIndex:this.getColumnIds(!1).indexOf(i)}),!(t?.rowId===e.rowId&&t?.columnId===e.columnId)&&(this.context.store.write("focus",{focusedCell:e,previousCell:t}),this.scrollRowIntoWindow(e.rowId),this.context.eventBus.emit("focus:changed",{cell:e,previousCell:t}))}keepFocus(e){let t=this.getFocusedCell();if(!t)return;let i=this.getColumnIds(!1),o=i.indexOf(t.columnId);if(o===-1){let{definitions:l}=this.context.store.read("columns");if(l.some(s=>s.id===t.columnId))return;if(i.length===0)return this.clearFocus();o=Math.min(Math.max(e,0),i.length-1)}let n=i[o],r=this.coveringColumn?.(t.rowId,n);r&&(n=r,o=i.indexOf(r)),!(n===t.columnId&&o===t.columnIndex)&&(this.caught=null,this.context.store.write("focus",{focusedCell:{...t,columnId:n,columnIndex:o}}))}scrollRowIntoWindow(e){let t=this.viewport();if(!t)return;let{startRowIndex:i,endRowIndex:o}=this.context.store.read("viewport"),n=this.getRowIds().indexOf(e);n!==-1&&(n>=i&&n<=o||t.scrollToRow(n))}clearFocus(){let e=this.getFocusedCell();e&&(this.context.store.write("focus",{focusedCell:null,previousCell:e}),this.context.eventBus.emit("focus:changed",{cell:null,previousCell:e}))}moveFocus(e,t=!1,i=0){this.pageHeight=i;let o=this.getFocusedCell();if(!o){let r=this.resolveFirst(t);r&&this.setFocus(r);return}let n=this.resolve(o,e,t);n&&(e==="pageUp"||e==="pageDown")&&this.viewport()?.scrollPage(this.getRowIds().indexOf(o.rowId),n.rowIndex,i),n&&this.setFocus(n)}resolve(e,t,i=!1){let o=this.getRowIds(),n=this.getColumnIds(i);if(o.length===0||n.length===0)return null;let r=o.indexOf(e.rowId),l=n.indexOf(e.columnId),s=r===-1?0:r,a=l===-1?0:l;return this.coveringColumn?this.resolveAcrossSpans(o,n,s,a,t,i):this.step(o,n,s,a,t,i)}resolveAcrossSpans(e,t,i,o,n,r){let l=n==="up"||n==="down"||n==="pageUp"||n==="pageDown",{caught:s}=this;for(this.caught=null,l&&s&&s.cell.rowId===e[i]&&s.cell.columnId===t[o]&&t.includes(s.columnId)&&(o=t.indexOf(s.columnId));;){let a=this.step(e,t,i,o,n,r);if(!a)return null;let u=this.coveringColumn(a.rowId,a.columnId);if(!u)return a;let c=n==="right"||n==="next",p=t.indexOf(u);if(!c&&p!==-1){let h=this.makeCell(e,t,a.rowIndex,p);return l&&h&&(this.caught={cell:h,columnId:a.columnId}),h}if(!c&&n!=="left"&&n!=="prev")return null;i=a.rowIndex,o=t.indexOf(a.columnId)}}step(e,t,i,o,n,r){switch(n){case"up":return this.resolveUp(e,t,i,o);case"down":return this.resolveDown(e,t,i,o);case"left":return this.resolveLeft(e,t,i,o);case"right":return this.resolveRight(e,t,i,o);case"next":return this.resolveNext(e,t,i,o);case"prev":return this.resolvePrev(e,t,i,o);case"rowStart":return this.makeCell(e,t,i,0);case"rowEnd":return this.makeCell(e,t,i,t.length-1);case"first":return this.resolveFirst(r);case"last":return this.resolveLast(r);case"pageUp":return this.resolvePage(e,t,i,o,-1);case"pageDown":return this.resolvePage(e,t,i,o,1)}}resolveUp(e,t,i,o){return i===0?null:this.makeCell(e,t,i-1,o)}resolveDown(e,t,i,o){return i===e.length-1?null:this.makeCell(e,t,i+1,o)}resolveLeft(e,t,i,o){return o===0?null:this.makeCell(e,t,i,o-1)}resolveRight(e,t,i,o){return o===t.length-1?null:this.makeCell(e,t,i,o+1)}resolveNext(e,t,i,o){let n=o+1,r=i;return n>=t.length&&(n=0,r=i+1),r>=e.length?null:this.makeCell(e,t,r,n)}resolvePrev(e,t,i,o){let n=o-1,r=i;return n<0&&(n=t.length-1,r=i-1),r<0?null:this.makeCell(e,t,r,n)}resolveFirst(e){let t=this.getRowIds(),i=this.getColumnIds(e);return t.length===0||i.length===0?null:this.makeCell(t,i,0,0)}resolveLast(e){let t=this.getRowIds(),i=this.getColumnIds(e);return t.length===0||i.length===0?null:this.makeCell(t,i,t.length-1,i.length-1)}resolvePage(e,t,i,o,n){let r=this.viewport()?.rowOnePageFrom(i,n,this.pageHeight)??Math.min(e.length-1,Math.max(0,i+n)),l=r;for(;l!==i&&!e[l];)l-=n;if(l===i)for(l=r;l in e&&!e[l];)l+=n;return l===i?null:this.makeCell(e,t,l,o)}viewport(){let e=this.context.getPlugin(Nr);return typeof e?.scrollToRow=="function"?e:null}getRowIds(){let{rows:e}=this.context.store.read("paginated"),t=this.context.getPlugin(ge);return t?e.map(i=>String(t.getIdForData(i)??"")):e.map(i=>String(i.id))}getColumnIds(e){let{definitions:t,order:i}=this.context.store.read("columns"),{visibleColumnIds:o}=this.context.store.read("viewport"),n=o.length>0?[...o]:i.filter(r=>{let l=t.find(s=>s.id===r);return l?l.visible!==!1:!1});return e?n.filter(r=>t.find(l=>l.id===r)?.editable===!0):n}makeCell(e,t,i,o){let n=e[i],r=t[o];if(!n||!r)return null;let l=this.getColumnIds(!1).indexOf(r);return{rowId:n,columnId:r,rowIndex:i,columnIndex:l===-1?o:l}}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.context.store.write("focus",{focusedCell:null,previousCell:null})}},yd="announcement",bd={focusCell:(e,t,i)=>`Row ${e+1}, ${i} column`,sortApplied:(e,t)=>`Sorted by ${e}, ${t==="asc"?"ascending":"descending"}`,sortCleared:e=>`Sort cleared for ${e}`,allSortsCleared:()=>"All sorts cleared",filterApplied:e=>e===1?"1 result found":`${e} results found`,filterCleared:()=>"Filter cleared, showing all rows",searchApplied:(e,t)=>e===1?`1 row matches ${t}`:`${e} rows match ${t}`,searchCleared:()=>"Search cleared, showing all rows",pageChanged:(e,t)=>`Page ${e} of ${t}`,selectionChanged:e=>e===1?"1 row selected":`${e} rows selected`,selectionCleared:()=>"Selection cleared",editStarted:(e,t)=>`Editing ${e}. Current value: ${t||"empty"}`,editCommitted:(e,t)=>`Saved. ${e} updated to ${t||"empty"}`,editUndone:(e,t)=>`Undone. ${e} is back to ${t||"empty"}`,editRedone:(e,t)=>`Redone. ${e} updated to ${t||"empty"}`,editCancelled:()=>"Edit cancelled",rowsCopied:(e,t)=>e===1&&t===1?"Cell copied to clipboard":`${e} ${e===1?"row":"rows"} copied to clipboard`,rowsLoaded:(e,t)=>`${e} of ${t} rows loaded`},xd=class{constructor(e={}){this.id=yd,this.lastAnnouncedSearch="",this.lastAnnouncedFilter=JSON.stringify({}),this.lastAnnouncedSort=JSON.stringify([]),this.afterPage=[],this.announceToggle={polite:!1,assertive:!1},this.messages={...bd,...e.messages},this.toggles={focus:e.announce?.focus??!0,sort:e.announce?.sort??!0,filter:e.announce?.filter??!0,search:e.announce?.search??!0,page:e.announce?.page??!0,selection:e.announce?.selection??!0,edit:e.announce?.edit??!0,clipboard:e.announce?.clipboard??!0,infiniteScroll:e.announce?.infiniteScroll??!0}}whenCounted(e){this.context.store.read("raw").serverPaged?this.afterPage.push(e):e()}init(e){this.context=e,e.eventBus.on("data:set",()=>this.afterPage.splice(0).forEach(t=>t())),e.eventBus.on("data:loadError",()=>{this.afterPage=[]}),this.subscribe()}resultCount(e){let{serverPaged:t,totalCount:i}=this.context.store.read("raw");return t?i:e}subscribe(){let{eventBus:e}=this.context;e.on("focus:changed",t=>{if(!this.toggles.focus)return;let{cell:i}=t;if(!i)return;let o=this.getHeaderById(i.columnId);this.announce(this.messages.focusCell(i.rowIndex,i.columnId,o),"polite")}),e.on("sort:completed",t=>{if(!this.toggles.sort)return;let{sortModel:i}=t,o=JSON.stringify(i);if(o===this.lastAnnouncedSort)return;if(this.lastAnnouncedSort=o,i.length===0){this.announce(this.messages.allSortsCleared(),"polite");return}let n=i[0],r=this.getHeaderById(n.columnId);this.announce(this.messages.sortApplied(r,n.direction),"polite")}),e.on("filter:completed",t=>{if(!this.toggles.filter)return;let{matchCount:i,filterModel:o}=t,n=o?.columns??{},r=JSON.stringify(n,$r);if(r!==this.lastAnnouncedFilter){if(this.lastAnnouncedFilter=r,!(Object.keys(n).length>0)){this.announce(this.messages.filterCleared(),"polite");return}this.whenCounted(()=>this.announce(this.messages.filterApplied(this.resultCount(i)),"polite"))}}),e.on("search:completed",t=>{if(!this.toggles.search)return;let{matchCount:i,search:o}=t,n=o.trim();if(n!==this.lastAnnouncedSearch){if(this.lastAnnouncedSearch=n,n===""){this.announce(this.messages.searchCleared(),"polite");return}this.whenCounted(()=>this.announce(this.messages.searchApplied(this.resultCount(i),n),"polite"))}}),e.on("pagination:pageChanged",t=>{if(!this.toggles.page)return;let{page:i}=t;this.whenCounted(()=>{let{totalPages:o}=this.context.store.read("paginated");this.announce(this.messages.pageChanged(i,o),"polite")})}),e.on("selection:changed",t=>{if(!this.toggles.selection)return;let{count:i}=t;if(i===0){this.announce(this.messages.selectionCleared(),"polite");return}this.announce(this.messages.selectionChanged(i),"polite")}),e.on("edit:started",t=>{if(!this.toggles.edit)return;let{cell:i,originalValue:o}=t,n=this.getHeaderById(i.columnId);this.announce(this.messages.editStarted(n,String(o??"")),"polite")}),e.on("edit:committed",t=>{if(!this.toggles.edit)return;let{cell:i,newValue:o,source:n}=t,r=n==="undo"?this.messages.editUndone:n==="redo"?this.messages.editRedone:this.messages.editCommitted,l=this.getHeaderById(i.columnId);this.announce(r(l,String(o??"")),"polite")}),e.on("edit:cancelled",()=>{this.toggles.edit&&this.announce(this.messages.editCancelled(),"polite")}),e.on("clipboard:copied",t=>{if(!this.toggles.clipboard)return;let{ok:i,rowCount:o,columnCount:n}=t;i&&this.announce(this.messages.rowsCopied(o,n),"polite")}),e.on("data:rowsAppended",t=>{if(!this.toggles.infiniteScroll)return;let{loadedCount:i,totalCount:o}=t;this.announce(this.messages.rowsLoaded(i,o),"polite")})}announce(e,t="polite"){if(!e)return;this.announceToggle[t]=!this.announceToggle[t];let i=this.announceToggle[t]?e:e+"\u200B";this.context.eventBus.emit("a11y:announce",{message:i,priority:t})}updateMessages(e){this.messages={...this.messages,...e}}updateToggles(e){this.toggles={...this.toggles,...e}}getHeaderById(e){let{definitions:t}=this.context.store.read("columns");return t.find(i=>i.id===e)?.header??e}destroy(){}},Hr="filter";function fn(e){return e?Ce("filtering.externalFilter",e,()=>!0):null}var Cd=/^(\d{4})-(\d{2})-(\d{2})$/;function gi(e){if(e instanceof Date)return e.getTime();if(typeof e=="string"){let t=Cd.exec(e);if(t)return new Date(Number(t[1]),Number(t[2])-1,Number(t[3])).getTime()}return new Date(e).getTime()}var Id=class{constructor(){this.id=Hr,this.config={},this.filterModel={columns:{}},this.compiledFilters=[],this.setColumnConfigs=new Map,this.warned=new Set,this.cleanups=[],this.handleDataChanged=()=>{this.applyFilters(!1)},this.handleFilterRequested=e=>{this.filterModel=e.filterModel,this.compiledFilters=this.compileFilters(this.filterModel),this.applyFilters(!0)}}configure(e){this.config={...e,externalFilter:fn(e.externalFilter)}}registerColumnConfig(e,t){this.setColumnConfigs.set(e,t)}clearColumnConfigs(){this.setColumnConfigs.clear()}keepColumns(e){let t=Object.entries(this.filterModel.columns),i=t.filter(([n])=>e(n)),o=i.length<t.length;return o&&(this.filterModel={...this.filterModel,columns:Object.fromEntries(i)}),this.compiledFilters=this.compileFilters(this.filterModel),o}getColumnConfig(e){return this.setColumnConfigs.get(e)}init(e){this.context=e,this.cleanups.push(e.eventBus.on("data:set",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("data:changed",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("column:replaced",t=>this.applyFilters(t?.filterModelChanged??!1))),this.cleanups.push(e.eventBus.on("filter:requested",this.handleFilterRequested)),this.warnIfExternalIgnored(),this.applyFilters()}setExternalFilter(e){this.config={...this.config,externalFilter:fn(e)},this.warnIfExternalIgnored(),this.applyFilters(!0)}warnIfExternalIgnored(){this.config.externalFilter&&this.context.store.read("raw").serverPaged&&D("[EliteGrid] The external filter is ignored with `pagination.server`: a function cannot be sent to the server, and filtering one page here would show fewer rows than the page holds. Send its state to your server from `getRows` and call api.refreshData() when it changes.")}compileFilters(e){let t=Object.entries(e.columns),i=[];for(let[o,n]of t){let r=this.setColumnConfigs.get(o),l=r?.customFilter;if(n.type==="custom"){let p=r?.matches,h=n.model,f=p?(b,g)=>p(h,b,g):n.customFilter??l;if(!f){this.warnOnce(`custom-no-matches:${o}`,`[EliteGrid] Column "${o}" has a { type: 'custom' } filter but no \`filter.matches\`, so it filters nothing. Supply matches(model, value, row) on the column \u2014 defineFilter() makes it required.`);continue}i.push({columnId:o,getter:this.makeColumnGetter(o),filter:{...n,customFilter:f},resolvedA:void 0,resolvedB:void 0});continue}let s=l&&!n.customFilter?{...n,customFilter:l}:n,a=s.type==="set"?this.makeSetKeyGetter(o):this.makeColumnGetter(o),u,c;if(s.type==="set")u=new Set(s.values??[]);else if(s.type==="text"){let p=s;if(p.value!==void 0&&p.value!==null){let h=String(p.value);u=this.isCaseSensitive(p)?h:h.toLowerCase()}}else if(s.type==="number"){let p=s;if(u=p.value!==void 0?it(p.value):void 0,c=p.valueTo!==void 0?it(p.valueTo):void 0,this.hasInvalidNumericBound(p,u,c)){D(`[EliteGrid] Ignoring number filter on "${o}" \u2014 filter value is not a valid number.`);continue}}else if(s.type==="date"){let p=s;if(u=p.value?gi(p.value):void 0,c=p.valueTo?gi(p.valueTo):void 0,this.hasInvalidNumericBound(p,u,c)){D(`[EliteGrid] Ignoring date filter on "${o}" \u2014 filter value is not a valid date.`);continue}}i.push({columnId:o,getter:a,filter:s,resolvedA:u,resolvedB:c})}return i}isCaseSensitive(e){return e.caseSensitive??this.config.caseSensitive??!1}hasInvalidNumericBound(e,t,i){if(e.customFilter||e.operator==="isEmpty"||e.operator==="isNotEmpty")return!1;let o=n=>typeof n=="number"&&Number.isNaN(n);return!!(o(t)||e.operator==="between"&&o(i))}applyFilters(e=!1){let{rows:t,serverPaged:i}=this.context.store.read("raw"),o=!i&&(this.compiledFilters.length>0||!!this.config.externalFilter),n=Date.now(),r=o?t.filter(s=>this.rowMatchesAllFilters(s)):t,l=Date.now()-n;this.context.store.write("filtered",{rows:r,matchCount:r.length,filterModel:this.filterModel}),this.context.eventBus.emit("filter:completed",{filterModel:this.filterModel,matchCount:r.length,filterModelChanged:e,_ms:l})}rowMatchesAllFilters(e){for(let i of this.compiledFilters){let o=i.getter(e);if(!this.matchesCompiledFilter(o,i,e))return!1}let t=this.config.externalFilter;return!t||t(e)}matchesCompiledFilter(e,t,i){switch(t.filter.type){case"text":return this.matchesTextFilter(e,t.filter,t.resolvedA,i);case"number":return this.matchesNumberFilter(e,t.filter,t.resolvedA,t.resolvedB,i);case"date":return this.matchesDateFilter(e,t.filter,t.resolvedA,t.resolvedB,i);case"boolean":return this.matchesBooleanFilter(e,t.filter,i);case"custom":return t.filter.customFilter(e,i);case"set":return this.matchesSetFilter(e,t.filter,t.resolvedA,i);default:return!0}}matchesSetFilter(e,t,i,o){if(t.customFilter)return t.customFilter(e,o);let n=i.has(e);return t.operator==="notIn"?!n:n}matchesTextFilter(e,t,i,o){if(t.customFilter)return t.customFilter(e,o);if(t.operator==="isEmpty")return e==null||String(e).trim()==="";if(t.operator==="isNotEmpty")return e!=null&&String(e).trim()!=="";if(e==null)return!1;let n=this.isCaseSensitive(t),r=String(e),l=n?r:r.toLowerCase(),s=i;switch(t.operator){case"contains":return l.includes(s);case"notContains":return!l.includes(s);case"equals":return l===s;case"notEquals":return l!==s;case"startsWith":return l.startsWith(s);case"endsWith":return l.endsWith(s);default:return!0}}matchesNumberFilter(e,t,i,o,n){if(t.customFilter)return t.customFilter(e,n);if(t.operator==="isEmpty")return e==null;if(t.operator==="isNotEmpty")return e!=null;if(e==null)return!1;let r=it(e);if(Number.isNaN(r))return!1;let l=i;switch(t.operator){case"equals":return r==l;case"notEquals":return r!=l;case"greaterThan":return r>l;case"greaterThanOrEqual":return r>=l;case"lessThan":return r<l;case"lessThanOrEqual":return r<=l;case"between":return r>=l&&r<=o;default:return!0}}matchesDateFilter(e,t,i,o,n){if(t.customFilter)return t.customFilter(e,n);if(t.operator==="isEmpty")return e==null;if(t.operator==="isNotEmpty")return e!=null;if(e==null)return!1;let r=e instanceof Date?e.getTime():gi(e);if(isNaN(r))return!1;let l=i,s=c=>{let p=new Date(c);return p.setHours(0,0,0,0),p.getTime()},a=s(r),u=s(l);switch(t.operator){case"equals":return a===u;case"notEquals":return a!==u;case"before":return a<u;case"after":return a>u;case"between":return a>=u&&a<=s(o);default:return!0}}matchesBooleanFilter(e,t,i){return t.customFilter?t.customFilter(e,i):t.operator==="isEmpty"?e==null:t.operator==="isNotEmpty"?e!=null:!!e===t.value}makeColumnGetter(e){let t=this.context.getPlugin(pe)?.getColumnConfig(e)?.getter;if(t)return o=>t(o);let i=this.context.store.read("columns").definitions.find(o=>o.id===e);return this.makeGetter(i?.field??e)}makeGetter(e){if(!e.includes("."))return i=>i[e];let t=e.split(".");return i=>{let o=i;for(let n of t){if(o==null)return;o=o[n]}return o}}getRowsExcludingColumn(e){let{rows:t}=this.context.store.read("raw"),i=this.compiledFilters.filter(n=>n.columnId!==e),o=this.config.externalFilter;return i.length===0&&!o?t:t.filter(n=>{for(let r of i)if(!this.matchesCompiledFilter(r.getter(n),r,n))return!1;return!o||o(n)})}makeSetKeyGetter(e){let t=this.setColumnConfigs.get(e);if(t?.valueGetter){let n=t.valueGetter;return r=>String(n(r)??"")}let i=this.context.getPlugin(pe);if(t?.hasCellRenderer&&this.warnOnce(`set-renderer:${e}`,`[EliteGrid] The set filter on "${e}" keys off the column's display value, but the column has a display.cellRenderer \u2014 a rendered node has no text, so the list falls back to the raw value stringified. Set \`filter.valueGetter\` on the column to control it.`),!i){let n=this.makeGetter(e);return this.rawSetKey(e,n)}let o=i.getColumnConfig(e);if(!o?.formatter&&!o?.getter){let n=this.fieldFor(e)??e,r=this.makeGetter(n);return this.rawSetKey(e,r)}return n=>i.getDisplayValue(n,e)}rawSetKey(e,t){return ht()?i=>{let o=t(i);return o!==null&&typeof o=="object"&&!(o instanceof Date)&&this.warnOnce(`set-object:${e}`,`[EliteGrid] The set filter on "${e}" keys off the column's display value, but the value is an object \u2014 the list falls back to the raw value stringified as JSON. Set \`filter.valueGetter\` on the column to control it.`),Wt(o)}:i=>Wt(t(i))}fieldFor(e){return this.context.store.read("columns")?.definitions?.find(t=>t.id===e)?.field}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),D(t))}getFilterModel(){return{...this.filterModel}}setFilterModel(e){this.context.eventBus.emit("filter:requested",{filterModel:e})}setColumnFilter(e,t){let i={columns:{...this.filterModel.columns,[e]:t}};this.setFilterModel(i)}clearColumnFilter(e){let{[e]:t,...i}=this.filterModel.columns;this.setFilterModel({columns:i})}clearAll(){this.setFilterModel({columns:{}})}getMatchCount(){return this.context.store.read("filtered").matchCount}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.compiledFilters=[],this.setColumnConfigs.clear(),this.warned.clear()}},Gr="search",Sd=class{constructor(){this.id=Gr,this.config={},this.search="",this.terms=[],this.columnConfigs=new Map,this.lastRuleWasPhrase=!1,this.textCache=new WeakMap,this.cleanups=[],this.invalidateCache=()=>{this.textCache=new WeakMap},this.handleFilterCompleted=e=>{this.applySearch(e?.filterModelChanged??!1)},this.handleSearchRequested=e=>{let t=e.search??"";t!==this.search&&(this.search=t,this.terms=this.compileTerms(t),this.applySearch(!0))}}configure(e){this.config=e,e.initialSearch&&(this.search=e.initialSearch,this.terms=this.compileTerms(this.search))}registerColumnConfig(e,t){this.columnConfigs.set(e,t),this.textCache=new WeakMap}clearColumnConfigs(){this.columnConfigs.clear(),this.textCache=new WeakMap}init(e){this.context=e,this.cleanups.push(e.eventBus.on("filter:completed",this.handleFilterCompleted)),this.cleanups.push(e.eventBus.on("search:requested",this.handleSearchRequested)),this.cleanups.push(e.eventBus.on("data:set",this.invalidateCache),e.eventBus.on("data:changed",this.invalidateCache)),this.applySearch(!1)}compileTerms(e){let t=e.trim();return t===""?[]:(this.config.caseSensitive?t:t.toLowerCase()).split(/\s+/)}applySearch(e){let{rows:t}=this.context.store.read("filtered"),i=this.terms.length>0&&!this.context.store.read("raw").serverPaged?this.matchRows(t):t;this.context.store.write("searched",{rows:i,matchCount:i.length,search:this.search}),this.context.eventBus.emit("search:completed",{search:this.search,matchCount:i.length,filterModelChanged:e})}matchRows(e){let t=this.config.matcher;if(t)return e.filter(n=>t(n,this.terms));if(this.terms.length<2){let n=this.terms[0];return this.lastRuleWasPhrase=!0,e.filter(r=>this.getRowText(r).includes(n))}let i=this.terms.join(" "),o=e.filter(n=>this.getRowText(n).includes(i));return o.length>0?(this.lastRuleWasPhrase=!0,o):(this.lastRuleWasPhrase=!1,e.filter(n=>this.matchesAllTerms(this.getRowText(n))))}applyTo(e){if(this.terms.length===0)return e;let t=this.config.matcher;if(t)return e.filter(i=>t(i,this.terms));if(this.lastRuleWasPhrase){let i=this.terms.join(" ");return e.filter(o=>this.getRowText(o).includes(i))}return e.filter(i=>this.matchesAllTerms(this.getRowText(i)))}matchesAllTerms(e){for(let t of this.terms)if(!e.includes(t))return!1;return!0}getRowText(e){let t=typeof e=="object"&&e!==null;if(t){let l=this.textCache.get(e);if(l!==void 0)return l}let i=this.context.getPlugin(pe),o=[];for(let l of this.getSearchableColumnIds()){let s=this.columnConfigs.get(l);if(s?.searchText){let a=i?.getRawValue(e,l);o.push(s.searchText(a,e));continue}o.push(i?i.getDisplayValue(e,l):"")}let n=o.join(`
`),r=this.config.caseSensitive?n:n.toLowerCase();return t&&this.textCache.set(e,r),r}getSearchableColumnIds(){let{definitions:e}=this.context.store.read("columns"),t=[];for(let i of e)this.columnConfigs.get(i.id)?.searchable!==!1&&(!i.visible&&!this.config.searchHiddenColumns||t.push(i.id));return t}setSearch(e){this.context.eventBus.emit("search:requested",{search:e??""})}getSearch(){return this.search}getMatchCount(){return this.context.store.read("searched").matchCount}refresh(){this.textCache=new WeakMap,this.applySearch(!1)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnConfigs.clear(),this.textCache=new WeakMap}},_r="sort",kd=5,mn=e=>e==="number"||e==="bigint",Ed=class{constructor(){this.id=_r,this.config={},this.sortModel=[],this.columnConfigs=new Map,this.cache=new Map,this.cacheKeys=[],this.filteredVersion=0,this.collator=new Intl.Collator(void 0,{numeric:!0}),this.warnedMixedColumns=new Set,this.comparators=new Map,this.cleanups=[],this.handleUpstreamCompleted=e=>{this.filteredVersion++,this.applySort(e?.filterModelChanged??!1)},this.handleSortRequested=e=>{this.sortModel=this.resolveModel(e.sortModel),this.applySort(!1)}}configure(e){this.config=e}init(e){this.context=e,this.cleanups.push(e.eventBus.on("search:completed",this.handleUpstreamCompleted)),this.cleanups.push(e.eventBus.on("sort:requested",this.handleSortRequested)),this.applySort()}registerColumnConfig(e,t){this.columnConfigs.set(e,t)}clearColumnConfigs(){this.sortModel=this.sortModel.map(e=>{let t=this.columnConfigs.get(e.columnId);if(!t)return e;let i={...e};return i.comparator===t.comparator&&delete i.comparator,i.nullsFirst===t.nullsFirst&&delete i.nullsFirst,i}),this.columnConfigs.clear()}keepColumns(e){this.sortModel=this.resolveModel(this.sortModel.filter(t=>e(t.columnId)))}resolveModel(e){return this.columnConfigs.size===0&&this.comparators.size===0?e:e.map(t=>{let i=this.columnConfigs.get(t.columnId),o=i?.comparator??this.comparators.get(t.columnId);return!i&&!o?t:{...t,...t.comparator===void 0&&o?{comparator:o}:{},...t.nullsFirst===void 0&&i?.nullsFirst!==void 0?{nullsFirst:i.nullsFirst}:{}}})}applySort(e=!1){let{rows:t}=this.context.store.read("searched");if(this.sortModel.length===0||this.context.store.read("raw").serverPaged){this.context.store.write("sorted",{rows:t,sortModel:this.sortModel}),this.context.eventBus.emit("sort:completed",{sortModel:this.sortModel,rowCount:t.length,filterModelChanged:e});return}let i=this.getCacheKey(),o=this.cache.get(i);if(o){this.context.store.write("sorted",{rows:o,sortModel:this.sortModel}),this.context.eventBus.emit("sort:completed",{sortModel:this.sortModel,rowCount:o.length,fromCache:!0,filterModelChanged:e});return}let n=Date.now(),r=this.performSort(t),l=Date.now()-n;if(this.cache.set(i,r),this.cacheKeys.push(i),this.cacheKeys.length>kd){let s=this.cacheKeys.shift();this.cache.delete(s)}this.context.store.write("sorted",{rows:r,sortModel:this.sortModel}),this.context.eventBus.emit("sort:completed",{sortModel:this.sortModel,rowCount:r.length,fromCache:!1,filterModelChanged:e,_ms:l})}performSort(e){if(e.length===0)return e;let t=this.config.nullsFirst??!1;if(this.sortModel.length===1){let c=this.sortModel[0],{columnId:p,direction:h}=c,f=c.nullsFirst??t,b=h!=="desc",g=this.makeColumnGetter(p);if(c.comparator){let k=b?1:-1,S=f?-1:1,{comparator:P}=c,R=e.slice();return R.sort((T,$)=>{let A=g(T),L=g($),O=A==null,_=L==null;if(O||_)return O&&_?0:O?S:-S;try{return P(A,L)*k}catch{return 0}}),R}let{type:m,mixed:v}=this.detectType(e,g);if(v&&this.warnMixedColumn(c.columnId,m),m==="number")return this.numericIndexSort(e,g,b,f);let y=e.slice(),d=b?1:-1,w=f?-1:1;if(m==="bigint"){let k=S=>S==null?NaN:it(S);return y.sort((S,P)=>{let R=k(g(S)),T=k(g(P)),$=Number.isNaN(R),A=Number.isNaN(T);return $||A?$&&A?0:$?w:-w:Fi(R,T)*d}),y}if(m==="string"){let{collator:k}=this;return y.sort((S,P)=>{let R=g(S),T=g(P),$=R==null,A=T==null;return $||A?$&&A?0:$?w:-w:k.compare(String(R),String(T))*d}),y}if(m==="boolean")return y.sort((k,S)=>{let P=g(k),R=g(S),T=P==null,$=R==null;return T||$?T&&$?0:T?w:-w:(P===R?0:P?1:-1)*d}),y;if(m==="date"){let{toTimestamp:k}=this;return y.sort((S,P)=>{let R=g(S),T=g(P),$=R==null?NaN:k(R),A=T==null?NaN:k(T),L=Number.isNaN($),O=Number.isNaN(A);return L||O?L&&O?0:L?w:-w:($-A)*d}),y}let{collator:E}=this;return y.sort((k,S)=>{let P=g(k),R=g(S),T=P==null,$=R==null;return T||$?T&&$?0:T?w:-w:E.compare(String(P),String(R))*d}),y}let i=this.sortModel.map(c=>this.makeColumnGetter(c.columnId)),o=this.sortModel.map((c,p)=>{let{type:h,mixed:f}=this.detectType(e,i[p]);return f&&this.warnMixedColumn(c.columnId,h),h}),n=this.sortModel.map(c=>c.direction==="desc"?-1:1),r=this.sortModel.map(c=>c.nullsFirst??t?-1:1),{collator:l}=this,{toTimestamp:s}=this,a=this.sortModel,u=e.slice();return u.sort((c,p)=>{for(let h=0;h<a.length;h++){let f=i[h](c),b=i[h](p),g=f==null,m=b==null;if(g||m){let w=r[h];if(!(g&&m))return g?w:-w;continue}let v=a[h];if(v.comparator){try{let w=v.comparator(f,b);if(w!==0)return w*n[h]}catch{}continue}let y=0,d=o[h];if(d==="number"||d==="bigint"){let w=it(f),E=it(b),k=Number.isNaN(w),S=Number.isNaN(E);k||S?y=k&&S?0:k?1:-1:y=Fi(w,E)}else if(d==="string")y=l.compare(String(f),String(b));else if(d==="boolean")y=f===b?0:f?1:-1;else if(d==="date"){let w=s(f),E=s(b),k=Number.isNaN(w),S=Number.isNaN(E);k||S?y=k&&S?0:k?1:-1:y=w-E}else y=l.compare(String(f),String(b));if(y!==0)return y*n[h]}return 0}),u}numericIndexSort(e,t,i,o){let n=e.length,r=new Float64Array(n),l=new Uint32Array(n);for(let c=0;c<n;c++){let p=t(e[c]);r[c]=p??NaN,l[c]=c}let s=o?-1:1,a=i?1:-1;l.sort((c,p)=>{let h=r[c],f=r[p],b=isNaN(h),g=isNaN(f);return b||g?b&&g?0:b?s:-s:(h-f)*a});let u=new Array(n);for(let c=0;c<n;c++)u[c]=e[l[c]];return u}detectType(e,t){let i="unknown",o=!1;for(let n=0;n<e.length;n++){let r=t(e[n]);if(r==null)continue;let l;if(r instanceof Date)l="date";else{let s=typeof r;if(s==="number"||s==="bigint")l=s;else if(s==="string")l="string";else if(s==="boolean")l="boolean";else continue}if(i==="unknown")i=l;else if(mn(i)&&mn(l))l==="bigint"&&(i=l);else if(i!==l){o=!0;break}}return{type:i,mixed:o}}warnMixedColumn(e,t){this.warnedMixedColumns.has(e)||(this.warnedMixedColumns.add(e),D(`[EliteGrid] Column "${e}" contains mixed value types. Sorting it as "${t}" (from the first value); off-type values are pushed to the end. Supply a custom comparator or clean the data for predictable ordering.`))}toTimestamp(e){return e instanceof Date?e.getTime():typeof e=="number"?e:typeof e=="string"?new Date(e).getTime():NaN}makeColumnGetter(e){let t=this.context.getPlugin(pe)?.getColumnConfig(e)?.getter;if(t)return o=>t(o);let i=this.context.store.read("columns").definitions.find(o=>o.id===e);return this.makeGetter(i?.field??e)}makeGetter(e){if(!e.includes("."))return i=>i[e];let t=e.split(".");return i=>{let o=i;for(let n of t){if(o==null)return;o=o[n]}return o}}getCacheKey(){let e="";for(let t of this.sortModel)e+=`${t.columnId}:${t.direction}:${t.nullsFirst??0}|`;return e+=this.filteredVersion,e}registerComparator(e,t){t?this.comparators.set(e,t):this.comparators.delete(e)}getSortModel(){return[...this.sortModel]}setSortModel(e){this.context.eventBus.emit("sort:requested",{sortModel:e})}addSort(e,t,i=!0){if((this.config.multiSort??!0)&&i){let o=this.sortModel.filter(n=>n.columnId!==e);this.setSortModel([...o,{columnId:e,direction:t}])}else this.setSortModel([{columnId:e,direction:t}])}removeSort(e){let t=this.sortModel.filter(i=>i.columnId!==e);this.setSortModel(t)}clearSort(){this.setSortModel([])}cycleSort(e,t=!1){let i=this.sortModel.find(n=>n.columnId===e),o=this.columnConfigs.get(e)?.defaultDirection??this.config.defaultDirection??"asc";i?i.direction===o?this.addSort(e,o==="asc"?"desc":"asc",t):this.removeSort(e):this.addSort(e,o,t)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.cache.clear(),this.cacheKeys=[]}},Vr="pipeline-bridge",Md=class{constructor(){this.id=Vr,this.unsubscribes=[]}init(e){let t=e.getPlugin(Hr)!==null,i=e.getPlugin(Gr)!==null,o=e.getPlugin(_r)!==null,n=e.getPlugin(eo)!==null,r=e.getPlugin(ei)!==null,l=()=>{let{rows:p}=e.store.read("raw");e.store.write("filtered",{rows:p,matchCount:p.length,filterModel:{columns:{}}}),e.eventBus.emit("filter:completed",{filterModel:{columns:{}},matchCount:p.length,filterModelChanged:!1})},s=p=>{let{rows:h}=e.store.read("filtered");e.store.write("searched",{rows:h,matchCount:h.length,search:""}),e.eventBus.emit("search:completed",{search:"",matchCount:h.length,filterModelChanged:p?.filterModelChanged??!1})},a=p=>{let{rows:h}=e.store.read("searched");e.store.write("sorted",{rows:h,sortModel:[]}),e.eventBus.emit("sort:completed",{sortModel:[],rowCount:h.length,fromCache:!1,filterModelChanged:p?.filterModelChanged??!1})},u=p=>{let{rows:h}=e.store.read("sorted");e.store.write("grouped",{rows:h,tree:[],model:[],expanded:new Set,groupCount:0,leafCount:h.length,grandTotal:null}),e.eventBus.emit("group:completed",{model:[],groupCount:0,leafCount:h.length,filterModelChanged:p?.filterModelChanged??!1})},c=()=>{let{rows:p}=e.store.read("grouped");e.store.write("paginated",{rows:p,currentPage:1,pageSize:p.length,totalPages:p.length===0?0:1,totalRows:p.length,startRow:p.length===0?0:1,endRow:p.length,hasNextPage:!1,hasPreviousPage:!1}),e.eventBus.emit("pagination:dataChanged")};t||this.unsubscribes.push(e.eventBus.on("data:set",l),e.eventBus.on("data:changed",l),e.eventBus.on("column:replaced",l)),i||this.unsubscribes.push(e.eventBus.on("filter:completed",s)),o||this.unsubscribes.push(e.eventBus.on("search:completed",a)),n||this.unsubscribes.push(e.eventBus.on("sort:completed",u)),r||this.unsubscribes.push(e.eventBus.on("group:completed",c)),t?i?o?n?r||c():u():a():s():l()}destroy(){this.unsubscribes.forEach(e=>e()),this.unsubscribes=[]}},Rd={id:"data-source",key:"dataSource",order:10,create(e){let t=new hd;t.configure({data:e.options.data,dataSource:e.options.dataSource,pageSize:e.options.pagination?.pageSize,rowId:e.options.rowId,serverPaged:xt(e.options)});let i=e.options.pagination;if(i?.enabled&&typeof i.pageSize=="number"&&i.pageSize>0){let o=i.pageSize,n=t.init.bind(t);t.init=r=>{r.store.write("paginated",{pageSize:o}),n(r)}}return t}},Dd={id:"row-model",key:"rowModel",order:20,create(e){let t=new ud;return t.configure({rowId:e.options.rowId}),t}},Pd={id:"column-model",key:"columnModel",order:30,create(e){let t=new Fl;return t.configure({columns:Zn(e.options.columns,e.options,e.columnIds,e.columnGroupPaths,e.columnGroupShows),groups:e.columnGroups,defaultWidth:150,defaultMinWidth:50,defaultResizable:!0,defaultSortable:e.options.sorting?.enabled??!0,defaultFilterable:e.options.filtering?.enabled??!0}),t}},Td={id:"viewport",key:"viewport",order:70,create(e){let t=new md;return t.configure({rowHeight:e.options.appearance?.rowHeight??40,headerHeight:e.options.appearance?.headerHeight??44,bufferSize:e.options.scroll?.bufferSize??10,columnBufferSize:e.options.scroll?.columnBufferSize??1,virtualizeColumns:e.options.scroll?.virtualizeColumns??!0,pinnedTopRows:e.options.pinnedRows?.top,pinnedBottomRows:e.options.pinnedRows?.bottom}),t}},Ad={id:Vr,order:65,create(){return new Md}},Wr={id:"focus",key:"focus",order:90,create(){return new wd}},Od={id:"announcement",key:"announcement",order:100,create(e){let t=e.options.accessibility;return new xd({announce:{focus:t?.announceFocus??!0,sort:t?.announceSort??!0,filter:t?.announceFilter??!0,page:t?.announcePage??!0,selection:t?.announceSelection??!0,edit:t?.announceEdit??!0,infiniteScroll:t?.announceRowsLoaded??!0}})}},Fd={id:"cell-value",key:"cellValue",order:35,create(){return new $l},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{if(!(o.value?.getter||o.value?.setter||o.display?.formatter||o.display?.exportFormatter||o.edit?.parser))return;let r=t.columnIds[n],l=s=>s==null?"":String(s);i.registerColumnConfig(r,{getter:o.value?.getter?Ce(`Column "${r}" value.getter`,s=>o.value.getter(s),()=>{}):void 0,setter:o.value?.setter?Ce(`Column "${r}" value.setter`,(s,a)=>o.value.setter(s,a),s=>s):void 0,formatter:o.display?.formatter?Ce(`Column "${r}" display.formatter`,(s,a)=>o.display.formatter(s,a),s=>l(s)):void 0,exportFormatter:o.display?.exportFormatter?Ce(`Column "${r}" display.exportFormatter`,(s,a)=>o.display.exportFormatter(s,a),s=>l(s)):void 0,parser:o.edit?.parser?Ce(`Column "${r}" edit.parser`,s=>o.edit.parser(s),s=>s):void 0})})}},$d=[Rd,Dd,Pd,Fd,Ad,Td,Wr,Od];function zd(e,t,i,o){let n=e.read("filtered"),r=e.read("sorted"),l=e.read("paginated"),s=e.read("viewport");if(o(),t===void 0||!r.rows.includes(t))return!1;let a=u=>u.map(c=>c===t?i:c);return e.write("filtered",{...n,rows:a(n.rows)}),e.write("sorted",{...r,rows:a(r.rows)}),e.write("paginated",{...l,rows:a(l.rows)}),e.write("viewport",{...s,visibleRows:a(s.visibleRows)}),!0}var vn=()=>({added:[],updated:[],removed:[],skipped:[],applied:!1});function Bd(e){let t=[],i=null,o=!1,n=()=>{if(i=null,t.length===0)return;let s=t.splice(0,t.length),a=e.applyBatch(s.map(u=>u.tx));s.forEach((u,c)=>u.resolve(a[c]??vn()))},r=null,l={get schedule(){return r},set schedule(s){r=s,s!==null&&(o=!1)},enqueue(s){if(o||l.schedule===null){let[a]=e.applyBatch([s]);return Promise.resolve(a??vn())}return new Promise(a=>{t.push({tx:s,resolve:a}),i===null&&(i=l.schedule(n,e.waitMs))})},flush(){i!==null&&(i(),i=null),n()},hasPending:()=>t.length>0,dispose(){l.flush(),o=!0,l.schedule=null}};return l}function qr(e){let t=e.length;for(let i of e)t+=qr(i.children);return t}function zi(e){if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(zi);if(e&&typeof e=="object"){let t={};for(let[i,o]of Object.entries(e))t[i]=zi(o);return t}return e}function Bi(e,t){if(e===t)return!0;if(e instanceof Date&&t instanceof Date)return e.getTime()===t.getTime();if(typeof e!="object"||typeof t!="object"||e===null||t===null)return Object.is(e,t);if(Array.isArray(e)!==Array.isArray(t))return!1;let i=Object.keys(e);return i.length!==Object.keys(t).length?!1:i.every(o=>Bi(e[o],t[o]))}function Ld(e){let t=e.columns??xi(e.data??[]),i=e.columns===void 0&&t.length===0,o=ko(t),n={...e,columns:o.columns.map(C=>C.def)},r=yn(t,o.groups.map(C=>C.id)),l=new sd,s=ts(n.locale,n.localeStrict);os({gridLabel:n.accessibility?.gridLabel,emptyTitle:n.appearance?.emptyState?.title,emptyDescription:n.appearance?.emptyState?.description,filteredEmptyTitle:n.appearance?.filteredEmptyState?.title,filteredEmptyDescription:n.appearance?.filteredEmptyState?.description,searchPlaceholder:n.filtering?.searchPlaceholder},n.locale);let a=fe(n.rowId),u=new Map,c=C=>{u.clear(),C.forEach((I,F)=>{let z=a(I);z!==void 0&&u.set(z,F)})},p=C=>{let I=u.get(C);if(I!==void 0)return l.store.read("raw").rows[I]},h=ad([...$d,...n.modules??[]]),f=xt(n)&&h.some(C=>C.key==="pagination")?h.filter(C=>C.key!=="group"):h;n.modules===void 0&&D(`[EliteGrid] createGrid() was called without a \`modules\` list, so only the built-in core is active \u2014 sorting, filtering, pagination, selection, editing and export are not registered. Upgrading from 0.1.x? Add:

  import { AllModules } from '@elitegrid/react'
  createGrid({ \u2026, modules: [AllModules] })

That restores 0.1.x behaviour exactly. Pass \`modules: []\` to silence this and keep the minimal grid.`);let b={kernel:l,options:n,...wn(o),locale:s,getRowId:C=>a(C),rowById:C=>p(C),rowIndexOf:C=>u.get(C)},g={},m=[];f.forEach(C=>{let I=C.create(b);C.key&&(g[C.key]=I),m.push({module:C,plugin:I}),l.register(I)}),l.init(),c(l.store.read("raw").rows),l.store.subscribe("raw",()=>{c(l.store.read("raw").rows)});let v=()=>m.forEach(({module:C,plugin:I})=>C.wireColumns?.(I,b));v(),m.forEach(({module:C,plugin:I})=>C.wire?.(I,b));let y=g,d=()=>{n.modules!==void 0&&Hd(n,y),Kl(n),Ss(n)};d(),ha(n,y),Nd(n);let w=0;l.eventBus.on("focus:moveRequested",C=>{C.editableOnly&&w++}),l.eventBus.on("focus:changed",C=>{if(w<=0)return;w--;let{cell:I}=C;I&&l.eventBus.emit("edit:startRequested",{cell:I})});let E=!1;l.eventBus.on("data:rowUpdated",C=>{let{rowId:I,columnId:F,newValue:z,restore:G}=C,{definitions:j}=l.store.read("columns");if(!j.find(he=>he.id===F)&&!G)return;let{rows:te}=l.store.read("raw"),ie=u.get(I);if(ie===void 0){let he=l.get(ge)?.getRowData(I);if(he!=null){let X=te.indexOf(he);X!==-1&&(ie=X)}}if(ie===void 0)return;let le=[...te],me=le[ie];le[ie]=G?G(me):y.cellValue.setValue(me,F,z),l.store.write("raw",{rows:le}),l.get(ge)?.adoptRowData(I,le[ie]),E=zd(l.store,me,le[ie],()=>l.eventBus.emit("data:changed",{}))}),l.eventBus.on("filter:completed",()=>{E=!1}),l.eventBus.on("sort:completed",()=>{E&&(E=!1,Promise.resolve().then(()=>l.eventBus.emit("data:changed",{})))});let k=y.edit;if(k){let C=!1,I=!1,F=G=>{let j=l.get(ge)?.getIdForData(G);return j!=null?String(j):a(G)},z=G=>{I||(I=G),!(C||!l.store.read("editing").isEditing)&&(C=!0,Promise.resolve().then(()=>{C=!1;let j=I;I=!1;let{isEditing:te,editingCell:ie}=l.store.read("editing");if(!te||!ie)return;let le=l.store.read("viewport").visibleColumnIds.includes(ie.columnId),me=(y.group?.getModel().length??0)>0,he=!j||(me?l.store.read("sorted").rows:l.store.read("paginated").rows).some(ye=>F(ye)===ie.rowId);if(le&&he)return;let X=ye=>{let bo=ye.cell;return bo?.rowId===ie.rowId&&bo?.columnId===ie.columnId},ke=[],oi=()=>ke.splice(0).forEach(ye=>ye());ke.push(l.eventBus.on("edit:committed",ye=>X(ye)&&oi()),l.eventBus.on("edit:cancelled",ye=>X(ye)&&oi()),l.eventBus.on("edit:validationFailed",ye=>{X(ye)&&(oi(),k.cancelEdit())})),k.commitEdit()}))};l.store.subscribe("paginated",()=>z(!0)),l.store.subscribe("viewport",()=>z(!1))}let S=[];l.eventBus.on("sort:completed",C=>{let I=(C.sortModel??[]).map(({columnId:F,direction:z})=>({columnId:F,direction:z}));Bi(I,S)||(S=I,n.events?.onSortChange?.(I))});let P={columns:{}};l.eventBus.on("filter:completed",C=>{let I=C.filterModel??{};Bi(I,P)||(P=zi(I),n.events?.onFilterChange?.(I))}),y.search&&l.eventBus.on("search:completed",C=>{let I=C;n.events?.onSearchChange?.(I.search??"",I.matchCount??0)}),l.eventBus.on("group:modelChanged",C=>{let I=C;n.events?.onGroupModelChange?.(I.model??[])}),l.eventBus.on("group:expandedChanged",C=>{let I=C;n.events?.onGroupExpand?.(I.path??null,I.expanded??!1)}),l.eventBus.on("edit:started",C=>{let I=C;n.events?.onEditStart?.(I.cell.rowId,I.cell.columnId)}),l.eventBus.on("edit:committed",C=>{let I=C,{rowId:F,columnId:z}=I.cell;I.source?n.events?.onEditCommit?.(F,z,I.newValue,I.source):n.events?.onEditCommit?.(F,z,I.newValue)}),l.eventBus.on("edit:historyChanged",C=>{n.events?.onEditHistoryChange?.(C)}),l.eventBus.on("edit:cancelled",C=>{let I=C;n.events?.onEditCancel?.(I.cell.rowId,I.cell.columnId)});let R=y.selection;R&&l.eventBus.on("selection:changed",()=>{let C=n.events?.onSelectionChange;if(!C)return;let I=new Set(R.getSelectedIds()),{rows:F}=l.store.read("raw"),z=F.filter(G=>{let j=a(G);return j!==void 0&&I.has(j)});C(z)}),l.eventBus.on("pagination:pageChanged",C=>{let I=C;n.events?.onPageChange?.(I.page,I.pageSize)}),l.eventBus.on("pagination:pageSizeChanged",C=>{let I=C,{currentPage:F}=l.store.read("paginated");n.events?.onPageChange?.(F,I.pageSize)}),l.eventBus.on("column:resized",C=>{let I=C;n.events?.onColumnResize?.(I.columnId,I.width)}),l.eventBus.on("column:reordered",C=>{let I=C;n.events?.onColumnReorder?.(I.columnIds)}),l.eventBus.on("column:visibilityChanged",C=>{let I=C;n.events?.onColumnVisibilityChange?.(I.columnId,I.visible)}),l.eventBus.on("column:groupCollapsed",C=>{let I=C;n.events?.onColumnGroupCollapse?.(I.groupId,I.collapsed)}),l.eventBus.on("viewport:scrollChanged",C=>{let I=C;n.events?.onScrollChange?.(I.scrollTop,I.scrollLeft)}),l.eventBus.on("clipboard:copied",C=>{n.events?.onCopy?.(C)}),l.eventBus.on("data:rowAdded",C=>{let I=C;I.appended||n.events?.onRowAdd?.(I.row)}),l.eventBus.on("data:rowDeleted",C=>{let I=C;n.events?.onRowDelete?.(I.rowId)}),l.eventBus.on("data:rowUpdated",C=>{let I=C;I.changes!==void 0&&n.events?.onRowUpdate?.(I.rowId,I.changes)}),l.eventBus.on("data:rowsAppended",C=>{let I=C;n.events?.onLoadMore?.({page:I.page,loadedCount:I.loadedCount,totalCount:I.totalCount})});let T=!1;l.eventBus.on("data:loadMoreError",C=>{let I=C;if(n.events?.onLoadMoreError===void 0){T||(T=!0,D(`[EliteGrid] Page ${I.page} failed to load and no \`events.onLoadMoreError\` is wired, so the grid shows nothing: the loaded rows stay, the loading row disappears and there is no error overlay by design. Wire onLoadMoreError and render a retry that calls api.loadMore() \u2014 it re-requests the same page. Cause: ${I.error.message}`));return}n.events.onLoadMoreError({error:I.error,page:I.page})}),l.eventBus.on("data:transactionApplied",C=>{n.events?.onTransaction?.(C)}),l.eventBus.on("data:rowOrderChanged",C=>{let I=n.events?.onRowOrderChanged;if(!I)return;let F=C,z=l.store.read("raw").rows,G=F.rowIds[0];if(G===void 0)return;let j=z[F.toIndex];j!==void 0&&I({rows:z,row:j,rowId:G,fromIndex:F.fromIndex,toIndex:F.toIndex,source:F.source})});let $=or(n),A=es($),L=new Map,O=new Map,_=()=>{L.clear(),O.clear(),n.columns.forEach((C,I)=>{let F=Xl(C,$);if(F===!1)return;let z=b.columnIds[I];if(z===void 0)return;let G=L.get(C.field);G===void 0?L.set(C.field,[{id:z,mode:F}]):G.push({id:z,mode:F});let j=C.field.indexOf(".");if(j<=0)return;let te=C.field.slice(0,j),ie=O.get(te),le={id:z,mode:F,field:C.field};ie===void 0?O.set(te,[le]):ie.push(le)})};_(),l.eventBus.on("data:rowUpdated",C=>{if(L.size===0)return;let I=C;if(I.changes!==void 0){Object.keys(I.changes).forEach(z=>{let G=O.get(z);G!==void 0&&G.forEach(({id:le,mode:me,field:he})=>{let X=ot(I.previous,he),ke=ot(I.changes,he);I.previous!==void 0&&Object.is(X,ke)||A.flash(I.rowId,le,me==="up-down"?si(X,ke,le):"neutral")});let j=L.get(z);if(j===void 0)return;let te=I.previous?.[z],ie=I.changes?.[z];I.previous!==void 0&&Object.is(te,ie)||j.forEach(({id:le,mode:me})=>{let he=me==="up-down"?si(te,ie,le):"neutral";A.flash(I.rowId,le,he)})});return}if(!$.onEdit||I.columnId===void 0)return;let F=[...L.values()].flat().find(z=>z.id===I.columnId);F!==void 0&&A.flash(I.rowId,F.id,F.mode==="up-down"?si(I.oldValue,I.newValue,F.id):"neutral")});let H=[],K=()=>{H.length=0,n.columns.forEach((C,I)=>{if(C.display?.wrap!==!0)return;let F=b.columnIds[I];F!==void 0&&H.push({id:F,hasRenderer:C.display?.cellRenderer!==void 0})})};K();let N=ta(ia(n.rowDetail,n.rowDetail?.renderer!==void 0)),q=n.appearance?.maxRowHeight,Q=n.appearance?.rowHeight??40;q!=null&&q>0&&q<Q&&D(`[EliteGrid] appearance.maxRowHeight (${q}px) is below appearance.rowHeight (${Q}px), so the cap wins and every row paints at ${q}px \u2014 shorter than the height you asked for. rowHeight is a FLOOR once auto-height is on and maxRowHeight is the ceiling above it; set the cap higher than the floor, or lower the floor.`);let Y=Zs({baseHeight:n.appearance?.rowHeight??40,maxHeight:n.appearance?.maxRowHeight,getRowHeight:n.appearance?.getRowHeight,wrapColumns(){let{definitions:C}=l.store.read("columns"),{containerWidth:I}=l.store.read("viewport"),F=nt(C,I),z=[];for(let{id:G,hasRenderer:j}of H){let te=F.get(G);te===void 0||te<=0||z.push({id:G,width:te,hasRenderer:j})}return z},getDisplayValue:(C,I)=>y.cellValue.getDisplayValue(C,I),rowIdOf:C=>ne(C)?C.id:a(C),rowExists:C=>{if(u.has(C))return!0;let{pinnedTopRows:I,pinnedBottomRows:F}=l.store.read("viewport"),z=j=>j.some(te=>(ne(te)?te.id:a(te))===C);if(z(I)||z(F))return!0;let G=l.store.read("grouped");return G.groupCount>0&&z(G.rows)},detail:{get version(){return N.version},get anyExpanded(){return N.anyExpanded},panelHeightFor:C=>N.panelHeightFor(C)}},()=>H.length>0);y.viewport.setRowHeightSource(Y.source);let ce=()=>y.focus.setColumnSpans(n.columns.some(C=>C.display?.spanTo)?(C,I)=>Xi({kernel:l,options:n},y.rowModel.getRowData(C),I):null);ce();{let C=()=>H.length>0||!!n.appearance?.getRowHeight,I=()=>{C()&&(Y.invalidateAll(),y.viewport.setRowHeightSource(Y.source))};l.eventBus.on("column:resized",I);let F=-1;l.eventBus.on("viewport:containerResized",z=>{let G=z?.width;typeof G!="number"||G===F||(F=G,I())}),l.eventBus.on("column:visibilityChanged",I),l.eventBus.on("data:rowUpdated",z=>{let G=z;typeof G?.rowId!="string"||!C()||Y.invalidateRows([G.rowId])}),l.eventBus.on("data:set",I)}if(N.enabled){let C=n.rowDetail?.defaultExpanded;if(C&&C.length>0){let F=new Set;for(let G of l.store.read("raw").rows){let j=a(G);j!==void 0&&F.add(j)}let z=C.filter(G=>F.has(G));z.length!==C.length&&D(`[EliteGrid] rowDetail.defaultExpanded named ${C.length-z.length} row id(s) that are not in the data: ${C.filter(G=>!F.has(G)).join(", ")}. They were dropped. Check the ids against \`rowId\` \u2014 defaultExpanded is row ids, not row indices.`),z.length>0&&(N.restore(z),y.viewport.setRowHeightSource(Y.source))}let I=()=>{l.store.write("viewport",{expandedRows:new Set(N.expandedIds())})};I(),l.eventBus.on("rowDetail:expandedChanged",I),l.eventBus.on("rowDetail:expandRequested",F=>{let z=F?.rowId;if(typeof z!="string")return;let G=!N.isExpanded(z);if(!N.setExpanded(z,G))return;y.viewport.setRowHeightSource(Y.source),l.eventBus.emit("rowDetail:expandedChanged",{rowId:z,expanded:G});let j=l.store.read("paginated").rows.findIndex(ie=>a(ie)===z),te=G?s.rowExpanded(j+1):s.rowCollapsed(j+1);l.eventBus.emit("a11y:announce",{message:te})}),l.eventBus.on("data:set",()=>{let F=l.store.read("raw").rows,z=new Set;for(let G of F){let j=a(G);j!==void 0&&z.add(j)}N.pruneTo(z)&&(y.viewport.setRowHeightSource(Y.source),I())}),l.eventBus.on("data:rowDeleted",F=>{let z=F?.rowId;typeof z!="string"||!N.isExpanded(z)||(N.setExpanded(z,!1),y.viewport.setRowHeightSource(Y.source),I())})}let oe=ca(ua(n.rowDrag),{state:()=>({sortActive:(y.sort?.getSortModel().length??0)>0,groupingActive:(y.group?.getModel().length??0)>0,streaming:n.dataSource!==void 0}),rawRows:()=>l.store.read("raw").rows,displayIds:()=>l.store.read("paginated").rows.filter(C=>!ne(C)).map(C=>a(C)??""),idOf:C=>a(C)??"",commit:(C,I)=>y.dataSource.moveRows(C,I),freezeSortedOrder:()=>{let C=l.store.read("sorted").rows,I=new Set(C),F=l.store.read("raw").rows.filter(z=>!I.has(z));y.dataSource.setRowOrder([...C,...F]),y.sort?.clearSort()},onMoved:C=>{l.eventBus.emit("data:rowOrderChanged",{rowIds:[C.rowId],fromIndex:C.fromIndex,toIndex:C.toIndex,source:C.source})},announce:C=>{l.eventBus.emit("a11y:announce",{message:C})}},{grabbed:(C,I)=>s.rowGrabbed(C,I),movedTo:(C,I)=>s.rowMovedTo(C,I),dropped:(C,I)=>s.rowDropped(C,I),cancelled:(C,I)=>s.rowDragCancelled(C,I)});y.export&&l.eventBus.on("export:completed",C=>{let{rowCount:I,format:F}=C;l.eventBus.emit("a11y:announce",{message:s.rowsExported(I,F)})}),y.group&&l.eventBus.on("group:expandedChanged",C=>{let{path:I,expanded:F}=C;if(I!==null)return;let z=qr(l.store.read("grouped").tree);l.eventBus.emit("a11y:announce",{message:F?s.groupsExpanded(z):s.groupsCollapsed(z)})});let st=C=>{let I=ko(C),F=wn(I),z=Qn(n.columns),G=new Map(I.columns.map((X,ke)=>[F.columnIds[ke],X.def])),j=X=>G.has(X),{editingCell:te}=l.store.read("editing");te&&!j(te.columnId)&&y.edit?.commitRemovedColumn();let{focusedCell:ie}=l.store.read("focus"),le=l.store.read("viewport").visibleColumnIds.indexOf(ie?.columnId??"");t=C,i=!1,n.columns=I.columns.map(X=>X.def),Object.assign(b,F),r.clear(),yn(C,I.groups.map(X=>X.id)).forEach((X,ke)=>r.set(ke,X)),_(),K(),ce(),v();let me=!1;y.columnModel.replaceColumns(Zn(n.columns,n,F.columnIds,F.columnGroupPaths,F.columnGroupShows),F.columnGroups,()=>{me=y.group?.keepColumns(j)??!1}),y.sort?.keepColumns(j);let he=y.filter?.keepColumns(X=>j(X)&&Vt(z.get(X))===Vt(G.get(X)))??!1;y.edit?.keepHistory(X=>j(X)&&z.get(X)?.field===G.get(X)?.field),Y.invalidateAll(),l.eventBus.emit("column:replaced",{filterModelChanged:he}),y.focus.keepFocus(le),me&&l.eventBus.emit("group:modelChanged",{model:y.group.getModel()}),d()};if(l.eventBus.on("column:replaceRequested",C=>{let{columns:I}=C,F=typeof I=="function"?I(t):I;if(Array.isArray(F))return st(F);D("[EliteGrid] setColumns() needs an array of columns, or a function that returns one \u2014 ignored.")}),i){let C=()=>{let{rows:I}=l.store.read("raw");i&&I.length>0&&st(xi(I))};l.eventBus.on("data:set",C),l.eventBus.on("data:changed",C)}return{kernel:l,plugins:y,flash:A,rowHeight:Y,rowDetail:N,rowDrag:oe,options:n,columnGroups:r,autoSize:ms(),locale:s,transactions:Bd({applyBatch:C=>y.dataSource.applyTransactionBatch(C),waitMs:n.transactions?.waitMs??50}),ready:Ks(()=>n.events?.onReady)}}function Nd(e){let t=[];e.filtering?.showIconOnHover!==void 0&&t.push("filtering.showIconOnHover"),e.columnMenu?.showOnHover!==void 0&&t.push("columnMenu.showOnHover"),t.length!==0&&D(`[EliteGrid] \`${t.join("` and `")}\` ${t.length>1?"are":"is"} deprecated and ignored. The header's controls always reveal on hover, on keyboard focus and on coarse pointers \u2014 the behaviour the flag used to opt into \u2014 so that the column label gets the full cell width. Remove ${t.length>1?"them":"it"}.`)}function Hd(e,t){let i=(o,n)=>D(`[EliteGrid] \`${o}\` is configured but ${n} is not in the \`modules\` list, so it has no effect. Add ${n} to enable it.`);e.pagination?.enabled&&!t.pagination&&i("pagination.enabled","PaginationModule"),e.selection?.mode&&e.selection.mode!=="none"&&!t.selection&&i("selection.mode","SelectionModule"),t.search||(e.filtering?.searchBar?i("filtering.searchBar","SearchModule"):e.filtering?.search&&i("filtering.search","SearchModule")),t.filter||(e.filtering?.externalFilter&&i("filtering.externalFilter","FilterModule"),e.filtering?.floatingFilters?i("filtering.floatingFilters","FilterModule"):e.columns.some(o=>o.filter?.floating)?i("column.filter.floating","FilterModule"):e.columns.some(o=>o.filter)&&i("column.filter","FilterModule")),e.editing?.enabled&&!t.edit&&i("editing.enabled","EditModule"),!t.edit&&e.columns.some(o=>o.edit?.enabled)&&i("column.edit.enabled","EditModule"),e.grouping?.model?.length&&!t.group&&!xt(e)&&i("grouping.model","GroupModule"),e.export&&!t.export&&i("export","ExportModule"),e.infiniteScroll&&!t.infiniteScroll&&i("infiniteScroll","InfiniteScrollModule"),t.infiniteScroll&&e.dataSource===void 0&&D("[EliteGrid] InfiniteScrollModule is registered but no `dataSource` was passed, so there is nothing to fetch further pages from. Infinite scroll needs `dataSource: { getRows }`; a static `data` array is already fully loaded.")}function wn(e){return{columnIds:rt(e.columns.map(t=>t.def)),columnGroups:e.groups,columnGroupPaths:e.columns.map(t=>t.groupPath),columnGroupShows:e.columns.map(t=>t.groupShow)}}function yn(e,t){let i=new Map;if(t.length===0)return i;let o=0,n=r=>{for(let l of r){if(!yi(l))continue;let s=t[o++];s!==void 0&&i.set(s,l),n(l.children)}};return n(e),i}function Ct(e){let{plugins:t,kernel:i,options:o}=e,n=fe(o.rowId),r=d=>i.store.read(d).rows,l=d=>n(d)??"",s=d=>{let w=t.rowModel.getIdForData(d);return w!=null?String(w):n(d)},a=(d,w)=>t.rowModel.hasRow(d)?!0:(D(`[EliteGrid] ${w}(): no row with id "${d}" \u2014 ignored.`),!1),u=()=>Qn(o.columns),c=d=>i.store.read("columns").definitions.find(w=>w.id===d),p=(d,w)=>c(d)?!0:(D(`[EliteGrid] ${w}(): no column with id "${d}" \u2014 ignored.`),!1),h=d=>{let w={};if(d&&typeof d=="object"){let k=d;"columns"in k&&!c("columns")?w=k.columns??{}:Object.keys(k).length>0&&(D("[EliteGrid] setFilterModel(): expected { columns: { [columnId]: filter } } \u2014 treating the argument as the per-column map."),w=k)}let E={};for(let[k,S]of Object.entries(w))p(k,"setFilterModel")&&S&&(E[k]=S);return{columns:E}},f=(d,w)=>{if(w==="GroupModule"&&i.store.read("raw").serverPaged){D(`[EliteGrid] api.${d}() did nothing: grouping is off with \`pagination.server\`, because the grid holds one page.`);return}D(`[EliteGrid] api.${d}() did nothing: ${w} is not registered. Add it to the \`modules\` list passed to createGrid().`)},b=d=>{o.editing?.undo===!1&&D(`[EliteGrid] api.${d}() did nothing: \`editing.undo\` is false, so the grid keeps no edit history.`)},g=d=>{D(`[EliteGrid] api.${d}() did nothing: no rowDetail.renderer is configured, so there is no panel to open. Pass \`rowDetail: { renderer }\` to createGrid().`)},m=d=>{let w=e.rowDetail.config.isExpandable;if(!w)return!0;let E=r("raw").find(k=>l(k)===d);return E===void 0||w(E)},v=(d,w)=>{D(`[EliteGrid] api.${d}('${w}') did nothing: rowDetail.isExpandable returned false for that row, so it has no chevron and cannot be opened. Opening it anyway would leave a panel the user cannot close.`)},y=(d,w)=>{t.viewport.setRowHeightSource(e.rowHeight.source),i.eventBus.emit("rowDetail:expandedChanged",{rowId:d,expanded:w})};return{setData:d=>{if(!Array.isArray(d)){D(`[EliteGrid] setData(): expected an array of rows, got ${d} \u2014 ignored.`);return}t.dataSource.setData(d)},getData:()=>r("raw"),getDisplayedRows:()=>r("paginated"),refreshData:async()=>{await t.dataSource.load();let{error:d}=i.store.read("raw");if(d)throw d},loadMore:async()=>{if(!t.infiniteScroll){f("loadMore","InfiniteScrollModule");return}await t.infiniteScroll.loadMore()},hasMoreRows:()=>t.infiniteScroll?.hasMoreRows()??!1,getLoadedRowCount:()=>t.dataSource.getLoadedRowCount(),getTotalRowCount:()=>i.store.read("raw").totalCount,getPinnedRows:d=>t.viewport.getPinnedRows(d),setPinnedRows:(d,w)=>t.viewport.setPinnedRows(d,w),addRow:(d,w)=>{if(d==null||typeof d!="object"){D(`[EliteGrid] addRow(): expected a row object, got ${d} \u2014 ignored.`);return}t.dataSource.addRow(d,w)},updateRow:(d,w)=>{if(d!==""&&!a(d,"updateRow"))return;let E=d!==""?t.rowModel.getRowData(d):null;if(E&&w&&typeof w=="object"){let k=n(E),S=n({...E,...w});if(k!==void 0&&S!==k){D(`[EliteGrid] updateRow(): changes would change the row id from "${k}" to "${S}" \u2014 ignored. Row ids are fixed; use deleteRow() then addRow().`);return}}t.dataSource.updateRow(d,w)},deleteRow:d=>{d!==""&&!a(d,"deleteRow")||t.dataSource.deleteRow(d)},deleteRows:d=>{t.dataSource.applyTransaction({remove:d})},applyTransaction:d=>(e.transactions.hasPending()&&e.transactions.flush(),t.dataSource.applyTransaction(d)),applyTransactionAsync:d=>e.transactions.enqueue(d),flushTransactions:()=>e.transactions.flush(),setColumnVisible:(d,w)=>t.columnModel.setVisible(d,w),setColumnWidth:(d,w)=>{if(!Number.isFinite(w)){D(`[EliteGrid] setColumnWidth(): width must be a finite number, got ${w} \u2014 ignored.`);return}t.columnModel.setWidth(d,w)},setColumnPinned:(d,w)=>t.columnModel.setPinned(d,w),moveRow:(d,w)=>{e.rowDrag.move([d],w)},moveRows:(d,w)=>{e.rowDrag.move(d,w)},getRowOrder:()=>r("raw").map(d=>l(d)),setColumns:d=>i.eventBus.emit("column:replaceRequested",{columns:d}),moveColumn:(d,w)=>t.columnModel.moveColumn(d,w),getAllColumns:()=>o.columns,getVisibleColumns:()=>{let d=u();return t.columnModel.getVisibleColumns().map(w=>d.get(w.id)).filter(w=>w!==void 0)},getColumnState:()=>t.columnModel.getColumnState(),applyColumnState:d=>{let w=()=>{let{definitions:R,order:T}=i.store.read("columns");return{order:[...T],byId:new Map(R.map($=>[$.id,{width:$.width,visible:$.visible,pinned:$.pinned}]))}},E=w(),k=d.flatMap(R=>{let T=c(R.columnId);if(!T)return D(`[EliteGrid] applyColumnState(): no column with id "${R.columnId}" \u2014 skipped.`),[];let{flex:$,width:A,...L}=R,O=$!=null&&T.width==null,_=typeof A=="number"&&Number.isFinite(A),H={...L};return A===null?(H.width=null,$!=null&&(H.flex=$)):!O&&_&&(H.width=Math.min(T.maxWidth??1/0,Math.max(T.minWidth??0,A))),[H]});t.columnModel.applyColumnState(k);let S=w(),P=()=>nt(i.store.read("columns").definitions,i.store.read("viewport").containerWidth);for(let[R,T]of S.byId){let $=E.byId.get(R);$&&($.visible!==T.visible&&i.eventBus.emit("column:visibilityChanged",{columnId:R,visible:T.visible}),$.pinned!==T.pinned&&i.eventBus.emit("column:pinnedChanged",{columnId:R,pinned:T.pinned}),$.width!==T.width&&i.eventBus.emit("column:resized",{columnId:R,width:T.width??P().get(R)}))}S.order.join("\0")!==E.order.join("\0")&&i.eventBus.emit("column:reordered",{columnIds:S.order})},setColumnGroupCollapsed:(d,w)=>t.columnModel.setGroupCollapsed(d,w),getColumnGroups:()=>t.columnModel.getColumnGroups(),autoSizeColumns:d=>wr(e,d),sizeColumnsToFit:()=>Us(e),getRowHeight:d=>e.rowHeight.heightForId(d),setRowHeight:(d,w)=>{e.rowHeight.setOverride(d,w),t.viewport.setRowHeightSource(e.rowHeight.source)},resetRowHeights:()=>{e.rowHeight.invalidateAll(),t.viewport.setRowHeightSource(e.rowHeight.source)},expandRow:d=>{if(!e.rowDetail.enabled)return g("expandRow");if(!m(d))return v("expandRow",d);e.rowDetail.setExpanded(d,!0)&&y(d,!0)},collapseRow:d=>{e.rowDetail.setExpanded(d,!1)&&y(d,!1)},toggleRowExpanded:d=>{if(!e.rowDetail.enabled)return g("toggleRowExpanded");let w=!e.rowDetail.isExpanded(d);if(w&&!m(d))return v("toggleRowExpanded",d);e.rowDetail.setExpanded(d,w)&&y(d,w)},isRowExpanded:d=>e.rowDetail.isExpanded(d),getExpandedRows:()=>e.rowDetail.expandedIds(),expandAllRows:()=>{if(!e.rowDetail.enabled)return g("expandAllRows");let d=i.store.read("paginated").rows;e.rowDetail.expandAll(d,w=>n(w))&&y(null,!0)},collapseAllRows:()=>{e.rowDetail.collapseAll()&&y(null,!1)},setSortModel:d=>{if(!t.sort)return f("setSortModel","SortModule");if(!Array.isArray(d)){D(`[EliteGrid] setSortModel(): expected an array, got ${d} \u2014 clearing the sort.`),t.sort.setSortModel([]);return}t.sort.setSortModel(d.filter(w=>p(w?.columnId,"setSortModel")))},getSortModel:()=>t.sort?.getSortModel()??[],clearSort:()=>t.sort?.clearSort(),setFilterModel:d=>{if(!t.filter)return f("setFilterModel","FilterModule");t.filter.setFilterModel(h(d))},getFilterModel:()=>t.filter?.getFilterModel()??{},setColumnFilter:(d,w)=>{if(!t.filter)return f("setColumnFilter","FilterModule");if(p(d,"setColumnFilter")){if(w==null){D(`[EliteGrid] setColumnFilter("${d}", null) is not a way to remove a filter \u2014 use clearColumnFilter("${d}"). Clearing it for you.`),t.filter.clearColumnFilter(d);return}t.filter.setColumnFilter(d,w)}},clearColumnFilter:d=>t.filter?.clearColumnFilter(d),getColumnValues:d=>t.filter?Qi(e,d):(f("getColumnValues","FilterModule"),Promise.resolve([])),clearFilters:()=>t.filter?.clearAll(),setExternalFilter:d=>{if(!t.filter)return f("setExternalFilter","FilterModule");t.filter.setExternalFilter(d)},setSearch:d=>{if(!t.search)return f("setSearch","SearchModule");t.search.setSearch(d)},getSearch:()=>t.search?.getSearch()??"",setGroupModel:d=>{if(!t.group)return f("setGroupModel","GroupModule");t.group.setModel(d)},getGroupModel:()=>t.group?.getModel()??[],setGroupExpanded:(d,w)=>{if(!t.group)return f("setGroupExpanded","GroupModule");t.group.setExpanded(d,w)},expandAllGroups:()=>{if(!t.group)return f("expandAllGroups","GroupModule");t.group.expandAll()},collapseAllGroups:()=>{if(!t.group)return f("collapseAllGroups","GroupModule");t.group.collapseAll()},selectRow:d=>{if(!t.selection)return f("selectRow","SelectionModule");a(d,"selectRow")&&t.selection.selectRow(d)},deselectRow:d=>t.selection?.deselectRow(d),toggleRow:d=>{if(!t.selection)return f("toggleRow","SelectionModule");a(d,"toggleRow")&&t.selection.toggleRow(d)},selectAll:()=>{if(!t.selection)return f("selectAll","SelectionModule");t.selection.selectAll()},deselectAll:()=>t.selection?.deselectAll(),isRowSelected:d=>t.rowModel.hasRow(d)&&(t.selection?.isSelected(d)??!1),getSelectedRows:()=>{if(!t.selection)return[];let d=new Set(t.selection.getSelectedIds()),w=S=>d.has(s(S)??""),E=r("sorted").filter(w);if(E.length>=d.size)return E;let k=new Set(E);return E.concat(r("raw").filter(S=>!k.has(S)&&w(S)))},getSelectedIds:()=>new Set(t.selection?.getSelectedIds()??[]),startEditing:(d,w)=>{let E=t.edit;if(!E)return f("startEditing","EditModule");let k=r("paginated"),S=k.findIndex(A=>s(A)===d),{definitions:P}=i.store.read("columns"),R=P.findIndex(A=>A.id===w);if(R===-1){D(`[EliteGrid] startEditing(): no column with id "${w}" \u2014 ignored.`);return}if(S===-1){D(`[EliteGrid] startEditing(): row "${d}" is not on the current page (or does not exist) \u2014 ignored. Use scrollToRow() to bring it into view first.`);return}if(o.editing?.enabled===!1){D("[EliteGrid] startEditing(): editing.enabled is false for this grid \u2014 ignored.");return}let T=u().get(w)?.edit?.enabled;if(typeof T=="function"&&!T(k[S])){D(`[EliteGrid] startEditing(): edit.enabled(row) returned false for row "${d}" in column "${w}" \u2014 ignored.`);return}let $={rowId:d,columnId:w,rowIndex:S,columnIndex:R};i.eventBus.emit("focus:setRequested",{cell:$}),E.startEdit($)},stopEditing:(d=!0)=>{t.edit&&(d?t.edit.commitEdit():t.edit.cancelEdit())},isEditing:()=>t.edit?.isEditing()??!1,getEditingCell:()=>t.edit?.getEditingCell()??null,undo:()=>t.edit?(b("undo"),Mi(e,"undo")!==null):f("undo","EditModule")??!1,redo:()=>t.edit?(b("redo"),Mi(e,"redo")!==null):f("redo","EditModule")??!1,canUndo:()=>t.edit?.canUndo()??!1,canRedo:()=>t.edit?.canRedo()??!1,setPage:d=>{if(!t.pagination)return f("setPage","PaginationModule");if(!Number.isFinite(d)){D(`[EliteGrid] setPage(): page must be a finite number, got ${d} \u2014 ignored.`);return}t.pagination.setPage(Math.trunc(d))},setPageSize:d=>{if(!t.pagination)return f("setPageSize","PaginationModule");if(!Number.isFinite(d)){D(`[EliteGrid] setPageSize(): size must be a finite number, got ${d} \u2014 ignored.`);return}t.pagination.setPageSize(Math.floor(d))},nextPage:()=>t.pagination?.nextPage(),previousPage:()=>t.pagination?.previousPage(),firstPage:()=>t.pagination?.firstPage(),lastPage:()=>t.pagination?.lastPage(),getPaginationState:()=>{if(!t.pagination){let w=r("sorted").length;return{currentPage:1,pageSize:w,totalRows:w,totalPages:1,startRow:w===0?0:1,endRow:w,hasNextPage:!1,hasPreviousPage:!1}}let d=t.pagination.getPaginationState();return{currentPage:d.currentPage,pageSize:d.pageSize,totalRows:d.totalRows,totalPages:d.totalPages,startRow:d.startRow,endRow:d.endRow,hasNextPage:d.hasNextPage,hasPreviousPage:d.hasPreviousPage}},scrollToRow:d=>{let w=r("paginated").findIndex(E=>l(E)===d);if(w===-1&&t.pagination){let E=r("sorted").findIndex(S=>l(S)===d);if(E===-1)return;let k=i.store.read("paginated").pageSize??0;if(k>0){let S=Math.floor(E/k)+1;t.pagination.setPage(S),w=r("paginated").findIndex(P=>l(P)===d)}}w!==-1&&t.viewport.scrollToRow(w)},scrollToColumn:(d,w)=>t.viewport.scrollToColumn(d,w),scrollToCell:(d,w)=>{let E=r("paginated").findIndex(k=>l(k)===d);if(E===-1&&t.pagination){let k=r("sorted").findIndex(S=>l(S)===d);if(k!==-1){let S=i.store.read("paginated").pageSize??0;S>0&&(t.pagination.setPage(Math.floor(k/S)+1),E=r("paginated").findIndex(P=>l(P)===d))}}E!==-1&&t.viewport.scrollToRow(E),t.viewport.scrollToColumn(w)},flashCells:d=>{let w=rt(o.columns);d.forEach(({rowId:E,columnId:k})=>{(k===void 0?w:[k]).forEach(S=>{e.flash.flash(E,S,"neutral")})})},exportCSV:d=>{if(!t.export)return f("exportCSV","ExportModule");let w=d?.columns?.filter(E=>p(E,"exportCSV"));if(d?.columns&&d.columns.length>0&&w.length===0){D("[EliteGrid] exportCSV(): none of the requested columns exist \u2014 nothing exported.");return}t.export.export({filename:d?.filename??o.export?.filename??"export",scope:d?.scope??o.export?.scope??"filtered",columns:w,includeHeader:d?.includeHeader,delimiter:d?.delimiter})},copyToClipboard:d=>Fr(e,d),showContextMenu:d=>{let w=e.contextMenu;if(!w){D("[EliteGrid] api.showContextMenu() did nothing: no grid body has registered a menu. Either the grid is not mounted yet, or MenuModule is not in the `modules` list passed to createGrid() \u2014 it is what carries the menu component.");return}w.open(d.x,d.y)},print:(d={})=>{let w=e.print;if(!w){D("[EliteGrid] api.print() did nothing: either the grid is not mounted, or PrintModule is not in the `modules` list passed to createGrid().");return}let E=d.columns?.filter(k=>p(k,"print"));if(d.columns?.length&&!E.length){D("[EliteGrid] print(): none of the requested columns exist \u2014 nothing printed.");return}w.print({...d,columns:E?.length?E:void 0})},getState:()=>Mr(e),setState:(d,w)=>Ti(e,d,w),destroy:()=>i.destroy()}}var Gd=["column:resized","column:reordered","column:visibilityChanged","column:pinnedChanged","column:groupCollapsed","column:replaced"],_d=150;function qc(...e){let t=new Set(e),i=[],o=new Map,n=0,r=null,l=0,s=!1,a=(h,f)=>h.plugins.columnModel.getColumnState().filter(b=>f(b.columnId)).map((b,g)=>({...b,index:g})),u=h=>{if(!s){s=!0;try{for(let f of t){if(f===h)continue;f.plugins.columnModel.applyColumnGroupState(h.plugins.columnModel.getColumnGroupState());let b=m=>h.plugins.columnModel.hasColumn(m)&&f.plugins.columnModel.hasColumn(m),g=a(h,b);JSON.stringify(g)!==JSON.stringify(a(f,b))&&Ct(f).applyColumnState(g)}}finally{s=!1}}},c=(h,f)=>{if(o.get(h)===f)return;o.set(h,f);let b=Date.now();if(!(r!==null&&r!==h&&b-l<_d)){r=h,l=b,n=f;for(let g of t)g!==h&&g.plugins.viewport.scrollTo({left:n})}};for(let h of t){let{eventBus:f}=h.kernel;for(let b of Gd)i.push(f.on(b,()=>u(h)));i.push(f.on("viewport:scrollChanged",b=>c(h,b.scrollLeft)),f.on("viewport:containerResized",()=>{n>0&&h.plugins.viewport.scrollTo({left:n})}),f.on("lifecycle:destroyed",()=>{t.delete(h)}))}let p=e[0];if(p){if(n=p.kernel.store.read("viewport").scrollLeft,u(p),n>0)for(let h of t)h!==p&&h.plugins.viewport.scrollTo({left:n});e.some(h=>Di(h)!==Di(p))&&D("[EliteGrid] alignGrids(): the grids do not have the same checkbox and row number columns, so their other columns start at different places. Give them the same `selection` and `rowNumbers`.")}return()=>{i.splice(0).forEach(h=>h()),t.clear()}}var Vd={id:"sort",key:"sort",order:50,create(e){let t=new Ed;return t.configure({multiSort:e.options.sorting?.multiSort??!0,multiSortKey:e.options.sorting?.multiSortKey??"shift",defaultDirection:e.options.sorting?.defaultDirection??"asc",nullsFirst:e.options.sorting?.nullsFirst??!1}),t},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{let{comparator:r,defaultDirection:l,nullsFirst:s}=o.sort??{};!r&&!l&&s===void 0||i.registerColumnConfig(t.columnIds[n],{comparator:r,defaultDirection:l,nullsFirst:s})})}},Wd={id:"filter",key:"filter",order:40,create(e){let t=new Id;return t.configure({caseSensitive:e.options.filtering?.caseSensitive??!1,debounceMs:e.options.filtering?.debounceMs??300,externalFilter:e.options.filtering?.externalFilter}),t},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{let r=o.filter?.valueGetter,l=o.filter?.customFilter,s=o.filter?.matches,a=!!o.display?.cellRenderer;o.filter?.type!=="set"&&!r&&!l&&!s||i.registerColumnConfig(t.columnIds[n],{valueGetter:r?Ce(`Column "${t.columnIds[n]}" filter.valueGetter`,u=>o.filter.valueGetter(u),()=>""):void 0,customFilter:l?Ce(`Column "${t.columnIds[n]}" filter.customFilter`,(u,c)=>l(u,c),()=>!1):void 0,matches:s?Ce(`Column "${t.columnIds[n]}" filter.matches`,(u,c,p)=>s.call(o.filter,u,c,p),()=>!0):void 0,hasCellRenderer:a})})}},qd={id:"search",key:"search",order:45,create(e){let t=new Sd;return t.configure({caseSensitive:e.options.filtering?.caseSensitive??!1,searchHiddenColumns:e.options.filtering?.searchHiddenColumns??!1,matcher:e.options.filtering?.searchMatcher,initialSearch:e.options.filtering?.search}),t},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{let r=o.filter?.searchable,l=o.filter?.searchText;o.display?.cellRenderer&&!o.display?.formatter&&!l&&r!==!1&&D(`[EliteGrid] Column "${t.columnIds[n]}" has a cellRenderer but no display.formatter or filter.searchText, so search matches its underlying value rather than what the renderer shows. Add filter.searchText to search the rendered label, or filter.searchable: false to exclude the column.`),!(r===void 0&&!l)&&i.registerColumnConfig(t.columnIds[n],{searchable:r,searchText:l?(s,a)=>o.filter.searchText(s,a):void 0})})},wire(e){let t=e;t.getSearch()!==""&&t.refresh()}};function jd(e,t,i){if(!e)return;let o=e.map(r=>{if(typeof r=="string")return r;let l=t.indexOf(r);return l>=0?i[l]:r.id??r.field}),n=o.filter(r=>!i.includes(r));return n.length>0&&D(`[EliteGrid] \`grouping.model\` names ${n.map(r=>`"${r}"`).join(", ")}, which matches no column id. Known ids: ${i.join(", ")}.`),o}var Ud={id:"group",key:"group",order:55,create(e){let t=new Ya;return t.configure({model:jd(e.options.grouping?.model,e.options.columns,e.columnIds),expandedByDefault:e.options.grouping?.expandedByDefault??!1,keepGroupedColumns:e.options.grouping?.keepGroupedColumns??!1,displayType:e.options.grouping?.displayType??"singleColumn",groupColumn:{header:e.options.grouping?.groupColumn?.header??e.locale.groupColumnHeader,width:e.options.grouping?.groupColumn?.width,minWidth:e.options.grouping?.groupColumn?.minWidth},grandTotal:e.options.grouping?.grandTotal??!1,exportGroups:e.options.grouping?.exportGroups??!1,grandTotalLabel:e.locale.grandTotal}),t},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{(o.group?.valueGetter||o.group?.comparator||o.value?.aggregate!==void 0||o.display?.cellRenderer)&&i.registerColumnConfig(t.columnIds[n],{valueGetter:o.group?.valueGetter?r=>o.group.valueGetter(r):void 0,comparator:o.group?.comparator?(r,l)=>o.group.comparator(r,l):void 0,aggregate:o.value?.aggregate===void 0?void 0:typeof o.value.aggregate=="function"?(r,l)=>o.value.aggregate(r,l):o.value.aggregate,hasCellRenderer:o.display?.cellRenderer!==void 0})})},wire(e){e.refresh()}},Kd={id:"pagination",key:"pagination",order:60,create(e){let t=new dd;return t.configure({enabled:e.options.pagination?.enabled??!1,pageSize:e.options.pagination?.pageSize??25,pageSizeOptions:e.options.pagination?.pageSizeOptions??[10,25,50,100]}),t}},jr="selection",Xd=class{constructor(){this.id=jr,this.config={},this.mode="none",this.selectedIds=new Set,this._selectAllActive=!1,this._deselectedAfterSelectAll=new Set,this.anchorId=null,this.cleanups=[],this.handleRowClick=e=>{if(this.mode==="none")return;let{rowId:t,shiftKey:i,ctrlKey:o,metaKey:n}=e,r=o||n;if(this.mode==="single"){this.applySingleClick(t);return}i&&this.anchorId!==null?this.applyShiftClick(t):r?this.applyCtrlClick(t):(this.selectedIds.clear(),this.selectedIds.add(t),this.anchorId=t,this.commit())},this.handleCheckboxRow=e=>{if(this.mode==="none")return;let{rowId:t,checked:i}=e;if(this.mode==="single"){this.selectedIds.clear(),i?(this.selectedIds.add(t),this.anchorId=t):this.anchorId=null,this.commit();return}i?(this._selectAllActive?this._deselectedAfterSelectAll.delete(t):this.selectedIds.add(t),this.anchorId=t):(this._selectAllActive?this._deselectedAfterSelectAll.add(t):this.selectedIds.delete(t),this.anchorId===t&&(this.anchorId=null)),this.commit()},this.handleSelectAllToggled=e=>{if(this.mode!=="multiple")return;let t=this.selectAllScope(),i=this.context.store.read("paginated").rows,o=this.context.store.read("sorted").rows,n=t==="all"||i.length===0?o:i;if(e.checked)if(t==="all"||i.length===0){let r=this.context.store.read("raw").rows.length;o.length<r?(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),o.forEach(l=>{let s=this.extractRowId(l);s&&this.selectedIds.add(s)})):(this._selectAllActive=!0,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear())}else this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),n.forEach(r=>{let l=this.extractRowId(r);l&&this.selectedIds.add(l)});else this._selectAllActive?t==="all"||i.length===0?(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear()):n.forEach(r=>{let l=this.extractRowId(r);l&&this._deselectedAfterSelectAll.add(l)}):n.forEach(r=>{let l=this.extractRowId(r);l&&this.selectedIds.delete(l)}),this.anchorId=null;this.commit()},this.handlePageChanged=()=>{let e=this.computeSelectAllState();this.syncToStore(e),this.context.eventBus.emit("selection:selectAllChanged",{...e})},this.handleDataSet=e=>{e?.keepSelection&&!this._selectAllActive||(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null,this.commit())},this.handleRowDeleted=e=>{if(this._selectAllActive)this._deselectedAfterSelectAll.delete(e.rowId);else{if(!this.selectedIds.has(e.rowId))return;this.selectedIds.delete(e.rowId)}this.anchorId===e.rowId&&(this.anchorId=null),this.commit()}}configure(e){this.config=e,this.mode=e.mode??"none"}extractRowId(e){let t=e;if(t._id!==void 0&&t._id!==null)return String(t._id);let i=this.context?.getPlugin(ge);if(i){let o=i.getIdForData(e);if(o!==null)return o}return String(t.id??"")}init(e){this.context=e,this.syncToStore(),this.cleanups.push(e.eventBus.on("selection:rowClick",this.handleRowClick)),this.cleanups.push(e.eventBus.on("selection:checkboxRow",this.handleCheckboxRow)),this.cleanups.push(e.eventBus.on("selection:selectAllToggled",this.handleSelectAllToggled)),this.cleanups.push(e.eventBus.on("pagination:dataChanged",this.handlePageChanged)),this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted))}applySingleClick(e){let t=this.selectedIds.has(e),i=this.config.deselectOnClick??!0;t&&i?(this.selectedIds.clear(),this.anchorId=null):(this.selectedIds.clear(),this.selectedIds.add(e),this.anchorId=e),this.commit()}applyCtrlClick(e){if(this.isSelected(e)){if(this._selectAllActive?this._deselectedAfterSelectAll.add(e):this.selectedIds.delete(e),this.anchorId===e){let t=[...this.selectedIds];this.anchorId=t.length>0?t[t.length-1]??null:null}}else this._selectAllActive?this._deselectedAfterSelectAll.delete(e):this.selectedIds.add(e),this.anchorId=e;this.commit()}applyShiftClick(e){let t=this.context.store.read("paginated").rows,i=t.length>0?t:this.context.store.read("sorted").rows,o=this.context.getPlugin(ge),n=null;o&&(n=new Map(o.getAllRows().map(c=>[c._data,c._id])));let r=i.map(c=>{if(n){let p=n.get(c);if(p!==void 0)return p}return this.extractRowId(c)}),l=r.indexOf(this.anchorId),s=r.indexOf(e);if(l===-1||s===-1){this.selectedIds.add(e),this.commit();return}let a=Math.min(l,s),u=Math.max(l,s);this.selectedIds.clear();for(let c=a;c<=u;c++)this.selectedIds.add(r[c]);this.commit()}commit(){let e=this.computeSelectAllState();this.syncToStore(e),this.emitEvents(e)}selectAllActiveCount(){let e=this.context.store.read("sorted").rows,t=this.context.store.read("paginated").rows,i=e.length>0?e:t;if(this._deselectedAfterSelectAll.size===0)return i.length;let o=0;for(let n of i)this._deselectedAfterSelectAll.has(this.extractRowId(n))&&o++;return i.length-o}syncToStore(e){let{isAllSelected:t,isIndeterminate:i}=e??this.computeSelectAllState(),o;this._selectAllActive?o=this.selectAllActiveCount():o=this.selectedIds.size,this.context.store.write("selection",{selectedIds:this.selectedIds,mode:this.mode,isAllSelected:t,isIndeterminate:i,count:o,anchorId:this.anchorId})}emitEvents(e){let{isAllSelected:t,isIndeterminate:i}=e??this.computeSelectAllState(),o;this._selectAllActive?o=this.selectAllActiveCount():o=this.selectedIds.size,this.context.eventBus.emit("selection:changed",{selectedIds:new Set(this.selectedIds),count:o}),this.context.eventBus.emit("selection:selectAllChanged",{isAllSelected:t,isIndeterminate:i})}selectAllScope(){return this.context.store.read("raw").serverPaged?"page":this.config.selectAllScope??"page"}computeSelectAllState(){if(this._selectAllActive){let a=this._deselectedAfterSelectAll.size>0;return{isAllSelected:!a,isIndeterminate:a}}if(this.mode==="none"||this.selectedIds.size===0)return{isAllSelected:!1,isIndeterminate:!1};let e=this.selectAllScope(),t=this.context.store.read("paginated").rows,i=this.context.store.read("sorted").rows,o=e==="all"||t.length===0?i:t,n=o.length,r=o.filter(a=>this.selectedIds.has(this.extractRowId(a))).length,l=n>0&&r===n,s=r>0&&!l;return{isAllSelected:l,isIndeterminate:s}}selectRow(e){if(this.mode==="none")return;let t=this.context?.getPlugin(ge);t&&!t.hasRow(e)||(this.mode==="single"&&(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear()),this._selectAllActive?this._deselectedAfterSelectAll.delete(e):this.selectedIds.add(e),this.anchorId=e,this.commit())}deselectRow(e){if(this._selectAllActive)this._deselectedAfterSelectAll.add(e);else{if(!this.selectedIds.has(e))return;this.selectedIds.delete(e)}this.anchorId===e&&(this.anchorId=null),this.commit()}toggleRow(e){this.isSelected(e)?this.deselectRow(e):this.selectRow(e)}selectAll(){this.mode==="multiple"&&this.handleSelectAllToggled({checked:!0})}deselectAll(){!this._selectAllActive&&this.selectedIds.size===0&&this.anchorId===null||(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null,this.commit())}setSelectedIds(e){if(this.mode==="none")return;let t=this.mode==="single"?e.slice(-1):e;this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear();for(let i of t)this.selectedIds.add(i);this.anchorId=t.length>0?t[t.length-1]:null,this.commit()}setRowsSelected(e,t){if(this.mode!=="none"&&e.length!==0){if(this.mode==="single"){t?this.selectRow(e[e.length-1]):this.deselectAll();return}for(let i of e)this._selectAllActive?t?this._deselectedAfterSelectAll.delete(i):this._deselectedAfterSelectAll.add(i):t?this.selectedIds.add(i):this.selectedIds.delete(i);this.anchorId=t?e[e.length-1]??null:null,this.commit()}}isSelected(e){return this._selectAllActive?!this._deselectedAfterSelectAll.has(e):this.selectedIds.has(e)}getSelectedIds(){return this._selectAllActive?this.context.store.read("sorted").rows.map(e=>this.extractRowId(e)).filter(e=>!this._deselectedAfterSelectAll.has(e)):[...this.selectedIds]}getSelectedCount(){return this._selectAllActive?this.selectAllActiveCount():this.selectedIds.size}getMode(){return this.mode}setMode(e){if(this.mode=e,e==="none")this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null;else if(e==="single"&&(this._selectAllActive||this.selectedIds.size>1)){let t=this.anchorId??this.getSelectedIds()[0];this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),t&&this.selectedIds.add(t),this.anchorId=t??null}this.commit()}getSelectionState(){return this.context.store.read("selection")}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.selectedIds.clear(),this.anchorId=null}},Yd={id:"selection",key:"selection",order:80,create(e){let t=new Xd;return t.configure({mode:e.options.selection?.mode??"none",selectAllScope:e.options.selection?.selectAllScope??"page",deselectOnClick:!0}),t}},Qd="edit",bn={invalidValue:"Invalid value",mustBeNumber:"Must be a valid number",mustBeDate:"Must be a valid date",mustBeOption:"Must be a valid option",minValue:e=>`Must be at least ${e}`,maxValue:e=>`Must be at most ${e}`,minDate:e=>`Date must be after ${e}`,maxDate:e=>`Date must be before ${e}`},Zd=100,xn=(e,t)=>Object.is(e,t)||e instanceof Date&&t instanceof Date&&e.getTime()===t.getTime(),Jd=class{constructor(){this.id=Qd,this.config={},this.messages=bn,this.columnEditors=new Map,this.validationGeneration=0,this.undoStack=[],this.redoStack=[],this.reported={canUndo:!1,canRedo:!1},this.cleanups=[],this.handleStartRequested=e=>{let{cell:t}=e,i=this.context.store.read("editing");if(i.isEditing&&i.editingCell?.rowId===t.rowId&&i.editingCell?.columnId===t.columnId)return;let o=i.editingCell,n=i.currentValue,r=i.isEditing&&!!o;this.validationGeneration++,r&&o&&this.doCommit(o,n,!1);let{definitions:l}=this.context.store.read("columns");if(!l.find(a=>a.id===t.columnId)?.editable)return;let s=this.readCellValue(t);this.context.store.write("editing",{isEditing:!0,editingCell:t,originalValue:s,currentValue:s,isValid:!0,validationError:null}),this.context.eventBus.emit("edit:started",{cell:t,originalValue:s,editorType:this.getEditorType(t.columnId),editorConfig:this.columnEditors.get(t.columnId)??null})},this.handleValueChanged=e=>{let t=this.context.store.read("editing");if(!t.isEditing)return;this.context.store.write("editing",{currentValue:e.value});let i=this.validationGeneration,o=e.cell??t.editingCell;this.runValidation(e.value,o).then(n=>{this.validationGeneration===i&&(this.context.store.write("editing",{isValid:n.valid,validationError:n.error??null}),n.valid||this.context.eventBus.emit("edit:validationFailed",{cell:o,value:e.value,error:n.error??this.messages.invalidValue}))},this.onValidationError)},this.handleCommitRequested=e=>{let t=this.context.store.read("editing");!t.isEditing||!t.editingCell||this.doCommit(t.editingCell,t.currentValue)},this.handleCancelRequested=e=>{let t=this.context.store.read("editing");if(!t.isEditing||!t.editingCell)return;let{editingCell:i,originalValue:o}=t;this.validationGeneration++,this.writeIdle(),this.context.eventBus.emit("edit:cancelled",{cell:i,originalValue:o})},this.handleDataSet=()=>{this.undoStack=[],this.redoStack=[],this.reportHistory(),this.context.store.read("editing").isEditing&&(this.validationGeneration++,this.writeIdle())},this.handleRowDeleted=e=>{if(this.undoStack.length>0||this.redoStack.length>0){let i=o=>o.cell.rowId!==e.rowId;this.undoStack=this.undoStack.filter(i),this.redoStack=this.redoStack.filter(i),this.reportHistory()}let t=this.context.store.read("editing");!t.isEditing||t.editingCell?.rowId!==e.rowId||(this.validationGeneration++,this.writeIdle())},this.handleColumnsHidden=()=>{let e=this.context.store.read("editing");if(!e.isEditing||!e.editingCell)return;let{visibility:t}=this.context.store.read("columns");t.get(e.editingCell.columnId)===!1&&this.doCommit(e.editingCell,e.currentValue)},this.onValidationError=e=>{D(`[EliteGrid] A validator threw while validating an edit: ${e instanceof Error?e.message:String(e)}. The edit was left open and not committed.`)}}configure(e){this.config=e,this.messages=e.messages??bn}clearColumnConfigs(){this.columnEditors.clear()}keepHistory(e){let t=i=>e(i.cell.columnId);this.undoStack=this.undoStack.filter(t),this.redoStack=this.redoStack.filter(t),this.reportHistory()}commitRemovedColumn(){let{editingCell:e,currentValue:t}=this.context.store.read("editing");e&&(this.doCommit(e,t,!0,!0),this.writeIdle())}init(e){this.context=e,this.writeIdle(),this.cleanups.push(e.eventBus.on("edit:startRequested",this.handleStartRequested)),this.cleanups.push(e.eventBus.on("edit:valueChanged",this.handleValueChanged)),this.cleanups.push(e.eventBus.on("edit:commitRequested",this.handleCommitRequested)),this.cleanups.push(e.eventBus.on("edit:cancelRequested",this.handleCancelRequested)),this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted)),this.cleanups.push(e.eventBus.on("column:groupCollapsed",this.handleColumnsHidden)),this.cleanups.push(e.eventBus.on("column:visibilityChanged",this.handleColumnsHidden))}doCommit(e,t,i=!0,o=!1){let n=this.context.store.read("editing");i&&this.validationGeneration++;let r=this.validationGeneration,l=o?this.captureWrite(e.columnId):null;this.runValidation(t,e).then(s=>{if(this.validationGeneration!==r)return;let a=this.context.store.read("editing").editingCell,u=a?.rowId===e.rowId&&a?.columnId===e.columnId;if(!s.valid){u&&this.context.store.write("editing",{isValid:!1,validationError:s.error??this.messages.invalidValue}),this.context.eventBus.emit("edit:validationFailed",{cell:e,value:t,error:s.error??this.messages.invalidValue}),l&&this.context.eventBus.emit("edit:cancelled",{cell:e,originalValue:n.originalValue});return}let c=n.originalValue,p=this.context.getPlugin(pe),h=l?l.parse(t):p?p.parseValue(t,e.columnId):t;u&&this.writeIdle();let f=l?null:this.snapshotRow(e.rowId);this.context.eventBus.emit("data:rowUpdated",{rowId:e.rowId,columnId:e.columnId,newValue:h,oldValue:c,...l&&{restore:b=>l.store(b,h)}}),f&&this.record(e,f,c,h),this.context.eventBus.emit("edit:committed",{cell:e,newValue:h,oldValue:c})},this.onValidationError)}captureWrite(e){let t=this.context.getPlugin(pe)?.getColumnConfig?.(e),i=this.context.store.read("columns").definitions.find(o=>o.id===e)?.field;return{parse:o=>t?.parser?t.parser(o):o,store:(o,n)=>t?.setter?t.setter(o,n):i?Bt(o,i,n):o}}snapshotRow(e){if(this.config.undo===!1)return null;let t=this.context.getPlugin(ge)?.getRow?.(e)?._data;return t?{...t}:null}record(e,t,i,o){let n=this.snapshotRow(e.rowId);if(!n)return;let r=this.buildRevert(e.columnId,t,n);r&&(this.undoStack.push({cell:e,oldValue:i,newValue:o,...r}),this.undoStack.length>Zd&&this.undoStack.shift(),this.redoStack=[],this.reportHistory())}buildRevert(e,t,i){let o=this.context.store.read("columns").definitions.find(s=>s.id===e)?.field,n=!!this.context.getPlugin(pe)?.getColumnConfig?.(e)?.setter;if(o?.includes(".")&&!n){let s=ot(t,o),a=ot(i,o);return xn(s,a)?null:{undo:u=>Bt(u,o,s),redo:u=>Bt(u,o,a)}}let r=Object.keys({...t,...i}).filter(s=>!xn(t[s],i[s]));if(r.length===0)return null;let l=s=>a=>{let u={...a};for(let c of r)c in s?u[c]=s[c]:delete u[c];return u};return{undo:l(t),redo:l(i)}}reportHistory(){let e=this.canUndo(),t=this.canRedo();e===this.reported.canUndo&&t===this.reported.canRedo||(this.reported={canUndo:e,canRedo:t},this.context.eventBus.emit("edit:historyChanged",{canUndo:e,canRedo:t}))}async runValidation(e,t){let i=this.columnEditors.get(t.columnId);if(i?.validator)return i.validator(e,t);let o=this.runBuiltInValidation(e,t);return o.valid?this.config.validator?this.config.validator(e,t):{valid:!0}:o}runBuiltInValidation(e,t){let i=this.columnEditors.get(t.columnId);if(!i)return{valid:!0};if(e==null||e==="")return{valid:!0};switch(i.type){case"number":{let o=it(e);return Number.isNaN(o)?{valid:!1,error:this.messages.mustBeNumber}:i.min!==void 0&&o<i.min?{valid:!1,error:this.messages.minValue(i.min)}:i.max!==void 0&&o>i.max?{valid:!1,error:this.messages.maxValue(i.max)}:{valid:!0}}case"date":{let o=e instanceof Date?e:new Date(e);return isNaN(o.getTime())?{valid:!1,error:this.messages.mustBeDate}:i.minDate&&o<i.minDate?{valid:!1,error:this.messages.minDate(i.minDate.toLocaleDateString())}:i.maxDate&&o>i.maxDate?{valid:!1,error:this.messages.maxDate(i.maxDate.toLocaleDateString())}:{valid:!0}}case"select":{let o=typeof i.options=="function"?[]:i.options??[];return o.length>0&&!o.some(n=>n.value===e)?{valid:!1,error:this.messages.mustBeOption}:{valid:!0}}default:return{valid:!0}}}readCellValue(e){let t=this.context.getPlugin(ge)?.getRow(e.rowId)?._data??null;if(!t)return null;let i=this.context.getPlugin(pe);if(i)return i.getRawValue(t,e.columnId);let{definitions:o}=this.context.store.read("columns"),n=o.find(r=>r.id===e.columnId);return n?t[n.field]:null}getEditorType(e){return this.columnEditors.get(e)?.type??"text"}writeIdle(){this.context.store.write("editing",{isEditing:!1,editingCell:null,originalValue:null,currentValue:null,isValid:!0,validationError:null})}registerColumnEditor(e,t){this.columnEditors.set(e,t)}unregisterColumnEditor(e){this.columnEditors.delete(e)}getColumnEditor(e){return this.columnEditors.get(e)}startEdit(e){let{definitions:t}=this.context.store.read("columns"),i=t.find(o=>o.id===e.columnId);if(!i){D(`[EliteGrid] startEdit(): column "${e.columnId}" not found \u2014 check the columnId.`);return}if(!i.editable){D(`[EliteGrid] startEdit(): column "${e.columnId}" is not editable \u2014 set edit.enabled on the column to allow editing.`);return}this.context.eventBus.emit("edit:startRequested",{cell:e})}commitEdit(){let e=this.context.store.read("editing");!e.isEditing||!e.editingCell||this.context.eventBus.emit("edit:commitRequested",{cell:e.editingCell})}cancelEdit(){let e=this.context.store.read("editing");!e.isEditing||!e.editingCell||this.context.eventBus.emit("edit:cancelRequested",{cell:e.editingCell})}canUndo(){return this.undoStack.length>0}canRedo(){return this.redoStack.length>0}replay(e){if(this.isEditing())return D(`[EliteGrid] ${e}() ignored: a cell editor is open. Call stopEditing() first.`),null;let[t,i]=e==="undo"?[this.undoStack,this.redoStack]:[this.redoStack,this.undoStack],o=t.pop();if(!o)return null;i.push(o);let{cell:n}=o,[r,l]=e==="undo"?[o.newValue,o.oldValue]:[o.oldValue,o.newValue];return this.context.eventBus.emit("data:rowUpdated",{rowId:n.rowId,columnId:n.columnId,newValue:l,oldValue:r,restore:o[e]}),this.context.eventBus.emit("edit:committed",{cell:n,newValue:l,oldValue:r,source:e}),this.reportHistory(),n}isEditing(){return this.context.store.read("editing").isEditing}getEditingCell(){return this.context.store.read("editing").editingCell}getEditState(){return this.context.store.read("editing")}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnEditors.clear(),this.undoStack=[],this.redoStack=[]}},eu={id:"edit",key:"edit",order:130,dependsOn:[Wr],create(e){let t=new Jd;return t.configure({validator:void 0,undo:e.options.editing?.undo,messages:{invalidValue:e.locale.editInvalidValue,mustBeNumber:e.locale.editMustBeNumber,mustBeDate:e.locale.editMustBeDate,mustBeOption:e.locale.editMustBeOption,minValue:i=>e.locale.editMinValue(i),maxValue:i=>e.locale.editMaxValue(i),minDate:i=>e.locale.editMinDate(i),maxDate:i=>e.locale.editMaxDate(i)}}),t},wireColumns(e,t){let i=e;i.clearColumnConfigs(),t.options.columns.forEach((o,n)=>{if(!o.edit?.enabled)return;let r=t.columnIds[n],l={text:"text",number:"number",dropdown:"select",date:"date",boolean:"boolean",textarea:"textarea"}[o.edit.type??"text"]??"text";i.registerColumnEditor(r,{type:l,options:o.edit.options?.map(s=>({label:String(s),value:s})),min:o.edit.min,max:o.edit.max,minDate:o.edit.minDate,maxDate:o.edit.maxDate,maxLength:o.edit.maxLength,validator:async(s,a)=>{let u=t.rowById(a.rowId)??{};if(o.edit?.type==="number"&&s!==null&&s!==void 0&&s!==""){if(typeof s=="number"&&!Number.isFinite(s))return{valid:!1,error:"Must be a valid number"};let c=it(s);if(Number.isNaN(c))return{valid:!1,error:"Must be a valid number"};if(typeof c=="number"&&!Number.isInteger(c)&&!o.edit.parser&&ur(t,r))return{valid:!1,error:"Must be a whole number"};if(o.edit.min!==void 0&&c<o.edit.min)return{valid:!1,error:`Must be at least ${o.edit.min}`};if(o.edit.max!==void 0&&c>o.edit.max)return{valid:!1,error:`Must be at most ${o.edit.max}`}}if(o.edit?.type==="date"&&s){let c=s instanceof Date?s:new Date(s);if(isNaN(c.getTime()))return{valid:!1,error:"Invalid date"};if(o.edit.minDate&&c<o.edit.minDate)return{valid:!1,error:`Date must be after ${o.edit.minDate.toLocaleDateString()}`};if(o.edit.maxDate&&c>o.edit.maxDate)return{valid:!1,error:`Date must be before ${o.edit.maxDate.toLocaleDateString()}`}}if(o.edit?.validator){let c;try{c=await o.edit.validator(s,u)}catch(p){ar(`Column "${r}" edit.validator`,p),c="Could not validate this value"}if(c)return{valid:!1,error:c}}return{valid:!0}}})})}},tu="export",iu=class{constructor(){this.id=tu,this.config={}}configure(e){this.config={...this.config,...e}}init(e){this.context=e,e.eventBus.on("export:requested",t=>{let i=t;this.export({scope:i.scope,filename:i.filename,columns:i.columns,includeHeader:i.includeHeader,delimiter:i.delimiter})})}export(e={}){let t=e.scope??"filtered",i=e.filename??"export",o=e.delimiter??",",n=e.includeHeader??!0,r=this.resolveRows(t);t==="all"&&this.context.getPlugin(ti)?.hasMoreRows()&&D(`[EliteGrid] exportCSV({ scope: 'all' }) exported ${r.length} rows, which is what is loaded \u2014 not the data source's ${this.context.store.read("raw").totalCount}. Infinite scroll fetches rows as the user scrolls, so the grid cannot export what it has never been sent. Await api.loadMore() until api.hasMoreRows() is false, or export on the server.`),Tr(this.context.store,t,r.length,"exportCSV()");let l=e.columns??this.resolveColumnIds();this.context.eventBus.emit("export:started",{format:"csv",rowCount:r.length});let s=this.buildCsv(r,l,o,n),a=`${i}.csv`;this.context.eventBus.emit("export:completed",{format:"csv",rowCount:r.length,filename:a,content:s})}rowScopeSources(){let e=this.context.getPlugin(jr),t=this.context.getPlugin(ge),i=this.context.getPlugin(eo);return{store:this.context.store,getSelectedIds:e?()=>e.getSelectedIds():void 0,getIdForData:t?o=>t.getIdForData(o):void 0,getRowId:this.config.getRowId,exportGroups:i?.getExportGroups()??!1,getGroupedRows:i?o=>i.getExportRows(o):void 0,includeHiddenSelected:!0}}resolveRows(e){return Pr(e,this.rowScopeSources())}resolveColumnIds(){return Ar(this.context.store,{exportGroups:this.rowScopeSources().exportGroups})}buildCsv(e,t,i,o){let{definitions:n}=this.context.store.read("columns"),r=this.context.getPlugin(pe);return Ai({rows:e,columnIds:t,definitions:n,getValue:(l,s)=>r?r.getExportValue(l,s):ou(l,s,n),delimiter:i,includeHeader:o,bom:!0})}destroy(){}};function ou(e,t,i){let o=i.find(r=>r.id===t);if(!o)return"";let n=e[o.field];return n==null?"":bi(n)}var nu={id:"export",key:"export",order:120,create(e){let t=new iu;return t.configure({getRowId:e.getRowId}),t}},ru="infinite-scroll",lu=class{constructor(){this.id=ru,this.config={threshold:20,pageSize:100},this.disabled=!1,this.blocked=!1,this.lastModels=null,this.warnedGrouping=!1,this.lastEndRowIndex=null,this.cleanups=[],this.handleViewport=e=>{if(this.disabled||this.blocked)return;let t=this.dataSource();if(!t||!t.hasMoreRows()||t.isAppending())return;let{endRowIndex:i}=e;this.lastEndRowIndex=i,this.nearEndOfDisplay(i)&&(this.warnOnGrouping(),t.loadMore())},this.handleAppended=()=>{if(this.blocked=!1,this.disabled||this.lastEndRowIndex===null||!this.nearEndOfDisplay(this.lastEndRowIndex))return;let e=this.dataSource();!e||!e.hasMoreRows()||(this.warnOnGrouping(),e.loadMore())},this.handleError=()=>{this.blocked=!0},this.handleDataSet=()=>{this.blocked=!1,this.lastModels=Ut(this.context.store)},this.handleModelChange=()=>{if(this.disabled)return;let e=Ut(this.context.store);if(this.lastModels===null){this.lastModels=e;return}e!==this.lastModels&&(this.lastModels=e,this.dataSource()?.load())}}configure(e){this.config={...this.config,...e},this.config.threshold<0&&(D(`[EliteGrid] infiniteScroll.threshold is ${this.config.threshold}. A negative threshold can never be reached, so no page past the first would ever load. Using 0, which fetches when the last loaded row comes on screen.`),this.config.threshold=0)}init(e){if(this.context=e,e.getPlugin(ei)){this.disabled=!0,D("[EliteGrid] Both PaginationModule and InfiniteScrollModule are registered. They are two answers to the same question \u2014 a pagination bar cannot page a set that grows as you scroll \u2014 so infinite scroll is disabled and pagination is left working. Remove one of the two from your `modules` list.");return}let t=this.dataSource();t&&(t.enableAppend(this.config.pageSize),this.cleanups.push(e.eventBus.on("viewport:changed",this.handleViewport),e.eventBus.on("data:rowsAppended",this.handleAppended),e.eventBus.on("data:loadMoreError",this.handleError),e.eventBus.on("data:set",this.handleDataSet),e.eventBus.on("sort:completed",this.handleModelChange),e.eventBus.on("filter:completed",this.handleModelChange),e.eventBus.on("search:completed",this.handleModelChange)))}nearEndOfDisplay(e){let{rows:t}=this.context.store.read("paginated");return e>=t.length-1-this.config.threshold}warnOnGrouping(){if(this.warnedGrouping)return;let{model:e}=this.context.store.read("grouped");e.length!==0&&(this.warnedGrouping=!0,D("[EliteGrid] Row grouping is active with InfiniteScrollModule. Group counts, aggregates, the set filter's value list and exportCSV({ scope: 'all' }) can only describe the rows that are loaded, so the grid keeps fetching pages until the data source is exhausted \u2014 collapsed groups do not scroll, and anything unfetched would otherwise be unreachable. On a large table, group on a filtered result set instead, or page it with PaginationModule."))}dataSource(){return this.context.getPlugin(ti)}async loadMore(){this.disabled||await this.dataSource()?.loadMore()}hasMoreRows(){return this.disabled?!1:this.dataSource()?.hasMoreRows()??!1}getLoadedRowCount(){return this.dataSource()?.getLoadedRowCount()??0}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},jc={id:"infinite-scroll",key:"infiniteScroll",order:5,create(e){let t=new lu;return t.configure({threshold:e.options.infiniteScroll?.threshold??20,pageSize:e.options.infiniteScroll?.pageSize??e.options.pagination?.pageSize??100}),t}};function Uc(e,t){return{...e,ui:t}}function su(e=[]){let t={},i=new Set,o=n=>{if(i.has(n))return;i.add(n);let r=n.ui;if(r)for(let l of Object.keys(r)){let s=r[l];s!==void 0&&t[l]===void 0&&(t[l]=s)}n.dependsOn?.forEach(o)};return e.forEach(o),t}function Rt(e,t){D(`[EliteGrid] ${t} is registered but its "${e}" component is missing, so its output will not render. Import ${t} from your adapter package (@elitegrid/react, @elitegrid/vue, @elitegrid/vanilla) rather than from @elitegrid/core \u2014 the adapter's copy is the one that carries the component.`)}function au(){D("[EliteGrid] The column menu and context menu need MenuModule, which is not registered, so the \u22EE button and the right-click menu will not render. Add MenuModule to `modules` (it is already in AllModules), or set `columnMenu: { enabled: false }` to silence this.")}function Ur(e,t,i,o=0){let n=new Map,r=e.filter(u=>i(u)==="left"),l=e.filter(u=>i(u)==="right"),s=o;r.forEach((u,c)=>{n.set(u,{side:"left",offset:s,isEdge:c===r.length-1}),s+=t.get(u)??150});let a=0;for(let u=l.length-1;u>=0;u--){let c=l[u];n.set(c,{side:"right",offset:a,isEdge:u===0}),a+=t.get(c)??150}return n}function Kt(e,t=2){if(!e)return{};let i={position:"sticky",[e.side==="left"?"insetInlineStart":"insetInlineEnd"]:`${e.offset}px`,zIndex:String(t),backgroundColor:"inherit",backgroundImage:"inherit"};if(e.isEdge){let o=e.side==="left"?2:-2;i.boxShadow=`calc(${o}px * var(--eg-dir, 1)) 0 4px rgba(0, 0, 0, 0.08)`}return i}function Cn(e,t,i){let o=0;return e.forEach((n,r)=>{if(n.side!==i)return;let l=n.offset+(t.get(r)??150);l>o&&(o=l)}),o}function Li(e){return e===void 0||e.depth===0?{}:{"--eg-rail-depth":String(e.depth),"--eg-rail-end":String(Math.max(0,Math.min(e.depth,e.endsAt)))}}function Kr(e){if(e!==void 0)return e.band===0?"var(--eg-group-band-1)":"var(--eg-group-band-2)"}function In(e){return e!==void 0&&e.depth>0}var du=/["\\]/g;function Sn(e){return e.replace(du,t=>`\\${t}`)}function Ni(e,t){return`[data-rowid="${Sn(e)}"][data-columnid="${Sn(t)}"]`}function Kc(e){return e}function Xc(e,t){return xi(e,t)}function uu(e){let t=null,i=d=>t?t.run(d):d(),o={},n=d=>{if(!d)return d;let w={};for(let[E,k]of Object.entries(d))w[E]=typeof k=="function"?(...S)=>i(()=>k.apply(o.options?.events??d,S)):k;return w},{kernel:r,plugins:l,autoSize:s,locale:a,transactions:u,flash:c,rowHeight:p,rowDetail:h,rowDrag:f,ready:b,options:g,columnGroups:m}=Ld({...e,events:n(e.events)}),v=g;o.options=v;let y=su(e.modules);return l.group&&!y.groupRow&&Rt("groupRow","GroupModule"),l.edit&&!y.cellEditor&&Rt("cellEditor","EditModule"),l.pagination&&!y.pagination&&Rt("pagination","PaginationModule"),l.filter&&(!y.filterPopover||!y.floatingFilter)&&Rt("filterPopover","FilterModule"),!y.columnMenu&&v.columnMenu?.enabled!==!1&&au(),{kernel:r,options:v,plugins:l,ui:y,autoSize:s,transactions:u,flash:c,rowHeight:p,rowDetail:h,rowDrag:f,clipboard:null,contextMenu:null,print:null,locale:a,columnGroups:m,ready:b,updateEvents(d){v.events={...v.events,...n(d)},b.flush()},setZone(d){t=d},runInZone:i}}function Yc(e){let t=W(ve),i=uu(e);return i.setZone(W(yt)),t.onDestroy(()=>i.kernel.destroy()),i}var Ee,pt=(Ee=class{constructor(){this.grid=null,this.tooltip=null}},Ee.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ee,deps:[],target:x.\u0275\u0275FactoryTarget.Injectable}),Ee.\u0275prov=x.\u0275\u0275ngDeclareInjectable({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ee}),Ee);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:pt,decorators:[{type:jn}]});function ae(){let e=W(pt,{optional:!0});if(!e?.grid)throw new Error("[EliteGrid] Grid components must be rendered inside <eg-grid>. Make sure you are not using grid components outside of the Grid component tree.");return e.grid}function Xr(){return W(pt,{optional:!0})?.tooltip??null}function mt(e,t){let i={flexShrink:"0",boxSizing:"border-box",width:`${e.width}px`,minWidth:`${e.width}px`,maxWidth:`${e.width}px`,height:"100%"};return t.sticky&&(i.position="sticky",i.insetInlineStart=`${e.offset}px`,i.zIndex=String(t.zIndex??2),i.backgroundColor=t.background??"inherit",t.background||(i.backgroundImage="inherit")),i}var Me,de=(Me=class{constructor(){this.context=null}ngOnChanges(){let t=this.asComponent();if(!t||!this.inputs){this.declaredInputs=void 0;return}let i=new Set((_i(t)?.inputs??[]).map(n=>n.templateName)),o={};for(let n of Object.keys(this.inputs))i.has(n)&&(o[n]=this.inputs[n]);this.declaredInputs=o}asText(){return typeof this.content=="string"?this.content:null}asTemplate(){return this.content instanceof Un?this.content:null}asComponent(){return typeof this.content=="function"?this.content:null}},Me.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Me,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Me.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Me,isStandalone:!0,selector:"eg-content-outlet",inputs:{content:"content",inputs:"inputs",context:"context"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:x,template:`
    @if (asText(); as text) {
      <ng-container>{{ text }}</ng-container>
    } @else if (asTemplate()) {
      <ng-container *ngTemplateOutlet="asTemplate(); context: context" />
    } @else if (asComponent()) {
      <ng-container *ngComponentOutlet="asComponent(); inputs: declaredInputs" />
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:Ie,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Me);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:de,decorators:[{type:ee,args:[{selector:"eg-content-outlet",standalone:!0,imports:[se,Ie],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (asText(); as text) {
      <ng-container>{{ text }}</ng-container>
    } @else if (asTemplate()) {
      <ng-container *ngTemplateOutlet="asTemplate(); context: context" />
    } @else if (asComponent()) {
      <ng-container *ngComponentOutlet="asComponent(); inputs: declaredInputs" />
    }
  `}]}],propDecorators:{content:[{type:M,args:[{required:!0}]}],inputs:[{type:M}],context:[{type:M}]}});var kn=16,Re,Yr=(Re=class{constructor(){this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.prefixSlots=[],this.hasLeftPinned=!1,this.justExpanded=!1,this.grid=ae(),this.indent=kn,this.groupColumnId=Z,this.options=this.grid.options,this.showCounts=this.options.grouping?.showCounts??!0,this.fullWidth=this.options.grouping?.displayType==="fullWidth",this.custom=this.options.grouping?.cellRenderer,this.selectionTick=U(0,...ngDevMode?[{debugName:"selectionTick"}]:[]),this.hostClass="",this.hostStyle={},this.fullClass="",this.fullStyle={},this.collapsible=!0,this.colOffset=0,this.partialCounts=!1,this.label="",this.segments=[],this.previewNode=null,this.customInputs={},this.previewVars={},this.previewClass="";let t=this.grid.kernel.store.subscribe("selection",()=>this.selectionTick.update(i=>i+1));W(ve).onDestroy(t)}selection(){return this.selectionTick(),Cl(this.grid,this.group)}ngOnChanges(t){let{grid:i,group:o,decoration:n}=this;this.colOffset=bt(i),this.partialCounts=Xn(i),this.label=this.showCounts?`${o.key} ${i.locale.groupCount(o.count,this.partialCounts)}`:o.key,this.collapsible=o.level>=0,this.customInputs={group:o,label:this.label,toggle:l=>this.toggle(l)};let r=Al(i,o,this.label,l=>this.toggle(l));this.previewVars=r&&r.node===void 0?{"--eg-group-share":String(r.share)}:{},this.previewClass=r&&r.node===void 0?` ${Tl}`:"",this.previewNode=r&&r.node!==void 0?r.node:null,this.hostClass=`yg-row yg-row--group yg-row--group-level-${o.level}`+(n?` yg-row--group-band-${n.band}`:"")+(this.justExpanded?" yg-row--group-enter":""),this.hostStyle={display:"flex",flexDirection:"row",alignItems:"center",boxSizing:"border-box",userSelect:"none",cursor:this.collapsible?"pointer":"default",height:`${this.rowHeight}px`,minHeight:`${this.rowHeight}px`,maxHeight:`${this.rowHeight}px`,fontWeight:600,backgroundColor:Kr(n)??"var(--eg-group-row-bg)",borderBottom:"var(--eg-row-border)"},this.fullClass="yg-group-cell yg-group-cell--full"+(In(n)?" yg-cell--group-rail":"")+this.previewClass,this.fullStyle={...Li(n),...this.previewVars},this.segments=this.buildSegments()}buildSegments(){let t=this.renderedColumnIds,i=r=>({kind:"cell",key:r,columnId:r}),o=(r,l)=>l>0?[{kind:"spacer",key:r,width:l}]:[],n=t.length-this.rightPinnedCount;return[...t.slice(0,this.leftPinnedCount).map(i),...o("__spacer_left",this.offsetLeft),...t.slice(this.leftPinnedCount,n).map(i),...o("__spacer_right",this.offsetRight),...t.slice(n).map(i)]}slotStyle(t){return mt(t,{sticky:this.hasLeftPinned})}cellClass(t){let i=t===Z;return(i?"yg-cell yg-group-cell":"yg-cell yg-group-cell__aggregate")+(i&&In(this.decoration)?" yg-cell--group-rail":"")+(i?this.previewClass:"")}cellStyle(t){let i=this.columnWidths.get(t)??150;return{...t===Z?{paddingInlineStart:`${12+this.group.level*kn}px`,...Li(this.decoration),...this.previewVars}:{},width:`${i}px`,minWidth:`${i}px`,maxWidth:`${i}px`,...Kt(this.pinnedPlacements.get(t))}}aggregateText(t){let i=this.group.aggregates[t];return i===void 0?null:String(zr(i))}toggle(t){this.grid.plugins.group?.setExpanded(this.group.path,!this.group.expanded,{subtree:t?.altKey===!0})}onRowClick(t){this.collapsible&&this.toggle(t)}onKeyDown(t){if(!this.collapsible)return;let{group:i}=this,o=this.grid.plugins.group;t.key==="Enter"||t.key===" "?(t.preventDefault(),t.stopPropagation(),this.toggle(t)):t.key==="*"?(t.preventDefault(),t.stopPropagation(),o?.expandAll()):t.key==="ArrowRight"&&!i.expanded?(t.preventDefault(),t.stopPropagation(),o?.setExpanded(i.path,!0)):t.key==="ArrowLeft"&&i.expanded&&(t.preventDefault(),t.stopPropagation(),o?.setExpanded(i.path,!1))}},Re.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Re,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Re.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Re,isStandalone:!0,selector:"[eg-grid-group-row]",inputs:{group:"group",rowIndex:"rowIndex",ariaRowIndex:"ariaRowIndex",rowHeight:"rowHeight",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",pinnedPlacements:"pinnedPlacements",prefixSlots:"prefixSlots",hasLeftPinned:"hasLeftPinned",decoration:"decoration",justExpanded:"justExpanded"},host:{attributes:{role:"row",tabindex:"-1"},listeners:{click:"onRowClick($event)",keydown:"onKeyDown($event)"},properties:{class:"hostClass","attr.aria-rowindex":"ariaRowIndex ?? rowIndex + 1","attr.aria-expanded":"collapsible ? group.expanded : null","attr.aria-level":"group.level + 1",style:"hostStyle"}},usesOnChanges:!0,ngImport:x,template:`
    <!-- Every slot is RESERVED; the selection slot is also filled. A heading
         has no ordinal, so the row-number slot stays empty \u2014 and an unreserved
         slot would offset every cell from its header. -->
    @for (slot of prefixSlots; track slot.kind) {
      @if (slot.kind !== 'checkbox' || selection() === null) {
        <div aria-hidden="true" [style]="slotStyle(slot)"></div>
      } @else {
        <div
          class="yg-cell yg-cell--checkbox yg-group-cell__checkbox"
          role="gridcell"
          aria-colindex="1"
          [style]="slotStyle(slot)"
          style="display: flex; align-items: center; justify-content: center"
          (click)="$event.stopPropagation()"
        >
          <!-- Enter and Space are the ROW's toggle (\xA71.5), and a focused
               checkbox would swallow Space to mean "check" instead. -->
          <input
            type="checkbox"
            [attr.aria-label]="grid.locale.groupSelect(group.key, selection()!.leafCount)"
            [checked]="selection()!.checked"
            [indeterminate]="selection()!.indeterminate"
            (change)="selection()!.setSelected($any($event.target).checked)"
            (keydown)="$event.stopPropagation()"
            style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
          />
        </div>
      }
    }

    @if (fullWidth) {
      <div
        [class]="fullClass"
        role="gridcell"
        [attr.aria-colindex]="1 + colOffset"
        [style]="fullStyle"
        style="position: relative; display: flex; align-items: center; flex: 1; min-width: 0;
               height: 100%; box-sizing: border-box; padding: var(--eg-cell-padding, 0 12px);
               font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text)"
        [style.padding-inline-start.px]="12 + group.level * indent"
      >
        <ng-container *ngTemplateOutlet="body" />
      </div>
    } @else {
      @for (seg of segments; track seg.key) {
        @if (seg.kind === 'cell') {
          <div
            [class]="cellClass(seg.columnId)"
            role="gridcell"
            [attr.aria-colindex]="(columnIndexMap.get(seg.columnId) ?? 0) + 1 + colOffset"
            [attr.data-columnid]="seg.columnId"
            [style]="cellStyle(seg.columnId)"
            style="display: flex; align-items: center; overflow: hidden; white-space: nowrap;
                   flex-shrink: 0; box-sizing: border-box; position: relative;
                   font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text);
                   padding: var(--eg-cell-padding, 0 12px); height: 100%"
          >
            @if (seg.columnId === groupColumnId) {
              <ng-container *ngTemplateOutlet="body" />
            } @else {
              <!-- Nested rather than an aliased else-if: Angular < 20.2 allows
                   an alias only on a primary @if (release-readiness issue 1). -->
              @if (aggregateText(seg.columnId); as text) {
                <span class="yg-cell__text">{{ text }}</span>
              }
            }
          </div>
        } @else {
          <div
            aria-hidden="true"
            style="flex-shrink: 0"
            [style.width.px]="seg.width"
            [style.min-width.px]="seg.width"
          ></div>
        }
      }
    }

    <ng-template #body>
      @if (custom) {
        <eg-content-outlet
          [content]="custom"
          [inputs]="customInputs"
          [context]="customInputs"
        />
      } @else {
        @if (collapsible) {
          <span
            class="yg-group-cell__toggle"
            aria-hidden="true"
            style="flex: none; width: 9px; height: 9px; margin-inline-end: 8px;
                   border-right: 1.8px solid currentColor; border-bottom: 1.8px solid currentColor;
                   transition: transform 120ms ease"
            [style.transform]="group.expanded ? 'rotate(45deg)' : 'rotate(-45deg)'"
            [style.margin-top.px]="group.expanded ? -3 : 0"
          ></span>
        }
        <span
          class="yg-group-cell__label"
          style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
        >{{ group.key }}</span>
        @if (showCounts) {
          <span
            class="yg-group-cell__count"
            style="margin-inline-start: 6px; opacity: 0.7; flex: none"
            [attr.title]="partialCounts ? grid.locale.groupCountPartial : null"
            [attr.aria-label]="
              partialCounts
                ? grid.locale.groupCount(group.count, true) + ' \u2014 ' + grid.locale.groupCountPartial
                : null
            "
          >{{ grid.locale.groupCount(group.count, partialCounts) }}</span>
        }
      }
      @if (previewNode !== null) {
        <span
          class="yg-group-cell__preview"
          style="margin-inline-start: 8px; flex: none; min-width: 0; overflow: hidden"
        >
          <eg-content-outlet [content]="previewNode" />
        </span>
      }
    </ng-template>
  `,isInline:!0,dependencies:[{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]},{kind:"directive",type:Ie,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Re);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Yr,decorators:[{type:ee,args:[{selector:"[eg-grid-group-row]",standalone:!0,imports:[de,Ie],changeDetection:J.OnPush,host:{"[class]":"hostClass",role:"row","[attr.aria-rowindex]":"ariaRowIndex ?? rowIndex + 1","[attr.aria-expanded]":"collapsible ? group.expanded : null","[attr.aria-level]":"group.level + 1",tabindex:"-1","[style]":"hostStyle","(click)":"onRowClick($event)","(keydown)":"onKeyDown($event)"},template:`
    <!-- Every slot is RESERVED; the selection slot is also filled. A heading
         has no ordinal, so the row-number slot stays empty \u2014 and an unreserved
         slot would offset every cell from its header. -->
    @for (slot of prefixSlots; track slot.kind) {
      @if (slot.kind !== 'checkbox' || selection() === null) {
        <div aria-hidden="true" [style]="slotStyle(slot)"></div>
      } @else {
        <div
          class="yg-cell yg-cell--checkbox yg-group-cell__checkbox"
          role="gridcell"
          aria-colindex="1"
          [style]="slotStyle(slot)"
          style="display: flex; align-items: center; justify-content: center"
          (click)="$event.stopPropagation()"
        >
          <!-- Enter and Space are the ROW's toggle (\xA71.5), and a focused
               checkbox would swallow Space to mean "check" instead. -->
          <input
            type="checkbox"
            [attr.aria-label]="grid.locale.groupSelect(group.key, selection()!.leafCount)"
            [checked]="selection()!.checked"
            [indeterminate]="selection()!.indeterminate"
            (change)="selection()!.setSelected($any($event.target).checked)"
            (keydown)="$event.stopPropagation()"
            style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
          />
        </div>
      }
    }

    @if (fullWidth) {
      <div
        [class]="fullClass"
        role="gridcell"
        [attr.aria-colindex]="1 + colOffset"
        [style]="fullStyle"
        style="position: relative; display: flex; align-items: center; flex: 1; min-width: 0;
               height: 100%; box-sizing: border-box; padding: var(--eg-cell-padding, 0 12px);
               font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text)"
        [style.padding-inline-start.px]="12 + group.level * indent"
      >
        <ng-container *ngTemplateOutlet="body" />
      </div>
    } @else {
      @for (seg of segments; track seg.key) {
        @if (seg.kind === 'cell') {
          <div
            [class]="cellClass(seg.columnId)"
            role="gridcell"
            [attr.aria-colindex]="(columnIndexMap.get(seg.columnId) ?? 0) + 1 + colOffset"
            [attr.data-columnid]="seg.columnId"
            [style]="cellStyle(seg.columnId)"
            style="display: flex; align-items: center; overflow: hidden; white-space: nowrap;
                   flex-shrink: 0; box-sizing: border-box; position: relative;
                   font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text);
                   padding: var(--eg-cell-padding, 0 12px); height: 100%"
          >
            @if (seg.columnId === groupColumnId) {
              <ng-container *ngTemplateOutlet="body" />
            } @else {
              <!-- Nested rather than an aliased else-if: Angular < 20.2 allows
                   an alias only on a primary @if (release-readiness issue 1). -->
              @if (aggregateText(seg.columnId); as text) {
                <span class="yg-cell__text">{{ text }}</span>
              }
            }
          </div>
        } @else {
          <div
            aria-hidden="true"
            style="flex-shrink: 0"
            [style.width.px]="seg.width"
            [style.min-width.px]="seg.width"
          ></div>
        }
      }
    }

    <ng-template #body>
      @if (custom) {
        <eg-content-outlet
          [content]="custom"
          [inputs]="customInputs"
          [context]="customInputs"
        />
      } @else {
        @if (collapsible) {
          <span
            class="yg-group-cell__toggle"
            aria-hidden="true"
            style="flex: none; width: 9px; height: 9px; margin-inline-end: 8px;
                   border-right: 1.8px solid currentColor; border-bottom: 1.8px solid currentColor;
                   transition: transform 120ms ease"
            [style.transform]="group.expanded ? 'rotate(45deg)' : 'rotate(-45deg)'"
            [style.margin-top.px]="group.expanded ? -3 : 0"
          ></span>
        }
        <span
          class="yg-group-cell__label"
          style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
        >{{ group.key }}</span>
        @if (showCounts) {
          <span
            class="yg-group-cell__count"
            style="margin-inline-start: 6px; opacity: 0.7; flex: none"
            [attr.title]="partialCounts ? grid.locale.groupCountPartial : null"
            [attr.aria-label]="
              partialCounts
                ? grid.locale.groupCount(group.count, true) + ' \u2014 ' + grid.locale.groupCountPartial
                : null
            "
          >{{ grid.locale.groupCount(group.count, partialCounts) }}</span>
        }
      }
      @if (previewNode !== null) {
        <span
          class="yg-group-cell__preview"
          style="margin-inline-start: 8px; flex: none; min-width: 0; overflow: hidden"
        >
          <eg-content-outlet [content]="previewNode" />
        </span>
      }
    </ng-template>
  `}]}],ctorParameters:()=>[],propDecorators:{group:[{type:M,args:[{required:!0}]}],rowIndex:[{type:M,args:[{required:!0}]}],ariaRowIndex:[{type:M}],rowHeight:[{type:M,args:[{required:!0}]}],renderedColumnIds:[{type:M,args:[{required:!0}]}],columnIndexMap:[{type:M,args:[{required:!0}]}],leftPinnedCount:[{type:M}],rightPinnedCount:[{type:M}],offsetLeft:[{type:M}],offsetRight:[{type:M}],columnWidths:[{type:M,args:[{required:!0}]}],pinnedPlacements:[{type:M,args:[{required:!0}]}],prefixSlots:[{type:M}],hasLeftPinned:[{type:M}],decoration:[{type:M}],justExpanded:[{type:M}]}});function Se(e,t,i){let o=i?.injector?i.injector.get(ve):W(ve),n=U(e.kernel.store.read(t),...ngDevMode?[{debugName:"state"}]:[]),r=e.kernel.store.subscribe(t,()=>{n.set(e.kernel.store.read(t))});return o.onDestroy(r),n.asReadonly()}function to(e,t){return Se(e,"viewport",t)}function io(e,t){return Se(e,"columns",t)}function Qr(e,t){return Se(e,"paginated",t)}function Zr(e,t){return Se(e,"sorted",t)}function Jr(e,t){return Se(e,"filtered",t)}function el(e,t){return Se(e,"raw",t)}function cu(e,t){return Se(e,"selection",t)}function hu(e,t){return Se(e,"editing",t)}function Qc(e,t){return Se(e,"focus",t)}function tl(e,t){return Se(e,"grouped",t)}function pu(e,t,i,o){let n=()=>{let{focusedCell:r}=e.kernel.store.read("focus");return r?.rowId===t&&r?.columnId===i};return o.set(n()),e.kernel.store.subscribe("focus",()=>o.set(n()))}function gu(e,t,i,o){let n=()=>{let r=e.kernel.store.read("editing");return r.isEditing&&r.editingCell?.rowId===t&&r.editingCell?.columnId===i};return o.set(n()),e.kernel.store.subscribe("editing",()=>o.set(n()))}function fu(e,t,i){let o=()=>e.plugins.selection?.isSelected(t)??!1;return i.set(o()),e.kernel.store.subscribe("selection",()=>i.set(o()))}function mu(e,t,i,o){let n=()=>{let r=e.flash.paintFor(t,i),l=o();if(l===null||r===null){l!==r&&o.set(r);return}(l.state!==r.state||l.cycle!==r.cycle)&&o.set(r)};return o.set(e.flash.paintFor(t,i)),e.flash.subscribe(n)}var De,il=(De=class{constructor(){this.grid=ae(),this.host=W(we),this.locale=this.grid.locale,this.panelClass=Rl,this.grouped=tl(this.grid),this.chips=B(()=>(this.grouped(),Dl(this.grid)),...ngDevMode?[{debugName:"chips"}]:[]),this.draggingIndex=null}onDragOver(t){this.draggingIndex!==null&&t.preventDefault()}onDrop(t,i){let o=this.draggingIndex;this.draggingIndex=null,o!==null&&(t.preventDefault(),Co(this.grid,o,i))}remove(t){Pl(this.grid,t)}onGripKeyDown(t,i,o){let n=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;n!==0&&(t.preventDefault(),Co(this.grid,i,i+n),queueMicrotask(()=>this.refocus(o)),setTimeout(()=>this.refocus(o),0))}refocus(t){let i=this.host.nativeElement.querySelector(`[data-group-chip="${CSS.escape(t)}"] .yg-group-panel-grip`);i&&document.activeElement!==i&&i.focus()}},De.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:De,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),De.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:De,isStandalone:!0,selector:"eg-grid-group-panel",host:{styleAttribute:"display: contents"},ngImport:x,template:`
    @if (chips(); as list) {
      <div [class]="panelClass" role="toolbar" [attr.aria-label]="locale.groupPanelLabel">
        <span class="yg-group-panel-label">{{ locale.groupPanelLabel }}</span>

        @if (list.length === 0) {
          <span class="yg-group-panel-empty">{{ locale.groupPanelEmpty }}</span>
        } @else {
          @for (chip of list; track chip.columnId) {
            <span
              class="yg-group-panel-chip"
              [attr.data-group-chip]="chip.columnId"
              draggable="true"
              (dragstart)="draggingIndex = chip.index"
              (dragend)="draggingIndex = null"
              (dragover)="onDragOver($event)"
              (drop)="onDrop($event, chip.index)"
            >
              <!-- HTML5 drag-and-drop, so pointer reorder is mouse/pen only \u2014
                   mobile browsers fire no drag events. The keyboard path
                   covers touch users through a screen reader, and the \xD7 works
                   everywhere. -->
              <button
                type="button"
                class="yg-group-panel-grip"
                [attr.aria-label]="locale.groupPanelReorder(chip.label)"
                (keydown)="onGripKeyDown($event, chip.index, chip.columnId)"
              >
                <svg width="6" height="12" viewBox="0 0 6 12" aria-hidden="true">
                  <circle cx="1.5" cy="2" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="2" r="1" fill="currentColor" />
                  <circle cx="1.5" cy="6" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="6" r="1" fill="currentColor" />
                  <circle cx="1.5" cy="10" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="10" r="1" fill="currentColor" />
                </svg>
              </button>

              <span class="yg-group-panel-name">{{ chip.label }}</span>

              <button
                type="button"
                class="yg-group-panel-remove"
                [attr.aria-label]="locale.ungroupBy(chip.label)"
                (click)="remove(chip.columnId)"
              >
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 9 9"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  aria-hidden="true"
                >
                  <path d="M1.5 1.5l6 6M7.5 1.5l-6 6" stroke-linecap="round" />
                </svg>
              </button>
            </span>
          }
        }
      </div>
    }
  `,isInline:!0,changeDetection:x.ChangeDetectionStrategy.OnPush}),De);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:il,decorators:[{type:ee,args:[{selector:"eg-grid-group-panel",standalone:!0,changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (chips(); as list) {
      <div [class]="panelClass" role="toolbar" [attr.aria-label]="locale.groupPanelLabel">
        <span class="yg-group-panel-label">{{ locale.groupPanelLabel }}</span>

        @if (list.length === 0) {
          <span class="yg-group-panel-empty">{{ locale.groupPanelEmpty }}</span>
        } @else {
          @for (chip of list; track chip.columnId) {
            <span
              class="yg-group-panel-chip"
              [attr.data-group-chip]="chip.columnId"
              draggable="true"
              (dragstart)="draggingIndex = chip.index"
              (dragend)="draggingIndex = null"
              (dragover)="onDragOver($event)"
              (drop)="onDrop($event, chip.index)"
            >
              <!-- HTML5 drag-and-drop, so pointer reorder is mouse/pen only \u2014
                   mobile browsers fire no drag events. The keyboard path
                   covers touch users through a screen reader, and the \xD7 works
                   everywhere. -->
              <button
                type="button"
                class="yg-group-panel-grip"
                [attr.aria-label]="locale.groupPanelReorder(chip.label)"
                (keydown)="onGripKeyDown($event, chip.index, chip.columnId)"
              >
                <svg width="6" height="12" viewBox="0 0 6 12" aria-hidden="true">
                  <circle cx="1.5" cy="2" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="2" r="1" fill="currentColor" />
                  <circle cx="1.5" cy="6" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="6" r="1" fill="currentColor" />
                  <circle cx="1.5" cy="10" r="1" fill="currentColor" />
                  <circle cx="4.5" cy="10" r="1" fill="currentColor" />
                </svg>
              </button>

              <span class="yg-group-panel-name">{{ chip.label }}</span>

              <button
                type="button"
                class="yg-group-panel-remove"
                [attr.aria-label]="locale.ungroupBy(chip.label)"
                (click)="remove(chip.columnId)"
              >
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 9 9"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  aria-hidden="true"
                >
                  <path d="M1.5 1.5l6 6M7.5 1.5l-6 6" stroke-linecap="round" />
                </svg>
              </button>
            </span>
          }
        }
      </div>
    }
  `}]}]});var vu=".yg-body",wu=".yg-header",yu=".yg-header-cell";function ol(e){return e.style.position!=="sticky"?null:e.style.left!==""?"left":e.style.right!==""?"right":null}function bu(e,t,i){let o=e;for(;o&&o!==t;){if(ol(o)===i)return!0;o=o.parentElement}return!1}function xu(e){let t=e.getBoundingClientRect(),i={top:t.top,left:t.left,width:t.width},o=e.closest(vu);if(!(o instanceof HTMLElement))return{...i,clip:{top:0,left:0,right:window.innerWidth,bottom:window.innerHeight}};let n=o.getBoundingClientRect(),r={top:n.top,left:n.left,right:n.left+o.clientWidth,bottom:n.top+o.clientHeight},l=o.querySelector(wu);return l&&!l.contains(e)&&(r.top=Math.max(r.top,l.getBoundingClientRect().bottom)),l&&l.querySelectorAll(yu).forEach(s=>{if(!(s instanceof HTMLElement))return;let a=ol(s);if(!a||bu(e,o,a))return;let u=s.getBoundingClientRect();u.width!==0&&(a==="left"?r.left=Math.max(r.left,u.right):r.right=Math.min(r.right,u.left))}),o.querySelectorAll(`.${qt}`).forEach(s=>{if(s.contains(e))return;let a=s.getBoundingClientRect();a.height!==0&&(a.top<=r.top?r.top=Math.max(r.top,a.bottom):r.bottom=Math.min(r.bottom,a.top))}),{...i,clip:r}}function ut(e){if(!e)return null;let t=e.split("-").map(Number);if(t.length!==3||t.some(r=>isNaN(r)))return null;let[i,o,n]=t;return new Date(i,o-1,n)}function Ht(e){if(!e)return"";let t;if(e instanceof Date?t=e:typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)?t=ut(e):t=new Date(e),!t||isNaN(t.getTime()))return"";let i=t.getFullYear(),o=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${i}-${o}-${n}`}function Cu(e,t){return e?typeof t=="string"?e:ut(e):null}function Iu(e){let t=new Set;for(let i of e)i.id&&t.add(i.id);return e.map(i=>{if(i.id)return i.id;let o=i.field;if(!t.has(o))return t.add(o),o;let n=2;for(;t.has(`${o}_${n}`);)n++;let r=`${o}_${n}`;return t.add(r),r})}function nl(e){let t=Iu(e);return new Map(t.map((i,o)=>[i,e[o]]))}var En=new WeakMap;function rl(e,t){let i=e.options.columns,o=En.get(i);return o||(o=nl(i),En.set(i,o)),o.get(t)}function Su(e,t,i){if(e.options.editing?.enabled===!1||!e.kernel.store.read("columns").definitions.find(l=>l.id===i)?.editable)return!1;let n=rl(e,i)?.edit?.enabled;if(typeof n!="function")return!0;let r=e.plugins.rowModel.getRowData(t);return r!=null&&!!n(r)}function ku(e,t,i){let o=rl(e,i)?.edit?.enabled;if(typeof o!="function")return!1;let n=e.plugins.rowModel.getRowData(t);return n==null||!o(n)}var Pe,lt=(Pe=class{constructor(){this.egAutoFocusSelect=!1;let t=W(we).nativeElement;ue(()=>{t.focus(),this.egAutoFocusSelect&&t instanceof HTMLInputElement&&t.select()})}},Pe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Pe,deps:[],target:x.\u0275\u0275FactoryTarget.Directive}),Pe.\u0275dir=x.\u0275\u0275ngDeclareDirective({minVersion:"14.0.0",version:"20.3.33",type:Pe,isStandalone:!0,selector:"[egAutoFocus]",inputs:{egAutoFocusSelect:"egAutoFocusSelect"},ngImport:x}),Pe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:lt,decorators:[{type:Kn,args:[{selector:"[egAutoFocus]",standalone:!0}]}],ctorParameters:()=>[],propDecorators:{egAutoFocusSelect:[{type:M}]}});var Te,tt=(Te=class{constructor(){this.el=W(we).nativeElement}ngOnChanges(){let t=this.egValue,i=this.el.value;(this.el.type==="number"?!(i===t||i!==""&&t!==""&&Number(i)===Number(t)):i!==t)&&(this.el.value=t)}},Te.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Te,deps:[],target:x.\u0275\u0275FactoryTarget.Directive}),Te.\u0275dir=x.\u0275\u0275ngDeclareDirective({minVersion:"14.0.0",version:"20.3.33",type:Te,isStandalone:!0,selector:"input[egValue]",inputs:{egValue:"egValue"},usesOnChanges:!0,ngImport:x}),Te);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:tt,decorators:[{type:Kn,args:[{selector:"input[egValue]",standalone:!0}]}],propDecorators:{egValue:[{type:M,args:[{required:!0}]}]}});function ll(e){let t=e.getBoundingClientRect(),i=parseFloat(e.style.top)||0,o=parseFloat(e.style.left)||0;return{x:t.left-o,y:t.top-i}}var Ae,oo=(Ae=class{constructor(){this.document=W(Qt),this.tooltip=null,this.update=()=>{if(!this.tooltip)return;let t=this.anchor.getBoundingClientRect(),i=ll(this.tooltip);this.tooltip.style.top=`${t.bottom+2-i.y}px`,this.tooltip.style.left=`${t.left-i.x}px`}}ngOnInit(){let t=this.document.createElement("div");t.setAttribute("role","alert"),Object.assign(t.style,{position:"fixed",zIndex:"9999",backgroundColor:"var(--eg-editor-error-bg)",color:"var(--eg-editor-error-text)",fontSize:"var(--eg-editor-error-font-size)",padding:"var(--eg-editor-error-padding)",borderRadius:"var(--eg-radius-sm, 4px)",whiteSpace:"nowrap",boxShadow:"var(--eg-shadow-float)",pointerEvents:"none",top:"0px",left:"0px"}),t.textContent=this.message,(this.anchor.closest(".yg-grid")??this.document.body).appendChild(t),this.tooltip=t,this.update(),window.addEventListener("resize",this.update),window.addEventListener("scroll",this.update,!0)}ngOnChanges(){this.tooltip&&(this.tooltip.textContent=this.message)}ngOnDestroy(){window.removeEventListener("resize",this.update),window.removeEventListener("scroll",this.update,!0),this.tooltip?.remove(),this.tooltip=null}},Ae.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ae,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ae.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Ae,isStandalone:!0,selector:"eg-validation-tooltip",inputs:{message:"message",anchor:"anchor"},host:{styleAttribute:"display: none"},usesOnChanges:!0,ngImport:x,template:"",isInline:!0,changeDetection:x.ChangeDetectionStrategy.OnPush}),Ae);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:oo,decorators:[{type:ee,args:[{selector:"eg-validation-tooltip",standalone:!0,changeDetection:J.OnPush,host:{style:"display: none"},template:""}]}],propDecorators:{message:[{type:M,args:[{required:!0}]}],anchor:[{type:M,args:[{required:!0}]}]}});function Eu(e,t,i){if(!e||!t)return;let o=e;for(;o&&o.parentElement!==document.body;)o=o.parentElement;!o||t.has(o)||console.warn(`[EliteGrid] The custom editor for column "${i}" lost focus to an element rendered outside it \u2014 most likely its own popup, portalled to document.body \u2014 so the edit was committed mid-interaction. Render the popup inside the editor instead (for a component library, its \`disablePortal\` / inline-render option).`)}var Oe,sl=(Oe=class{constructor(){this.editorConfig=null,this.colWidth=0,this.rowHeight=40,this.row=null,this.grid=ae(),this.themeClass=Zt(this.grid.options),this.destroyRef=W(ve),this.editState=hu(this.grid),this.committed=!1,this.resetGuardOnInvalid=zt(()=>{let{isEditing:t,isValid:i}=this.editState();t&&!i&&(this.committed=!1)},...ngDevMode?[{debugName:"resetGuardOnInvalid"}]:[]),this.editorType="text",this.selectOptions=[],this.ariaLabel="Edit cell",this.dateMinWidth=150,this.minDate=null,this.maxDate=null,this.declaredInputs=new Set,this.bodyChildrenAtOpen=null,this.customInputs=B(()=>{let t=this.editState(),i={value:t.currentValue,row:this.row,cell:this.cell,isValid:t.isValid,validationError:t.validationError??null,colWidth:this.colWidth,rowHeight:this.rowHeight,onChange:this.emitChangeBound,commit:this.emitCommitBound,cancel:this.emitCancelBound,moveFocus:this.moveFocusBound},o={};for(let n of Object.keys(i))this.declaredInputs.has(n)&&(o[n]=i[n]);return o},...ngDevMode?[{debugName:"customInputs"}]:[]),this.emitChangeBound=t=>{this.committed=!1,this.emitChange(t)},this.emitCommitBound=()=>this.emitCommit(),this.emitCancelBound=()=>this.emitCancel(),this.moveFocusBound=t=>{this.emitCommit(),this.grid.kernel.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:t,editableOnly:!0})},this.reposition=()=>this.placeOverlay()}ngOnInit(){this.editorType=this.editorConfig?.type??"text",this.customEditor&&this.initCustomEditor();let t=this.grid.kernel.store.read("columns").definitions.find(i=>i.id===this.cell.columnId)?.header;if(t&&(this.ariaLabel=`Edit ${t}`),this.selectOptions=Array.isArray(this.editorConfig?.options)?this.editorConfig.options:[],this.minDate=this.editorConfig?.minDate?Ht(this.editorConfig.minDate):null,this.maxDate=this.editorConfig?.maxDate?Ht(this.editorConfig.maxDate):null,this.editorType==="boolean"&&!this.customEditor){this.emitChange(!this.editState().currentValue);let i=setTimeout(()=>this.emitCommit(),0);this.destroyRef.onDestroy(()=>clearTimeout(i))}this.customEditor||this.warnOnUnrepresentableValue()}initCustomEditor(){let t=_i(this.customEditor);this.declaredInputs=new Set((t?.inputs??[]).map(i=>i.propName)),this.bodyChildrenAtOpen=new Set(Array.from(document.body.children))}handleFocusOut(){clearTimeout(this.focusOutTimer),this.focusOutTimer=setTimeout(()=>{let t=document.activeElement,i=this.wrapperRef?.nativeElement,o=this.overlayRef?.nativeElement;i?.contains(t)||o?.contains(t)||!i&&!o||(Eu(t,this.bodyChildrenAtOpen,this.cell.columnId),this.emitCommit())},0)}ngAfterViewInit(){let t=this.clipRef?.nativeElement;if(!t)return;document.body.appendChild(t),this.placeOverlay(),window.addEventListener("resize",this.reposition),window.addEventListener("scroll",this.reposition,!0),this.inputRef?.nativeElement?.focus()}placeOverlay(){let t=this.wrapperRef?.nativeElement,i=this.clipRef?.nativeElement,o=this.overlayRef?.nativeElement;if(!t||!i||!o)return;let n=xu(t);Object.assign(i.style,{top:`${n.clip.top}px`,left:`${n.clip.left}px`,width:`${Math.max(0,n.clip.right-n.clip.left)}px`,height:`${Math.max(0,n.clip.bottom-n.clip.top)}px`}),Object.assign(o.style,{top:`${n.top-n.clip.top}px`,left:`${n.left-n.clip.left}px`,width:`${n.width}px`})}ngOnDestroy(){clearTimeout(this.focusOutTimer),window.removeEventListener("resize",this.reposition),window.removeEventListener("scroll",this.reposition,!0),this.clipRef?.nativeElement.remove()}handleTextareaKeyDown(t){t.stopPropagation(),t.key==="Enter"&&(t.ctrlKey||t.metaKey)?(t.preventDefault(),this.emitCommit()):t.key==="Escape"?(t.preventDefault(),this.emitCancel()):t.key==="Tab"&&(t.preventDefault(),this.moveFocusBound(t.shiftKey?"prev":"next"))}warnOnUnrepresentableValue(){let{editorType:t,cell:i,editorConfig:o}=this,n=this.grid.kernel.store.read("editing").currentValue;if(!(n==null||n==="")){if(t==="number"&&Number.isNaN(Number(n)))console.warn(`[EliteGrid] The number editor for column "${i.columnId}" received a non-numeric value ${JSON.stringify(n)} \u2014 the input will render blank. Provide a numeric value or use a text editor for this column.`);else if(t==="select"){let r=Array.isArray(o?.options)?o.options:[];r.length>0&&!r.some(l=>String(l.value)===String(n))&&console.warn(`[EliteGrid] The select editor for column "${i.columnId}" received value "${String(n)}", which is not among its options \u2014 no option will appear selected. Add it to the options or clean the data.`)}}}stringValue(){let t=this.editState().currentValue;return t==null?"":String(t)}dateValue(){return Ht(this.editState().currentValue)}optionValue(t){return String(t)}validationError(){return this.editState().validationError??null}showError(){let{isValid:t,validationError:i}=this.editState();return!t&&!!i}baseStyle(){return{width:"100%",height:`${this.rowHeight-4}px`,boxSizing:"border-box",border:this.editState().isValid?"2px solid var(--eg-editor-focus-ring)":"2px solid var(--eg-editor-invalid-ring)",borderRadius:"var(--eg-radius-sm, 4px)",padding:"var(--eg-editor-padding)",fontSize:"var(--eg-editor-font-size)",color:"var(--eg-editor-text)",backgroundColor:"var(--eg-editor-bg)",outline:"none"}}textareaStyle(){return{...this.baseStyle(),height:"auto",minHeight:`${this.rowHeight*3}px`,padding:"var(--eg-editor-textarea-padding)",lineHeight:"1.4",resize:"vertical",whiteSpace:"pre-wrap",boxShadow:"var(--eg-shadow-float)"}}emitChange(t){this.grid.kernel.eventBus.emit(V.EDIT_VALUE_CHANGED,{cell:this.cell,value:t})}onBlur(t){let i=t.target;queueMicrotask(()=>{i.isConnected&&this.emitCommit()})}emitCommit(){this.committed||(this.committed=!0,this.grid.kernel.eventBus.emit(V.EDIT_COMMIT_REQUESTED,{cell:this.cell}))}emitCancel(){this.committed||(this.committed=!0,this.grid.kernel.eventBus.emit(V.EDIT_CANCEL_REQUESTED,{cell:this.cell}))}onDateInput(t){let i=t.target.value;this.emitChange(Cu(i,this.dateTypeSample()))}dateTypeSample(){let t=this.editState().originalValue;if(t!=null&&t!=="")return t;let i=this.grid.kernel.store.read("raw").rows,{cellValue:o}=this.grid.plugins;for(let n=0;n<i.length&&n<200;n++){let r=o.getRawValue(i[n],this.cell.columnId);if(r!=null&&r!=="")return r}return t}onSelectChange(t){let i=this.selectOptions.find(o=>String(o.value)===t);this.emitChange(i?i.value:t)}onNumberInput(t){let i=t.target.value;this.emitChange(dt(this.grid,this.cell.columnId,i))}handleKeyDown(t){if((t.key==="Enter"||t.key==="Escape"||t.key==="Tab")&&t.stopPropagation(),t.key==="Enter")t.preventDefault(),this.emitCommit();else if(t.key==="Escape")t.preventDefault(),this.emitCancel();else if(t.key==="Tab"){if(t.preventDefault(),this.committed)return;if(this.emitCommit(),!this.grid.kernel.store.read("editing").isEditing){this.openNextEditor(t.shiftKey);return}let{eventBus:i}=this.grid.kernel,o=r=>{let l=r.cell;return l?.rowId===this.cell.rowId&&l?.columnId===this.cell.columnId},n=[i.on(V.EDIT_COMMITTED,r=>{o(r)&&(n.forEach(l=>l()),this.openNextEditor(t.shiftKey))}),i.on(V.EDIT_VALIDATION_FAILED,r=>{o(r)&&n.forEach(l=>l())}),i.on(V.EDIT_CANCELLED,r=>{o(r)&&n.forEach(l=>l())})]}}openNextEditor(t){let{grid:i}=this,{kernel:o}=i,n=o.store.read("focus").focusedCell,r=n;for(let l=0;l<500;l++){o.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:t?"prev":"next",editableOnly:!0});let s=o.store.read("focus").focusedCell;if(!s||s.rowId===r?.rowId&&s.columnId===r?.columnId)break;if(Su(i,s.rowId,s.columnId)){o.eventBus.emit(V.EDIT_START_REQUESTED,{cell:s});return}r=s}n&&r!==n&&o.eventBus.emit(V.FOCUS_SET_REQUESTED,{cell:n})}},Oe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Oe,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Oe.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Oe,isStandalone:!0,selector:"eg-grid-cell-editor",inputs:{cell:"cell",editorConfig:"editorConfig",colWidth:"colWidth",rowHeight:"rowHeight",row:"row",customEditor:"customEditor"},host:{styleAttribute:"display: contents"},viewQueries:[{propertyName:"clipRef",first:!0,predicate:["clip"],descendants:!0},{propertyName:"overlayRef",first:!0,predicate:["overlay"],descendants:!0},{propertyName:"wrapperRef",first:!0,predicate:["wrapper"],descendants:!0},{propertyName:"inputRef",first:!0,predicate:["input"],descendants:!0}],ngImport:x,template:`
    @if (customEditor) {
      <!-- Custom editor (A2). Takes over the cell entirely. The wrapper keeps
           the grid's keyboard contract and the commit-on-leave rule, so the
           developer's component only has to render and call onChange/commit.
           An editor that wants a key for itself calls stopPropagation() on its
           own element and the wrapper never sees it. -->
      <div
        #wrapper
        style="position: relative; width: 100%"
        (keydown)="handleKeyDown($event)"
        (focusout)="handleFocusOut()"
      >
        <ng-container *ngComponentOutlet="customEditor; inputs: customInputs()" />
        @if (showError()) {
          <eg-validation-tooltip [message]="validationError()!" [anchor]="wrapper" />
        }
      </div>
    } @else if (editorType === 'textarea') {
      <!-- Textarea (A12). Portalled to <body> (see ngAfterViewInit), because
           the cell is overflow:hidden and a multi-line editor has to be taller
           than the row. The error message rides inside the same box so it
           stays under the textarea rather than under the cell. The clip box
           is what stops it also escaping the GRID. -->
      <div #wrapper style="position: relative; width: 100%">
        <div
          #clip
          [class]="themeClass"
          style="position: fixed; overflow: clip; pointer-events: none; z-index: 9998"
        >
          <div #overlay style="position: absolute; pointer-events: auto">
            <textarea
              #input
              [value]="stringValue()"
              [attr.maxlength]="editorConfig?.maxLength"
              (input)="emitChange($any($event.target).value)"
              (keydown)="handleTextareaKeyDown($event)"
              (focusout)="handleFocusOut()"
              [style]="textareaStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            ></textarea>
            @if (showError()) {
              <div
                role="alert"
                style="background-color: var(--eg-editor-error-bg); color: var(--eg-editor-error-text);
                       font-size: var(--eg-editor-error-font-size); padding: var(--eg-editor-error-padding);
                       border-radius: var(--eg-radius-sm, 4px); margin-top: 2px"
              >{{ validationError() }}</div>
            }
          </div>
        </div>
      </div>
    } @else if (editorType !== 'boolean') {
      <div style="position: relative; width: 100%">
        @switch (editorType) {
          @case ('select') {
            <select
              #input
              egAutoFocus
              (change)="onSelectChange($any($event.target).value)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
              style="cursor: pointer"
            >
              @for (opt of selectOptions; track opt.value) {
                <option
                  [value]="optionValue(opt.value)"
                  [selected]="optionValue(opt.value) === stringValue()"
                >{{ opt.label }}</option>
              }
            </select>
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @case ('date') {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="date"
              [egValue]="dateValue()"
              [attr.min]="minDate"
              [attr.max]="maxDate"
              (input)="onDateInput($event)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [style.min-width.px]="dateMinWidth"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @case ('number') {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="number"
              [egValue]="stringValue()"
              [attr.min]="editorConfig?.min"
              [attr.max]="editorConfig?.max"
              [attr.step]="editorConfig?.step ?? 1"
              (input)="onNumberInput($event)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @default {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="text"
              [egValue]="stringValue()"
              (input)="emitChange($any($event.target).value)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
        }
      </div>
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:lt,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]},{kind:"directive",type:tt,selector:"input[egValue]",inputs:["egValue"]},{kind:"component",type:oo,selector:"eg-validation-tooltip",inputs:["message","anchor"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Oe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:sl,decorators:[{type:ee,args:[{selector:"eg-grid-cell-editor",standalone:!0,imports:[lt,tt,oo,se],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (customEditor) {
      <!-- Custom editor (A2). Takes over the cell entirely. The wrapper keeps
           the grid's keyboard contract and the commit-on-leave rule, so the
           developer's component only has to render and call onChange/commit.
           An editor that wants a key for itself calls stopPropagation() on its
           own element and the wrapper never sees it. -->
      <div
        #wrapper
        style="position: relative; width: 100%"
        (keydown)="handleKeyDown($event)"
        (focusout)="handleFocusOut()"
      >
        <ng-container *ngComponentOutlet="customEditor; inputs: customInputs()" />
        @if (showError()) {
          <eg-validation-tooltip [message]="validationError()!" [anchor]="wrapper" />
        }
      </div>
    } @else if (editorType === 'textarea') {
      <!-- Textarea (A12). Portalled to <body> (see ngAfterViewInit), because
           the cell is overflow:hidden and a multi-line editor has to be taller
           than the row. The error message rides inside the same box so it
           stays under the textarea rather than under the cell. The clip box
           is what stops it also escaping the GRID. -->
      <div #wrapper style="position: relative; width: 100%">
        <div
          #clip
          [class]="themeClass"
          style="position: fixed; overflow: clip; pointer-events: none; z-index: 9998"
        >
          <div #overlay style="position: absolute; pointer-events: auto">
            <textarea
              #input
              [value]="stringValue()"
              [attr.maxlength]="editorConfig?.maxLength"
              (input)="emitChange($any($event.target).value)"
              (keydown)="handleTextareaKeyDown($event)"
              (focusout)="handleFocusOut()"
              [style]="textareaStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            ></textarea>
            @if (showError()) {
              <div
                role="alert"
                style="background-color: var(--eg-editor-error-bg); color: var(--eg-editor-error-text);
                       font-size: var(--eg-editor-error-font-size); padding: var(--eg-editor-error-padding);
                       border-radius: var(--eg-radius-sm, 4px); margin-top: 2px"
              >{{ validationError() }}</div>
            }
          </div>
        </div>
      </div>
    } @else if (editorType !== 'boolean') {
      <div style="position: relative; width: 100%">
        @switch (editorType) {
          @case ('select') {
            <select
              #input
              egAutoFocus
              (change)="onSelectChange($any($event.target).value)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
              style="cursor: pointer"
            >
              @for (opt of selectOptions; track opt.value) {
                <option
                  [value]="optionValue(opt.value)"
                  [selected]="optionValue(opt.value) === stringValue()"
                >{{ opt.label }}</option>
              }
            </select>
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @case ('date') {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="date"
              [egValue]="dateValue()"
              [attr.min]="minDate"
              [attr.max]="maxDate"
              (input)="onDateInput($event)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [style.min-width.px]="dateMinWidth"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @case ('number') {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="number"
              [egValue]="stringValue()"
              [attr.min]="editorConfig?.min"
              [attr.max]="editorConfig?.max"
              [attr.step]="editorConfig?.step ?? 1"
              (input)="onNumberInput($event)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
          @default {
            <input
              #input
              egAutoFocus
              [egAutoFocusSelect]="true"
              type="text"
              [egValue]="stringValue()"
              (input)="emitChange($any($event.target).value)"
              (keydown)="handleKeyDown($event)"
              (blur)="onBlur($event)"
              [style]="baseStyle()"
              [attr.aria-label]="ariaLabel"
              [attr.aria-invalid]="showError() ? 'true' : null"
            />
            @if (showError()) {
              <eg-validation-tooltip [message]="validationError()!" [anchor]="input" />
            }
          }
        }
      </div>
    }
  `}]}],propDecorators:{cell:[{type:M,args:[{required:!0}]}],editorConfig:[{type:M}],colWidth:[{type:M}],rowHeight:[{type:M}],row:[{type:M}],customEditor:[{type:M}],clipRef:[{type:at,args:["clip"]}],overlayRef:[{type:at,args:["overlay"]}],wrapperRef:[{type:at,args:["wrapper"]}],inputRef:[{type:at,args:["input"]}]}});var no={display:"inline-flex",alignItems:"center",justifyContent:"center",height:"32px",minWidth:"32px",padding:"var(--eg-pagination-btn-padding)",borderWidth:"1px",borderStyle:"solid",borderColor:"var(--eg-pagination-btn-border)",borderRadius:"var(--eg-radius-md, 6px)",backgroundColor:"var(--eg-pagination-btn-bg)",color:"var(--eg-pagination-btn-text)",fontSize:"var(--eg-pagination-font-size)",cursor:"pointer",userSelect:"none",transition:"background-color 0.15s, border-color 0.15s",fontFamily:"inherit"},Mu={...no,backgroundColor:"var(--eg-pagination-active-bg)",borderColor:"var(--eg-pagination-active-bg)",color:"var(--eg-pagination-active-text)",fontWeight:"600"},Ru={...no,opacity:"0.4",cursor:"not-allowed"},Fe,al=(Fe=class{constructor(){this.grid=ae(),this.pagination=Qr(this.grid),this.locale=this.grid.locale,this.buttonBase=no,this.activeButton=Mu,this.disabledButton=Ru,this.paginationOptions=this.grid.options.pagination,this.pageSizeOptions=this.paginationOptions?.pageSizeOptions??[10,25,50,100],this.showPageSizeSelector=this.paginationOptions?.showPageSizeSelector??!0,this.showRowCount=this.paginationOptions?.showRowCount??!0,this.showPageNumbers=this.paginationOptions?.showPageNumbers??!0,this.pageSizeChoices=B(()=>{let{pageSize:t}=this.pagination();return this.pageSizeOptions.includes(t)?this.pageSizeOptions:[...this.pageSizeOptions,t].sort((i,o)=>i-o)},...ngDevMode?[{debugName:"pageSizeChoices"}]:[]),this.pageNumbers=B(()=>{let{currentPage:t,totalPages:i}=this.pagination();if(i<=7)return Array.from({length:i},(a,u)=>u+1);let o=[],n=t>3,r=t<i-2;o.push(1),n&&o.push("...");let l=Math.max(2,t-1),s=Math.min(i-1,t+1);for(let a=l;a<=s;a++)o.push(a);return r&&o.push("..."),o.push(i),o},...ngDevMode?[{debugName:"pageNumbers"}]:[])}handlePageChange(t){this.grid.plugins.pagination?.setPage(t)}handlePageSizeChange(t){let i=Number(t.target.value);this.grid.plugins.pagination?.setPageSize(i)}},Fe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Fe,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Fe.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Fe,isStandalone:!0,selector:"[eg-grid-pagination]",host:{styleAttribute:"display: flex; align-items: center; justify-content: space-between; padding: var(--eg-pagination-padding); border-top: var(--eg-pagination-border); background-color: var(--eg-pagination-bg); flex-shrink: 0; gap: 8px; flex-wrap: wrap;",classAttribute:"yg-pagination"},ngImport:x,template:`
    <!-- \u2500\u2500 Left \u2014 row count + page size \u2500\u2500\u2500\u2500\u2500\u2500 -->
    <!-- Both groups wrap: on a phone-width grid the navigation group ran past
         the bar's edge and the Last-page button was cut off. -->
    <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; min-width: 0">
      <!-- Row count -->
      @if (showRowCount && pagination().totalRows > 0) {
        <!-- One string, not fragments: this sentence reorders in most languages. -->
        <span style="font-size: var(--eg-pagination-font-size); color: var(--eg-pagination-text); white-space: nowrap">{{ locale.paginationRowCount(pagination().startRow, pagination().endRow, pagination().totalRows) }}</span>
      }

      <!-- Page size selector -->
      @if (showPageSizeSelector) {
        <div style="display: flex; align-items: center; gap: 6px">
          <span style="font-size: var(--eg-pagination-font-size); color: var(--eg-pagination-text); white-space: nowrap">{{ locale.paginationRowsPerPage }}</span>
          <!-- The visible "Rows per page" text is a sibling <span>, not a
               <label>, so the select needs its own accessible name. -->
          <select
            [attr.aria-label]="locale.paginationRowsPerPage"
            (change)="handlePageSizeChange($event)"
            style="height: 32px; padding: var(--eg-pagination-select-padding);
                   border: 1px solid var(--eg-pagination-btn-border);
                   border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-pagination-btn-bg);
                   color: var(--eg-pagination-btn-text); font-size: var(--eg-pagination-font-size);
                   cursor: pointer; font-family: inherit"
          >
            @for (size of pageSizeChoices(); track size) {
              <option [value]="size" [selected]="size === pagination().pageSize">{{ size }}</option>
            }
          </select>
        </div>
      }
    </div>

    <!-- \u2500\u2500 Right \u2014 page navigation \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-width: 0">
      <button
        type="button"
        (click)="handlePageChange(1)"
        data-eg-page-step="first"
        [disabled]="!pagination().hasPreviousPage"
        [style]="pagination().hasPreviousPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationFirstPage"
        [attr.aria-label]="locale.paginationFirstPage"
      >
        \xAB
      </button>

      <button
        type="button"
        (click)="handlePageChange(pagination().currentPage - 1)"
        data-eg-page-step="prev"
        [disabled]="!pagination().hasPreviousPage"
        [style]="pagination().hasPreviousPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationPreviousPage"
        [attr.aria-label]="locale.paginationPreviousPage"
      >
        \u2039
      </button>

      <!-- Page numbers -->
      @if (showPageNumbers) {
        @for (page of pageNumbers(); track $index) {
          @if (page !== '...') {
            <button
              type="button"
              (click)="handlePageChange(page)"
              [attr.data-eg-page-step]="page"
              [style]="page === pagination().currentPage ? activeButton : buttonBase"
              [attr.aria-label]="locale.paginationPage(page)"
              [attr.aria-current]="page === pagination().currentPage ? 'page' : null"
            >
              {{ page }}
            </button>
          } @else {
            <span
              style="padding: var(--eg-pagination-ellipsis-padding); color: var(--eg-pagination-text);
                     font-size: var(--eg-pagination-font-size); user-select: none"
              >...</span
            >
          }
        }
      }

      <button
        type="button"
        (click)="handlePageChange(pagination().currentPage + 1)"
        data-eg-page-step="next"
        [disabled]="!pagination().hasNextPage"
        [style]="pagination().hasNextPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationNextPage"
        [attr.aria-label]="locale.paginationNextPage"
      >
        \u203A
      </button>

      <button
        type="button"
        (click)="handlePageChange(pagination().totalPages)"
        data-eg-page-step="last"
        [disabled]="!pagination().hasNextPage"
        [style]="pagination().hasNextPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationLastPage"
        [attr.aria-label]="locale.paginationLastPage"
      >
        \xBB
      </button>
    </div>
  `,isInline:!0,changeDetection:x.ChangeDetectionStrategy.OnPush}),Fe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:al,decorators:[{type:ee,args:[{selector:"[eg-grid-pagination]",standalone:!0,changeDetection:J.OnPush,host:{class:"yg-pagination",style:"display: flex; align-items: center; justify-content: space-between; padding: var(--eg-pagination-padding); border-top: var(--eg-pagination-border); background-color: var(--eg-pagination-bg); flex-shrink: 0; gap: 8px; flex-wrap: wrap;"},template:`
    <!-- \u2500\u2500 Left \u2014 row count + page size \u2500\u2500\u2500\u2500\u2500\u2500 -->
    <!-- Both groups wrap: on a phone-width grid the navigation group ran past
         the bar's edge and the Last-page button was cut off. -->
    <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; min-width: 0">
      <!-- Row count -->
      @if (showRowCount && pagination().totalRows > 0) {
        <!-- One string, not fragments: this sentence reorders in most languages. -->
        <span style="font-size: var(--eg-pagination-font-size); color: var(--eg-pagination-text); white-space: nowrap">{{ locale.paginationRowCount(pagination().startRow, pagination().endRow, pagination().totalRows) }}</span>
      }

      <!-- Page size selector -->
      @if (showPageSizeSelector) {
        <div style="display: flex; align-items: center; gap: 6px">
          <span style="font-size: var(--eg-pagination-font-size); color: var(--eg-pagination-text); white-space: nowrap">{{ locale.paginationRowsPerPage }}</span>
          <!-- The visible "Rows per page" text is a sibling <span>, not a
               <label>, so the select needs its own accessible name. -->
          <select
            [attr.aria-label]="locale.paginationRowsPerPage"
            (change)="handlePageSizeChange($event)"
            style="height: 32px; padding: var(--eg-pagination-select-padding);
                   border: 1px solid var(--eg-pagination-btn-border);
                   border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-pagination-btn-bg);
                   color: var(--eg-pagination-btn-text); font-size: var(--eg-pagination-font-size);
                   cursor: pointer; font-family: inherit"
          >
            @for (size of pageSizeChoices(); track size) {
              <option [value]="size" [selected]="size === pagination().pageSize">{{ size }}</option>
            }
          </select>
        </div>
      }
    </div>

    <!-- \u2500\u2500 Right \u2014 page navigation \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-width: 0">
      <button
        type="button"
        (click)="handlePageChange(1)"
        data-eg-page-step="first"
        [disabled]="!pagination().hasPreviousPage"
        [style]="pagination().hasPreviousPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationFirstPage"
        [attr.aria-label]="locale.paginationFirstPage"
      >
        \xAB
      </button>

      <button
        type="button"
        (click)="handlePageChange(pagination().currentPage - 1)"
        data-eg-page-step="prev"
        [disabled]="!pagination().hasPreviousPage"
        [style]="pagination().hasPreviousPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationPreviousPage"
        [attr.aria-label]="locale.paginationPreviousPage"
      >
        \u2039
      </button>

      <!-- Page numbers -->
      @if (showPageNumbers) {
        @for (page of pageNumbers(); track $index) {
          @if (page !== '...') {
            <button
              type="button"
              (click)="handlePageChange(page)"
              [attr.data-eg-page-step]="page"
              [style]="page === pagination().currentPage ? activeButton : buttonBase"
              [attr.aria-label]="locale.paginationPage(page)"
              [attr.aria-current]="page === pagination().currentPage ? 'page' : null"
            >
              {{ page }}
            </button>
          } @else {
            <span
              style="padding: var(--eg-pagination-ellipsis-padding); color: var(--eg-pagination-text);
                     font-size: var(--eg-pagination-font-size); user-select: none"
              >...</span
            >
          }
        }
      }

      <button
        type="button"
        (click)="handlePageChange(pagination().currentPage + 1)"
        data-eg-page-step="next"
        [disabled]="!pagination().hasNextPage"
        [style]="pagination().hasNextPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationNextPage"
        [attr.aria-label]="locale.paginationNextPage"
      >
        \u203A
      </button>

      <button
        type="button"
        (click)="handlePageChange(pagination().totalPages)"
        data-eg-page-step="last"
        [disabled]="!pagination().hasNextPage"
        [style]="pagination().hasNextPage ? buttonBase : disabledButton"
        [attr.title]="locale.paginationLastPage"
        [attr.aria-label]="locale.paginationLastPage"
      >
        \xBB
      </button>
    </div>
  `}]}]});function dl(){let e=typeof window<"u"?window.visualViewport:null;return e?{left:e.offsetLeft,top:e.offsetTop,width:e.width,height:e.height}:{left:0,top:0,width:window.innerWidth,height:window.innerHeight}}var Dt=4,Pt=4,Du=8;function Pu(e,t,i,o=dl()){let{left:n,top:r,width:l,height:s}=o,a=Math.max(n+Pt,Math.min(e.left,n+l-t.width-Du)),u=r+s-e.bottom,c=e.top-r,p=c>=t.height+Dt,h=u>=t.height+Dt,b=(i==="top"?p||c>u:i==="bottom"?!h&&c>u:u<t.height&&c>u)?e.top-t.height-Dt:e.bottom+Dt;return{top:Math.max(r+Pt,Math.min(b,r+s-t.height-Pt)),left:a,maxHeight:Math.max(0,s-2*Pt)}}var $e,ro=($e=class{constructor(){this.draftChange=new Gt,this.apply=new Gt,this.grid=ae(),this.host=W(we),this.destroyRef=W(ve),this.locale=this.grid.locale,this.listHeight=ga,this.draftSignal=U(null,...ngDevMode?[{debugName:"draftSignal"}]:[]),this.entries=U(null,...ngDevMode?[{debugName:"entries"}]:[]),this.query=U("",...ngDevMode?[{debugName:"query"}]:[]),this.checkedEntries=B(()=>{let t=this.entries();return t?va(t,this.draftSignal()):[]},...ngDevMode?[{debugName:"checkedEntries"}]:[]),this.allValues=B(()=>this.checkedEntries().map(t=>t.value),...ngDevMode?[{debugName:"allValues"}]:[]),this.matching=B(()=>Ia(this.checkedEntries(),this.query()),...ngDevMode?[{debugName:"matching"}]:[]),this.shown=B(()=>this.query().trim()===""?this.matching().slice(0,this.config.listLimit):this.matching(),...ngDevMode?[{debugName:"shown"}]:[]),this.selectAll=B(()=>Sa(this.matching()),...ngDevMode?[{debugName:"selectAll"}]:[])}set draft(t){this.draftSignal.set(t)}ngOnInit(){let t=!1;this.destroyRef.onDestroy(()=>{t=!0}),Qi(this.grid,this.columnId).then(i=>{if(t)return;this.entries.set(i);let o=ka(this.columnId,i.length,this.config.listLimit);o&&console.warn(o)})}optionLabel(t){return fa(t,this.config,this.locale)}commit(t){this.draftSignal.set(t),this.draftChange.emit(t)}handleToggle(t){this.commit(Ca(this.draftSignal(),t,this.allValues()))}handleSelectAll(){let t=this.matching().map(i=>i.value);this.commit(Er(this.draftSignal(),t,this.selectAll()!=="all",this.allValues()))}onSearchKeyDown(t){t.key==="Enter"&&this.apply.emit(),t.key==="Escape"&&this.query()!==""&&(t.stopPropagation(),t.target.value="",this.query.set(""))}onListKeyDown(t){let i=Array.from(this.host.nativeElement.querySelectorAll('[role="option"]')),o=i.indexOf(document.activeElement);if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault(),t.stopPropagation();let n=t.key==="ArrowDown"?o+1:o-1;i[Math.max(0,Math.min(i.length-1,n))]?.focus();return}if(t.key==="Home"||t.key==="End"){t.preventDefault(),t.stopPropagation(),(t.key==="Home"?i[0]:i[i.length-1])?.focus();return}if(t.key===" "){t.preventDefault(),t.stopPropagation(),o>=0&&this.handleToggle(this.shown()[o].value);return}if(t.key==="Enter"){t.preventDefault(),t.stopPropagation(),this.apply.emit();return}if(t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey){t.preventDefault(),t.stopPropagation();let n=this.host.nativeElement.querySelector(".yg-set-filter__search");this.query.update(r=>r+t.key),n&&(n.value=this.query(),n.focus())}}},$e.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:$e,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),$e.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:$e,isStandalone:!0,selector:"eg-grid-set-filter",inputs:{columnId:"columnId",config:"config",draft:"draft"},outputs:{draftChange:"draftChange",apply:"apply"},host:{styleAttribute:"display: contents"},ngImport:x,template:`
    <!-- Resolve-then-paint. Rendering the list shell with nothing in it and
         filling it a tick later is the flash this avoids. -->
    @if (entries() === null) {
      <div class="yg-set-filter" style="display: flex; flex-direction: column; gap: 6px">
        <!-- BUG-3: the same box the list will occupy, so resolving an async
             \`filter.values\` does not grow the popover and slide Apply down
             under the cursor. A distinct class, not __list: "no list shell
             while loading" is an asserted contract. -->
        <div
          class="yg-set-filter__loading"
          [style.height.px]="listHeight"
          style="border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px);
                 display: flex; align-items: center; justify-content: center;
                 font-size: var(--eg-set-filter-font-size); color: var(--eg-muted-text)"
        >{{ locale.setFilterLoading }}</div>
      </div>
    } @else {
      <div class="yg-set-filter" style="display: flex; flex-direction: column; gap: 6px">
        @if (config.showSearch) {
          <input
            #search
            egAutoFocus
            class="yg-set-filter__search"
            type="text"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
            (keydown)="onSearchKeyDown($event)"
            [placeholder]="locale.setFilterSearchPlaceholder"
            [attr.aria-label]="locale.setFilterSearchPlaceholder"
            style="width: 100%; height: 30px; padding: var(--eg-set-filter-search-padding);
                   border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px);
                   font-size: var(--eg-set-filter-font-size); color: var(--eg-text);
                   background-color: var(--eg-set-filter-search-bg); box-sizing: border-box;
                   outline: none; font-family: inherit"
          />
        }

        <label
          class="yg-set-filter__selectall"
          style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600;
                 color: var(--eg-muted-text); font-size: var(--eg-set-filter-font-size)"
        >
          <!-- Tri-state: some-but-not-all reads as indeterminate rather than
               unchecked, or clicking it looks like it does nothing. -->
          <input
            type="checkbox"
            [checked]="selectAll() === 'all'"
            [indeterminate]="selectAll() === 'some'"
            (change)="handleSelectAll()"
            style="cursor: pointer"
          />
          {{ locale.setFilterSelectAll }}
        </label>

        <div
          #list
          class="yg-set-filter__list"
          role="listbox"
          aria-multiselectable="true"
          [attr.aria-label]="locale.filterValueLabel"
          (keydown)="onListKeyDown($event)"
          [style.max-height.px]="listHeight"
          style="overflow-y: auto; border: 1px solid var(--eg-popover-border);
                 border-radius: var(--eg-radius-md, 6px); padding: var(--eg-set-filter-list-padding)"
        >
          @if (shown().length === 0) {
            <div
              style="font-size: var(--eg-set-filter-font-size); color: var(--eg-muted-text);
                     padding: var(--eg-set-filter-empty-padding)"
            >{{ locale.setFilterNoMatches }}</div>
          }

          @for (entry of shown(); track entry.value) {
            <div
              class="yg-set-filter__option"
              role="option"
              tabindex="-1"
              [attr.aria-selected]="entry.checked"
              [attr.aria-label]="optionLabel(entry)"
              (click)="handleToggle(entry.value)"
              style="display: flex; align-items: center; gap: 8px;
                     padding: var(--eg-set-filter-option-padding); border-radius: var(--eg-radius-sm, 4px);
                     cursor: pointer; font-size: var(--eg-set-filter-font-size); color: var(--eg-text)"
            >
              <input
                type="checkbox"
                [checked]="entry.checked"
                readonly
                tabindex="-1"
                style="cursor: pointer; pointer-events: none"
              />
              <!-- Its own class so the F1 sentinel sweep can strip it: an
                   option label is the developer's DATA, exactly like a
                   cell's text. -->
              <span
                class="yg-set-filter__value"
                style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                [style.font-style]="entry.value === '' ? 'italic' : null"
                [style.color]="entry.value === '' ? 'var(--eg-muted-text)' : null"
              >{{ entry.value === '' ? locale.setFilterBlanks : entry.value }}</span>
              @if (config.showCounts) {
                <span
                  class="yg-set-filter__count"
                  style="font-size: var(--eg-set-filter-count-font-size);
                         color: var(--eg-set-filter-count-color); font-variant-numeric: tabular-nums"
                >{{ entry.count }}</span>
              }
            </div>
          }
        </div>

        @if (shown().length < matching().length) {
          <span
            class="yg-set-filter__more"
            style="font-size: var(--eg-set-filter-count-font-size); color: var(--eg-set-filter-count-color)"
          >{{ locale.setFilterMore(shown().length, matching().length) }}</span>
        }
      </div>
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:lt,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),$e);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:ro,decorators:[{type:ee,args:[{selector:"eg-grid-set-filter",standalone:!0,imports:[lt],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    <!-- Resolve-then-paint. Rendering the list shell with nothing in it and
         filling it a tick later is the flash this avoids. -->
    @if (entries() === null) {
      <div class="yg-set-filter" style="display: flex; flex-direction: column; gap: 6px">
        <!-- BUG-3: the same box the list will occupy, so resolving an async
             \`filter.values\` does not grow the popover and slide Apply down
             under the cursor. A distinct class, not __list: "no list shell
             while loading" is an asserted contract. -->
        <div
          class="yg-set-filter__loading"
          [style.height.px]="listHeight"
          style="border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px);
                 display: flex; align-items: center; justify-content: center;
                 font-size: var(--eg-set-filter-font-size); color: var(--eg-muted-text)"
        >{{ locale.setFilterLoading }}</div>
      </div>
    } @else {
      <div class="yg-set-filter" style="display: flex; flex-direction: column; gap: 6px">
        @if (config.showSearch) {
          <input
            #search
            egAutoFocus
            class="yg-set-filter__search"
            type="text"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
            (keydown)="onSearchKeyDown($event)"
            [placeholder]="locale.setFilterSearchPlaceholder"
            [attr.aria-label]="locale.setFilterSearchPlaceholder"
            style="width: 100%; height: 30px; padding: var(--eg-set-filter-search-padding);
                   border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px);
                   font-size: var(--eg-set-filter-font-size); color: var(--eg-text);
                   background-color: var(--eg-set-filter-search-bg); box-sizing: border-box;
                   outline: none; font-family: inherit"
          />
        }

        <label
          class="yg-set-filter__selectall"
          style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600;
                 color: var(--eg-muted-text); font-size: var(--eg-set-filter-font-size)"
        >
          <!-- Tri-state: some-but-not-all reads as indeterminate rather than
               unchecked, or clicking it looks like it does nothing. -->
          <input
            type="checkbox"
            [checked]="selectAll() === 'all'"
            [indeterminate]="selectAll() === 'some'"
            (change)="handleSelectAll()"
            style="cursor: pointer"
          />
          {{ locale.setFilterSelectAll }}
        </label>

        <div
          #list
          class="yg-set-filter__list"
          role="listbox"
          aria-multiselectable="true"
          [attr.aria-label]="locale.filterValueLabel"
          (keydown)="onListKeyDown($event)"
          [style.max-height.px]="listHeight"
          style="overflow-y: auto; border: 1px solid var(--eg-popover-border);
                 border-radius: var(--eg-radius-md, 6px); padding: var(--eg-set-filter-list-padding)"
        >
          @if (shown().length === 0) {
            <div
              style="font-size: var(--eg-set-filter-font-size); color: var(--eg-muted-text);
                     padding: var(--eg-set-filter-empty-padding)"
            >{{ locale.setFilterNoMatches }}</div>
          }

          @for (entry of shown(); track entry.value) {
            <div
              class="yg-set-filter__option"
              role="option"
              tabindex="-1"
              [attr.aria-selected]="entry.checked"
              [attr.aria-label]="optionLabel(entry)"
              (click)="handleToggle(entry.value)"
              style="display: flex; align-items: center; gap: 8px;
                     padding: var(--eg-set-filter-option-padding); border-radius: var(--eg-radius-sm, 4px);
                     cursor: pointer; font-size: var(--eg-set-filter-font-size); color: var(--eg-text)"
            >
              <input
                type="checkbox"
                [checked]="entry.checked"
                readonly
                tabindex="-1"
                style="cursor: pointer; pointer-events: none"
              />
              <!-- Its own class so the F1 sentinel sweep can strip it: an
                   option label is the developer's DATA, exactly like a
                   cell's text. -->
              <span
                class="yg-set-filter__value"
                style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                [style.font-style]="entry.value === '' ? 'italic' : null"
                [style.color]="entry.value === '' ? 'var(--eg-muted-text)' : null"
              >{{ entry.value === '' ? locale.setFilterBlanks : entry.value }}</span>
              @if (config.showCounts) {
                <span
                  class="yg-set-filter__count"
                  style="font-size: var(--eg-set-filter-count-font-size);
                         color: var(--eg-set-filter-count-color); font-variant-numeric: tabular-nums"
                >{{ entry.count }}</span>
              }
            </div>
          }
        </div>

        @if (shown().length < matching().length) {
          <span
            class="yg-set-filter__more"
            style="font-size: var(--eg-set-filter-count-font-size); color: var(--eg-set-filter-count-color)"
          >{{ locale.setFilterMore(shown().length, matching().length) }}</span>
        }
      </div>
    }
  `}]}],propDecorators:{columnId:[{type:M,args:[{required:!0}]}],config:[{type:M,args:[{required:!0}]}],draft:[{type:M}],draftChange:[{type:_t}],apply:[{type:_t}]}});var Tu=["a[href]","area[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","iframe","audio[controls]","video[controls]",'[contenteditable]:not([contenteditable="false"])','[tabindex]:not([tabindex^="-"])'].map(e=>`${e}:not([hidden])`).join(",");function Xt(e){return e?Array.from(e.querySelectorAll(Tu)):[]}function Au(e){if(!e)return!1;let t=e.closest(".yg-cell");return t!==null&&t!==e}function Ou(e){let t=e?.closest(".yg-row");return{own:Xt(t?.querySelector(Ei)).length>0,prev:Xt(t?.previousElementSibling?.querySelector(Ei)).length>0}}function Fu(e,t){let i=sa(t);return i?(!t.target?.closest?.('input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable]:not([contenteditable="false"])')&&Mi(e,i,!0)&&t.preventDefault(),!0):!1}function $u(e,t){if(t.key!=="PageDown"&&t.key!=="PageUp")return!1;if(!e.kernel.store.read("focus").focusedCell)return!0;t.preventDefault();let{top:i,bottom:o}=hr(e),{containerHeight:n}=e.kernel.store.read("viewport");return e.kernel.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:t.key==="PageDown"?"pageDown":"pageUp",editableOnly:!1,pageHeight:Math.max(0,n-i-o)}),!0}function zu(e,t){let i=Xt(e);return{atFirstStop:i.length>0&&i[0]===t,atLastStop:i.length>0&&i[i.length-1]===t}}function Bu(e){!e||e.contains(e.ownerDocument.activeElement)||Xt(e)[0]?.focus()}var Mn=["contains","notContains","equals","notEquals","startsWith","endsWith","isEmpty","isNotEmpty"],Lu=["equals","notEquals","greaterThan","greaterThanOrEqual","lessThan","lessThanOrEqual","between","isEmpty","isNotEmpty"],Nu=["equals","notEquals","before","after","between","isEmpty","isNotEmpty"],Hu=["equals","isEmpty","isNotEmpty"],Gu=["isEmpty","isNotEmpty"],_u=["between"];function Vu(e,t,i=0,o=280,n=260){return e?Pu(e.getBoundingClientRect(),{width:n,height:i>0?i:o},t):{top:-9999,left:-9999,maxHeight:dl().height}}var Wu="width: 100%; height: 32px; padding: var(--eg-popover-input-padding); border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px); font-size: var(--eg-popover-font-size); color: var(--eg-text); background-color: var(--eg-popover-bg); box-sizing: border-box; outline: none; font-family: inherit;",qu=0,ze,ul=(ze=class{close(){this.closed.emit(),this.onClose?.()}get box(){return this.boxRef.nativeElement}constructor(){this.placement="auto",this.closed=new Gt,this.onClose=null,this.grid=ae(),this.document=W(Qt),this.uid=`eg-filter-${++qu}`,this.locale=this.grid.locale,this.dialogLabel=this.locale.filterTitle,this.setDraft=U(null,...ngDevMode?[{debugName:"setDraft"}]:[]),this.custom=null,this.customInputs={},this.customParams=null,this.showButtons=!0,this.popoverWidth=260,this.restoreFocus=!0,this.inputStyle=Wu,this.labelStyle="font-size: var(--eg-popover-label-font-size); font-weight: 600; color: var(--eg-muted-text); margin-bottom: 4px; display: block; text-transform: uppercase; letter-spacing: 0.05em;",this.operator=U("",...ngDevMode?[{debugName:"operator"}]:[]),this.value=U("",...ngDevMode?[{debugName:"value"}]:[]),this.valueTo=U("",...ngDevMode?[{debugName:"valueTo"}]:[]),this.betweenError=U(null,...ngDevMode?[{debugName:"betweenError"}]:[]),this.boolValue=U("true",...ngDevMode?[{debugName:"boolValue"}]:[]),this.position=U({top:-9999,left:-9999,maxHeight:0},...ngDevMode?[{debugName:"position"}]:[]),this.operators=Mn,this.inputType="text",this.calculate=()=>{let t=this.box,i=Vu(this.anchor,this.placement,t.offsetHeight,this.filterType==="set"?400:280,this.popoverWidth);if(i.top===-9999){this.position.set(i);return}let o=ll(t);this.position.set({top:i.top-o.y,left:i.left-o.x,maxHeight:i.maxHeight})},this.resizeObserver=null,this.handleClickOutside=t=>{!this.box.contains(t.target)&&!this.anchor?.contains(t.target)&&(this.restoreFocus=!1,this.close())},this.handleDocumentKeyDown=t=>{t.key==="Escape"&&!t.defaultPrevented&&this.close()},ue(()=>{this.custom&&Bu(this.customBodyRef?.nativeElement),this.calculate(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.calculate()),this.resizeObserver.observe(this.box))})}ngOnInit(){let t=this.box;t.classList.add(...Zt(this.grid.options).split(" ").filter(Boolean)),this.document.body.appendChild(t);let i=this.grid.kernel.store.read("columns").definitions.find(a=>a.id===this.columnId)?.header;this.dialogLabel=i?`${this.locale.filterTitle} ${i}`:this.locale.filterTitle;let o=rt(this.grid.options.columns).indexOf(this.columnId),n=o===-1?void 0:this.grid.options.columns[o];this.filterType==="set"&&(this.setConfig=Ir(this.grid.options,n));let r=n?.filter;if(this.popoverWidth=r?.popoverWidth??260,r?.component){this.custom=r.component,this.showButtons=r.buttons!==!1,this.customParams=Ea(this.grid,this.columnId,this.filterType,()=>this.close());let a=new Set((_i(this.custom)?.inputs??[]).map(u=>u.propName));this.customInputs=Object.fromEntries(Object.entries(this.customParams).filter(([u])=>a.has(u)))}let l=this.grid.kernel.store.read("filtered").filterModel.columns[this.columnId];this.setDraft.set(Sr(l)),this.operator.set(l?.operator??this.getDefaultOperator());let s=a=>a==null?"":this.filterType==="date"?Ht(a):String(a);this.value.set(s(l?.value)),this.valueTo.set(s(l?.valueTo)),this.boolValue.set(l?.value!=null?String(l.value):"true"),this.operators={text:Mn,number:Lu,date:Nu,boolean:Hu,set:[]}[this.filterType],this.inputType=this.filterType==="number"?"number":this.filterType==="date"?"date":"text",this.calculate(),window.addEventListener("resize",this.calculate),window.addEventListener("scroll",this.calculate,!0),window.visualViewport?.addEventListener("resize",this.calculate),window.visualViewport?.addEventListener("scroll",this.calculate),document.addEventListener("mousedown",this.handleClickOutside),document.addEventListener("keydown",this.handleDocumentKeyDown)}ngOnDestroy(){let t=this.document.activeElement;this.restoreFocus&&this.anchor?.isConnected&&(!t||t===this.document.body||this.box.contains(t))&&this.anchor.focus({preventScroll:!0}),this.resizeObserver?.disconnect(),this.box.remove(),window.removeEventListener("resize",this.calculate),window.removeEventListener("scroll",this.calculate,!0),window.visualViewport?.removeEventListener("resize",this.calculate),window.visualViewport?.removeEventListener("scroll",this.calculate),document.removeEventListener("mousedown",this.handleClickOutside),document.removeEventListener("keydown",this.handleDocumentKeyDown)}getDefaultOperator(){switch(this.filterType){case"text":return"contains";case"number":return"equals";case"date":return"equals";case"boolean":return"equals";case"set":return"equals"}}operatorLabel(t){return nr(this.locale,t)}needsNoInput(){return Gu.includes(this.operator())}needsTwoInputs(){return _u.includes(this.operator())}handleApply(){if(this.customParams){this.customParams.apply();return}let{grid:t,columnId:i,filterType:o}=this,n=this.operator(),r=this.value(),l=this.valueTo(),s=this.needsNoInput(),a=this.needsTwoInputs();this.betweenError.set(null);let u=t.kernel.store.read("filtered").filterModel;if(o==="set"){let p={...u.columns},h=this.setDraft();h===null?delete p[i]:p[i]=h,t.plugins.filter?.setFilterModel({columns:p}),this.close();return}let c=()=>{let p={...u.columns};delete p[i],t.plugins.filter?.setFilterModel({columns:p}),this.close()};if(!s&&o==="number"){let p=r.trim()==="",h=l.trim()==="";if(a?p&&h:p){c();return}if(a&&(p||h)){this.betweenError.set(this.locale.filterBetweenRequired);return}}if(!s&&o==="text"&&r===""){c();return}if(!s&&o==="date"&&(a?!r&&!l:!r)){c();return}if(a&&o==="number"){let p=dt(t,i,r),h=dt(t,i,l);if(p>h){this.betweenError.set(this.locale.filterFromAfterTo);return}}if(a&&o==="date"&&r&&l){let p=ut(r),h=ut(l);if(p&&h&&p>h){this.betweenError.set(this.locale.filterFromDateAfterTo);return}}s?t.plugins.filter?.setFilterModel({columns:{...u.columns,[i]:{type:o,operator:n}}}):o==="boolean"?t.plugins.filter?.setFilterModel({columns:{...u.columns,[i]:{type:"boolean",operator:n,value:this.boolValue()==="true"}}}):o==="number"?t.plugins.filter?.setFilterModel({columns:{...u.columns,[i]:{type:"number",operator:n,value:dt(t,i,r),...a?{valueTo:dt(t,i,l)}:{}}}}):o==="date"?t.plugins.filter?.setFilterModel({columns:{...u.columns,[i]:{type:"date",operator:n,value:ut(r),...a?{valueTo:ut(l)}:{}}}}):t.plugins.filter?.setFilterModel({columns:{...u.columns,[i]:{type:"text",operator:n,value:r}}}),this.close()}handleClear(){if(this.customParams){this.customParams.clear();return}let i={...this.grid.kernel.store.read("filtered").filterModel.columns};delete i[this.columnId],this.grid.plugins.filter?.setFilterModel({columns:i}),this.close()}trapTab(t){if(t.key!=="Tab")return;let i=Array.from(this.box.querySelectorAll("button, select, input")).filter(l=>!l.disabled);if(i.length===0)return;t.preventDefault();let o=i.indexOf(this.document.activeElement),n=t.shiftKey?-1:1,r=o===-1?t.shiftKey?i.length-1:0:(o+n+i.length)%i.length;i[r].focus()}handleKeyPress(t){t.key==="Enter"&&this.handleApply()}},ze.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:ze,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),ze.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:ze,isStandalone:!0,selector:"[eg-grid-filter-popover]",inputs:{columnId:"columnId",filterType:"filterType",anchor:"anchor",placement:"placement",onClose:"onClose"},outputs:{closed:"closed"},host:{styleAttribute:"display: contents"},viewQueries:[{propertyName:"boxRef",first:!0,predicate:["box"],descendants:!0,static:!0},{propertyName:"customBodyRef",first:!0,predicate:["customBody"],descendants:!0}],ngImport:x,template:`
    <div
      #box
      class="yg-filter-popover"
      role="dialog"
      [attr.aria-label]="dialogLabel"
      (keydown)="trapTab($event)"
      [style.max-height.px]="position().maxHeight"
      [style.top.px]="position().top"
      [style.left.px]="position().left"
      [style.width.px]="popoverWidth"
      style="position: fixed; box-sizing: border-box; background-color: var(--eg-popover-bg);
             border: 1px solid var(--eg-popover-border); border-radius: var(--eg-popover-radius);
             box-shadow: var(--eg-popover-shadow); z-index: 1000; padding: var(--eg-popover-padding);
             display: flex; flex-direction: column; gap: 10px; overflow-y: auto"
    >
    <!-- Header -->
    <div
      style="display: flex; align-items: center; justify-content: space-between;
             padding-bottom: var(--eg-popover-header-padding-bottom);
             border-bottom: 1px solid var(--eg-popover-border)"
    >
      <span style="font-size: var(--eg-popover-font-size); font-weight: 600; color: var(--eg-text)">{{ locale.filterTitle }}</span>
      <button
        type="button"
        [attr.aria-label]="locale.filterClose"
        (click)="close()"
        style="background: none; border: none; cursor: pointer; font-size: var(--eg-popover-close-font-size);
               color: var(--eg-muted-text); padding: var(--eg-popover-close-padding); line-height: 1"
      >
        \u2715
      </button>
    </div>

    <!-- Custom filter component (A4) \u2014 replaces the whole built-in body -->
    @if (custom) {
      <div #customBody class="yg-filter-popover__custom">
        <ng-container *ngComponentOutlet="custom; inputs: customInputs" />
      </div>
    } @else if (filterType === 'set') {
      <!-- Set filter (B2) \u2014 a value list instead of an operator and a box -->
      <eg-grid-set-filter
        [columnId]="columnId"
        [config]="setConfig"
        [draft]="setDraft()"
        (draftChange)="setDraft.set($event)"
        (apply)="handleApply()"
      />
    } @else {
      <!-- Operator selector -->
      <div>
        <label [attr.style]="labelStyle" [attr.for]="uid + '-op'">{{ locale.filterConditionLabel }}</label>
        <select
          [id]="uid + '-op'"
          (change)="operator.set($any($event.target).value)"
          [attr.style]="inputStyle + ' height: 34px;'"
        >
          @for (op of operators; track op) {
            <option [value]="op" [selected]="op === operator()">{{ operatorLabel(op) }}</option>
          }
        </select>
      </div>
    }

    <!-- Value input(s) -->
    @if (!custom && filterType !== 'set' && !needsNoInput()) {
      @if (filterType === 'boolean') {
        <div>
          <label [attr.style]="labelStyle" [attr.for]="uid + '-bool'">{{ locale.filterValueLabel }}</label>
          <select
            [id]="uid + '-bool'"
            (change)="boolValue.set($any($event.target).value)"
            [attr.style]="inputStyle + ' height: 34px;'"
          >
            <option value="true" [selected]="boolValue() === 'true'">{{ locale.filterTrue }}</option>
            <option value="false" [selected]="boolValue() === 'false'">{{ locale.filterFalse }}</option>
          </select>
        </div>
      } @else {
        <div style="display: flex; flex-direction: column; gap: 6px">
          <div>
            <label [attr.style]="labelStyle" [attr.for]="uid + '-value'">{{ needsTwoInputs() ? locale.filterFromLabel : locale.filterValueLabel }}</label>
            <input
              [id]="uid + '-value'"
              egAutoFocus
              [type]="inputType"
              [egValue]="value()"
              (input)="value.set($any($event.target).value)"
              (keydown)="handleKeyPress($event)"
              [placeholder]="needsTwoInputs() ? locale.filterFromPlaceholder : locale.filterValuePlaceholder"
              [attr.style]="inputStyle"
            />
          </div>

          @if (needsTwoInputs()) {
            <div>
              <label [attr.style]="labelStyle" [attr.for]="uid + '-to'">{{ locale.filterToLabel }}</label>
              <input
                [id]="uid + '-to'"
                [type]="inputType"
                [egValue]="valueTo()"
                (input)="valueTo.set($any($event.target).value)"
                (keydown)="handleKeyPress($event)"
                [placeholder]="locale.filterToPlaceholder"
                [attr.style]="inputStyle"
              />
            </div>
          }
        </div>
      }
    }

    <!-- Actions -->
    @if (showButtons) {
    <div style="display: flex; gap: 6px; padding-top: var(--eg-popover-actions-padding-top)">
      <button
        type="button"
        (click)="handleClear()"
        style="flex: 1; height: 32px; border: 1px solid var(--eg-popover-border);
               border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-popover-bg);
               color: var(--eg-muted-text); font-size: var(--eg-popover-font-size);
               cursor: pointer; font-family: inherit"
      >{{ locale.filterClear }}</button>
      <button
        type="button"
        (click)="handleApply()"
        style="flex: 1; height: 32px; border: none; border-radius: var(--eg-radius-md, 6px);
               background-color: var(--eg-primary); color: var(--eg-primary-text);
               font-size: var(--eg-popover-font-size); font-weight: 600; cursor: pointer; font-family: inherit"
      >{{ locale.filterApply }}</button>
    </div>
    }
    @if (betweenError(); as error) {
      <div
        role="alert"
        style="margin-top: 6px; font-size: var(--eg-popover-error-font-size); color: var(--eg-error);
               padding: var(--eg-popover-error-padding)"
      >{{ error }}</div>
    }
    </div>
  `,isInline:!0,dependencies:[{kind:"directive",type:lt,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]},{kind:"directive",type:tt,selector:"input[egValue]",inputs:["egValue"]},{kind:"component",type:ro,selector:"eg-grid-set-filter",inputs:["columnId","config","draft"],outputs:["draftChange","apply"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),ze);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:ul,decorators:[{type:ee,args:[{selector:"[eg-grid-filter-popover]",standalone:!0,imports:[lt,tt,ro,se],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    <div
      #box
      class="yg-filter-popover"
      role="dialog"
      [attr.aria-label]="dialogLabel"
      (keydown)="trapTab($event)"
      [style.max-height.px]="position().maxHeight"
      [style.top.px]="position().top"
      [style.left.px]="position().left"
      [style.width.px]="popoverWidth"
      style="position: fixed; box-sizing: border-box; background-color: var(--eg-popover-bg);
             border: 1px solid var(--eg-popover-border); border-radius: var(--eg-popover-radius);
             box-shadow: var(--eg-popover-shadow); z-index: 1000; padding: var(--eg-popover-padding);
             display: flex; flex-direction: column; gap: 10px; overflow-y: auto"
    >
    <!-- Header -->
    <div
      style="display: flex; align-items: center; justify-content: space-between;
             padding-bottom: var(--eg-popover-header-padding-bottom);
             border-bottom: 1px solid var(--eg-popover-border)"
    >
      <span style="font-size: var(--eg-popover-font-size); font-weight: 600; color: var(--eg-text)">{{ locale.filterTitle }}</span>
      <button
        type="button"
        [attr.aria-label]="locale.filterClose"
        (click)="close()"
        style="background: none; border: none; cursor: pointer; font-size: var(--eg-popover-close-font-size);
               color: var(--eg-muted-text); padding: var(--eg-popover-close-padding); line-height: 1"
      >
        \u2715
      </button>
    </div>

    <!-- Custom filter component (A4) \u2014 replaces the whole built-in body -->
    @if (custom) {
      <div #customBody class="yg-filter-popover__custom">
        <ng-container *ngComponentOutlet="custom; inputs: customInputs" />
      </div>
    } @else if (filterType === 'set') {
      <!-- Set filter (B2) \u2014 a value list instead of an operator and a box -->
      <eg-grid-set-filter
        [columnId]="columnId"
        [config]="setConfig"
        [draft]="setDraft()"
        (draftChange)="setDraft.set($event)"
        (apply)="handleApply()"
      />
    } @else {
      <!-- Operator selector -->
      <div>
        <label [attr.style]="labelStyle" [attr.for]="uid + '-op'">{{ locale.filterConditionLabel }}</label>
        <select
          [id]="uid + '-op'"
          (change)="operator.set($any($event.target).value)"
          [attr.style]="inputStyle + ' height: 34px;'"
        >
          @for (op of operators; track op) {
            <option [value]="op" [selected]="op === operator()">{{ operatorLabel(op) }}</option>
          }
        </select>
      </div>
    }

    <!-- Value input(s) -->
    @if (!custom && filterType !== 'set' && !needsNoInput()) {
      @if (filterType === 'boolean') {
        <div>
          <label [attr.style]="labelStyle" [attr.for]="uid + '-bool'">{{ locale.filterValueLabel }}</label>
          <select
            [id]="uid + '-bool'"
            (change)="boolValue.set($any($event.target).value)"
            [attr.style]="inputStyle + ' height: 34px;'"
          >
            <option value="true" [selected]="boolValue() === 'true'">{{ locale.filterTrue }}</option>
            <option value="false" [selected]="boolValue() === 'false'">{{ locale.filterFalse }}</option>
          </select>
        </div>
      } @else {
        <div style="display: flex; flex-direction: column; gap: 6px">
          <div>
            <label [attr.style]="labelStyle" [attr.for]="uid + '-value'">{{ needsTwoInputs() ? locale.filterFromLabel : locale.filterValueLabel }}</label>
            <input
              [id]="uid + '-value'"
              egAutoFocus
              [type]="inputType"
              [egValue]="value()"
              (input)="value.set($any($event.target).value)"
              (keydown)="handleKeyPress($event)"
              [placeholder]="needsTwoInputs() ? locale.filterFromPlaceholder : locale.filterValuePlaceholder"
              [attr.style]="inputStyle"
            />
          </div>

          @if (needsTwoInputs()) {
            <div>
              <label [attr.style]="labelStyle" [attr.for]="uid + '-to'">{{ locale.filterToLabel }}</label>
              <input
                [id]="uid + '-to'"
                [type]="inputType"
                [egValue]="valueTo()"
                (input)="valueTo.set($any($event.target).value)"
                (keydown)="handleKeyPress($event)"
                [placeholder]="locale.filterToPlaceholder"
                [attr.style]="inputStyle"
              />
            </div>
          }
        </div>
      }
    }

    <!-- Actions -->
    @if (showButtons) {
    <div style="display: flex; gap: 6px; padding-top: var(--eg-popover-actions-padding-top)">
      <button
        type="button"
        (click)="handleClear()"
        style="flex: 1; height: 32px; border: 1px solid var(--eg-popover-border);
               border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-popover-bg);
               color: var(--eg-muted-text); font-size: var(--eg-popover-font-size);
               cursor: pointer; font-family: inherit"
      >{{ locale.filterClear }}</button>
      <button
        type="button"
        (click)="handleApply()"
        style="flex: 1; height: 32px; border: none; border-radius: var(--eg-radius-md, 6px);
               background-color: var(--eg-primary); color: var(--eg-primary-text);
               font-size: var(--eg-popover-font-size); font-weight: 600; cursor: pointer; font-family: inherit"
      >{{ locale.filterApply }}</button>
    </div>
    }
    @if (betweenError(); as error) {
      <div
        role="alert"
        style="margin-top: 6px; font-size: var(--eg-popover-error-font-size); color: var(--eg-error);
               padding: var(--eg-popover-error-padding)"
      >{{ error }}</div>
    }
    </div>
  `}]}],ctorParameters:()=>[],propDecorators:{columnId:[{type:M,args:[{required:!0}]}],filterType:[{type:M,args:[{required:!0}]}],anchor:[{type:M,args:[{required:!0}]}],placement:[{type:M}],closed:[{type:_t}],onClose:[{type:M}],boxRef:[{type:at,args:["box",{static:!0}]}],customBodyRef:[{type:at,args:["customBody"]}]}});var Be,cl=(Be=class{constructor(){this.height=0,this.grid=ae(),this.timer=null,this.value="",this.custom=void 0,this.controlStyle="flex: 1; min-width: 0; height: 24px; padding: var(--eg-floating-filter-control-padding); border: 1px solid var(--eg-floating-filter-border); border-radius: var(--eg-radius-sm, 4px); font-size: var(--eg-floating-filter-font-size); font-family: inherit; font-weight: 400; color: var(--eg-floating-filter-text); background-color: var(--eg-floating-filter-bg); box-sizing: border-box; outline-offset: 1px;"}inputStyle(){return this.controlStyle+`cursor: ${this.cell.readOnly?"pointer":"text"};`+(this.cell.inputType==="date"?"padding-inline-end: 2px;":"")}ngOnChanges(t){t.columnDef&&(this.custom=this.columnDef?.filter?.floatingFilter),this.lastModelValue===void 0?this.value=this.cell.value:this.lastModelValue!==this.cell.value&&this.timer===null&&(this.value=this.cell.value),this.lastModelValue=this.cell.value}ngOnDestroy(){this.cancelPending()}cancelPending(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}apply(t){let i=this.grid.kernel.store.read("filtered").filterModel;Vo(this.grid.plugins,i,this.cell.columnId,Rs(this.cell.type,this.cell.operator,t,this.grid,this.cell.columnId))}commitNow(t){this.cancelPending(),this.value=t,this.apply(t)}onInput(t){if(this.cell.inputType==="date"){this.commitNow(t);return}this.value=t,this.cancelPending();let i=this.grid.options.filtering?.debounceMs??300;if(i<=0){this.apply(t);return}this.timer=setTimeout(()=>{this.timer=null,this.grid.runInZone(()=>this.apply(t))},i)}onKeyDown(t){if(t.key==="Enter"){t.preventDefault(),this.commitNow(t.currentTarget.value);return}t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.commitNow(""))}openPopover(){this.cancelPending(),this.onOpenPopover(this.cell.columnId)}customInputs(){let t=this.cell,i=this.grid.kernel.store.read("filtered").filterModel.columns[t.columnId]??null,o=n=>{let r=this.grid.kernel.store.read("filtered").filterModel;Vo(this.grid.plugins,r,t.columnId,n)};return{columnId:t.columnId,filterType:t.type,filter:i,placeholder:t.placeholder,setFilter:o,clearFilter:()=>o(null),openPopover:()=>this.openPopover()}}},Be.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Be,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Be.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Be,isStandalone:!0,selector:"[eg-floating-filter]",inputs:{cell:"cell",columnDef:"columnDef",height:"height",onOpenPopover:"onOpenPopover"},host:{listeners:{click:"$event.stopPropagation()",mousedown:"$event.stopPropagation()",dblclick:"$event.stopPropagation()"},properties:{"attr.data-eg-floating":"cell.columnId","style.height.px":"height","style.min-height.px":"height"},styleAttribute:"display: flex; align-items: center; gap: 2px; box-sizing: border-box; cursor: auto; user-select: text; font-weight: 400; padding: var(--eg-floating-filter-padding)",classAttribute:"yg-floating-filter"},usesOnChanges:!0,ngImport:x,template:`
    <!-- An empty band \u2014 the column is not filterable, opted out, or carries a
         customFilter with no floating component. It still occupies its slot, or
         the row stops being a row. -->
    @if (cell.control !== 'none') {
      @if (custom) {
        <ng-container *ngComponentOutlet="custom; inputs: customInputs()" />
      } @else if (cell.control === 'select') {
        <select
          class="yg-floating-filter__control"
          [attr.aria-label]="cell.label"
          [style]="controlStyle"
          (change)="commitNow($any($event.target).value)"
        >
          <!-- A discrete choice, not typing \u2014 no debounce. -->
          <option value="" [selected]="value === ''">{{ grid.locale.floatingFilterAll }}</option>
          <option value="true" [selected]="value === 'true'">{{ grid.locale.filterTrue }}</option>
          <option value="false" [selected]="value === 'false'">{{ grid.locale.filterFalse }}</option>
        </select>
      } @else {
        <!-- A read-only cell displays prose \u2014 an operator label or a range \u2014 so
             it is a text box regardless of the column's type. A number input
             silently drops any value that is not a valid number. Read-only,
             never disabled: a disabled input is not focusable, and the popover
             would then be unreachable by keyboard for exactly the columns whose
             filter is most complex. -->
        <input
          class="yg-floating-filter__control"
          [attr.type]="cell.readOnly ? 'text' : cell.inputType"
          [readOnly]="cell.readOnly"
          [egValue]="cell.readOnly ? (cell.summary ?? '') : value"
          [attr.placeholder]="cell.placeholder"
          [attr.aria-label]="cell.label"
          autocomplete="off"
          spellcheck="false"
          [style]="inputStyle()"
          (input)="onInput($any($event.target).value)"
          (keydown)="onKeyDown($event)"
          (focus)="cell.readOnly && openPopover()"
        />
      }

      @if (cell.showButton) {
        <button
          type="button"
          class="yg-floating-filter__button"
          [attr.title]="cell.buttonLabel"
          [attr.aria-label]="cell.buttonLabel"
          aria-haspopup="dialog"
          (click)="openPopover()"
          style="flex-shrink: 0; width: 16px; height: 20px; display: flex; align-items: center;
                 justify-content: center; padding: var(--eg-floating-filter-button-padding);
                 border: none; border-radius: var(--eg-radius-sm, 4px); background: transparent;
                 color: var(--eg-floating-filter-icon-color); cursor: pointer; line-height: 1"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M2 3.5L5 6.5L8 3.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      }
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:tt,selector:"input[egValue]",inputs:["egValue"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Be);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:cl,decorators:[{type:ee,args:[{selector:"[eg-floating-filter]",standalone:!0,imports:[se,tt],changeDetection:J.OnPush,host:{class:"yg-floating-filter","[attr.data-eg-floating]":"cell.columnId","(click)":"$event.stopPropagation()","(mousedown)":"$event.stopPropagation()","(dblclick)":"$event.stopPropagation()",style:"display: flex; align-items: center; gap: 2px; box-sizing: border-box; cursor: auto; user-select: text; font-weight: 400; padding: var(--eg-floating-filter-padding)","[style.height.px]":"height","[style.min-height.px]":"height"},template:`
    <!-- An empty band \u2014 the column is not filterable, opted out, or carries a
         customFilter with no floating component. It still occupies its slot, or
         the row stops being a row. -->
    @if (cell.control !== 'none') {
      @if (custom) {
        <ng-container *ngComponentOutlet="custom; inputs: customInputs()" />
      } @else if (cell.control === 'select') {
        <select
          class="yg-floating-filter__control"
          [attr.aria-label]="cell.label"
          [style]="controlStyle"
          (change)="commitNow($any($event.target).value)"
        >
          <!-- A discrete choice, not typing \u2014 no debounce. -->
          <option value="" [selected]="value === ''">{{ grid.locale.floatingFilterAll }}</option>
          <option value="true" [selected]="value === 'true'">{{ grid.locale.filterTrue }}</option>
          <option value="false" [selected]="value === 'false'">{{ grid.locale.filterFalse }}</option>
        </select>
      } @else {
        <!-- A read-only cell displays prose \u2014 an operator label or a range \u2014 so
             it is a text box regardless of the column's type. A number input
             silently drops any value that is not a valid number. Read-only,
             never disabled: a disabled input is not focusable, and the popover
             would then be unreachable by keyboard for exactly the columns whose
             filter is most complex. -->
        <input
          class="yg-floating-filter__control"
          [attr.type]="cell.readOnly ? 'text' : cell.inputType"
          [readOnly]="cell.readOnly"
          [egValue]="cell.readOnly ? (cell.summary ?? '') : value"
          [attr.placeholder]="cell.placeholder"
          [attr.aria-label]="cell.label"
          autocomplete="off"
          spellcheck="false"
          [style]="inputStyle()"
          (input)="onInput($any($event.target).value)"
          (keydown)="onKeyDown($event)"
          (focus)="cell.readOnly && openPopover()"
        />
      }

      @if (cell.showButton) {
        <button
          type="button"
          class="yg-floating-filter__button"
          [attr.title]="cell.buttonLabel"
          [attr.aria-label]="cell.buttonLabel"
          aria-haspopup="dialog"
          (click)="openPopover()"
          style="flex-shrink: 0; width: 16px; height: 20px; display: flex; align-items: center;
                 justify-content: center; padding: var(--eg-floating-filter-button-padding);
                 border: none; border-radius: var(--eg-radius-sm, 4px); background: transparent;
                 color: var(--eg-floating-filter-icon-color); cursor: pointer; line-height: 1"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M2 3.5L5 6.5L8 3.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      }
    }
  `}]}],propDecorators:{cell:[{type:M,args:[{required:!0}]}],columnDef:[{type:M}],height:[{type:M}],onOpenPopover:[{type:M,args:[{required:!0}]}]}});var Rn=30,Dn=420,ju=150,Le,It=(Le=class{constructor(){this.itemsSig=U([],...ngDevMode?[{debugName:"itemsSig"}]:[]),this.scrollBehavior="follow",this.width=220,this.restoreFocus=null,this.grid=ae(),this.host=W(we),this.doc=W(Qt),this.injector=W(wt),this.itemHeight=Rn,this.themeClasses=Zt(this.grid.options),this.expanded=U(!1,...ngDevMode?[{debugName:"expanded"}]:[]),this.activeIndex=U(0,...ngDevMode?[{debugName:"activeIndex"}]:[]),this.position=U(zo,...ngDevMode?[{debugName:"position"}]:[]),this.rows=B(()=>{let t=this.expanded(),i=[];for(let o of this.itemsSig())if(i.push({kind:"item",item:o,disabled:o.disabled===!0}),o.columns&&t)for(let n of o.columns)i.push({kind:"entry",entry:n,disabled:n.disabled});return i},...ngDevMode?[{debugName:"rows"}]:[]),this.view=B(()=>{let t=this.expanded(),i=-1,o=!1;return this.itemsSig().map(n=>{i++;let r=n.separator===!0&&o;o=!0;let l={item:n,index:i,disabled:n.disabled===!0,showRule:r,isChooser:n.columns!=null,columns:[]};return n.columns&&t&&(l.columns=n.columns.map(s=>({entry:s,index:++i}))),l})},...ngDevMode?[{debugName:"view"}]:[]),this.boxStyle=B(()=>{let t=this.position();return{position:"fixed",top:`${t.top}px`,left:`${t.left}px`,zIndex:1e3,minWidth:`${this.width}px`,maxHeight:`${t.maxHeight??Dn}px`,overflowY:"auto",padding:"var(--eg-menu-padding)",backgroundColor:"var(--eg-menu-bg)",border:"1px solid var(--eg-menu-border)",borderRadius:"var(--eg-menu-radius)",boxShadow:"var(--eg-menu-shadow)",fontSize:"var(--eg-menu-font-size)",color:"var(--eg-menu-text)"}},...ngDevMode?[{debugName:"boxStyle"}]:[]),this.onResize=()=>this.position.set(this.place()),this.docX=0,this.docY=0,this.onScroll=t=>{if(t.target===this.doc){if(window.scrollX===this.docX&&window.scrollY===this.docY)return;this.docX=window.scrollX,this.docY=window.scrollY}if(this.scrollBehavior==="close"){if(performance.now()-this.openedAt<ju)return;this.closeAndRestoreFocus()}else this.position.set(this.place())},this.openedAt=0,this.onClickOutside=t=>{let i=this.anchor,o=t.target;this.host.nativeElement.contains(o)||i.kind==="element"&&i.el?.contains(o)||this.onClose()}}set items(t){this.itemsSig.set(t)}place(){let t=this.anchor,i={width:window.innerWidth,height:window.innerHeight},o={width:this.width,height:Math.min(this.rows().length*Rn+16,Dn)};if(t.kind==="point")return cs({x:t.x,y:t.y},o,i);if(!t.el)return zo;let n=t.el.getBoundingClientRect();return us({top:n.top,left:n.left,bottom:n.bottom,right:n.right},o,i,"auto")}ngOnInit(){this.doc.body.appendChild(this.host.nativeElement),this.openedAt=performance.now(),this.docX=window.scrollX,this.docY=window.scrollY,this.position.set(this.place());let t=this.rows().findIndex(i=>!i.disabled);this.activeIndex.set(t===-1?0:t),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.onScroll,!0),this.doc.addEventListener("mousedown",this.onClickOutside),ue(()=>this.focusActive(),{injector:this.injector})}ngOnDestroy(){window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.onScroll,!0),this.doc.removeEventListener("mousedown",this.onClickOutside),this.host.nativeElement.remove()}asContent(t){return t}itemClass(t){return[`${this.classPrefix}__item`,t.disabled?`${this.classPrefix}__item--disabled`:"",t.item.checked?`${this.classPrefix}__item--checked`:""].filter(Boolean).join(" ")}focusActive(){this.host.nativeElement.querySelectorAll("[data-eg-menu-row]")[this.activeIndex()]?.focus()}setActive(t){this.activeIndex.set(t),ue(()=>this.focusActive(),{injector:this.injector})}closeAndRestoreFocus(){this.onClose(),this.restoreFocus?this.restoreFocus():this.anchor.kind==="element"&&this.anchor.el?.focus()}activate(t){if(t.disabled)return;if(t.kind==="entry"){t.entry.toggle();return}let{item:i}=t;if(i.columns){this.expanded.update(o=>!o),ue(()=>this.position.set(this.place()),{injector:this.injector});return}this.onActivate(i,()=>this.closeAndRestoreFocus()),i.keepOpen||this.closeAndRestoreFocus()}move(t,i){let o=this.rows(),n=t;for(let r=0;r<o.length;r++)if(n=(n+i+o.length)%o.length,!o[n].disabled)return n;return t}onKeyDown(t){["ArrowDown","ArrowUp","Home","End","Escape","Tab","Enter"," "].includes(t.key)&&t.stopPropagation();let o=this.rows();switch(t.key){case"ArrowDown":t.preventDefault(),this.setActive(this.move(this.activeIndex(),1));break;case"ArrowUp":t.preventDefault(),this.setActive(this.move(this.activeIndex(),-1));break;case"Home":t.preventDefault(),this.setActive(this.move(o.length-1,1));break;case"End":t.preventDefault(),this.setActive(this.move(0,-1));break;case"Escape":t.preventDefault(),this.closeAndRestoreFocus();break;case"Tab":this.closeAndRestoreFocus();break;case"Enter":case" ":{t.preventDefault();let n=o[this.activeIndex()];n&&this.activate(n);break}}}},Le.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Le,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Le.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Le,isStandalone:!0,selector:"[eg-grid-menu]",inputs:{items:"items",ariaLabel:"ariaLabel",anchor:"anchor",scrollBehavior:"scrollBehavior",classPrefix:"classPrefix",itemDataAttr:"itemDataAttr",width:"width",onClose:"onClose",onActivate:"onActivate",restoreFocus:"restoreFocus"},host:{attributes:{role:"menu"},listeners:{keydown:"onKeyDown($event)"},properties:{class:"classPrefix + ' ' + themeClasses","attr.aria-label":"ariaLabel",style:"boxStyle()"}},ngImport:x,template:`
    @for (vm of view(); track vm.item.id) {
      <div
        data-eg-menu-row
        [class]="itemClass(vm)"
        [attr.role]="vm.item.checked === undefined ? 'menuitem' : 'menuitemradio'"
        [attr.aria-checked]="vm.item.checked === undefined ? null : vm.item.checked"
        [attr.aria-disabled]="vm.disabled ? true : null"
        [attr.aria-expanded]="vm.isChooser ? expanded() : null"
        [attr.tabindex]="vm.index === activeIndex() ? 0 : -1"
        [attr.data-context-menu-item]="itemDataAttr === 'data-context-menu-item' ? vm.item.id : null"
        [attr.data-column-menu-item]="itemDataAttr === 'data-column-menu-item' ? vm.item.id : null"
        (click)="activate({ kind: 'item', item: vm.item, disabled: vm.disabled })"
        (mouseenter)="!vm.disabled && setActive(vm.index)"
        style="display: flex; align-items: center; gap: 8px; outline: none;
               padding: var(--eg-menu-item-padding)"
        [style.height.px]="itemHeight"
        [style.cursor]="vm.disabled ? 'default' : 'pointer'"
        [style.opacity]="vm.disabled ? 0.45 : 1"
        [style.border-top]="vm.showRule ? 'var(--eg-menu-separator)' : null"
        [style.background-color]="vm.index === activeIndex() && !vm.disabled ? 'var(--eg-menu-item-hover-bg)' : null"
      >
        <span style="width: 14px; display: flex; flex-shrink: 0; color: var(--eg-primary)">
          @if (vm.item.checked) {
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor"
                 stroke-width="2" aria-hidden="true">
              <path d="M2.5 6.5L5 9L9.5 3.5" />
            </svg>
          } @else if (vm.item.icon) {
            <eg-content-outlet [content]="asContent(vm.item.icon)" />
          }
        </span>
        <span style="flex: 1">{{ vm.item.label }}</span>
        @if (vm.isChooser) {
          <span aria-hidden="true" style="opacity: 0.6">{{ expanded() ? '\u25B4' : '\u25BE' }}</span>
        }
      </div>

      <!-- \u2500\u2500 The chooser, expanded inline \u2500\u2500
           Every column the developer defined, never the rendered window \u2014 core's
           buildColumnChooserEntries owns that rule. -->
      @if (vm.isChooser && expanded()) {
        <div [class]="classPrefix + '__columns'">
          @for (c of vm.columns; track c.entry.columnId) {
            <div
              data-eg-menu-row
              [class]="classPrefix + '__column'"
              role="menuitemcheckbox"
              [attr.aria-checked]="c.entry.checked"
              [attr.aria-disabled]="c.entry.disabled ? true : null"
              [attr.tabindex]="c.index === activeIndex() ? 0 : -1"
              [attr.data-column-menu-column]="c.entry.columnId"
              (click)="activate({ kind: 'entry', entry: c.entry, disabled: c.entry.disabled })"
              (mouseenter)="!c.entry.disabled && setActive(c.index)"
              style="display: flex; align-items: center; gap: 8px; outline: none;
                     padding: var(--eg-menu-checkable-item-padding)"
              [style.height.px]="itemHeight"
              [style.cursor]="c.entry.disabled ? 'default' : 'pointer'"
              [style.opacity]="c.entry.disabled ? 0.45 : 1"
              [style.background-color]="c.index === activeIndex() && !c.entry.disabled ? 'var(--eg-menu-item-hover-bg)' : null"
            >
              <input
                type="checkbox"
                readonly
                [checked]="c.entry.checked"
                tabindex="-1"
                aria-hidden="true"
                style="width: 14px; height: 14px; accent-color: var(--eg-primary); pointer-events: none"
              />
              <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ c.entry.label }}</span>
            </div>
          }
        </div>
      }
    }
  `,isInline:!0,dependencies:[{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Le);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:It,decorators:[{type:ee,args:[{selector:"[eg-grid-menu]",standalone:!0,imports:[de],changeDetection:J.OnPush,host:{"[class]":"classPrefix + ' ' + themeClasses",role:"menu","[attr.aria-label]":"ariaLabel","[style]":"boxStyle()","(keydown)":"onKeyDown($event)"},template:`
    @for (vm of view(); track vm.item.id) {
      <div
        data-eg-menu-row
        [class]="itemClass(vm)"
        [attr.role]="vm.item.checked === undefined ? 'menuitem' : 'menuitemradio'"
        [attr.aria-checked]="vm.item.checked === undefined ? null : vm.item.checked"
        [attr.aria-disabled]="vm.disabled ? true : null"
        [attr.aria-expanded]="vm.isChooser ? expanded() : null"
        [attr.tabindex]="vm.index === activeIndex() ? 0 : -1"
        [attr.data-context-menu-item]="itemDataAttr === 'data-context-menu-item' ? vm.item.id : null"
        [attr.data-column-menu-item]="itemDataAttr === 'data-column-menu-item' ? vm.item.id : null"
        (click)="activate({ kind: 'item', item: vm.item, disabled: vm.disabled })"
        (mouseenter)="!vm.disabled && setActive(vm.index)"
        style="display: flex; align-items: center; gap: 8px; outline: none;
               padding: var(--eg-menu-item-padding)"
        [style.height.px]="itemHeight"
        [style.cursor]="vm.disabled ? 'default' : 'pointer'"
        [style.opacity]="vm.disabled ? 0.45 : 1"
        [style.border-top]="vm.showRule ? 'var(--eg-menu-separator)' : null"
        [style.background-color]="vm.index === activeIndex() && !vm.disabled ? 'var(--eg-menu-item-hover-bg)' : null"
      >
        <span style="width: 14px; display: flex; flex-shrink: 0; color: var(--eg-primary)">
          @if (vm.item.checked) {
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor"
                 stroke-width="2" aria-hidden="true">
              <path d="M2.5 6.5L5 9L9.5 3.5" />
            </svg>
          } @else if (vm.item.icon) {
            <eg-content-outlet [content]="asContent(vm.item.icon)" />
          }
        </span>
        <span style="flex: 1">{{ vm.item.label }}</span>
        @if (vm.isChooser) {
          <span aria-hidden="true" style="opacity: 0.6">{{ expanded() ? '\u25B4' : '\u25BE' }}</span>
        }
      </div>

      <!-- \u2500\u2500 The chooser, expanded inline \u2500\u2500
           Every column the developer defined, never the rendered window \u2014 core's
           buildColumnChooserEntries owns that rule. -->
      @if (vm.isChooser && expanded()) {
        <div [class]="classPrefix + '__columns'">
          @for (c of vm.columns; track c.entry.columnId) {
            <div
              data-eg-menu-row
              [class]="classPrefix + '__column'"
              role="menuitemcheckbox"
              [attr.aria-checked]="c.entry.checked"
              [attr.aria-disabled]="c.entry.disabled ? true : null"
              [attr.tabindex]="c.index === activeIndex() ? 0 : -1"
              [attr.data-column-menu-column]="c.entry.columnId"
              (click)="activate({ kind: 'entry', entry: c.entry, disabled: c.entry.disabled })"
              (mouseenter)="!c.entry.disabled && setActive(c.index)"
              style="display: flex; align-items: center; gap: 8px; outline: none;
                     padding: var(--eg-menu-checkable-item-padding)"
              [style.height.px]="itemHeight"
              [style.cursor]="c.entry.disabled ? 'default' : 'pointer'"
              [style.opacity]="c.entry.disabled ? 0.45 : 1"
              [style.background-color]="c.index === activeIndex() && !c.entry.disabled ? 'var(--eg-menu-item-hover-bg)' : null"
            >
              <input
                type="checkbox"
                readonly
                [checked]="c.entry.checked"
                tabindex="-1"
                aria-hidden="true"
                style="width: 14px; height: 14px; accent-color: var(--eg-primary); pointer-events: none"
              />
              <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ c.entry.label }}</span>
            </div>
          }
        </div>
      }
    }
  `}]}],propDecorators:{items:[{type:M,args:[{required:!0}]}],ariaLabel:[{type:M,args:[{required:!0}]}],anchor:[{type:M,args:[{required:!0}]}],scrollBehavior:[{type:M}],classPrefix:[{type:M,args:[{required:!0}]}],itemDataAttr:[{type:M,args:[{required:!0}]}],width:[{type:M}],onClose:[{type:M,args:[{required:!0}]}],onActivate:[{type:M,args:[{required:!0}]}],restoreFocus:[{type:M}]}});var Ne,hl=(Ne=class{constructor(){this.anchor=null,this.grid=ae(),this.columns=io(this.grid),this.sorted=Zr(this.grid),this.columnIdSig=U("",...ngDevMode?[{debugName:"columnIdSig"}]:[]),this.api=Ct(this.grid),this.items=B(()=>{this.columns(),this.sorted();let t=this.columnIdSig();return t?ss(this.grid,t,this.api,{close:this.onClose,openFilter:this.onOpenFilter}):[]},...ngDevMode?[{debugName:"items"}]:[]),this.header=B(()=>this.columns().definitions.find(t=>t.id===this.columnIdSig())?.header??"",...ngDevMode?[{debugName:"header"}]:[]),this.restoreToAnchor=()=>this.anchor?.focus(),this.handleActivate=(t,i)=>{let{action:o}=t;!o||!this.columnDef||o({column:this.columnDef,columnId:this.columnId,api:this.api,close:i})}}get menuAnchor(){return this.anchorPoint?{kind:"point",x:this.anchorPoint.x,y:this.anchorPoint.y}:{kind:"element",el:this.anchor}}ngOnChanges(){this.columnDef=et(this.grid.options.columns,this.columnId),this.columnIdSig.set(this.columnId)}},Ne.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ne,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ne.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Ne,isStandalone:!0,selector:"eg-grid-column-menu",inputs:{columnId:"columnId",anchor:"anchor",anchorPoint:"anchorPoint",onClose:"onClose",onOpenFilter:"onOpenFilter"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:x,template:`
    <div
      eg-grid-menu
      [items]="items()"
      [ariaLabel]="grid.locale.headerColumnMenu(header())"
      [anchor]="menuAnchor"
      [scrollBehavior]="anchorPoint ? 'close' : 'follow'"
      classPrefix="yg-column-menu"
      itemDataAttr="data-column-menu-item"
      [onClose]="onClose"
      [onActivate]="handleActivate"
      [restoreFocus]="anchorPoint ? restoreToAnchor : null"
    ></div>
  `,isInline:!0,dependencies:[{kind:"component",type:It,selector:"[eg-grid-menu]",inputs:["items","ariaLabel","anchor","scrollBehavior","classPrefix","itemDataAttr","width","onClose","onActivate","restoreFocus"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ne);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:hl,decorators:[{type:ee,args:[{selector:"eg-grid-column-menu",standalone:!0,imports:[It],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    <div
      eg-grid-menu
      [items]="items()"
      [ariaLabel]="grid.locale.headerColumnMenu(header())"
      [anchor]="menuAnchor"
      [scrollBehavior]="anchorPoint ? 'close' : 'follow'"
      classPrefix="yg-column-menu"
      itemDataAttr="data-column-menu-item"
      [onClose]="onClose"
      [onActivate]="handleActivate"
      [restoreFocus]="anchorPoint ? restoreToAnchor : null"
    ></div>
  `}]}],propDecorators:{columnId:[{type:M,args:[{required:!0}]}],anchor:[{type:M}],anchorPoint:[{type:M}],onClose:[{type:M,args:[{required:!0}]}],onOpenFilter:[{type:M,args:[{required:!0}]}]}});var He,pl=(He=class{constructor(){this.grid=ae(),this.handleActivate=(t,i)=>{let{action:o}=t;o&&o({target:this.target,api:Ct(this.grid),close:i})},this.restoreFocus=()=>{let{focusedCell:t}=this.grid.kernel.store.read("focus"),i=this.container;if(!t||!i){i?.focus();return}(i.querySelector(Ni(t.rowId,String(t.columnId)))??i).focus()}}get menuItems(){return this.items}get anchor(){return{kind:"point",x:this.x,y:this.y}}},He.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:He,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),He.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:He,isStandalone:!0,selector:"eg-grid-context-menu",inputs:{items:"items",target:"target",x:"x",y:"y",container:"container",onClose:"onClose"},host:{styleAttribute:"display: contents"},ngImport:x,template:`
    <div
      eg-grid-menu
      [items]="menuItems"
      [ariaLabel]="grid.locale.contextMenuLabel"
      [anchor]="anchor"
      scrollBehavior="close"
      classPrefix="yg-context-menu"
      itemDataAttr="data-context-menu-item"
      [onClose]="onClose"
      [onActivate]="handleActivate"
      [restoreFocus]="restoreFocus"
    ></div>
  `,isInline:!0,dependencies:[{kind:"component",type:It,selector:"[eg-grid-menu]",inputs:["items","ariaLabel","anchor","scrollBehavior","classPrefix","itemDataAttr","width","onClose","onActivate","restoreFocus"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),He);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:pl,decorators:[{type:ee,args:[{selector:"eg-grid-context-menu",standalone:!0,imports:[It],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    <div
      eg-grid-menu
      [items]="menuItems"
      [ariaLabel]="grid.locale.contextMenuLabel"
      [anchor]="anchor"
      scrollBehavior="close"
      classPrefix="yg-context-menu"
      itemDataAttr="data-context-menu-item"
      [onClose]="onClose"
      [onActivate]="handleActivate"
      [restoreFocus]="restoreFocus"
    ></div>
  `}]}],propDecorators:{items:[{type:M,args:[{required:!0}]}],target:[{type:M,args:[{required:!0}]}],x:[{type:M,args:[{required:!0}]}],y:[{type:M,args:[{required:!0}]}],container:[{type:M,args:[{required:!0}]}],onClose:[{type:M,args:[{required:!0}]}]}});var Hi="data-yg-print-alone",gl="data-yg-print-replaced",fl="data-yg-print-unclipped",Uu=`
.yg-print { display: none }
@media print {
  .yg-print { display: block; color: #000; background: #fff; color-scheme: light }
  .yg-print table { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 9pt }
  .yg-print caption { text-align: start; font-size: 14pt; font-weight: 600; padding-bottom: 8pt }
  .yg-print thead { display: table-header-group }
  .yg-print tr { break-inside: avoid }
  .yg-print th, .yg-print td {
    border: 1px solid #bbb; padding: 3pt 5pt; text-align: start;
    vertical-align: top; overflow-wrap: anywhere; font-weight: 400 }
  .yg-print th, .yg-print__group td { font-weight: 600 }
  .yg-print__note { margin-top: 6pt; font-size: 9pt }
  html[${Hi}] body > :not(.yg-print) { display: none !important }
  [${gl}] { display: none !important }
  [${fl}] {
    height: auto !important; max-height: none !important;
    overflow: visible !important; contain: none !important }
}`;function Pn(e,t,i){let o=(p,h,f)=>{let b=document.createElement(h);return f!==void 0&&(b.textContent=f),p.appendChild(b)},n=document.createElement("div");n.className="yg-print";let{fontFamily:r,direction:l}=getComputedStyle(i);n.style.fontFamily=r,n.dir=l,o(n,"style",Uu);let s=o(n,"table");t&&o(s,"caption",t);let a=o(s,"colgroup");for(let p of e.widths)o(a,"col").style.width=`${p}%`;let u=o(s,"thead");for(let p of e.head){let h=o(u,"tr");for(let f of p){let b=o(h,"th",f.text);b.colSpan=f.colSpan,b.scope=f.colSpan>1?"colgroup":"col"}}let c=o(s,"tbody");for(let p of e.body){let h=o(c,"tr");p.level!==void 0&&(h.className="yg-print__group"),p.cells.forEach((f,b)=>{let g=o(h,"td",f.text);f.colSpan>1&&(g.colSpan=f.colSpan),b===0&&p.level>0&&(g.style.paddingInlineStart=`${5+p.level*12}pt`)})}return e.note&&(o(n,"div",e.note).className="yg-print__note"),n}function Ku(e,t){let i=[],o=()=>{for(let a of i)a();i=[]},n=(a,u)=>{a.setAttribute(u,""),i.push(()=>a.removeAttribute(u))},r=(a,u)=>{u(),i.push(()=>a.remove());for(let c=a.parentElement;c;c=c.parentElement)n(c,fl)},l={print(a){o();let u=Pn(cn(e,a),a.title,t);if(r(u,()=>document.body.appendChild(u)),n(document.documentElement,Hi),a.title){let c=document.title;document.title=a.title,i.push(()=>{document.title=c})}window.print()}},s=()=>{if(document.documentElement.hasAttribute(Hi)||e.options.print?.shortcut===!1||(o(),!t.querySelector(".yg-body")?.getClientRects().length))return;let a=cn(e,{scope:e.options.pagination?.enabled?"page":"filtered"},od);if(a.body.length===0)return;let u=Pn(a,void 0,t);r(u,()=>t.after(u)),n(t,gl)};return e.print=l,window.addEventListener("beforeprint",s),window.addEventListener("afterprint",o),()=>{o(),window.removeEventListener("beforeprint",s),window.removeEventListener("afterprint",o),e.print===l&&(e.print=null)}}var fi="data-yg-reorder-root",Tt="data-yg-reorder-active",mi=".yg-header-cell[aria-colindex]",At=".yg-header-band-cell[aria-colindex]",Xu='.yg-resize-handle, .yg-floating-filter, button, input, select, textarea, a[href], [role="button"], [contenteditable]',Yu=5,Tn=40,An=12;function Qu(e,t){t.setAttribute(fi,"");let i=null,o=h=>e.kernel.store.read("viewport").visibleColumnIds[Number(h.getAttribute("aria-colindex"))-1-bt(e)],n=h=>{let f=o(h),{definitions:b,groups:g}=e.kernel.store.read("columns"),m=b.find(d=>d.id===f);if(!m)return;if(!h.matches(At))return{ids:[m.id],label:m.header};let v=Number(h.parentElement?.getAttribute("aria-rowindex"))-1,y=m.groupPath?.[v];return y===void 0?void 0:{ids:rr(e,y),label:g.get(y)?.header??y,groupId:y}},r=h=>{let f=h?.closest?.(`${mi},${At}`);return f&&f.closest(`[${fi}]`)===t?f:null},l=()=>t.querySelector(".yg-header"),s=(h,f)=>{let b=f.getBoundingClientRect();if(h.ghost.style.left=`${h.x+12}px`,h.ghost.style.top=`${h.y+12}px`,h.target=null,h.line.style.display="none",h.y<b.top||h.y>b.bottom)return;let g=getComputedStyle(f).direction==="rtl"?-1:1,m=N=>g===1?[N.left,N.right]:[-N.right,-N.left],v=e.kernel.store.read("columns").definitions,y=N=>v.find(q=>q.id===N)?.pinned??null,d=new Map,[w,E]=m(b),[k,S]=[w,E];l()?.querySelectorAll(mi).forEach(N=>{let q=o(N);if(q===void 0)return;let Q=m(N.getBoundingClientRect()),Y=y(q);d.set(q,Q),Y==="left"?k=Math.max(k,Q[1]):Y==="right"&&(S=Math.min(S,Q[0]))});let P=g*h.x,R=P<k?"left":P>S?"right":null,T=h.slots.some(N=>N.pinned===R)?R:h.home;h.zone=T;let{columnMenuPinLeft:$,columnMenuPinRight:A,columnMenuUnpin:L}=e.locale;h.ghost.textContent=T===h.home?h.moving.label:`${h.moving.label} \u2014 ${T==="left"?$:T==="right"?A:L}`,T==="left"?[k,S]=[w,k]:T==="right"&&([k,S]=[S,E]);let O=Math.min(S,Math.max(k,P)),_=1/0,H=0;for(let N of h.slots){if(N.pinned!==T)continue;let q=N.prev!==null?d.get(N.prev)?.[1]:void 0,Q=N.next!==null?d.get(N.next)?.[0]:void 0,Y,ce=0;if(N.current){let oe=h.moving.ids.flatMap(st=>d.get(st)??[]);if(oe.length===0)continue;Y=Math.max(0,Math.min(...oe)-O,O-Math.max(...oe))}else{let oe=q??Q;if(oe===void 0||oe<k-1||oe>S+1)continue;ce=oe,Y=Math.abs(oe-O)}Y<_&&(_=Y,H=ce,h.target=N)}if(!h.target||h.target.current)return;let K=(h.moving.groupId!==void 0&&t.querySelector(At)||l()||f).getBoundingClientRect().top;Object.assign(h.line.style,{display:"block",left:`${g*H-1}px`,top:`${K}px`,height:`${b.bottom-K}px`})},a=(h,f,b)=>{let g=Ii(e,h.ids,!0);if(g.length<2)return null;let m=g.find(E=>E.current)?.pinned??null,v=(E,k,S)=>{let P=E.ownerDocument.createElement(k);return P.className=S,E.appendChild(P)},y=v(document.body,"div",Zt(e.options));y.setAttribute("aria-hidden","true"),y.style.cssText="position:fixed;inset:0 auto auto 0;width:0;height:0;pointer-events:none;z-index:1000",v(y,"style","").textContent=`[${Tt}],[${Tt}] *{cursor:grabbing!important}`;let d=v(y,"div","yg-column-drop-line");d.style.cssText="position:fixed;display:none;width:2px;background:var(--eg-primary)";let w=v(y,"div","yg-column-drag-ghost");return w.style.cssText="position:fixed;white-space:nowrap;padding:var(--eg-drag-ghost-padding);border-radius:var(--eg-radius-sm,4px);font-size:var(--eg-drag-ghost-font-size);color:var(--eg-drag-ghost-text);background:var(--eg-drag-ghost-bg);border:1px solid var(--eg-drag-ghost-border);box-shadow:var(--eg-drag-ghost-shadow)",t.setAttribute(Tt,""),{moving:h,home:m,slots:g,zone:m,target:null,x:f,y:b,overlay:y,line:d,ghost:w}},u=(h,f)=>{if(h.zone!==null)return;let b=f.getBoundingClientRect();if(h.y<b.top||h.y>b.bottom)return;let g=h.x>b.right-Tn?An:h.x<b.left+Tn?-An:0;if(g===0)return;let m=f.scrollLeft;f.scrollLeft+=g,f.scrollLeft!==m&&s(h,f)},c=h=>{if(h.button!==0||h.ctrlKey||h.pointerType==="touch")return;let f=r(h.target);if(!f)return;let b=h.target.closest(Xu);if(b&&f.contains(b))return;let g=n(f),m=t.querySelector(".yg-body");if(!g||!m||!Ci(e,g.ids))return;i?.();let v=h.pointerId,y=h.clientX,d=h.clientY,w=null,E=0,k=new AbortController;i=()=>{i=null,k.abort(),cancelAnimationFrame(E),w?.overlay.remove(),t.removeAttribute(Tt)};let S=(P,R)=>document.addEventListener(P,R,{capture:!0,signal:k.signal});S("selectstart",P=>P.preventDefault()),S("dragstart",P=>P.preventDefault()),S("pointermove",P=>{if(P.pointerId===v){if(!w){if(Math.hypot(P.clientX-y,P.clientY-d)<Yu)return;if(w=a(g,P.clientX,P.clientY),!w)return i?.();let R=w,T=()=>{u(R,m),E=requestAnimationFrame(T)};E=requestAnimationFrame(T)}w.x=P.clientX,w.y=P.clientY,s(w,m)}}),S("pointerup",P=>{if(P.pointerId!==v)return;let R=w?.target,T=w!==null;i?.(),T&&(On(),R&&!R.current&&Si(e,g.ids,R,g.label))}),S("pointercancel",P=>{P.pointerId===v&&i?.()}),S("keydown",P=>{P.key!=="Escape"||!w||(P.preventDefault(),P.stopPropagation(),i?.(),On())})},p=h=>{if(!h.shiftKey||h.ctrlKey||h.metaKey||h.altKey||h.key!=="ArrowLeft"&&h.key!=="ArrowRight")return;let f=r(h.target);if(!f)return;let b=h.target,g=b.closest('[role="button"]');if(b!==f&&!(g&&f.contains(g)))return;let m=n(f);if(!m||(h.preventDefault(),h.stopPropagation(),!Ci(e,m.ids)))return;let v=getComputedStyle(f).direction==="rtl",y=lr(Ii(e,m.ids),h.key==="ArrowRight"===v?-1:1);if(!y)return;Si(e,m.ids,y,m.label);let{visibleColumnIds:d}=e.kernel.store.read("viewport"),w=d.find(k=>m.ids.includes(k));e.plugins.viewport.scrollToColumn(w);let E=g?`.${g.classList[0]}`:null;requestAnimationFrame(()=>{let k=m.groupId!==void 0,S=t.querySelectorAll(k?At:mi),P=Array.from(S).find(T=>k?n(T)?.groupId===m.groupId:o(T)===w);(E?P?.querySelector(E):P)?.focus({preventScroll:!0})})};return t.addEventListener("pointerdown",c),t.addEventListener("keydown",p,!0),()=>{i?.(),t.removeEventListener("pointerdown",c),t.removeEventListener("keydown",p,!0),t.removeAttribute(fi)}}function On(){let e=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",e,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",e,!0),100)}var Zu={id:"group-ui",order:0,dependsOn:[Ud],ui:{groupRow:Yr,groupPanel:il}},Ju={id:"edit-ui",order:0,dependsOn:[eu],ui:{cellEditor:sl}},ec={id:"pagination-ui",order:0,dependsOn:[Kd],ui:{pagination:al}},tc={id:"filter-ui",order:0,dependsOn:[Wd],ui:{filterPopover:ul,floatingFilter:cl}},ic={id:"menu-ui",order:0,ui:{columnMenu:hl,contextMenu:pl}},oc={id:"print-ui",order:0,ui:{print:Ku}},nc={id:"column-reorder-ui",order:0,ui:{columnReorder:Qu}},Zc={id:"all-modules-angular",order:0,dependsOn:[Vd,tc,qd,Zu,ec,Yd,Ju,nu,ic,oc,nc]},Fn=new Set;function lo(e,t){Fn.has(e)||(Fn.add(e),console.error(`[EliteGrid] ${e} threw \u2014 the grid carried on without it.`,t))}function Yt(e,t,...i){if(t)try{t(...i)}catch(o){lo(e,o)}}function $n(e,t,i){return(...o)=>{try{return t(...o)}catch(n){return lo(e,n),i(...o)}}}function rc(){try{if(typeof localStorage>"u")return null;let e="__eg_probe__";return localStorage.setItem(e,e),localStorage.removeItem(e),localStorage}catch{return null}}function lc(){return{storage:rc(),schedule:(e,t)=>{let i=setTimeout(e,t);return()=>clearTimeout(i)}}}var sc=0,ac=".yg-cell[aria-colindex], .yg-header-cell[aria-colindex]";function dc(e,t){let i=String(++sc);e.setAttribute("data-eg-hover-scope",i);let o=document.createElement("style");document.head.appendChild(o);let n=null,r=a=>{a!==n&&(n=a,o.textContent=a===null?"":`[data-eg-hover-scope="${i}"] :is(.yg-cell, .yg-header-cell)[aria-colindex="${a}"]{background-image:linear-gradient(var(--eg-column-hover-bg),var(--eg-column-hover-bg))}`)},l=a=>{if(!t()||a.pointerType==="touch")return r(null);let u=a.target?.closest?.(ac);if(!u||u.closest("[data-eg-hover-scope]")!==e)return r(null);r(u.getAttribute("aria-colindex"))},s=()=>r(null);return e.addEventListener("pointerover",l),e.addEventListener("pointerleave",s),()=>{e.removeEventListener("pointerover",l),e.removeEventListener("pointerleave",s),e.removeAttribute("data-eg-hover-scope"),o.remove()}}function uc(e){if(typeof document>"u")return!1;let t=document.getSelection(),i=[];if(t)for(let n=0;n<t.rangeCount;n++)i.push(t.getRangeAt(n));let o=document.createElement("textarea");o.value=e,o.setAttribute("readonly",""),o.setAttribute("aria-hidden","true"),o.style.position="fixed",o.style.left="-9999px",o.style.top="0";try{return document.body.appendChild(o),o.select(),document.execCommand("copy")}catch{return!1}finally{if(o.remove(),t){t.removeAllRanges();for(let n of i)t.addRange(n)}}}function zn(e){if(!e||typeof window>"u")return!1;let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=t.anchorNode;return!!i&&e.contains(i)}function cc(){return{async write(e){try{if(typeof navigator<"u"&&navigator.clipboard)return await navigator.clipboard.writeText(e),!0}catch{}return uc(e)}}}function ml(e){return Array.from(e.children).flatMap(t=>t.classList.contains("yg-cell__merge-box")?[]:t.classList.contains("yg-cell__merge")?Array.from(t.firstElementChild?.children??[]):[t])}function be(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}function hc(e){if(!e)return"";let t=getComputedStyle(e);return`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`}function pc(e){if(!e)return 0;let t=getComputedStyle(e),i=parseFloat(t.lineHeight);if(Number.isFinite(i)&&i>0)return i;let o=be(t.fontSize);return o>0?o*1.2:0}function gc(e){let t=null,i=null,o=!1,n=()=>{if(i||o)return i;try{t=document.createElement("canvas"),i=t.getContext("2d")}catch{i=null}return i||(o=!0),i};return()=>{let r=e();if(!r)return null;let l=r.querySelector(".yg-cell"),s=r.querySelector(".yg-cell__text");if(!l)return null;let a=n();if(!a)return null;let u=hc(s??l),c=getComputedStyle(l),p=r.querySelector(".yg-row"),h=p?getComputedStyle(p):null,f=be(c.paddingTop)+be(c.paddingBottom)+be(c.borderTopWidth)+be(c.borderBottomWidth)+(h?be(h.borderTopWidth)+be(h.borderBottomWidth):0),b=be(c.paddingLeft)+be(c.paddingRight)+be(c.borderLeftWidth)+be(c.borderRightWidth);return{lineHeight:pc(s??l),verticalChrome:f,horizontalChrome:b,measure:g=>(a.font=u,a.measureText(g).width),measureRenderedRow:g=>{let m=r.querySelector(`.yg-row[data-rowid="${CSS.escape(g)}"]`);if(!m)return null;let v=0;for(let y of Array.from(m.querySelectorAll(".yg-cell")))for(let d of ml(y))v=Math.max(v,d.scrollHeight);return v>0?v+f:null}}}}var Ge,vt=(Ge=class{constructor(){this.grabbedId=U(null,...ngDevMode?[{debugName:"grabbedId"}]:[]),this.reasonFor=()=>null,this.onPointerDown=()=>{},this.onKeyDown=()=>{},this.label=()=>""}},Ge.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ge,deps:[],target:x.\u0275\u0275FactoryTarget.Injectable}),Ge.\u0275prov=x.\u0275\u0275ngDeclareInjectable({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ge}),Ge);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:vt,decorators:[{type:jn}]});function fc(){return W(vt,{optional:!0})}function vl(e){return{rowHeight:e?.rowHeight??40,headerHeight:e?.headerHeight??44}}var vi=8e6;function so(e){let{totalHeight:t,containerHeight:i}=e.kernel.store.read("viewport");if(t<=vi)return{ratio:1,spacerHeight:t};let{headerHeight:o}=vl(e.options.appearance),n=Math.max(0,i-o),r=(t-n)/Math.max(1,vi-n);return{ratio:Math.max(1,r),spacerHeight:vi}}var wl=(e,t)=>t*so(e).ratio,Gi=(e,t)=>t/so(e).ratio;function ii(e){if(!e)return!1;let t=e.closest(".yg-body")??e;return getComputedStyle(t).direction==="rtl"}var Bn="70vh";function mc(e,t){let i=W(yt),o=W(ve),n=null,r=null,l=null,s=null,a=e.kernel.eventBus.on(V.SCROLL_REQUESTED,u=>{let c=t.nativeElement;if(!c)return;let{scrollTop:p,scrollLeft:h}=u;c.scrollTop=Gi(e,p),c.scrollLeft=ii(c)?-h:h});ue(()=>{let u=t.nativeElement;i.runOutsideAngular(()=>{let c=()=>{let f=u.clientWidth-Di(e),b=u.clientHeight;f>0&&b>0&&e.kernel.eventBus.emit(V.CONTAINER_RESIZED,{width:f,height:b})},p=!1,h=()=>{if(p)return;let f=typeof window<"u"?window.innerHeight:0;f>0&&u.clientHeight>f&&(p=!0,console.warn(`[EliteGrid] The grid's scroll container is ${u.clientHeight}px tall \u2014 taller than the viewport \u2014 which means its mount parent has no definite height. Every row is being rendered and virtualization is disabled. Applying a fallback max-height of ${Bn}. To control this, give the mount element a definite height (and display:flex), or set appearance.style.height.`),u.style.maxHeight=Bn,c())};n=requestAnimationFrame(()=>{n=null,c(),h()}),l=new ResizeObserver(c),l.observe(u),s=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,e.kernel.eventBus.emit(V.SCROLL_CHANGED,{scrollTop:wl(e,u.scrollTop),scrollLeft:Math.abs(u.scrollLeft)})}))},u.addEventListener("scroll",s,{passive:!0})})}),o.onDestroy(()=>{a(),n!==null&&cancelAnimationFrame(n),r!==null&&cancelAnimationFrame(r),l?.disconnect(),s&&t.nativeElement.removeEventListener("scroll",s)})}function vc(e,t){let i=W(wt),o=!1,n=e.kernel.eventBus.on(V.FOCUS_CHANGED,A=>{let{cell:L}=A;if(u=!1,!L||o)return;let O=t.nativeElement;if(O){let{rowHeight:_}=e.kernel.store.read("viewport"),{headerHeight:H}=vl(e.options.appearance),K=L.rowIndex??-1;if(K>=0){let N=K*_,q=O.clientHeight-H,Q=wl(e,O.scrollTop);N<Q?O.scrollTop=Gi(e,N):N+_>Q+q&&(O.scrollTop=Gi(e,N+_-q))}}c()}),r=e.kernel.eventBus.on(V.VIEWPORT_CHANGED,()=>{e.kernel.store.read("focus").focusedCell&&(l!==null||s!==null||(u=!0,c()))}),l=null,s=null,a=0,u=!1,c=()=>{a=0,!(l!==null||s!==null)&&(s=ue(()=>{s=null,p()},{injector:i}))},p=()=>{l=null;let A=u;if(u){u=!1;let q=document.activeElement;if(q&&q!==document.body)return}let L=t.nativeElement,O=e.kernel.store.read("focus").focusedCell;if(!L||!O)return;let _=q=>typeof CSS<"u"&&CSS.escape?CSS.escape(q):q.replace(/["\\[\]]/g,"\\$&"),H=L.querySelector(`[data-rowid="${_(O.rowId)}"][data-columnid="${_(O.columnId)}"]`);if(!H&&!A&&++a<6){l=requestAnimationFrame(p);return}if(!H){let q=document.activeElement;(!q||q===document.body)&&!L.contains(q)&&L.focus({preventScroll:!0});return}H&&f(L,H);let K=document.activeElement,N=!K||K===document.body||L.contains(K);H&&N&&!H.contains(K)&&!e.kernel.store.read("editing").isEditing&&H.focus({preventScroll:!1})},h=()=>{requestAnimationFrame(()=>{let A=document.activeElement;if(A&&A!==document.body)return;let L=e.kernel.store.read("focus").focusedCell,O=t.nativeElement;if(!L||!O)return;let _=H=>typeof CSS<"u"&&CSS.escape?CSS.escape(H):H;O.querySelector(`[data-rowid="${_(L.rowId)}"][data-columnid="${_(L.columnId)}"]`)?.focus({preventScroll:!0})})},f=(A,L)=>{if(L.style.position==="sticky")return;let O=L.closest(".yg-row");if(!O)return;let _=A.getBoundingClientRect(),H=_.left,K=_.left+A.clientWidth,N=ii(A);for(let Q of Array.from(O.children)){if(Q.style.position!=="sticky")continue;let Y=Q.getBoundingClientRect(),ce=Q.style.insetInlineStart!=="",oe=!ce&&Q.style.insetInlineEnd!=="";!ce&&!oe||(ce!==N?H=Math.max(H,Y.right):K=Math.min(K,Y.left))}let q=L.getBoundingClientRect();q.left<H?A.scrollLeft-=H-q.left:q.right>K&&(A.scrollLeft+=Math.min(q.right-K,q.left-H))},{store:b}=e.kernel,g=A=>{let L=e.plugins.rowModel.getIdForData(A);return L!=null?String(L):void 0},m=b.read("focus").focusedCell,v=b.read("viewport").visibleColumnIds,y=!1,d=!1,w=!1,E=()=>{w=!1;let A=y,L=d;y=!1,d=!1;let O=b.read("focus").focusedCell,_=O??(A?m:null),H=b.read("viewport").visibleColumnIds;if(!_){v=H;return}let K=b.read("paginated").rows;if(K.length===0||H.length===0){O&&e.plugins.focus.clearFocus(),v=H;return}let N=O&&!L?_.rowIndex:K.findIndex(st=>g(st)===_.rowId),q=H.includes(_.columnId);if(O&&N!==-1&&q){v=H;return}let Q=N!==-1?N:Math.min(Math.max(_.rowIndex,0),K.length-1),Y=N!==-1?_.rowId:g(K[Q]),ce=v.indexOf(_.columnId),oe=q?_.columnId:H[Math.min(Math.max(ce,0),H.length-1)];if(v=H,Y!==void 0){o=!A;try{e.kernel.eventBus.emit(V.FOCUS_SET_REQUESTED,{cell:{rowId:Y,rowIndex:Q,columnId:oe,columnIndex:H.indexOf(oe)}})}finally{o=!1}}},k=A=>{typeof document>"u"||(t.nativeElement?.contains(document.activeElement)&&(y=!0),d||(d=A),w)||(w=!0,queueMicrotask(E))},S=b.subscribe("focus",()=>{let A=b.read("focus").focusedCell;A?m=A:k(!0)}),P=b.subscribe("paginated",()=>k(!0)),R=b.subscribe("viewport",()=>{b.read("viewport").visibleColumnIds!==v&&k(!1)}),T=e.kernel.eventBus.on(V.EDIT_COMMITTED,h),$=e.kernel.eventBus.on(V.EDIT_CANCELLED,h);W(ve).onDestroy(()=>{l!==null&&cancelAnimationFrame(l),s?.destroy(),n(),r(),S(),P(),R(),T(),$()})}var Ln=600,Nn="data-eg-page-step";function wc(e,t,i){let o=e==="first"?1:e==="last"?i:e==="prev"?t-1:e==="next"?t+1:Number(e);return!Number.isInteger(o)||o<1||o>i||o===t?null:o}function yc(e){let t=null,i=null,o=()=>{i!==null&&clearTimeout(i),i=null,t=null},n=(r,l)=>{let s=e.root();if(s===null)return null;let a=Array.from(s.querySelectorAll(`[${Nn}]`));for(let u of a){let c=u.getBoundingClientRect();if(!(c.width===0&&c.height===0)&&!(r<c.left||r>c.right)&&!(l<c.top||l>c.bottom))return u.getAttribute(Nn)}return null};return{update(r,l){let s=n(r,l);if(s===null){o();return}if(s===t)return;o(),t=s;let a=()=>{let{currentPage:u,totalPages:c}=e.page(),p=wc(s,u,c);if(p===null){o();return}e.setPage(p),s==="prev"||s==="next"?i=setTimeout(a,Ln):o()};i=setTimeout(a,Ln)},stop:o}}var Hn=4,Ot=40,Gn=14,_n={draggingId:null,target:null,pointer:null};function bc(e,t,i){let o=W(yt),n=W(wt),r=U(_n,...ngDevMode?[{debugName:"ui"}]:[]),l=null,s=null,a=null,u=()=>(a??(a=yc({root:()=>t.nativeElement.closest(".yg-grid"),page:()=>{let g=e.plugins.pagination?.getPaginationState();return{currentPage:g?.currentPage??1,totalPages:g?.totalPages??1}},setPage:g=>e.plugins.pagination?.setPage(g)})),a),c=g=>{let m=Array.from(t.nativeElement.querySelectorAll(".yg-row[data-rowid]"));for(let v of m){if(v.classList.contains("yg-row--pinned"))continue;let y=v.getBoundingClientRect();if(g<y.top||g>y.bottom)continue;let d=v.dataset.rowid;if(d===void 0)continue;let w=g<y.top+y.height/2;return{rowId:d,position:w?"above":"below",lineY:w?y.top:y.bottom,left:y.left,right:y.right}}return null},p=()=>{s!==null&&(cancelAnimationFrame(s.frame),s=null)},h=g=>{let m=t.nativeElement,v=m.getBoundingClientRect(),y=g-v.top,d=v.bottom-g,w=0;if(y<Ot?w=-Gn*(1-Math.max(0,y)/Ot):d<Ot&&(w=Gn*(1-Math.max(0,d)/Ot)),w===0){p();return}if(s!==null){s.velocity=w;return}let E=()=>{let k=s;k!==null&&(m.scrollTop+=k.velocity,k.frame=requestAnimationFrame(E))};s={velocity:w,frame:requestAnimationFrame(E)}},f=()=>{let g=l;l=null,p(),a?.stop(),g&&(g.abort.abort(),g.element.hasPointerCapture?.(g.pointerId)&&g.element.releasePointerCapture(g.pointerId)),o.run(()=>r.set(_n))};i.reasonFor=g=>{let m=e.rowDrag.blockerFor(g);return m==="ok"?null:m==="sorted"?e.locale.rowDragSortedTitle:""},i.label=g=>e.locale.rowDragHandle(g),i.onPointerDown=(g,m)=>{if(m.button!==0)return;let v=m.currentTarget,y=new AbortController,{signal:d}=y;l={rowId:g,startX:m.clientX,startY:m.clientY,started:!1,pointerId:m.pointerId,element:v,abort:y},v.setPointerCapture?.(m.pointerId);let w=S=>{let P=l;if(P===null||S.pointerId!==P.pointerId)return;if(!P.started){if(!(Math.abs(S.clientX-P.startX)>Hn||Math.abs(S.clientY-P.startY)>Hn))return;if(!e.rowDrag.pointerStart(P.rowId)){f();return}P.started=!0}h(S.clientY),u().update(S.clientX,S.clientY);let R=c(S.clientY);o.run(()=>r.set({draggingId:P.rowId,target:R&&R.rowId!==P.rowId?R:null,pointer:{x:S.clientX,y:S.clientY}}))},E=S=>{let P=l;if(!(P===null||S.pointerId!==P.pointerId)){if(P.started){let R=c(S.clientY);o.run(()=>{R&&R.rowId!==P.rowId?e.rowDrag.pointerDrop(R.rowId,R.position):e.rowDrag.pointerCancel()})}f()}},k=()=>{o.run(()=>e.rowDrag.pointerCancel()),f()};document.addEventListener("pointermove",w,{signal:d}),document.addEventListener("pointerup",E,{signal:d}),document.addEventListener("pointercancel",k,{signal:d}),document.addEventListener("keydown",S=>{S.key==="Escape"&&k()},{signal:d})};let b=g=>{let m=g.currentTarget;i.grabbedId.set(null),ue(()=>{document.activeElement===document.body&&m.focus()},{injector:n})};return i.onKeyDown=(g,m)=>{let v=e.rowDrag.grabbedId;if(m.key===" "||m.key==="Enter"){m.preventDefault(),v===g?(e.rowDrag.keyboardDrop(),b(m)):e.rowDrag.keyboardGrab(g)&&i.grabbedId.set(g);return}if(v===g){if(m.key==="ArrowUp"||m.key==="ArrowDown"){m.preventDefault(),m.stopPropagation(),e.rowDrag.keyboardMove(m.key==="ArrowUp"?-1:1);return}m.key==="Escape"&&(m.preventDefault(),m.stopPropagation(),e.rowDrag.keyboardCancel(),b(m))}},W(ve).onDestroy(()=>{let g=l;l=null,g&&g.abort.abort(),p(),a?.stop(),e.rowDrag.reset()}),{ui:r.asReadonly()}}function xc(e){if(typeof e=="function"){let i=e;return o=>{let n=i(o);return n==null?void 0:String(n)}}let t=e??"id";return i=>{let o=i?.[t];return o==null?void 0:String(o)}}function Vn(e){if(!e)return"";let t=getComputedStyle(e);return`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`}function Ft(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}function ct(e){if(!e)return 0;let t=getComputedStyle(e);return Ft(t.paddingLeft)+Ft(t.paddingRight)+Ft(t.borderLeftWidth)+Ft(t.borderRightWidth)}function Cc(e){if(!e)return 0;let t=0;for(let i of Array.from(e.children)){if(i.classList.contains("yg-header-cell__label"))continue;let o=i.classList.contains("yg-header-cell__controls");!o&&getComputedStyle(i).position==="absolute"||(t+=i.offsetWidth-(o?ct(i):0))}return t}function Ic(e){for(let t of Array.from(e.children))if(t.classList.contains("yg-header-cell__main"))return t;return e}function Sc(e){if(!e)return 0;let t=Ic(e);return ct(e)+(t===e?0:ct(t))+Cc(t)}function kc(e){let t=null,i=null,o=()=>i||(t=document.createElement("canvas"),i=t.getContext("2d"),i);return()=>{let n=e();if(!n)return null;let r=n.querySelector(".yg-cell"),l=n.querySelector(".yg-cell__text"),s=n.querySelector(".yg-header-cell:not(.yg-header-cell--checkbox)"),a=n.querySelector(".yg-header-cell__label"),u=n.querySelector(".yg-floating-filter");if(!s)return null;let c=o();if(!c)return null;let p=Vn(l??r),h=Vn(a??s);return{chrome:{cell:ct(r),header:Sc(s),floatingFilter:u?ct(s)+ct(u):void 0},measure:(b,g)=>(c.font=g==="header"?h:p,c.measureText(b).width),measureRenderedColumn:b=>{let g=n.querySelectorAll(`.yg-cell[data-columnid="${CSS.escape(b)}"]:not(.${fr}, [aria-colspan])`);if(g.length===0)return null;let m=0;for(let v of Array.from(g)){let y=0;for(let d of ml(v))y=Math.max(y,d.scrollWidth);y===0&&(y=v.scrollWidth),m=Math.max(m,y)}return m>0?m:null}}}}var Wn=(e,t)=>e.length===t.length&&e.every((i,o)=>i===t[o]),_e,ao=(_e=class{bandCellVm(t,i,o){let{locale:n}=this.grid,r=t.kind==="group"||t.kind==="blank"?_l(t):null,l={width:`${t.width}px`,minWidth:`${t.width}px`,maxWidth:`${t.width}px`,height:`${i.rowHeight}px`,minHeight:`${i.rowHeight}px`,display:"flex",alignItems:"center",boxSizing:"border-box",flexShrink:0,backgroundColor:"var(--eg-band-bg)",...r?Kt(o.get(r),3):{}},s=t.kind==="group"?this.grid.columnGroups.get(t.groupId):void 0,a=!!s?.headerRenderer;return{cell:t,key:t.key,boxStyle:l,style:{...l,gap:"4px",padding:"var(--eg-band-padding)",fontWeight:600,fontSize:"var(--eg-band-font-size)",color:"var(--eg-band-text)",borderInlineEnd:this.showColumnBorders?"var(--eg-cell-border)":void 0,borderBottom:"var(--eg-band-border)"},className:[kt,t.collapsible?`${kt}--collapsible`:"",t.collapsed?`${kt}--collapsed`:"",t.headerClass??""].filter(Boolean).join(" "),groupLabel:a?s.headerRenderer(s):t.header,customLabel:a,toggleLabel:t.collapsed?n.headerGroupExpand(t.header):n.headerGroupCollapse(t.header),labelSticky:i.stickyLabels&&t.pinned!=="left"}}constructor(){this.grid=ae(),this.zone=W(yt),this.host=W(we),this.options=this.grid.options,this.tooltip=Xr(),this.doc=W(Qt),this.FilterPopover=this.grid.ui.filterPopover,this.FloatingFilter=this.grid.ui.floatingFilter,this.ColumnMenu=this.grid.ui.columnMenu,this.groupClass=Hl,this.bandClass=Gl,this.bandCellClass=kt,this.columns=io(this.grid),this.sorted=Zr(this.grid),this.filtered=Jr(this.grid),this.viewport=to(this.grid),this.selection=cu(this.grid),this.prefix=xr(this.grid),this.colOffset=bt(this.grid),this.rowNumberHeader=Cr(this.options,jt)?.header??this.grid.locale.rowNumber(),this.containerWidth=B(()=>this.viewport().containerWidth,...ngDevMode?[{debugName:"containerWidth"}]:[]),this.totalWidth=B(()=>this.viewport().totalWidth,...ngDevMode?[{debugName:"totalWidth"}]:[]),this.renderedColumnIds=B(()=>this.viewport().renderedColumnIds,...ngDevMode?[{debugName:"renderedColumnIds",equal:Wn}]:[{equal:Wn}]),this.leftPinnedCount=B(()=>this.viewport().leftPinnedCount,...ngDevMode?[{debugName:"leftPinnedCount"}]:[]),this.rightPinnedCount=B(()=>this.viewport().rightPinnedCount,...ngDevMode?[{debugName:"rightPinnedCount"}]:[]),this.offsetLeft=B(()=>this.viewport().offsetLeft,...ngDevMode?[{debugName:"offsetLeft"}]:[]),this.offsetRight=B(()=>this.viewport().offsetRight,...ngDevMode?[{debugName:"offsetRight"}]:[]),this.scrollableWidth=B(()=>this.totalWidth()+this.prefix.width,...ngDevMode?[{debugName:"scrollableWidth"}]:[]),this.showColumnBorders=this.options.appearance?.showColumnBorders??!1,this.headerHeight=this.options.appearance?.headerHeight??44,this.iconPosition=this.options.filtering?.iconPosition??"right",this.popoverPlacement=this.options.filtering?.popoverPlacement??"auto",this.floatingConfig=Ui(this.options,this.grid.plugins),this.tooltipConfig=qi(this.options),this.activeFilterColumnId=U(null,...ngDevMode?[{debugName:"activeFilterColumnId"}]:[]),this.activeMenuColumnId=U(null,...ngDevMode?[{debugName:"activeMenuColumnId"}]:[]),this.menuPoint=null,this.hoveredColumnId=U(null,...ngDevMode?[{debugName:"hoveredColumnId"}]:[]),this.resizeState=null,this.resizingColumnId=U(null,...ngDevMode?[{debugName:"resizingColumnId"}]:[]),this.didResize=!1,this.dragAbort=null,this.columnWidths=B(()=>nt(this.columns().definitions,this.containerWidth()),...ngDevMode?[{debugName:"columnWidths"}]:[]),this.visibleColumns=B(()=>{let{definitions:o,order:n}=this.columns(),r=new Map(o.map(s=>[s.id,s])),l=n.map(s=>r.get(s)).filter(s=>s!=null&&s.visible);return[...l.filter(s=>s.pinned==="left"),...l.filter(s=>s.pinned==null),...l.filter(s=>s.pinned==="right")]},...ngDevMode?[{debugName:"visibleColumns"}]:[]),this.hasLeftPinned=B(()=>this.visibleColumns().some(o=>o.pinned==="left"),...ngDevMode?[{debugName:"hasLeftPinned"}]:[]),this.pinnedPlacements=B(()=>{let o=this.visibleColumns(),n=new Map(o.map(r=>[r.id,r.pinned]));return Ur(o.map(r=>r.id),this.columnWidths(),r=>n.get(r)??null,this.prefix.width)},...ngDevMode?[{debugName:"pinnedPlacements"}]:[]),this.bands=B(()=>(this.viewport(),this.columns(),tr(this.grid,this.columnWidths(),this.prefix.width)),...ngDevMode?[{debugName:"bands"}]:[]),this.bandRowHeight=B(()=>this.bands().rowHeight,...ngDevMode?[{debugName:"bandRowHeight"}]:[]),this.bandStickyLeft=B(()=>this.bands().stickyLeft,...ngDevMode?[{debugName:"bandStickyLeft"}]:[]),this.headerRowHeight=B(()=>(this.columns(),Jt(this.options,this.grid.plugins)-this.bands().totalHeight),...ngDevMode?[{debugName:"headerRowHeight"}]:[]),this.bandRows=B(()=>{let o=this.bands(),n=this.pinnedPlacements();return o.rows.map(r=>({key:`band-${r.depth}`,ariaRowIndex:r.depth+1,cells:r.cells.map(l=>this.bandCellVm(l,o,n))}))},...ngDevMode?[{debugName:"bandRows"}]:[]),this.headerItems=B(()=>{let o=this.visibleColumns(),n=this.columnWidths(),r=this.pinnedPlacements(),{sortModel:l}=this.sorted(),{filterModel:s}=this.filtered(),a=this.renderedColumnIds(),u=this.leftPinnedCount(),c=this.rightPinnedCount(),{locale:p}=this.grid,h=this.options,f=new Map(o.map(d=>[d.id,d])),b=new Map(o.map((d,w)=>[d.id,w])),g=a.map(d=>f.get(d)).filter(d=>d!=null),m=d=>{let E=l.find(oe=>oe.columnId===d.id)?.direction??null,k=l.findIndex(oe=>oe.columnId===d.id),S=l.length<=1||k===-1?null:k+1,P=E!==null,R=!!this.grid.plugins.sort&&d.sortable&&h.sorting?.enabled!==!1,T=!!this.grid.plugins.filter&&d.filterable&&h.filtering?.enabled!==!1,$=d.id in s.columns,A=et(h.columns,d.id),L=A?.display?.headerClass??"",O=n.get(d.id)??150,_=this.FloatingFilter?Ms(A,d.id,d.header,this.floatingConfig,s,p,T):null,H=!!this.ColumnMenu&&h.columnMenu?.enabled!==!1&&A?.menu?.enabled!==!1,K=T,N=R||this.iconPosition==="right"&&K||H,q=A?.display?.headerRenderer?A.display.headerRenderer(A)??null:null,Q=Ul(A,d.header,this.tooltipConfig,d.id),Y=this.tooltipConfig.native&&Q&&typeof Q.content=="string"?Q.content:void 0,ce=Kt(r.get(d.id),3);return{kind:"col",key:d.id,col:d,columnDef:A,direction:E,sortIndex:S,isSorted:P,isSortable:R,isFilterable:T,isFiltered:$,isResizable:d.resizable!==!1,colWidth:O,className:["yg-header-cell",P?"yg-header-cell--sorted":"",R?"yg-header-cell--sortable":"",$?"yg-header-cell--filtered":"",L].filter(Boolean).join(" "),style:{width:`${O}px`,minWidth:`${O}px`,maxWidth:`${O}px`,height:"100%",display:"flex",..._?{flexDirection:"column",alignItems:"stretch",padding:"0",gap:"0"}:{alignItems:"center",padding:"var(--eg-header-cell-padding)",gap:"4px"},cursor:R?"pointer":"default",userSelect:"none",fontWeight:600,fontSize:"var(--eg-header-font-size, 0.875rem)",color:"var(--eg-header-text)",borderInlineEnd:this.showColumnBorders?"var(--eg-cell-border)":void 0,boxSizing:"border-box",flexShrink:0,position:"relative",...ce},ariaSort:E==="asc"?"ascending":E==="desc"?"descending":"none",sortGlyph:E==="asc"?"\u2191":E==="desc"?"\u2193":"\u2195",ariaColIndex:(b.get(d.id)??0)+1+this.colOffset,menuEnabled:H,hasEndControls:N,showFilterIcon:K,renderer:q,floating:_,floatingInputs:_?{cell:_,columnDef:A,height:this.floatingConfig.enabled?this.floatingConfig.height:0,onOpenPopover:oe=>this.openFilterFromFloating(oe)}:null,tooltip:Q,nativeTitle:Y}},v=d=>m(d),y=g.length-c;return[...g.slice(0,u).map(v),{kind:"spacer",key:"__spacer_left",width:this.offsetLeft()},...g.slice(u,y).map(v),{kind:"spacer",key:"__spacer_right",width:this.offsetRight()},...g.slice(y).map(v)]},...ngDevMode?[{debugName:"headerItems"}]:[]),this.popovers=B(()=>{let o=this.activeFilterColumnId();return o?[{id:o,inputs:{columnId:o,filterType:Vt(et(this.options.columns,o)??{}),anchor:this.pendingAnchor??this.anchorFor(o),placement:this.popoverPlacement,onClose:this.closeFilter}}]:[]},...ngDevMode?[{debugName:"popovers"}]:[]),this.menus=B(()=>{let o=this.activeMenuColumnId();return o?[{id:o,inputs:{columnId:o,anchor:this.menuAnchor??this.headerCellEl(o)?.querySelector(".yg-header-cell__menu-button")??this.anchorFor(o),anchorPoint:this.menuPoint??void 0,onClose:this.closeMenuCb,onOpenFilter:this.openFilterFromMenu}}]:[]},...ngDevMode?[{debugName:"menus"}]:[]),this.closeFilter=()=>this.activeFilterColumnId.set(null),this.closeMenuCb=()=>this.closeMenu(),this.openFilterFromMenu=o=>{this.pendingAnchor=null,this.activeFilterColumnId.set(o)},this.pendingAnchor=null,this.menuAnchor=null;let{grid:t}=this;zt(()=>{(this.activeFilterColumnId()||this.activeMenuColumnId())&&ni(()=>this.tooltip?.hide(!0))}),zt(()=>{let o=this.activeFilterColumnId();if(o===null)return;let n=this.visibleColumns().find(l=>l.id===o);n&&t.plugins.filter&&n.filterable&&this.options.filtering?.enabled!==!1||ni(()=>this.activeFilterColumnId.set(null))}),zt(()=>{let o=this.activeMenuColumnId();o!==null&&(this.visibleColumns().some(n=>n.id===o)||ni(()=>this.closeMenu()))});let i=kc(()=>this.host.nativeElement.closest(".yg-grid"));ue(()=>t.autoSize.register(i)),W(ve).onDestroy(()=>{t.autoSize.unregister(),this.dragAbort&&(this.dragAbort.abort(),this.doc.body.style.cursor="",this.doc.body.style.userSelect="")})}headerCellEl(t){return this.findColumn(t)}findColumn(t){let i=this.host.nativeElement.parentElement??this.host.nativeElement;for(let o of Array.from(i.querySelectorAll("[data-eg-column]")))if(o.getAttribute("data-eg-column")===t)return o;return null}anchorFor(t){let i=this.headerCellEl(t);return i?.querySelector(".yg-floating-filter")??i?.querySelector(".yg-header-cell__filter-icon")??i?.querySelector(".yg-header-cell__menu-button")??i??this.host.nativeElement}closeMenu(){this.activeMenuColumnId.set(null),this.menuPoint=null,this.menuAnchor=null}openFilterFromFloating(t){this.closeMenu(),this.pendingAnchor=null,this.activeFilterColumnId.set(t)}bandSlotStyle(t){return mt(t,{sticky:this.hasLeftPinned(),zIndex:3,background:"var(--eg-header-bg)"})}headerSlotStyle(t){return mt(t,{sticky:this.hasLeftPinned(),zIndex:3,background:"var(--eg-header-bg)"})}filterIconContent(t){let i=this.options.filtering;return t?i?.activeFilterIcon??i?.filterIcon??null:i?.filterIcon??null}toggleGroup(t,i){t.stopPropagation(),this.grid.plugins.columnModel.setGroupCollapsed(i.groupId,!i.collapsed)}onToggleGroupKey(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),this.toggleGroup(t,i))}onFilterKeyDown(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),this.closeMenu(),this.toggleFilter(t,i))}toggleFilter(t,i){t.stopPropagation(),this.pendingAnchor=t.currentTarget,this.activeFilterColumnId.set(this.activeFilterColumnId()===i?null:i)}onMenuButton(t,i){t.stopPropagation(),this.openMenu(i,t.currentTarget,null)}onMenuButtonKey(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),t.stopPropagation(),this.openMenu(i,t.currentTarget,null))}openMenu(t,i,o){this.activeFilterColumnId.set(null),this.pendingAnchor=null,this.menuPoint=o,this.menuAnchor=i,this.activeMenuColumnId.set(this.activeMenuColumnId()===t&&!o?null:t)}onHeaderContextMenu(t,i){this.options.contextMenu?.openColumnMenuOnHeader!==!1&&(t.target.closest?.("input, textarea, select, [contenteditable]")||i.menuEnabled&&(t.preventDefault(),t.stopPropagation(),this.activeMenuColumnId.set(null),this.openMenu(i.col.id,null,{x:t.clientX,y:t.clientY})))}onHeaderEnter(t,i){if(this.hoveredColumnId.set(i.col.id),this.tooltip&&i.tooltip){let o=t.currentTarget;this.tooltip.show(o,i.tooltip.content,i.tooltip.always,o.querySelector(".yg-header-cell__label"))}}onHeaderLeave(){this.hoveredColumnId.set(null),this.tooltip?.hide()}onHeaderKeyDown(t,i,o){t.target===t.currentTarget&&(t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),t.stopPropagation(),this.handleSortClick(i,o,t)))}onSelectAll(t){this.grid.kernel.eventBus.emit(V.SELECT_ALL_TOGGLED,{checked:t.target.checked})}handleSortClick(t,i,o){i&&this.options.sorting?.enabled!==!1&&(this.didResize||this.grid.plugins.sort?.cycleSort(t,xl(o,this.options)))}onResizeDoubleClick(t,i){t.stopPropagation(),wr(this.grid,{columns:[i]})}handleResizeMouseDown(t,i){if(t.stopPropagation(),t.button!==0)return;t.preventDefault();let{grid:o}=this,{definitions:n}=o.kernel.store.read("columns"),{containerWidth:r}=o.kernel.store.read("viewport"),l=nt(n,r),s=n.filter(v=>v.visible!==!1&&v.width==null).map(v=>({columnId:v.id,width:l.get(v.id)??150})),a=()=>{s.length>0&&o.plugins.columnModel.applyColumnState(s),s.length=0},u=l.get(i.id)??i.width??150;this.resizeState={columnId:i.id,startX:t.clientX,startWidth:u,minWidth:i.minWidth??50,maxWidth:i.maxWidth},this.resizingColumnId.set(i.id),document.body.style.cursor="col-resize",document.body.style.userSelect="none";let c=new AbortController;this.dragAbort=c;let{signal:p}=c,h=u,f=ii(t.currentTarget)?-1:1,b=v=>{let y=this.resizeState,d=y.startWidth+f*(v-y.startX);return d=Math.max(y.minWidth,d),y.maxWidth!==void 0&&(d=Math.min(y.maxWidth,d)),Math.floor(d)},g=v=>{let y=this.resizeState;if(!y||v.clientX===y.startX&&!this.didResize)return;this.didResize=!0,a();let d=b(v.clientX);if(d===h)return;h=d;let w=o.kernel.store.read("viewport").containerWidth;o.plugins.columnModel.setWidth(y.columnId,d,w)},m=v=>{let y=this.resizeState;if(y){if(this.didResize&&v.type!=="pointercancel"&&b(v.clientX)!==h){let d=o.kernel.store.read("viewport").containerWidth;o.plugins.columnModel.setWidth(y.columnId,b(v.clientX),d)}if(this.resizeState=null,this.resizingColumnId.set(null),document.body.style.cursor="",document.body.style.userSelect="",c.abort(),this.dragAbort=null,this.didResize){let d=w=>{w.stopPropagation(),w.preventDefault(),document.removeEventListener("click",d,!0)};document.addEventListener("click",d,!0),setTimeout(()=>{this.didResize=!1,document.removeEventListener("click",d,!0)},100)}}};this.zone.runOutsideAngular(()=>{document.addEventListener("pointermove",g,{signal:p}),document.addEventListener("pointerup",m,{signal:p}),document.addEventListener("pointercancel",m,{signal:p})})}},_e.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:_e,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),_e.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:_e,isStandalone:!0,selector:"eg-grid-header",host:{attributes:{role:"presentation"},styleAttribute:"display: contents"},ngImport:x,template:`
    @if (bandRows().length === 0) {
      <ng-container *ngTemplateOutlet="headerRow" />
    } @else {
      <!-- role="rowgroup", not "presentation": rowgroup is a valid child of
           grid and a valid parent of row, so the accessibility tree stays legal
           without removing an element from it. It is <thead>, spelled in ARIA. -->
      <div
        [class]="groupClass"
        role="rowgroup"
        style="position: sticky; top: 0; z-index: 4; display: flex; flex-direction: column;
               background-color: var(--eg-header-bg); flex-shrink: 0"
        [style.min-width.px]="scrollableWidth()"
      >
        @for (row of bandRows(); track row.key) {
          <div
            [class]="bandClass"
            role="row"
            [attr.aria-rowindex]="row.ariaRowIndex"
            style="flex-direction: row; flex-shrink: 0;
                   background-color: var(--eg-header-bg)"
            [style.display]="bandRowHeight() === 0 ? 'none' : 'flex'"
            [style.height.px]="bandRowHeight()"
            [style.min-height.px]="bandRowHeight()"
            [style.min-width.px]="scrollableWidth()"
          >
            <!-- Keeps the band aligned with the prefix strip below it. -->
            @for (slot of prefix.slots; track slot.kind) {
              <div aria-hidden="true" [style]="bandSlotStyle(slot)"></div>
            }
            @for (b of row.cells; track b.key) {
              @if (b.cell.kind === 'spacer') {
                @if (b.cell.width > 0) {
                  <div
                    aria-hidden="true"
                    style="flex-shrink: 0"
                    [style.width.px]="b.cell.width"
                    [style.min-width.px]="b.cell.width"
                  ></div>
                }
              } @else if (b.cell.kind === 'blank') {
                <!-- No role: an empty columnheader is announced as an unnamed
                     column and is worse than nothing. -->
                <div
                  aria-hidden="true"
                  [class]="bandCellClass + ' ' + bandCellClass + '--blank'"
                  [style]="b.boxStyle"
                ></div>
              } @else {
                <div
                  [class]="b.className"
                  role="columnheader"
                  [attr.aria-colindex]="b.cell.ariaColIndex > 0 ? b.cell.ariaColIndex + colOffset : b.cell.ariaColIndex"
                  [attr.aria-colspan]="b.cell.span"
                  [attr.aria-label]="b.customLabel ? b.cell.header : null"
                  [attr.title]="b.cell.header || null"
                  [style]="b.style"
                >
                  <span
                    [class]="bandCellClass + '__label'"
                    style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                    [style.position]="b.labelSticky ? 'sticky' : null"
                    [style.left.px]="b.labelSticky ? bandStickyLeft() : null"
                  ><eg-content-outlet [content]="b.groupLabel" /></span>
                  @if (b.cell.collapsible) {
                    <!-- role + a key handler, both. A role="button" with no key
                         handler is not a button. -->
                    <div
                      [class]="bandCellClass + '__toggle'"
                      role="button"
                      tabindex="0"
                      [attr.aria-expanded]="!b.cell.collapsed"
                      [attr.aria-label]="b.toggleLabel"
                      [attr.title]="b.toggleLabel"
                      (click)="toggleGroup($event, b.cell)"
                      (keydown)="onToggleGroupKey($event, b.cell)"
                      style="flex-shrink: 0; width: 18px; height: 18px; display: flex;
                             align-items: center; justify-content: center; margin-inline-start: auto;
                             border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                             font-size: var(--eg-band-collapse-font-size); color: var(--eg-muted-text)"
                    >{{ b.cell.collapsed ? '\u203A' : '\u2039' }}</div>
                  }
                </div>
              }
            }
          </div>
        }
        <ng-container *ngTemplateOutlet="headerRow" />
      </div>
    }

    <ng-template #headerRow>
      <div
        #headerEl
        class="yg-header"
        role="row"
        [attr.aria-rowindex]="bandRows().length + 1"
        style="flex-direction: row; border-bottom: var(--eg-header-border);
               background-color: var(--eg-header-bg); flex-shrink: 0"
        [style.display]="headerRowHeight() === 0 ? 'none' : 'flex'"
        [style.position]="bandRows().length === 0 ? 'sticky' : null"
        [style.top.px]="bandRows().length === 0 ? 0 : null"
        [style.z-index]="bandRows().length === 0 ? 4 : null"
        [style.height.px]="headerRowHeight()"
        [style.min-height.px]="headerRowHeight()"
        [style.min-width.px]="scrollableWidth()"
        [style.cursor]="resizingColumnId() ? 'col-resize' : null"
      >
        <!-- \u2500\u2500 Row prefix (A11) \u2500\u2500
             Row number, then select-all. Freezes whenever columns are pinned
             left, so pinned header cells \u2014 which start after the strip \u2014 do not
             slide over a scrolling checkbox. -->
        @for (slot of prefix.slots; track slot.kind) {
          @if (slot.kind === 'row-number') {
            <!-- aria-hidden for the same reason the body slot is: the strip is
                 outside aria-colcount, so announcing a columnheader for it
                 would describe a column screen readers cannot reach. -->
            <div
              class="yg-header-cell yg-header-cell--row-number"
              aria-hidden="true"
              [style]="headerSlotStyle(slot)"
              style="display: flex; align-items: center; justify-content: flex-end;
                     padding-inline-end: var(--eg-row-number-padding-right)"
              [style.border-inline-end]="showColumnBorders ? 'var(--eg-cell-border)' : undefined"
            >{{ rowNumberHeader }}</div>
          } @else {
            <div
              class="yg-header-cell yg-header-cell--checkbox"
              role="columnheader"
              aria-colindex="1"
              [attr.aria-label]="grid.locale.headerSelectAll"
              [style]="headerSlotStyle(slot)"
              style="display: flex; align-items: center; justify-content: center"
              [style.border-inline-end]="showColumnBorders ? 'var(--eg-cell-border)' : undefined"
            >
              <!-- Single selection has nothing to select all: the gutter cell
                   stays (it aligns the row checkboxes) but holds no checkbox. -->
              @if (selection().mode === 'multiple') {
                <input
                  type="checkbox"
                  [attr.aria-label]="grid.locale.headerSelectAll"
                  [checked]="selection().isAllSelected"
                  [indeterminate]="selection().isIndeterminate"
                  (change)="onSelectAll($event)"
                  style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
                />
              } @else {
                <!-- Visually hidden text: a header with no text content fails
                     axe's empty-table-header even with an aria-label. -->
                <span
                  style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
                         overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0"
                >{{ grid.locale.headerSelectAll }}</span>
              }
            </div>
          }
        }

        @for (item of headerItems(); track item.key) {
          @if (item.kind === 'spacer') {
            <!-- aria-hidden so a spacer is never announced between two
                 columnheaders. -->
            @if (item.width > 0) {
              <div
                aria-hidden="true"
                style="flex-shrink: 0"
                [style.width.px]="item.width"
                [style.min-width.px]="item.width"
              ></div>
            }
          } @else {
            <div
              role="columnheader"
              [attr.data-eg-column]="item.col.id"
              [attr.aria-colindex]="item.ariaColIndex"
              [class]="item.className + (resizingColumnId() === item.col.id ? ' yg-header-cell--resizing' : '')"
              [attr.aria-label]="item.renderer ? item.col.header : null"
              [attr.aria-sort]="item.isSortable ? item.ariaSort : null"
              [attr.tabindex]="item.isSortable ? 0 : null"
              [style]="item.style"
              [style.background-color]="resizingColumnId() === item.col.id ? 'var(--eg-header-active-bg)' : item.style['backgroundColor']"
              (contextmenu)="onHeaderContextMenu($event, item)"
              (mouseenter)="onHeaderEnter($event, item)"
              (mouseleave)="onHeaderLeave()"
              (click)="handleSortClick(item.col.id, item.col.sortable, $event)"
              (keydown)="onHeaderKeyDown($event, item.col.id, item.col.sortable)"
            >
              @if (item.floating && FloatingFilter) {
                <div
                  class="yg-header-cell__main"
                  style="display: flex; align-items: center; gap: 4px; box-sizing: border-box;
                         padding: var(--eg-header-cell-padding)"
                  [style.height.px]="headerHeight"
                  [style.min-height.px]="headerHeight"
                >
                  <ng-container *ngTemplateOutlet="labelRow; context: { $implicit: item }" />
                </div>
                <ng-container *ngComponentOutlet="FloatingFilter; inputs: item.floatingInputs!" />
              } @else {
                <ng-container *ngTemplateOutlet="labelRow; context: { $implicit: item }" />
              }

              <!-- \u2500\u2500 Resize handle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
                   Positioned at the inline-end edge of the header cell. A
                   right-pinned column's end edge can be the grid's own edge, so
                   its handle sits flush inside instead of overhanging by 4px.
                   Only shown for resizable columns. -->
              @if (item.isResizable) {
                <div
                  class="yg-resize-handle"
                  [attr.title]="grid.locale.headerResizeHandle"
                  aria-hidden="true"
                  (pointerdown)="handleResizeMouseDown($event, item.col)"
                  (click)="$event.stopPropagation()"
                  (dblclick)="onResizeDoubleClick($event, item.col.id)"
                  [style.inset-inline-end.px]="item.col.pinned === 'right' ? 0 : -4"
                  style="position: absolute; top: 0; bottom: 0; width: 12px;
                         cursor: col-resize; display: flex; align-items: center; touch-action: none;
                         justify-content: center; z-index: 2"
                >
                  <!-- Visual indicator line -->
                  <div
                    style="width: 2px; border-radius: 1px; transition: height 0.15s, background-color 0.15s"
                    [style.height]="hoveredColumnId() === item.col.id || resizingColumnId() === item.col.id ? '60%' : '30%'"
                    [style.background-color]="
                      resizingColumnId() === item.col.id
                        ? 'var(--eg-primary)'
                        : hoveredColumnId() === item.col.id
                          ? 'var(--eg-border-hover)'
                          : 'var(--eg-border)'
                    "
                  ></div>
                </div>
              }
            </div>
          }
        }
      </div>
    </ng-template>

    <!-- Everything that has always been in the header cell. When a floating
         filter is present this becomes the UPPER band of a two-row cell;
         otherwise it stays the cell's direct children. The three affordances
         sit in .yg-header-cell__controls, an absolute overlay on the cell's
         trailing edge, so the LABEL gets the whole cell. The reveal is CSS. -->
    <ng-template #labelRow let-item>
      <!-- Filter icon \u2014 left position. Its own group, anchored and faded the
           other way. -->
      @if (iconPosition === 'left' && item.showFilterIcon) {
        <div class="yg-header-cell__controls yg-header-cell__controls--start">
          <ng-container *ngTemplateOutlet="filterIconButton; context: { $implicit: item }" />
        </div>
      }

      <!-- Column label \u2014 custom node when headerRenderer is set. One line,
           ellipsised: without nowrap a long label wrapped and overflowed the
           header row, and the truncation check never saw it clip. -->
      <span
        class="yg-header-cell__label"
        style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
        [attr.title]="item.nativeTitle ?? null"
      ><!-- No whitespace around the text: the label's textContent is the
          header, exactly (the e2e specs match it with an anchored regex). -->@if (item.renderer) {<eg-content-outlet [content]="item.renderer" />} @else {<ng-container>{{ item.col.header }}</ng-container>}</span>

      @if (item.hasEndControls) {
        <div class="yg-header-cell__controls">
          <!-- Sort indicator -->
          @if (item.isSortable) {
            <span
              class="yg-sort-indicator yg-header-cell__control--reveal"
              aria-hidden="true"
              style="font-size: var(--eg-sort-indicator-font-size); display: flex;
                     align-items: center; gap: 2px; flex-shrink: 0"
              [style.color]="item.isSorted ? 'var(--eg-sort-active-color)' : 'var(--eg-sort-icon-color)'"
              >{{ item.sortGlyph }}@if (item.sortIndex !== null) {<span style="font-size: var(--eg-sort-index-font-size)">{{ item.sortIndex }}</span>}</span
            >
          }

          <!-- Filter icon \u2014 right position (default) -->
          @if (iconPosition === 'right') {
            <ng-container *ngTemplateOutlet="filterIconButton; context: { $implicit: item }" />
          }

          <!-- Column menu \u2014 always last, so the \u22EE sits against the resize
               handle regardless of where the filter icon is -->
          @if (item.menuEnabled) {
            <div
              class="yg-header-cell__menu-button yg-header-cell__control--reveal"
              role="button"
              tabindex="0"
              aria-haspopup="menu"
              [attr.aria-expanded]="activeMenuColumnId() === item.col.id"
              [attr.aria-label]="grid.locale.headerColumnMenu(item.col.header)"
              (click)="onMenuButton($event, item.col.id)"
              (keydown)="onMenuButtonKey($event, item.col.id)"
              style="flex-shrink: 0; width: 20px; height: 20px; display: flex; align-items: center;
                     justify-content: center; border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                     transition: background-color 0.15s, color 0.15s"
              [style.color]="activeMenuColumnId() === item.col.id ? 'var(--eg-primary)' : 'var(--eg-muted-text)'"
              [style.background-color]="activeMenuColumnId() === item.col.id ? 'var(--eg-hover-bg)' : 'transparent'"
            >
              @if (grid.options.columnMenu?.icon; as menuIcon) {
                <eg-content-outlet [content]="menuIcon" />
              } @else {
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <circle cx="6" cy="2" r="1.2" />
                  <circle cx="6" cy="6" r="1.2" />
                  <circle cx="6" cy="10" r="1.2" />
                </svg>
              }
            </div>
          }
        </div>
      }
    </ng-template>

    <!-- \u2500\u2500 Filter icon button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <ng-template #filterIconButton let-item>
      @if (item.showFilterIcon) {
        <!-- role="button" is required: aria-label is ignored by AT on a plain
             div with no role. aria-haspopup/expanded say it opens a dialog and
             whether it is open; aria-description says a filter is applied \u2014 the
             blue icon was the only signal, invisible to AT. -->
        <div
          class="yg-header-cell__filter-icon yg-header-cell__control--reveal"
          role="button"
          tabindex="0"
          [attr.aria-label]="grid.locale.headerFilterColumn(item.col.header)"
          [attr.title]="grid.locale.headerFilterColumn(item.col.header)"
          aria-haspopup="dialog"
          [attr.aria-expanded]="activeFilterColumnId() === item.col.id"
          [attr.aria-description]="item.isFiltered ? 'Filter applied' : null"
          (click)="toggleFilter($event, item.col.id)"
          (keydown)="onFilterKeyDown($event, item.col.id)"
          style="flex-shrink: 0; width: 20px; height: 20px; display: flex; align-items: center;
                 justify-content: center; border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                 font-size: var(--eg-filter-icon-font-size);
                 transition: background-color 0.15s, color 0.15s"
          [style.color]="item.isFiltered ? 'var(--eg-primary)' : 'var(--eg-muted-text)'"
          [style.background-color]="
            item.isFiltered
              ? 'var(--eg-primary-light)'
              : activeFilterColumnId() === item.col.id
                ? 'var(--eg-hover-bg)'
                : 'transparent'
          "
        >
          @if (filterIconContent(item.isFiltered); as icon) {
            <eg-content-outlet [content]="icon" />
          } @else {
            <!-- Default filter icon -->
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M1 2h10L7 6.5V10.5L5 9.5V6.5L1 2z" />
            </svg>
          }
        </div>
      }
    </ng-template>

    <!-- Filter popover. Tracked by column id so switching columns is a fresh
         mount \u2014 the popover re-reads that column's filter. Items are { id }
         objects so the track isn't by-identity (NG0956). -->
    @if (FilterPopover) {
      @for (filter of popovers(); track filter.id) {
        <ng-container *ngComponentOutlet="FilterPopover; inputs: filter.inputs" />
      }
    }

    <!-- Column menu \u2014 keyed by column for the same reason. -->
    @if (ColumnMenu) {
      @for (menu of menus(); track menu.id) {
        <ng-container *ngComponentOutlet="ColumnMenu; inputs: menu.inputs" />
      }
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:Ie,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),_e);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:ao,decorators:[{type:ee,args:[{selector:"eg-grid-header",standalone:!0,imports:[Ie,se,de],changeDetection:J.OnPush,host:{style:"display: contents",role:"presentation"},template:`
    @if (bandRows().length === 0) {
      <ng-container *ngTemplateOutlet="headerRow" />
    } @else {
      <!-- role="rowgroup", not "presentation": rowgroup is a valid child of
           grid and a valid parent of row, so the accessibility tree stays legal
           without removing an element from it. It is <thead>, spelled in ARIA. -->
      <div
        [class]="groupClass"
        role="rowgroup"
        style="position: sticky; top: 0; z-index: 4; display: flex; flex-direction: column;
               background-color: var(--eg-header-bg); flex-shrink: 0"
        [style.min-width.px]="scrollableWidth()"
      >
        @for (row of bandRows(); track row.key) {
          <div
            [class]="bandClass"
            role="row"
            [attr.aria-rowindex]="row.ariaRowIndex"
            style="flex-direction: row; flex-shrink: 0;
                   background-color: var(--eg-header-bg)"
            [style.display]="bandRowHeight() === 0 ? 'none' : 'flex'"
            [style.height.px]="bandRowHeight()"
            [style.min-height.px]="bandRowHeight()"
            [style.min-width.px]="scrollableWidth()"
          >
            <!-- Keeps the band aligned with the prefix strip below it. -->
            @for (slot of prefix.slots; track slot.kind) {
              <div aria-hidden="true" [style]="bandSlotStyle(slot)"></div>
            }
            @for (b of row.cells; track b.key) {
              @if (b.cell.kind === 'spacer') {
                @if (b.cell.width > 0) {
                  <div
                    aria-hidden="true"
                    style="flex-shrink: 0"
                    [style.width.px]="b.cell.width"
                    [style.min-width.px]="b.cell.width"
                  ></div>
                }
              } @else if (b.cell.kind === 'blank') {
                <!-- No role: an empty columnheader is announced as an unnamed
                     column and is worse than nothing. -->
                <div
                  aria-hidden="true"
                  [class]="bandCellClass + ' ' + bandCellClass + '--blank'"
                  [style]="b.boxStyle"
                ></div>
              } @else {
                <div
                  [class]="b.className"
                  role="columnheader"
                  [attr.aria-colindex]="b.cell.ariaColIndex > 0 ? b.cell.ariaColIndex + colOffset : b.cell.ariaColIndex"
                  [attr.aria-colspan]="b.cell.span"
                  [attr.aria-label]="b.customLabel ? b.cell.header : null"
                  [attr.title]="b.cell.header || null"
                  [style]="b.style"
                >
                  <span
                    [class]="bandCellClass + '__label'"
                    style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                    [style.position]="b.labelSticky ? 'sticky' : null"
                    [style.left.px]="b.labelSticky ? bandStickyLeft() : null"
                  ><eg-content-outlet [content]="b.groupLabel" /></span>
                  @if (b.cell.collapsible) {
                    <!-- role + a key handler, both. A role="button" with no key
                         handler is not a button. -->
                    <div
                      [class]="bandCellClass + '__toggle'"
                      role="button"
                      tabindex="0"
                      [attr.aria-expanded]="!b.cell.collapsed"
                      [attr.aria-label]="b.toggleLabel"
                      [attr.title]="b.toggleLabel"
                      (click)="toggleGroup($event, b.cell)"
                      (keydown)="onToggleGroupKey($event, b.cell)"
                      style="flex-shrink: 0; width: 18px; height: 18px; display: flex;
                             align-items: center; justify-content: center; margin-inline-start: auto;
                             border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                             font-size: var(--eg-band-collapse-font-size); color: var(--eg-muted-text)"
                    >{{ b.cell.collapsed ? '\u203A' : '\u2039' }}</div>
                  }
                </div>
              }
            }
          </div>
        }
        <ng-container *ngTemplateOutlet="headerRow" />
      </div>
    }

    <ng-template #headerRow>
      <div
        #headerEl
        class="yg-header"
        role="row"
        [attr.aria-rowindex]="bandRows().length + 1"
        style="flex-direction: row; border-bottom: var(--eg-header-border);
               background-color: var(--eg-header-bg); flex-shrink: 0"
        [style.display]="headerRowHeight() === 0 ? 'none' : 'flex'"
        [style.position]="bandRows().length === 0 ? 'sticky' : null"
        [style.top.px]="bandRows().length === 0 ? 0 : null"
        [style.z-index]="bandRows().length === 0 ? 4 : null"
        [style.height.px]="headerRowHeight()"
        [style.min-height.px]="headerRowHeight()"
        [style.min-width.px]="scrollableWidth()"
        [style.cursor]="resizingColumnId() ? 'col-resize' : null"
      >
        <!-- \u2500\u2500 Row prefix (A11) \u2500\u2500
             Row number, then select-all. Freezes whenever columns are pinned
             left, so pinned header cells \u2014 which start after the strip \u2014 do not
             slide over a scrolling checkbox. -->
        @for (slot of prefix.slots; track slot.kind) {
          @if (slot.kind === 'row-number') {
            <!-- aria-hidden for the same reason the body slot is: the strip is
                 outside aria-colcount, so announcing a columnheader for it
                 would describe a column screen readers cannot reach. -->
            <div
              class="yg-header-cell yg-header-cell--row-number"
              aria-hidden="true"
              [style]="headerSlotStyle(slot)"
              style="display: flex; align-items: center; justify-content: flex-end;
                     padding-inline-end: var(--eg-row-number-padding-right)"
              [style.border-inline-end]="showColumnBorders ? 'var(--eg-cell-border)' : undefined"
            >{{ rowNumberHeader }}</div>
          } @else {
            <div
              class="yg-header-cell yg-header-cell--checkbox"
              role="columnheader"
              aria-colindex="1"
              [attr.aria-label]="grid.locale.headerSelectAll"
              [style]="headerSlotStyle(slot)"
              style="display: flex; align-items: center; justify-content: center"
              [style.border-inline-end]="showColumnBorders ? 'var(--eg-cell-border)' : undefined"
            >
              <!-- Single selection has nothing to select all: the gutter cell
                   stays (it aligns the row checkboxes) but holds no checkbox. -->
              @if (selection().mode === 'multiple') {
                <input
                  type="checkbox"
                  [attr.aria-label]="grid.locale.headerSelectAll"
                  [checked]="selection().isAllSelected"
                  [indeterminate]="selection().isIndeterminate"
                  (change)="onSelectAll($event)"
                  style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
                />
              } @else {
                <!-- Visually hidden text: a header with no text content fails
                     axe's empty-table-header even with an aria-label. -->
                <span
                  style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
                         overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0"
                >{{ grid.locale.headerSelectAll }}</span>
              }
            </div>
          }
        }

        @for (item of headerItems(); track item.key) {
          @if (item.kind === 'spacer') {
            <!-- aria-hidden so a spacer is never announced between two
                 columnheaders. -->
            @if (item.width > 0) {
              <div
                aria-hidden="true"
                style="flex-shrink: 0"
                [style.width.px]="item.width"
                [style.min-width.px]="item.width"
              ></div>
            }
          } @else {
            <div
              role="columnheader"
              [attr.data-eg-column]="item.col.id"
              [attr.aria-colindex]="item.ariaColIndex"
              [class]="item.className + (resizingColumnId() === item.col.id ? ' yg-header-cell--resizing' : '')"
              [attr.aria-label]="item.renderer ? item.col.header : null"
              [attr.aria-sort]="item.isSortable ? item.ariaSort : null"
              [attr.tabindex]="item.isSortable ? 0 : null"
              [style]="item.style"
              [style.background-color]="resizingColumnId() === item.col.id ? 'var(--eg-header-active-bg)' : item.style['backgroundColor']"
              (contextmenu)="onHeaderContextMenu($event, item)"
              (mouseenter)="onHeaderEnter($event, item)"
              (mouseleave)="onHeaderLeave()"
              (click)="handleSortClick(item.col.id, item.col.sortable, $event)"
              (keydown)="onHeaderKeyDown($event, item.col.id, item.col.sortable)"
            >
              @if (item.floating && FloatingFilter) {
                <div
                  class="yg-header-cell__main"
                  style="display: flex; align-items: center; gap: 4px; box-sizing: border-box;
                         padding: var(--eg-header-cell-padding)"
                  [style.height.px]="headerHeight"
                  [style.min-height.px]="headerHeight"
                >
                  <ng-container *ngTemplateOutlet="labelRow; context: { $implicit: item }" />
                </div>
                <ng-container *ngComponentOutlet="FloatingFilter; inputs: item.floatingInputs!" />
              } @else {
                <ng-container *ngTemplateOutlet="labelRow; context: { $implicit: item }" />
              }

              <!-- \u2500\u2500 Resize handle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
                   Positioned at the inline-end edge of the header cell. A
                   right-pinned column's end edge can be the grid's own edge, so
                   its handle sits flush inside instead of overhanging by 4px.
                   Only shown for resizable columns. -->
              @if (item.isResizable) {
                <div
                  class="yg-resize-handle"
                  [attr.title]="grid.locale.headerResizeHandle"
                  aria-hidden="true"
                  (pointerdown)="handleResizeMouseDown($event, item.col)"
                  (click)="$event.stopPropagation()"
                  (dblclick)="onResizeDoubleClick($event, item.col.id)"
                  [style.inset-inline-end.px]="item.col.pinned === 'right' ? 0 : -4"
                  style="position: absolute; top: 0; bottom: 0; width: 12px;
                         cursor: col-resize; display: flex; align-items: center; touch-action: none;
                         justify-content: center; z-index: 2"
                >
                  <!-- Visual indicator line -->
                  <div
                    style="width: 2px; border-radius: 1px; transition: height 0.15s, background-color 0.15s"
                    [style.height]="hoveredColumnId() === item.col.id || resizingColumnId() === item.col.id ? '60%' : '30%'"
                    [style.background-color]="
                      resizingColumnId() === item.col.id
                        ? 'var(--eg-primary)'
                        : hoveredColumnId() === item.col.id
                          ? 'var(--eg-border-hover)'
                          : 'var(--eg-border)'
                    "
                  ></div>
                </div>
              }
            </div>
          }
        }
      </div>
    </ng-template>

    <!-- Everything that has always been in the header cell. When a floating
         filter is present this becomes the UPPER band of a two-row cell;
         otherwise it stays the cell's direct children. The three affordances
         sit in .yg-header-cell__controls, an absolute overlay on the cell's
         trailing edge, so the LABEL gets the whole cell. The reveal is CSS. -->
    <ng-template #labelRow let-item>
      <!-- Filter icon \u2014 left position. Its own group, anchored and faded the
           other way. -->
      @if (iconPosition === 'left' && item.showFilterIcon) {
        <div class="yg-header-cell__controls yg-header-cell__controls--start">
          <ng-container *ngTemplateOutlet="filterIconButton; context: { $implicit: item }" />
        </div>
      }

      <!-- Column label \u2014 custom node when headerRenderer is set. One line,
           ellipsised: without nowrap a long label wrapped and overflowed the
           header row, and the truncation check never saw it clip. -->
      <span
        class="yg-header-cell__label"
        style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
        [attr.title]="item.nativeTitle ?? null"
      ><!-- No whitespace around the text: the label's textContent is the
          header, exactly (the e2e specs match it with an anchored regex). -->@if (item.renderer) {<eg-content-outlet [content]="item.renderer" />} @else {<ng-container>{{ item.col.header }}</ng-container>}</span>

      @if (item.hasEndControls) {
        <div class="yg-header-cell__controls">
          <!-- Sort indicator -->
          @if (item.isSortable) {
            <span
              class="yg-sort-indicator yg-header-cell__control--reveal"
              aria-hidden="true"
              style="font-size: var(--eg-sort-indicator-font-size); display: flex;
                     align-items: center; gap: 2px; flex-shrink: 0"
              [style.color]="item.isSorted ? 'var(--eg-sort-active-color)' : 'var(--eg-sort-icon-color)'"
              >{{ item.sortGlyph }}@if (item.sortIndex !== null) {<span style="font-size: var(--eg-sort-index-font-size)">{{ item.sortIndex }}</span>}</span
            >
          }

          <!-- Filter icon \u2014 right position (default) -->
          @if (iconPosition === 'right') {
            <ng-container *ngTemplateOutlet="filterIconButton; context: { $implicit: item }" />
          }

          <!-- Column menu \u2014 always last, so the \u22EE sits against the resize
               handle regardless of where the filter icon is -->
          @if (item.menuEnabled) {
            <div
              class="yg-header-cell__menu-button yg-header-cell__control--reveal"
              role="button"
              tabindex="0"
              aria-haspopup="menu"
              [attr.aria-expanded]="activeMenuColumnId() === item.col.id"
              [attr.aria-label]="grid.locale.headerColumnMenu(item.col.header)"
              (click)="onMenuButton($event, item.col.id)"
              (keydown)="onMenuButtonKey($event, item.col.id)"
              style="flex-shrink: 0; width: 20px; height: 20px; display: flex; align-items: center;
                     justify-content: center; border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                     transition: background-color 0.15s, color 0.15s"
              [style.color]="activeMenuColumnId() === item.col.id ? 'var(--eg-primary)' : 'var(--eg-muted-text)'"
              [style.background-color]="activeMenuColumnId() === item.col.id ? 'var(--eg-hover-bg)' : 'transparent'"
            >
              @if (grid.options.columnMenu?.icon; as menuIcon) {
                <eg-content-outlet [content]="menuIcon" />
              } @else {
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <circle cx="6" cy="2" r="1.2" />
                  <circle cx="6" cy="6" r="1.2" />
                  <circle cx="6" cy="10" r="1.2" />
                </svg>
              }
            </div>
          }
        </div>
      }
    </ng-template>

    <!-- \u2500\u2500 Filter icon button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <ng-template #filterIconButton let-item>
      @if (item.showFilterIcon) {
        <!-- role="button" is required: aria-label is ignored by AT on a plain
             div with no role. aria-haspopup/expanded say it opens a dialog and
             whether it is open; aria-description says a filter is applied \u2014 the
             blue icon was the only signal, invisible to AT. -->
        <div
          class="yg-header-cell__filter-icon yg-header-cell__control--reveal"
          role="button"
          tabindex="0"
          [attr.aria-label]="grid.locale.headerFilterColumn(item.col.header)"
          [attr.title]="grid.locale.headerFilterColumn(item.col.header)"
          aria-haspopup="dialog"
          [attr.aria-expanded]="activeFilterColumnId() === item.col.id"
          [attr.aria-description]="item.isFiltered ? 'Filter applied' : null"
          (click)="toggleFilter($event, item.col.id)"
          (keydown)="onFilterKeyDown($event, item.col.id)"
          style="flex-shrink: 0; width: 20px; height: 20px; display: flex; align-items: center;
                 justify-content: center; border-radius: var(--eg-radius-sm, 4px); cursor: pointer;
                 font-size: var(--eg-filter-icon-font-size);
                 transition: background-color 0.15s, color 0.15s"
          [style.color]="item.isFiltered ? 'var(--eg-primary)' : 'var(--eg-muted-text)'"
          [style.background-color]="
            item.isFiltered
              ? 'var(--eg-primary-light)'
              : activeFilterColumnId() === item.col.id
                ? 'var(--eg-hover-bg)'
                : 'transparent'
          "
        >
          @if (filterIconContent(item.isFiltered); as icon) {
            <eg-content-outlet [content]="icon" />
          } @else {
            <!-- Default filter icon -->
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M1 2h10L7 6.5V10.5L5 9.5V6.5L1 2z" />
            </svg>
          }
        </div>
      }
    </ng-template>

    <!-- Filter popover. Tracked by column id so switching columns is a fresh
         mount \u2014 the popover re-reads that column's filter. Items are { id }
         objects so the track isn't by-identity (NG0956). -->
    @if (FilterPopover) {
      @for (filter of popovers(); track filter.id) {
        <ng-container *ngComponentOutlet="FilterPopover; inputs: filter.inputs" />
      }
    }

    <!-- Column menu \u2014 keyed by column for the same reason. -->
    @if (ColumnMenu) {
      @for (menu of menus(); track menu.id) {
        <ng-container *ngComponentOutlet="ColumnMenu; inputs: menu.inputs" />
      }
    }
  `}]}],ctorParameters:()=>[]});var Ec=(e,t)=>`position: absolute; top: ${e}px; left: 0; right: 0; bottom: ${t}px; display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: var(--eg-overlay-bg, rgba(255,255,255,0.9)); z-index: 3; gap: 12px;`,Mc="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;",Rc="width: 56px; height: 56px; border-radius: 50%; background-color: var(--eg-empty-icon-bg); display: flex; align-items: center; justify-content: center; font-size: var(--eg-overlay-icon-size);",Ve,uo=(Ve=class{constructor(){this.grid=ae(),this.appearance=this.grid.options.appearance,this.locale=this.grid.locale,this.iconStyle=Rc,this.contentStyle=Mc,this.raw=el(this.grid),this.error=B(()=>this.raw().error,...ngDevMode?[{debugName:"error"}]:[]),this.paginated=Qr(this.grid),this.viewport=to(this.grid)}overlayStyle(){this.viewport();let t=hr(this.grid);return Ec(t.top,t.bottom)}columnCount(){return Math.max(1,this.viewport().visibleColumnIds.length+bt(this.grid))}isFilteredEmpty(){return this.raw().rows.length>0&&this.paginated().rows.length===0}emptyTitle(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.title??this.locale.filteredEmptyTitle:this.appearance?.emptyState?.title??this.locale.emptyTitle}emptyDescription(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.description??this.locale.filteredEmptyDescription:this.appearance?.emptyState?.description??this.locale.emptyDescription}emptyIcon(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.icon:this.appearance?.emptyState?.icon}},Ve.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ve,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ve.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ve,isStandalone:!0,selector:"eg-grid-overlay",host:{styleAttribute:"display: contents"},ngImport:x,template:`
    @if (raw().loading && appearance?.loadingComponent) {
      <!-- \u2500\u2500 Custom loading component \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
           Default loading state is the shimmer skeleton in GridBody. -->
      <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--loading">
        <eg-content-outlet [content]="appearance!.loadingComponent!" />
      </div>
    } @else if (raw().loading) {
      <!-- Default loading renders nothing here: the shimmer lives in GridBody
           and the grid carries aria-busy, which is what AT hears. There is no
           loadingState.message any more (main removed it, nothing read it). -->
    } @else if (error()) {
      <!-- \u2500\u2500 Error state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
      @if (appearance?.errorComponent) {
        <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--error">
          <eg-content-outlet
            [content]="appearance!.errorComponent!"
            [inputs]="{ error: error() }"
            [context]="{ $implicit: error(), error: error() }"
          />
        </div>
      } @else {
        <div class="yg-overlay yg-overlay--error" [attr.style]="overlayStyle()" role="row">
         <div role="gridcell" [attr.aria-colspan]="columnCount()">
         <div role="alert" aria-live="assertive" [attr.style]="contentStyle">
          <div
            style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--eg-error-bg);
                   display: flex; align-items: center; justify-content: center;
                   font-size: var(--eg-overlay-error-icon-size)"
          >
            \u26A0\uFE0F
          </div>
          <div style="text-align: center">
            <!-- Text hugs its tags so textContent matches the other adapters
                 (template whitespace leaked into it). -->
            <p style="margin: 0; font-size: var(--eg-overlay-error-title-size); font-weight: 600; color: var(--eg-error)"
              >{{ locale.errorTitle }}</p
            >
            <p style="margin: 4px 0 0; font-size: var(--eg-overlay-error-desc-size); color: var(--eg-overlay-desc-color)"
              >{{ error()?.message }}</p
            >
          </div>
         </div>
         </div>
        </div>
      }
    } @else if (!raw().loading && paginated().rows.length === 0) {
      <!-- \u2500\u2500 Empty state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
           Never while loading \u2014 the shimmer covers that. -->
      @if (appearance?.emptyStateComponent) {
        <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--empty">
          <eg-content-outlet [content]="appearance!.emptyStateComponent!" />
        </div>
      } @else {
        <div class="yg-overlay yg-overlay--empty" [attr.style]="overlayStyle()" role="row">
         <div role="gridcell" [attr.aria-colspan]="columnCount()">
         <div role="status" [attr.aria-label]="emptyTitle()" aria-live="polite" [attr.style]="contentStyle">
          @if (emptyIcon(); as icon) {
            <eg-content-outlet [content]="icon" />
          } @else {
            <div [attr.style]="iconStyle">{{ isFilteredEmpty() ? '\u{1F50D}' : '\u{1F4ED}' }}</div>
          }
          <div style="text-align: center">
            <p style="margin: 0; font-size: var(--eg-overlay-title-size); font-weight: 600; color: var(--eg-overlay-title-color)"
              >{{ emptyTitle() }}</p
            >
            <p style="margin: 4px 0 0; font-size: var(--eg-overlay-desc-size); color: var(--eg-overlay-desc-color)"
              >{{ emptyDescription() }}</p
            >
          </div>
         </div>
         </div>
        </div>
      }
    }
  `,isInline:!0,dependencies:[{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ve);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:uo,decorators:[{type:ee,args:[{selector:"eg-grid-overlay",standalone:!0,imports:[de],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (raw().loading && appearance?.loadingComponent) {
      <!-- \u2500\u2500 Custom loading component \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
           Default loading state is the shimmer skeleton in GridBody. -->
      <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--loading">
        <eg-content-outlet [content]="appearance!.loadingComponent!" />
      </div>
    } @else if (raw().loading) {
      <!-- Default loading renders nothing here: the shimmer lives in GridBody
           and the grid carries aria-busy, which is what AT hears. There is no
           loadingState.message any more (main removed it, nothing read it). -->
    } @else if (error()) {
      <!-- \u2500\u2500 Error state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
      @if (appearance?.errorComponent) {
        <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--error">
          <eg-content-outlet
            [content]="appearance!.errorComponent!"
            [inputs]="{ error: error() }"
            [context]="{ $implicit: error(), error: error() }"
          />
        </div>
      } @else {
        <div class="yg-overlay yg-overlay--error" [attr.style]="overlayStyle()" role="row">
         <div role="gridcell" [attr.aria-colspan]="columnCount()">
         <div role="alert" aria-live="assertive" [attr.style]="contentStyle">
          <div
            style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--eg-error-bg);
                   display: flex; align-items: center; justify-content: center;
                   font-size: var(--eg-overlay-error-icon-size)"
          >
            \u26A0\uFE0F
          </div>
          <div style="text-align: center">
            <!-- Text hugs its tags so textContent matches the other adapters
                 (template whitespace leaked into it). -->
            <p style="margin: 0; font-size: var(--eg-overlay-error-title-size); font-weight: 600; color: var(--eg-error)"
              >{{ locale.errorTitle }}</p
            >
            <p style="margin: 4px 0 0; font-size: var(--eg-overlay-error-desc-size); color: var(--eg-overlay-desc-color)"
              >{{ error()?.message }}</p
            >
          </div>
         </div>
         </div>
        </div>
      }
    } @else if (!raw().loading && paginated().rows.length === 0) {
      <!-- \u2500\u2500 Empty state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
           Never while loading \u2014 the shimmer covers that. -->
      @if (appearance?.emptyStateComponent) {
        <div [attr.style]="overlayStyle()" class="yg-overlay yg-overlay--empty">
          <eg-content-outlet [content]="appearance!.emptyStateComponent!" />
        </div>
      } @else {
        <div class="yg-overlay yg-overlay--empty" [attr.style]="overlayStyle()" role="row">
         <div role="gridcell" [attr.aria-colspan]="columnCount()">
         <div role="status" [attr.aria-label]="emptyTitle()" aria-live="polite" [attr.style]="contentStyle">
          @if (emptyIcon(); as icon) {
            <eg-content-outlet [content]="icon" />
          } @else {
            <div [attr.style]="iconStyle">{{ isFilteredEmpty() ? '\u{1F50D}' : '\u{1F4ED}' }}</div>
          }
          <div style="text-align: center">
            <p style="margin: 0; font-size: var(--eg-overlay-title-size); font-weight: 600; color: var(--eg-overlay-title-color)"
              >{{ emptyTitle() }}</p
            >
            <p style="margin: 4px 0 0; font-size: var(--eg-overlay-desc-size); color: var(--eg-overlay-desc-color)"
              >{{ emptyDescription() }}</p
            >
          </div>
         </div>
         </div>
        </div>
      }
    }
  `}]}]});var Dc=350,Pc=30,Tc=12,Ac=700;function Oc(e=()=>Date.now()){let t=null,i=null,o=-1/0;return{pointerDown(n){t=n.pointerType==="touch"?{x:n.clientX,y:n.clientY}:null},pointerUp(n){if(n.pointerType!=="touch"||!t)return!1;let r=Math.hypot(n.clientX-t.x,n.clientY-t.y);if(t=null,r>Tc)return i=null,!1;let l=e();return i&&l-i.t<=Dc&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=Pc?(i=null,o=l,!0):(i={t:l,x:n.clientX,y:n.clientY},!1)},pointerCancel(){t=null,i=null},isDuplicateDblClick(){return e()-o<Ac}}}function yl(e,t,i){e.kernel.eventBus.emit(V.ROW_CLICK_SELECTION,{rowId:t,shiftKey:i.shiftKey,ctrlKey:i.ctrlKey,metaKey:i.metaKey})}var co=e=>`yg-detail-${e.replace(/[^A-Za-z0-9_-]/g,"_")}`,We,ho=(We=class{constructor(){this.expanded=!1,this.panelId="",this.label="",this.toggled=new Gt}onClick(t){t.stopPropagation(),this.toggled.emit()}},We.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:We,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),We.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:We,isStandalone:!0,selector:"button[eg-row-detail-toggle]",inputs:{expanded:"expanded",panelId:"panelId",label:"label"},outputs:{toggled:"toggled"},host:{attributes:{type:"button"},listeners:{click:"onClick($event)",dblclick:"$event.stopPropagation()"},properties:{"attr.aria-expanded":"expanded","attr.aria-controls":"panelId","attr.aria-label":"label"},styleAttribute:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 20px; height: 20px; margin-inline-end: 4px; padding: var(--eg-row-detail-toggle-padding); border: none; background: none; cursor: pointer; color: var(--eg-muted-text);",classAttribute:"yg-row-detail-toggle"},ngImport:x,template:`
    <!-- A bordered span rotated 45\xB0, NOT an SVG \u2014 the same construction the
         group row's chevron uses, so "this group opens" and "this row opens"
         look identical. -->
    <span
      class="yg-row-detail-toggle__glyph"
      aria-hidden="true"
      style="flex: none; width: 9px; height: 9px; border-right: 1.8px solid currentColor; border-bottom: 1.8px solid currentColor; transition: transform 120ms ease"
      [style.transform]="expanded ? 'rotate(45deg)' : 'rotate(-45deg)'"
      [style.margin-top.px]="expanded ? -3 : 0"
    ></span>
  `,isInline:!0,changeDetection:x.ChangeDetectionStrategy.OnPush}),We);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:ho,decorators:[{type:ee,args:[{selector:"button[eg-row-detail-toggle]",standalone:!0,changeDetection:J.OnPush,host:{type:"button",class:"yg-row-detail-toggle","[attr.aria-expanded]":"expanded","[attr.aria-controls]":"panelId","[attr.aria-label]":"label",style:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 20px; height: 20px; margin-inline-end: 4px; padding: var(--eg-row-detail-toggle-padding); border: none; background: none; cursor: pointer; color: var(--eg-muted-text);","(click)":"onClick($event)","(dblclick)":"$event.stopPropagation()"},template:`
    <!-- A bordered span rotated 45\xB0, NOT an SVG \u2014 the same construction the
         group row's chevron uses, so "this group opens" and "this row opens"
         look identical. -->
    <span
      class="yg-row-detail-toggle__glyph"
      aria-hidden="true"
      style="flex: none; width: 9px; height: 9px; border-right: 1.8px solid currentColor; border-bottom: 1.8px solid currentColor; transition: transform 120ms ease"
      [style.transform]="expanded ? 'rotate(45deg)' : 'rotate(-45deg)'"
      [style.margin-top.px]="expanded ? -3 : 0"
    ></span>
  `}]}],propDecorators:{expanded:[{type:M}],panelId:[{type:M}],label:[{type:M}],toggled:[{type:_t}]}});var qe,po=(qe=class{constructor(){this.ctx=fc(),this.dots=[0,1,2,3,4,5],this.el=W(we)}grabbed(){return this.ctx.grabbedId()===this.rowId}disabledReason(){return this.ctx.reasonFor(this.row)}ngAfterViewChecked(){this.ctx.grabbedId()===this.rowId&&this.el.nativeElement.focus()}},qe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:qe,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),qe.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:qe,isStandalone:!0,selector:"button[eg-row-drag-handle]",inputs:{rowId:"rowId",rowIndex:"rowIndex",row:"row"},host:{attributes:{type:"button"},listeners:{pointerdown:"ctx.onPointerDown(rowId, $event)",keydown:"ctx.onKeyDown(rowId, $event)",click:"$event.stopPropagation()",dblclick:"$event.stopPropagation()"},properties:{class:"grabbed() ? 'yg-row-drag-handle yg-row-drag-handle--grabbed' : 'yg-row-drag-handle'","attr.aria-label":"ctx.label(rowIndex + 1)","attr.aria-grabbed":"grabbed() ? true : null","attr.aria-disabled":"disabledReason() !== null ? true : null","attr.title":"disabledReason() || null",disabled:"disabledReason() !== null","style.cursor":"disabledReason() !== null ? 'not-allowed' : grabbed() ? 'grabbing' : 'grab'","style.opacity":"disabledReason() !== null ? 0.35 : 1"},styleAttribute:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 16px; height: 20px; margin-inline-end: 6px; padding: var(--eg-drag-handle-padding); border: none; background: none; color: var(--eg-drag-handle-color); touch-action: none;"},ngImport:x,template:`
    <!-- Two-column dot grid \u2014 the conventional drag affordance, built from
         borders rather than an SVG so vanilla's h() can produce identical
         markup without createElementNS. -->
    <span
      class="yg-row-drag-handle__glyph"
      aria-hidden="true"
      style="display: grid; grid-template-columns: 2px 2px; grid-template-rows: 2px 2px 2px; gap: 2px"
    >
      @for (i of dots; track i) {
        <span style="width: 2px; height: 2px; border-radius: 50%; background-color: currentColor"></span>
      }
    </span>
  `,isInline:!0,changeDetection:x.ChangeDetectionStrategy.OnPush}),qe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:po,decorators:[{type:ee,args:[{selector:"button[eg-row-drag-handle]",standalone:!0,changeDetection:J.OnPush,host:{type:"button","[class]":"grabbed() ? 'yg-row-drag-handle yg-row-drag-handle--grabbed' : 'yg-row-drag-handle'","[attr.aria-label]":"ctx.label(rowIndex + 1)","[attr.aria-grabbed]":"grabbed() ? true : null","[attr.aria-disabled]":"disabledReason() !== null ? true : null","[attr.title]":"disabledReason() || null","[disabled]":"disabledReason() !== null","[style.cursor]":"disabledReason() !== null ? 'not-allowed' : grabbed() ? 'grabbing' : 'grab'","[style.opacity]":"disabledReason() !== null ? 0.35 : 1",style:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 16px; height: 20px; margin-inline-end: 6px; padding: var(--eg-drag-handle-padding); border: none; background: none; color: var(--eg-drag-handle-color); touch-action: none;","(pointerdown)":"ctx.onPointerDown(rowId, $event)","(keydown)":"ctx.onKeyDown(rowId, $event)","(click)":"$event.stopPropagation()","(dblclick)":"$event.stopPropagation()"},template:`
    <!-- Two-column dot grid \u2014 the conventional drag affordance, built from
         borders rather than an SVG so vanilla's h() can produce identical
         markup without createElementNS. -->
    <span
      class="yg-row-drag-handle__glyph"
      aria-hidden="true"
      style="display: grid; grid-template-columns: 2px 2px; grid-template-rows: 2px 2px 2px; gap: 2px"
    >
      @for (i of dots; track i) {
        <span style="width: 2px; height: 2px; border-radius: 50%; background-color: currentColor"></span>
      }
    </span>
  `}]}],propDecorators:{rowId:[{type:M,args:[{required:!0}]}],rowIndex:[{type:M,args:[{required:!0}]}],row:[{type:M,args:[{required:!0}]}]}});var je,go=(je=class{constructor(){this.pinnedRow=!1,this.detailToggle=!1,this.detailExpanded=!1,this.dragHandle=!1,this.rowHeight=0,this.grid=ae(),this.tooltip=Xr(),this.host=W(we),this.textEl=()=>this.host.nativeElement.querySelector(".yg-cell__text"),this.isFocused=U(!1,...ngDevMode?[{debugName:"isFocused"}]:[]),this.isEditing=U(!1,...ngDevMode?[{debugName:"isEditing"}]:[]),this.flashPaint=U(null,...ngDevMode?[{debugName:"flashPaint"}]:[]),this.unwatchFocused=null,this.unwatchEditing=null,this.unwatchFlash=null,this.colWidth=150,this.colOffset=0,this.isEditable=!1,this.wraps=!1,this.hasCustomEditor=!1,this.isBooleanEditor=!1,this.displayValue="",this.nativeTitle=null,this.renderedContent=null,this.renderedText=null,this.renderedTemplate=null,this.renderedComponent=null,this.extraClass="",this.mergeTint=qs,this.mergeStyles={rail:{},label:{},box:{}},this.pinnedStyle=null,this.editorConfig=null,this.rowObj={},this.panelId="",this.detailLabel="",this.editorComponent=null,this.editorInputs={},this.tooltipRes=null,this.tap=Oc()}isCovered(){return this.merge===0&&!this.isEditing()}placementStyle(){return this.merge===void 0?this.pinnedStyle:{...this.pinnedStyle,...Gs(this.merge,this.pinnedPlacement!==void 0,this.isFocused()||this.isEditing()||this.dragHandle||this.detailToggle)}}hostClass(){return["yg-cell",this.isCovered()?fr:this.extraClass,Zl(this.flashPaint())].filter(Boolean).join(" ")}flashOffsetValue(){let t=Jl(this.flashPaint());return t===""?null:t}ngOnChanges(t){(t.rowId||t.columnId||t.pinnedRow)&&(this.unwatch(),this.unwatchFocused=pu(this.grid,this.rowId,this.columnId,this.isFocused),this.unwatchEditing=gu(this.grid,this.rowId,this.columnId,this.isEditing),this.unwatchFlash=mu(this.grid,this.pinnedRow?"":this.rowId,this.columnId,this.flashPaint));let{grid:i,rowId:o,columnId:n,columnIndex:r,rowIndex:l}=this,s=this.row;this.colOffset=bt(i);let a=this.columnDefMap.get(n),u=this.columnOptionsMap.get(n),c=u?.edit?.enabled;this.isEditable=(a?.editable??!1)&&(typeof c=="function"?c(s):!0),this.isBooleanEditor=u?.edit?.type==="boolean",this.hasCustomEditor=!!u?.edit?.editor,this.wraps=u?.display?.wrap===!0&&!this.pinnedRow,this.colWidth=this.spanWidth??this.columnWidths.get(n)??a?.width??150,this.merge&&(this.mergeStyles={rail:_s(this.merge),label:Vs(this.merge,this.wraps),box:Ws(this.merge)});let p=i.plugins.cellValue,h=s??{};this.rowObj=h;let f=p.getRawValue(h,n);this.displayValue=p.getDisplayValue(h,n);let b=u?.display?.cellRenderer;this.renderedContent=b?$n(`Column "${n}" display.cellRenderer`,b,()=>"")(f,h):null;let g=this.renderedContent;this.renderedText=typeof g=="string"?g:null,this.renderedTemplate=g instanceof Un?g:null,this.renderedComponent=typeof g=="function"?g:null;let m=u?.display?.cellClass;this.extraClass=typeof m=="function"?$n(`Column "${n}" display.cellClass`,m,()=>"")(f,h):m??"",this.tooltipConfig=qi(i.options),this.tooltipRes=jl(u,f,h,this.displayValue,this.tooltipConfig,n),this.nativeTitle=this.tooltipConfig.native&&this.tooltipRes&&typeof this.tooltipRes.content=="string"?this.tooltipRes.content:null;let v=Kt(this.pinnedPlacement);this.pinnedStyle=Object.keys(v).length>0?v:null,this.cellPosition={rowId:o,columnId:n,rowIndex:l,columnIndex:r},this.editorConfig=i.plugins.edit?.getColumnEditor(n)??null,this.editorComponent=i.ui.cellEditor??null,this.editorInputs={cell:this.cellPosition,editorConfig:this.editorConfig,colWidth:this.colWidth,rowHeight:this.rowHeight,row:h,customEditor:u?.edit?.editor},this.panelId=co(o),this.detailLabel=this.detailExpanded?i.locale.rowCollapse(l+1):i.locale.rowExpand(l+1)}ngOnDestroy(){this.unwatch()}unwatch(){this.unwatchFocused?.(),this.unwatchEditing?.(),this.unwatchFlash?.(),this.unwatchFocused=null,this.unwatchEditing=null,this.unwatchFlash=null}toggleDetail(){this.grid.kernel.eventBus.emit(V.ROW_EXPAND_REQUESTED,{rowId:this.rowId})}showTooltip(t){let i=this.tooltip,o=this.tooltipRes;!i||!o||i.show(t.currentTarget??this.host.nativeElement,o.content,o.always,this.textEl())}hideTooltip(){this.tooltip?.hide()}onFocus(t){if(this.pinnedRow||t.target!==t.currentTarget)return;let{focusedCell:i}=this.grid.kernel.store.read("focus");(i?.rowId!==this.rowId||i?.columnId!==this.columnId)&&this.grid.kernel.eventBus.emit(V.FOCUS_SET_REQUESTED,{cell:this.cellPosition}),this.showTooltip(t)}onPointerDown(t){this.pinnedRow||this.tap.pointerDown(t)}onPointerUp(t){this.pinnedRow||this.tap.pointerUp(t)&&this.activateDoubleClick(t)}onPointerCancel(){this.pinnedRow||this.tap.pointerCancel()}onDoubleClick(t){this.pinnedRow||(t.stopPropagation(),!this.tap.isDuplicateDblClick()&&this.activateDoubleClick(t))}activateDoubleClick(t){Yt("events.onRowDoubleClick",this.grid.options.events?.onRowDoubleClick,this.row,t),!(!this.isEditable||this.isBooleanEditor||(this.grid.options.editing?.trigger??"doubleClick")!=="doubleClick")&&this.grid.kernel.eventBus.emit(V.EDIT_START_REQUESTED,{cell:this.cellPosition})}onClick(t){if(this.pinnedRow)return;let{grid:i,rowId:o}=this,{options:n}=i;if(t.stopPropagation(),this.isEditing()||(Yt("events.onRowClick",n.events?.onRowClick,this.row,t),t.detail>1))return;if(((n.editing?.trigger??"doubleClick")==="click"||this.isBooleanEditor)&&this.isEditable&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey){i.kernel.eventBus.emit(V.EDIT_START_REQUESTED,{cell:this.cellPosition});return}let l=gt(i.plugins,n),s=n.selection?.selectOnRowClick??!0,a=n.selection?.checkboxOnly??!1;if(l==="none"||!s||a)return;let u=n.editing?.enabled??!1,c=t.shiftKey||t.ctrlKey||t.metaKey;u&&!c&&(i.plugins.selection?.isSelected(o)??!1)||yl(i,o,t)}},je.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:je,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),je.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:je,isStandalone:!0,selector:"[eg-grid-cell]",inputs:{rowId:"rowId",columnId:"columnId",columnIndex:"columnIndex",rowIndex:"rowIndex",row:"row",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacement:"pinnedPlacement",pinnedRow:"pinnedRow",detailToggle:"detailToggle",detailExpanded:"detailExpanded",dragHandle:"dragHandle",rowHeight:"rowHeight",spanWidth:"spanWidth",spanCount:"spanCount",merge:"merge"},host:{attributes:{role:"gridcell"},listeners:{mouseenter:"showTooltip($event)",mouseleave:"hideTooltip()",blur:"hideTooltip()",focus:"onFocus($event)",pointerdown:"onPointerDown($event)",pointerup:"onPointerUp($event)",pointercancel:"onPointerCancel()",dblclick:"onDoubleClick($event)",click:"onClick($event)"},properties:{class:"hostClass()","attr.aria-colindex":"columnIndex + 1 + colOffset","attr.aria-colspan":"spanCount ?? null","attr.aria-readonly":"pinnedRow ? true : !isEditable","attr.data-rowid":"pinnedRow ? null : rowId","attr.data-columnid":"columnId","attr.tabindex":"!pinnedRow && isFocused() ? 0 : -1","style.align-items":"wraps ? 'flex-start' : 'center'","style.white-space":"wraps ? 'normal' : 'nowrap'","style.text-overflow":"wraps ? 'clip' : 'ellipsis'","style.width.px":"colWidth","style.min-width.px":"colWidth","style.max-width.px":"colWidth","style.border-inline-end":"grid.options.appearance?.showColumnBorders ? 'var(--eg-cell-border)' : null","style.outline":"isFocused() && !isEditing() ? '2px solid var(--eg-primary)' : 'none'",style:"placementStyle()","style.overflow":"merge || (isEditing() && hasCustomEditor) ? 'visible' : 'hidden'","style.z-index":"isEditing() && hasCustomEditor ? 3 : placementStyle()?.['zIndex']","style.--yg-flash-offset":"flashOffsetValue()"},styleAttribute:"display: flex; flex-shrink: 0; box-sizing: border-box; position: relative; font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text); padding: var(--eg-cell-padding, 0 12px); height: 100%; outline-offset: -2px;"},usesOnChanges:!0,ngImport:x,template:`
    <!-- D6 drag grip. Ahead of the chevron, so the two read left-to-right as
         "move this row" then "open this row". -->
    @if (dragHandle) {
      <button eg-row-drag-handle [rowId]="rowId" [rowIndex]="rowIndex" [row]="rowObj"></button>
    }
    <!-- D8 expand chevron, inside the first visible column's cell. -->
    @if (detailToggle) {
      <button
        eg-row-detail-toggle
        [expanded]="detailExpanded"
        [panelId]="panelId"
        [label]="detailLabel"
        (toggled)="toggleDetail()"
      ></button>
    }
    @if (isEditing() && editorComponent) {
      <!-- CellEditor owns its own editState subscription internally.
           Only this one component re-renders on every keystroke. -->
      <ng-container *ngComponentOutlet="editorComponent; inputs: editorInputs" />
    } @else if (merge) {
      <!-- Merged block (A8). core/adapter/cell-span.ts draws the picture. -->
      <div class="yg-cell__merge" [style]="mergeStyles.rail">
        <div class="yg-cell__merge-label" [style]="mergeStyles.label">
          <ng-container *ngTemplateOutlet="content" />
        </div>
      </div>
    } @else {
      <ng-container *ngTemplateOutlet="content" />
    }
    @if (merge) {
      <div class="yg-cell__merge-box" aria-hidden="true" [style]="mergeStyles.box">
        @if (extraClass) {
          <div [class]="extraClass" [style]="mergeTint"></div>
        }
      </div>
    }

    <ng-template #content>
    @if (renderedContent !== null && !isCovered()) {
      <!-- Custom cell renderer: takes over the cell content entirely. -->
      <!-- Inlined rather than <eg-content-outlet>: that host would be an extra
           ELEMENT child of the cell, which shifts the header/cell alignment
           pairing the e2e specs rely on. -->
      @if (renderedText !== null) {
        {{ renderedText }}
      } @else if (renderedTemplate) {
        <ng-container *ngTemplateOutlet="renderedTemplate" />
      } @else if (renderedComponent) {
        <ng-container *ngComponentOutlet="renderedComponent" />
      }
    } @else {
      <span
        #text
        class="yg-cell__text"
        style="overflow: hidden; width: 100%"
        [style.text-overflow]="wraps ? 'clip' : 'ellipsis'"
        [style.white-space]="wraps ? 'normal' : 'nowrap'"
        [style.overflow-wrap]="wraps ? 'break-word' : null"
        [style.opacity]="isCovered() ? 0 : null"
        [attr.title]="nativeTitle"
        >{{ displayValue }}</span
      >
    }
    </ng-template>
  `,isInline:!0,dependencies:[{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:Ie,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]},{kind:"component",type:ho,selector:"button[eg-row-detail-toggle]",inputs:["expanded","panelId","label"],outputs:["toggled"]},{kind:"component",type:po,selector:"button[eg-row-drag-handle]",inputs:["rowId","rowIndex","row"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),je);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:go,decorators:[{type:ee,args:[{selector:"[eg-grid-cell]",standalone:!0,imports:[se,Ie,ho,po],changeDetection:J.OnPush,host:{role:"gridcell","[class]":"hostClass()","[attr.aria-colindex]":"columnIndex + 1 + colOffset","[attr.aria-colspan]":"spanCount ?? null","[attr.aria-readonly]":"pinnedRow ? true : !isEditable","[attr.data-rowid]":"pinnedRow ? null : rowId","[attr.data-columnid]":"columnId","[attr.tabindex]":"!pinnedRow && isFocused() ? 0 : -1",style:"display: flex; flex-shrink: 0; box-sizing: border-box; position: relative; font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text); padding: var(--eg-cell-padding, 0 12px); height: 100%; outline-offset: -2px;","[style.align-items]":"wraps ? 'flex-start' : 'center'","[style.white-space]":"wraps ? 'normal' : 'nowrap'","[style.text-overflow]":"wraps ? 'clip' : 'ellipsis'","[style.width.px]":"colWidth","[style.min-width.px]":"colWidth","[style.max-width.px]":"colWidth","[style.border-inline-end]":"grid.options.appearance?.showColumnBorders ? 'var(--eg-cell-border)' : null","[style.outline]":"isFocused() && !isEditing() ? '2px solid var(--eg-primary)' : 'none'","[style]":"placementStyle()","[style.overflow]":"merge || (isEditing() && hasCustomEditor) ? 'visible' : 'hidden'","[style.z-index]":"isEditing() && hasCustomEditor ? 3 : placementStyle()?.['zIndex']","[style.--yg-flash-offset]":"flashOffsetValue()","(mouseenter)":"showTooltip($event)","(mouseleave)":"hideTooltip()","(blur)":"hideTooltip()","(focus)":"onFocus($event)","(pointerdown)":"onPointerDown($event)","(pointerup)":"onPointerUp($event)","(pointercancel)":"onPointerCancel()","(dblclick)":"onDoubleClick($event)","(click)":"onClick($event)"},template:`
    <!-- D6 drag grip. Ahead of the chevron, so the two read left-to-right as
         "move this row" then "open this row". -->
    @if (dragHandle) {
      <button eg-row-drag-handle [rowId]="rowId" [rowIndex]="rowIndex" [row]="rowObj"></button>
    }
    <!-- D8 expand chevron, inside the first visible column's cell. -->
    @if (detailToggle) {
      <button
        eg-row-detail-toggle
        [expanded]="detailExpanded"
        [panelId]="panelId"
        [label]="detailLabel"
        (toggled)="toggleDetail()"
      ></button>
    }
    @if (isEditing() && editorComponent) {
      <!-- CellEditor owns its own editState subscription internally.
           Only this one component re-renders on every keystroke. -->
      <ng-container *ngComponentOutlet="editorComponent; inputs: editorInputs" />
    } @else if (merge) {
      <!-- Merged block (A8). core/adapter/cell-span.ts draws the picture. -->
      <div class="yg-cell__merge" [style]="mergeStyles.rail">
        <div class="yg-cell__merge-label" [style]="mergeStyles.label">
          <ng-container *ngTemplateOutlet="content" />
        </div>
      </div>
    } @else {
      <ng-container *ngTemplateOutlet="content" />
    }
    @if (merge) {
      <div class="yg-cell__merge-box" aria-hidden="true" [style]="mergeStyles.box">
        @if (extraClass) {
          <div [class]="extraClass" [style]="mergeTint"></div>
        }
      </div>
    }

    <ng-template #content>
    @if (renderedContent !== null && !isCovered()) {
      <!-- Custom cell renderer: takes over the cell content entirely. -->
      <!-- Inlined rather than <eg-content-outlet>: that host would be an extra
           ELEMENT child of the cell, which shifts the header/cell alignment
           pairing the e2e specs rely on. -->
      @if (renderedText !== null) {
        {{ renderedText }}
      } @else if (renderedTemplate) {
        <ng-container *ngTemplateOutlet="renderedTemplate" />
      } @else if (renderedComponent) {
        <ng-container *ngComponentOutlet="renderedComponent" />
      }
    } @else {
      <span
        #text
        class="yg-cell__text"
        style="overflow: hidden; width: 100%"
        [style.text-overflow]="wraps ? 'clip' : 'ellipsis'"
        [style.white-space]="wraps ? 'normal' : 'nowrap'"
        [style.overflow-wrap]="wraps ? 'break-word' : null"
        [style.opacity]="isCovered() ? 0 : null"
        [attr.title]="nativeTitle"
        >{{ displayValue }}</span
      >
    }
    </ng-template>
  `}]}],propDecorators:{rowId:[{type:M,args:[{required:!0}]}],columnId:[{type:M,args:[{required:!0}]}],columnIndex:[{type:M,args:[{required:!0}]}],rowIndex:[{type:M,args:[{required:!0}]}],row:[{type:M,args:[{required:!0}]}],columnWidths:[{type:M,args:[{required:!0}]}],columnDefMap:[{type:M,args:[{required:!0}]}],columnOptionsMap:[{type:M,args:[{required:!0}]}],pinnedPlacement:[{type:M}],pinnedRow:[{type:M}],detailToggle:[{type:M}],detailExpanded:[{type:M}],dragHandle:[{type:M}],rowHeight:[{type:M}],spanWidth:[{type:M}],spanCount:[{type:M}],merge:[{type:M}]}});var Ue,St=(Ue=class{constructor(){this.wraps=!1,this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.detailExpanded=!1,this.detailToggle=!1,this.detailContent=null,this.detailParams=null,this.detailContext=null,this.dragHandleColumn=null,this.dragging=!1,this.prefixSlots=[],this.rowNumber=null,this.justExpanded=!1,this.grid=ae(),this.options=this.grid.options,this.selectionMode=gt(this.grid.plugins,this.options),this.selectOnRowClick=this.options.selection?.selectOnRowClick??!0,this.checkboxOnly=this.options.selection?.checkboxOnly??!1,this.isSelected=U(!1,...ngDevMode?[{debugName:"isSelected"}]:[]),this.unwatchSelected=null,this.isPinned=!1,this.hasLeftPinned=!1,this.frozenLeft=0,this.frozenRight=0,this.stripHeight=0,this.panelHeight=0,this.panelId="",this.hostClass="yg-row",this.segments=[]}ngOnChanges(t){if(t.rowId&&(this.unwatchSelected?.(),this.unwatchSelected=fu(this.grid,this.rowId,this.isSelected),this.panelId=co(this.rowId)),this.isPinned=this.pinned!==void 0,t.pinnedPlacements||t.columnWidths){this.hasLeftPinned=!1;for(let i of this.pinnedPlacements.values())if(i.side==="left"){this.hasLeftPinned=!0;break}this.frozenLeft=Cn(this.pinnedPlacements,this.columnWidths,"left"),this.frozenRight=Cn(this.pinnedPlacements,this.columnWidths,"right")}this.stripHeight=this.detailExpanded?this.cellStripHeight??this.rowHeight:this.rowHeight,this.panelHeight=this.detailExpanded?Math.max(0,this.rowHeight-this.stripHeight):0,this.hostClass=(this.isPinned?`yg-row yg-row--pinned yg-row--pinned-${this.pinned}`:"yg-row")+(this.dragging?" yg-row--dragging":"")+(this.decoration?` yg-row--section yg-row--group-band-${this.decoration.band}`:"")+(this.justExpanded?" yg-row--group-enter":""),this.segments=this.buildSegments()}buildSegments(){let t=$s(this.grid,this.row,this.columnWidths,this.pinnedPlacements),i=t??this,o=i.renderedColumnIds,n=s=>({kind:"cell",key:s,columnId:s,columnIndex:this.columnIndexMap.get(s)??0,span:t?.spans.get(s)}),r=(s,a)=>a>0?[{kind:"spacer",key:s,width:a}]:[],l=o.length-i.rightPinnedCount;return[...o.slice(0,i.leftPinnedCount).map(n),...r("__spacer_left",i.offsetLeft),...o.slice(i.leftPinnedCount,l).map(n),...r("__spacer_right",i.offsetRight),...o.slice(l).map(n)]}ngOnDestroy(){this.unwatchSelected?.()}slotStyle(t){return mt(t,{sticky:this.hasLeftPinned})}hostStyle(){let t=this.isSelected(),i=(this.options.appearance?.rowStriping??!0)&&!this.isPinned&&this.decoration===void 0,o=this.rowIndex%2===0,n=Kr(this.decoration);return{...Li(this.decoration),"--yg-merge-bg":this.merges?n:void 0,display:"flex",flexDirection:this.detailExpanded?"column":"row",alignItems:this.detailExpanded||this.wraps?"stretch":"center",boxSizing:"border-box",userSelect:"none",height:`${this.rowHeight}px`,minHeight:`${this.rowHeight}px`,maxHeight:`${this.rowHeight}px`,backgroundColor:this.isPinned?"var(--eg-pinned-row-bg, var(--eg-row-bg))":t?"var(--eg-row-selected-bg)":i&&o?"var(--eg-row-striped-bg)":n??"var(--eg-row-bg)",borderBottom:this.isPinned?"var(--eg-row-border)":t?"var(--eg-row-selected-border)":"var(--eg-row-border)",fontWeight:this.isPinned?"600":void 0,opacity:this.dragging?"0.4":void 0,cursor:!this.isPinned&&(this.selectionMode!=="none"||this.options.events?.onRowClick)?"pointer":"default",outline:!this.isPinned&&t?"1px solid var(--eg-row-selected-outline, transparent)":void 0}}handleRowClick(t){this.isPinned||(this.selectionMode!=="none"&&this.selectOnRowClick&&!this.checkboxOnly&&yl(this.grid,this.rowId,t),Yt("events.onRowClick",this.options.events?.onRowClick,this.row,t))}handleRowDoubleClick(t){this.isPinned||Yt("events.onRowDoubleClick",this.options.events?.onRowDoubleClick,this.row,t)}onCheckboxChange(t){this.grid.kernel.eventBus.emit(V.CHECKBOX_ROW_CHANGED,{rowId:this.rowId,checked:t.target.checked})}},Ue.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ue,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ue.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ue,isStandalone:!0,selector:"[eg-grid-row]",inputs:{rowId:"rowId",row:"row",rowIndex:"rowIndex",ariaRowIndex:"ariaRowIndex",rowHeight:"rowHeight",wraps:"wraps",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacements:"pinnedPlacements",pinned:"pinned",detailExpanded:"detailExpanded",cellStripHeight:"cellStripHeight",detailToggle:"detailToggle",detailContent:"detailContent",detailParams:"detailParams",detailContext:"detailContext",dragHandleColumn:"dragHandleColumn",dragging:"dragging",prefixSlots:"prefixSlots",rowNumber:"rowNumber",decoration:"decoration",justExpanded:"justExpanded",merges:"merges"},host:{attributes:{role:"row"},listeners:{click:"handleRowClick($event)",dblclick:"handleRowDoubleClick($event)"},properties:{class:"hostClass","attr.data-rowid":"rowId","attr.aria-rowindex":"ariaRowIndex ?? rowIndex + 1","attr.aria-selected":"!isPinned && selectionMode !== 'none' ? isSelected() : null",style:"hostStyle()"}},usesOnChanges:!0,ngImport:x,template:`
    @if (detailExpanded) {
      <!-- The cell strip \u2014 today's row, unchanged, at its own height. -->
      <div
        class="yg-row-cells"
        style="display: flex; flex-direction: row; background-color: inherit;
               background-image: inherit; width: 100%; flex-shrink: 0"
        [style.align-items]="wraps ? 'stretch' : 'center'"
        [style.height.px]="stripHeight"
        [style.min-height.px]="stripHeight"
      >
        <ng-container *ngTemplateOutlet="stripContent" />
      </div>

      <!-- \u2500\u2500 D8 detail panel \u2500\u2500
           One gridcell spanning every column, the standard full-width-row
           treatment. NOT .yg-cell \u2014 deliberately: A6's measureRenderedRow sums
           .yg-cell children to get the row's content height, and a panel
           counted there would be added to the row twice. Sticky beside the
           frozen columns (not 0) so the frozen strip is not severed. -->
      <div
        [attr.id]="panelId"
        class="yg-row-detail"
        role="gridcell"
        aria-colindex="1"
        [attr.aria-colspan]="columnIndexMap.size"
        style="flex-shrink: 0; overflow: hidden; box-sizing: border-box; position: sticky;
               background-color: var(--eg-row-detail-bg); border-top: var(--eg-row-detail-border)"
        [style.height.px]="panelHeight"
        [style.min-height.px]="panelHeight"
        [style.inset-inline-start.px]="frozenLeft"
        [style.width]="'calc(var(--eg-detail-width, 100%) - ' + (frozenLeft + frozenRight) + 'px)'"
        (click)="$event.stopPropagation()"
        (dblclick)="$event.stopPropagation()"
      >
        <!-- The wrapper is the thing with a natural height, so the panel can be
             measured and an over-estimate corrected. NOT .yg-cell. -->
        <div class="yg-row-detail__content">
          @if (detailContent !== null) {
            <eg-content-outlet
              [content]="detailContent"
              [inputs]="detailParams ?? undefined"
              [context]="detailContext"
            />
          }
        </div>
      </div>
    } @else {
      <ng-container *ngTemplateOutlet="stripContent" />
    }

    <ng-template #stripContent>
      <!-- \u2500\u2500 Row prefix (A11) \u2500\u2500
           Row number, then checkbox. A pinned row (E1) is not selectable and
           has no ordinal, so it reserves every slot and leaves them EMPTY. An
           unreserved slot would offset every cell in the row from its header. -->
      @for (slot of prefixSlots; track slot.kind) {
        @if (isPinned) {
          <div aria-hidden="true" [style]="slotStyle(slot)"></div>
        } @else if (slot.kind === 'row-number') {
          <!-- aria-hidden, not a gridcell: a screen reader already announces
               the row's position through aria-rowindex. -->
          <div
            class="yg-cell yg-cell--row-number"
            aria-hidden="true"
            [style]="slotStyle(slot)"
            style="display: flex; align-items: center; justify-content: flex-end;
                   font-variant-numeric: tabular-nums;
                   padding-inline-end: var(--eg-row-number-padding-right);
                   color: var(--eg-row-number-color)"
          >{{ rowNumber }}</div>
        } @else {
          <div
            class="yg-cell yg-cell--checkbox"
            role="gridcell"
            aria-colindex="1"
            [style]="slotStyle(slot)"
            style="display: flex; align-items: center; justify-content: center"
            (click)="$event.stopPropagation()"
          >
            <input
              type="checkbox"
              [attr.aria-label]="grid.locale.rowSelect(rowIndex + 1)"
              [checked]="isSelected()"
              (change)="onCheckboxChange($event)"
              style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
            />
          </div>
        }
      }

      @for (seg of segments; track seg.key) {
        @if (seg.kind === 'cell') {
          <div
            eg-grid-cell
            [rowId]="rowId"
            [columnId]="seg.columnId"
            [columnIndex]="seg.columnIndex"
            [rowIndex]="rowIndex"
            [row]="row"
            [columnWidths]="columnWidths"
            [columnDefMap]="columnDefMap"
            [columnOptionsMap]="columnOptionsMap"
            [pinnedPlacement]="seg.span?.placement ?? pinnedPlacements.get(seg.columnId)"
            [spanWidth]="seg.span?.width"
            [spanCount]="seg.span?.count"
            [merge]="merges?.get(seg.columnId) ?? undefined"
            [pinnedRow]="isPinned"
            [detailToggle]="detailToggle && seg.columnIndex === 0"
            [detailExpanded]="detailExpanded"
            [dragHandle]="dragHandleColumn !== null && seg.columnId === dragHandleColumn"
            [rowHeight]="stripHeight"
          ></div>
        } @else {
          <!-- aria-hidden so a spacer never appears between two gridcells in
               the accessibility tree. -->
          <div
            aria-hidden="true"
            style="flex-shrink: 0"
            [style.width.px]="seg.width"
            [style.min-width.px]="seg.width"
          ></div>
        }
      }
    </ng-template>
  `,isInline:!0,dependencies:[{kind:"component",type:go,selector:"[eg-grid-cell]",inputs:["rowId","columnId","columnIndex","rowIndex","row","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacement","pinnedRow","detailToggle","detailExpanded","dragHandle","rowHeight","spanWidth","spanCount","merge"]},{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]},{kind:"directive",type:Ie,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ue);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:St,decorators:[{type:ee,args:[{selector:"[eg-grid-row]",standalone:!0,imports:[go,de,Ie],changeDetection:J.OnPush,host:{"[class]":"hostClass",role:"row","[attr.data-rowid]":"rowId","[attr.aria-rowindex]":"ariaRowIndex ?? rowIndex + 1","[attr.aria-selected]":"!isPinned && selectionMode !== 'none' ? isSelected() : null","[style]":"hostStyle()","(click)":"handleRowClick($event)","(dblclick)":"handleRowDoubleClick($event)"},template:`
    @if (detailExpanded) {
      <!-- The cell strip \u2014 today's row, unchanged, at its own height. -->
      <div
        class="yg-row-cells"
        style="display: flex; flex-direction: row; background-color: inherit;
               background-image: inherit; width: 100%; flex-shrink: 0"
        [style.align-items]="wraps ? 'stretch' : 'center'"
        [style.height.px]="stripHeight"
        [style.min-height.px]="stripHeight"
      >
        <ng-container *ngTemplateOutlet="stripContent" />
      </div>

      <!-- \u2500\u2500 D8 detail panel \u2500\u2500
           One gridcell spanning every column, the standard full-width-row
           treatment. NOT .yg-cell \u2014 deliberately: A6's measureRenderedRow sums
           .yg-cell children to get the row's content height, and a panel
           counted there would be added to the row twice. Sticky beside the
           frozen columns (not 0) so the frozen strip is not severed. -->
      <div
        [attr.id]="panelId"
        class="yg-row-detail"
        role="gridcell"
        aria-colindex="1"
        [attr.aria-colspan]="columnIndexMap.size"
        style="flex-shrink: 0; overflow: hidden; box-sizing: border-box; position: sticky;
               background-color: var(--eg-row-detail-bg); border-top: var(--eg-row-detail-border)"
        [style.height.px]="panelHeight"
        [style.min-height.px]="panelHeight"
        [style.inset-inline-start.px]="frozenLeft"
        [style.width]="'calc(var(--eg-detail-width, 100%) - ' + (frozenLeft + frozenRight) + 'px)'"
        (click)="$event.stopPropagation()"
        (dblclick)="$event.stopPropagation()"
      >
        <!-- The wrapper is the thing with a natural height, so the panel can be
             measured and an over-estimate corrected. NOT .yg-cell. -->
        <div class="yg-row-detail__content">
          @if (detailContent !== null) {
            <eg-content-outlet
              [content]="detailContent"
              [inputs]="detailParams ?? undefined"
              [context]="detailContext"
            />
          }
        </div>
      </div>
    } @else {
      <ng-container *ngTemplateOutlet="stripContent" />
    }

    <ng-template #stripContent>
      <!-- \u2500\u2500 Row prefix (A11) \u2500\u2500
           Row number, then checkbox. A pinned row (E1) is not selectable and
           has no ordinal, so it reserves every slot and leaves them EMPTY. An
           unreserved slot would offset every cell in the row from its header. -->
      @for (slot of prefixSlots; track slot.kind) {
        @if (isPinned) {
          <div aria-hidden="true" [style]="slotStyle(slot)"></div>
        } @else if (slot.kind === 'row-number') {
          <!-- aria-hidden, not a gridcell: a screen reader already announces
               the row's position through aria-rowindex. -->
          <div
            class="yg-cell yg-cell--row-number"
            aria-hidden="true"
            [style]="slotStyle(slot)"
            style="display: flex; align-items: center; justify-content: flex-end;
                   font-variant-numeric: tabular-nums;
                   padding-inline-end: var(--eg-row-number-padding-right);
                   color: var(--eg-row-number-color)"
          >{{ rowNumber }}</div>
        } @else {
          <div
            class="yg-cell yg-cell--checkbox"
            role="gridcell"
            aria-colindex="1"
            [style]="slotStyle(slot)"
            style="display: flex; align-items: center; justify-content: center"
            (click)="$event.stopPropagation()"
          >
            <input
              type="checkbox"
              [attr.aria-label]="grid.locale.rowSelect(rowIndex + 1)"
              [checked]="isSelected()"
              (change)="onCheckboxChange($event)"
              style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--eg-primary)"
            />
          </div>
        }
      }

      @for (seg of segments; track seg.key) {
        @if (seg.kind === 'cell') {
          <div
            eg-grid-cell
            [rowId]="rowId"
            [columnId]="seg.columnId"
            [columnIndex]="seg.columnIndex"
            [rowIndex]="rowIndex"
            [row]="row"
            [columnWidths]="columnWidths"
            [columnDefMap]="columnDefMap"
            [columnOptionsMap]="columnOptionsMap"
            [pinnedPlacement]="seg.span?.placement ?? pinnedPlacements.get(seg.columnId)"
            [spanWidth]="seg.span?.width"
            [spanCount]="seg.span?.count"
            [merge]="merges?.get(seg.columnId) ?? undefined"
            [pinnedRow]="isPinned"
            [detailToggle]="detailToggle && seg.columnIndex === 0"
            [detailExpanded]="detailExpanded"
            [dragHandle]="dragHandleColumn !== null && seg.columnId === dragHandleColumn"
            [rowHeight]="stripHeight"
          ></div>
        } @else {
          <!-- aria-hidden so a spacer never appears between two gridcells in
               the accessibility tree. -->
          <div
            aria-hidden="true"
            style="flex-shrink: 0"
            [style.width.px]="seg.width"
            [style.min-width.px]="seg.width"
          ></div>
        }
      }
    </ng-template>
  `}]}],propDecorators:{rowId:[{type:M,args:[{required:!0}]}],row:[{type:M,args:[{required:!0}]}],rowIndex:[{type:M,args:[{required:!0}]}],ariaRowIndex:[{type:M}],rowHeight:[{type:M,args:[{required:!0}]}],wraps:[{type:M}],renderedColumnIds:[{type:M,args:[{required:!0}]}],columnIndexMap:[{type:M,args:[{required:!0}]}],leftPinnedCount:[{type:M}],rightPinnedCount:[{type:M}],offsetLeft:[{type:M}],offsetRight:[{type:M}],columnWidths:[{type:M,args:[{required:!0}]}],columnDefMap:[{type:M,args:[{required:!0}]}],columnOptionsMap:[{type:M,args:[{required:!0}]}],pinnedPlacements:[{type:M,args:[{required:!0}]}],pinned:[{type:M}],detailExpanded:[{type:M}],cellStripHeight:[{type:M}],detailToggle:[{type:M}],detailContent:[{type:M}],detailParams:[{type:M}],detailContext:[{type:M}],dragHandleColumn:[{type:M}],dragging:[{type:M}],prefixSlots:[{type:M}],rowNumber:[{type:M}],decoration:[{type:M}],justExpanded:[{type:M}],merges:[{type:M}]}});var Ke,fo=(Ke=class{constructor(){this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.prefixSlots=[],this.hasLeftPinned=!1,this.GroupRow=ae().ui.groupRow,this.zIndex=Ds,this.edgeBorder="var(--eg-pinned-row-border, var(--eg-header-border))"}get bandClass(){return`${qt} ${qt}--${this.position}`}asRecord(t){return t}groupInputs(t){return{group:t.row,rowIndex:-1,ariaRowIndex:t.ariaRowIndex,rowHeight:this.rowHeight,renderedColumnIds:this.renderedColumnIds,columnIndexMap:this.columnIndexMap,leftPinnedCount:this.leftPinnedCount,rightPinnedCount:this.rightPinnedCount,offsetLeft:this.offsetLeft,offsetRight:this.offsetRight,columnWidths:this.columnWidths,pinnedPlacements:this.pinnedPlacements,prefixSlots:this.prefixSlots,hasLeftPinned:this.hasLeftPinned}}},Ke.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ke,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ke.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ke,isStandalone:!0,selector:"eg-grid-pinned-rows",inputs:{rows:"rows",position:"position",label:"label",stickyTop:"stickyTop",rowHeight:"rowHeight",scrollableWidth:"scrollableWidth",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacements:"pinnedPlacements",prefixSlots:"prefixSlots",hasLeftPinned:"hasLeftPinned"},host:{attributes:{role:"presentation"},styleAttribute:"display: contents"},ngImport:x,template:`
    @if (rows.length > 0) {
      <div
        [class]="bandClass"
        role="rowgroup"
        [attr.aria-label]="label"
        style="flex-shrink: 0; background-color: var(--eg-pinned-row-bg, var(--eg-row-bg))"
        [style.position]="'sticky'"
        [style.top.px]="position === 'top' ? stickyTop : null"
        [style.bottom.px]="position === 'bottom' ? 0 : null"
        [style.z-index]="zIndex"
        [style.min-width.px]="scrollableWidth"
        [style.border-bottom]="position === 'top' ? edgeBorder : null"
        [style.border-top]="position === 'bottom' ? edgeBorder : null"
      >
        @for (entry of rows; track entry.key) {
          @if (entry.isGroup && GroupRow) {
            <ng-container *ngComponentOutlet="GroupRow; inputs: groupInputs(entry)" />
          } @else {
            <div
              eg-grid-row
              [pinned]="position"
              [rowId]="entry.key"
              [row]="asRecord(entry.row)"
              [rowIndex]="-1"
              [ariaRowIndex]="entry.ariaRowIndex"
              [rowHeight]="rowHeight"
              [renderedColumnIds]="renderedColumnIds"
              [columnIndexMap]="columnIndexMap"
              [leftPinnedCount]="leftPinnedCount"
              [rightPinnedCount]="rightPinnedCount"
              [offsetLeft]="offsetLeft"
              [offsetRight]="offsetRight"
              [columnWidths]="columnWidths"
              [columnDefMap]="columnDefMap"
              [columnOptionsMap]="columnOptionsMap"
              [pinnedPlacements]="pinnedPlacements"
              [prefixSlots]="prefixSlots"
            ></div>
          }
        }
      </div>
    }
  `,isInline:!0,dependencies:[{kind:"component",type:St,selector:"[eg-grid-row]",inputs:["rowId","row","rowIndex","ariaRowIndex","rowHeight","wraps","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","pinned","detailExpanded","cellStripHeight","detailToggle","detailContent","detailParams","detailContext","dragHandleColumn","dragging","prefixSlots","rowNumber","decoration","justExpanded","merges"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ke);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:fo,decorators:[{type:ee,args:[{selector:"eg-grid-pinned-rows",standalone:!0,imports:[St,se],changeDetection:J.OnPush,host:{style:"display: contents",role:"presentation"},template:`
    @if (rows.length > 0) {
      <div
        [class]="bandClass"
        role="rowgroup"
        [attr.aria-label]="label"
        style="flex-shrink: 0; background-color: var(--eg-pinned-row-bg, var(--eg-row-bg))"
        [style.position]="'sticky'"
        [style.top.px]="position === 'top' ? stickyTop : null"
        [style.bottom.px]="position === 'bottom' ? 0 : null"
        [style.z-index]="zIndex"
        [style.min-width.px]="scrollableWidth"
        [style.border-bottom]="position === 'top' ? edgeBorder : null"
        [style.border-top]="position === 'bottom' ? edgeBorder : null"
      >
        @for (entry of rows; track entry.key) {
          @if (entry.isGroup && GroupRow) {
            <ng-container *ngComponentOutlet="GroupRow; inputs: groupInputs(entry)" />
          } @else {
            <div
              eg-grid-row
              [pinned]="position"
              [rowId]="entry.key"
              [row]="asRecord(entry.row)"
              [rowIndex]="-1"
              [ariaRowIndex]="entry.ariaRowIndex"
              [rowHeight]="rowHeight"
              [renderedColumnIds]="renderedColumnIds"
              [columnIndexMap]="columnIndexMap"
              [leftPinnedCount]="leftPinnedCount"
              [rightPinnedCount]="rightPinnedCount"
              [offsetLeft]="offsetLeft"
              [offsetRight]="offsetRight"
              [columnWidths]="columnWidths"
              [columnDefMap]="columnDefMap"
              [columnOptionsMap]="columnOptionsMap"
              [pinnedPlacements]="pinnedPlacements"
              [prefixSlots]="prefixSlots"
            ></div>
          }
        }
      </div>
    }
  `}]}],propDecorators:{rows:[{type:M,args:[{required:!0}]}],position:[{type:M,args:[{required:!0}]}],label:[{type:M,args:[{required:!0}]}],stickyTop:[{type:M,args:[{required:!0}]}],rowHeight:[{type:M,args:[{required:!0}]}],scrollableWidth:[{type:M,args:[{required:!0}]}],renderedColumnIds:[{type:M,args:[{required:!0}]}],columnIndexMap:[{type:M,args:[{required:!0}]}],leftPinnedCount:[{type:M}],rightPinnedCount:[{type:M}],offsetLeft:[{type:M}],offsetRight:[{type:M}],columnWidths:[{type:M,args:[{required:!0}]}],columnDefMap:[{type:M,args:[{required:!0}]}],columnOptionsMap:[{type:M,args:[{required:!0}]}],pinnedPlacements:[{type:M,args:[{required:!0}]}],prefixSlots:[{type:M}],hasLeftPinned:[{type:M}]}});var Fc=250,$t=(e,t)=>e.length===t.length&&e.every((i,o)=>i===t[o]),Xe,mo=(Xe=class{constructor(){this.grid=ae(),this.host=W(we),this.GroupRow=this.grid.ui.groupRow,this.ContextMenu=this.grid.ui.contextMenu,this.stickyClass=Sl,this.viewport=to(this.grid),this.filtered=Jr(this.grid),this.raw=el(this.grid),this.grouped=tl(this.grid),this.columns=io(this.grid),this.drag=bc(this.grid,this.host,W(vt)),this.prefix=xr(this.grid),this.scrollableWidth=B(()=>this.viewport().totalWidth+this.prefix.width,...ngDevMode?[{debugName:"scrollableWidth"}]:[]),this.detailWidth=B(()=>{let{expandedRows:l,containerWidth:s}=this.viewport();return l===null?null:`${s+this.prefix.width}px`},...ngDevMode?[{debugName:"detailWidth"}]:[]),this.geometry=B(()=>(this.viewport(),so(this.grid)),...ngDevMode?[{debugName:"geometry"}]:[]),this.rowsOffset=B(()=>{let{offsetTop:l,scrollTop:s}=this.viewport(),{ratio:a}=this.geometry();return a===1?l:l-s+s/a},...ngDevMode?[{debugName:"rowsOffset"}]:[]),this.visibleColumnIds=B(()=>this.viewport().visibleColumnIds,...ngDevMode?[{debugName:"visibleColumnIds",equal:$t}]:[{equal:$t}]),this.renderedColumnIds=B(()=>this.viewport().renderedColumnIds,...ngDevMode?[{debugName:"renderedColumnIds",equal:$t}]:[{equal:$t}]),this.containerWidth=B(()=>this.viewport().containerWidth,...ngDevMode?[{debugName:"containerWidth"}]:[]),this.definitions=B(()=>this.columns().definitions,...ngDevMode?[{debugName:"definitions"}]:[]),this.columnWidths=B(()=>nt(this.definitions(),this.containerWidth()),...ngDevMode?[{debugName:"columnWidths"}]:[]),this.columnDefMap=B(()=>new Map(this.definitions().map(l=>[l.id,l])),...ngDevMode?[{debugName:"columnDefMap"}]:[]),this.columnOptions=B(()=>(this.definitions(),this.grid.options.columns),...ngDevMode?[{debugName:"columnOptions"}]:[]),this.columnOptionsMap=B(()=>nl(this.columnOptions()),...ngDevMode?[{debugName:"columnOptionsMap"}]:[]),this.gridWraps=B(()=>this.columnOptions().some(l=>l.display?.wrap===!0),...ngDevMode?[{debugName:"gridWraps"}]:[]),this.columnIndexMap=B(()=>new Map(this.visibleColumnIds().map((l,s)=>[l,s])),...ngDevMode?[{debugName:"columnIndexMap"}]:[]),this.pinnedPlacements=B(()=>{let l=this.columnDefMap();return Ur(this.visibleColumnIds(),this.columnWidths(),s=>l.get(s)?.pinned??null,this.prefix.width)},...ngDevMode?[{debugName:"pinnedPlacements"}]:[]),this.hasLeftPinnedColumn=B(()=>{for(let l of this.pinnedPlacements().values())if(l.side==="left")return!0;return!1},...ngDevMode?[{debugName:"hasLeftPinnedColumn"}]:[]),this.getRowId=xc(this.grid.options.rowId),this.numbering=B(()=>(this.viewport(),da(this.grid,jt)),...ngDevMode?[{debugName:"numbering"}]:[]),this.dragHandleColumn=B(()=>{this.viewport();let l=this.grid.rowDrag.blocker,a=l==="ok"||l==="sorted"?this.grid.rowDrag.config:null;if(a===null||a.handle==="row")return null;let u=this.visibleColumnIds();if(a.handle==="first-column")return u[0]??null;let c=a.handle.column;return u.includes(c)?c:null},...ngDevMode?[{debugName:"dragHandleColumn"}]:[]),this.dragPreviewContent=B(()=>{let l=this.drag.ui().draggingId;if(l===null)return"";let a=this.grid.kernel.store.read("raw").rows.find(p=>this.getRowId(p)===l);if(a===void 0)return"";let u=this.grid.options.rowDrag;if(typeof u=="object"&&u.dragPreview)return u.dragPreview({row:a,rowId:l,rowIndex:this.grid.kernel.store.read("paginated").rows.findIndex(p=>this.getRowId(p)===l)});let c=this.visibleColumnIds()[0];return c===void 0?"":String(this.grid.plugins.cellValue.getDisplayValue(a,c)??"")},...ngDevMode?[{debugName:"dragPreviewContent"}]:[]),this.pinnedBands=B(()=>(this.viewport(),this.filtered(),As(this.grid)),...ngDevMode?[{debugName:"pinnedBands"}]:[]),this.stickyHeaderHeight=Jt(this.grid.options,this.grid.plugins),this.pinnedTopHeight=B(()=>this.pinnedBands().top.length*this.viewport().rowHeight,...ngDevMode?[{debugName:"pinnedTopHeight"}]:[]),this.isGrouped=B(()=>this.grouped().model.length>0,...ngDevMode?[{debugName:"isGrouped"}]:[]),this.stickyGroups=B(()=>(this.viewport(),this.grouped(),Ml(this.grid)),...ngDevMode?[{debugName:"stickyGroups"}]:[]),this.stickyHeight=B(()=>{let l=this.stickyGroups(),s=l[l.length-1];return s===void 0?0:Math.max(0,s.top+s.height)},...ngDevMode?[{debugName:"stickyHeight"}]:[]),this.rowMerges=B(()=>(this.viewport(),this.columns(),Bs(this.grid)),...ngDevMode?[{debugName:"rowMerges"}]:[]),this.spacerContain=B(()=>Ls(this.grid,!!this.rowMerges()),...ngDevMode?[{debugName:"spacerContain"}]:[]),this.mergeTop=B(()=>this.rowMerges()?Hs(this.stickyHeaderHeight+this.pinnedTopHeight()+this.stickyHeight(),this.rowsOffset()):null,...ngDevMode?[{debugName:"mergeTop"}]:[]),this.stickyEntries=B(()=>{let l=this.pinnedBands(),s=this.groupLayoutInputs();return this.stickyGroups().map(a=>({key:`__sticky_${a.row.id}`,top:a.top,inputs:{...s,group:a.row,rowIndex:a.rowIndex,ariaRowIndex:di(a.rowIndex,l.bodyOffset),rowHeight:a.height,decoration:this.grid.plugins.group?.decorationFor(a.row)}}))},...ngDevMode?[{debugName:"stickyEntries"}]:[]),this.groupLayoutInputs=B(()=>{let l=this.viewport();return{renderedColumnIds:this.renderedColumnIds(),columnIndexMap:this.columnIndexMap(),leftPinnedCount:l.leftPinnedCount,rightPinnedCount:l.rightPinnedCount,offsetLeft:l.offsetLeft,offsetRight:l.offsetRight,columnWidths:this.columnWidths(),pinnedPlacements:this.pinnedPlacements(),prefixSlots:this.prefix.slots,hasLeftPinned:this.hasLeftPinnedColumn()}},...ngDevMode?[{debugName:"groupLayoutInputs"}]:[]),this.entries=B(()=>{let l=this.viewport();this.grouped();let s=this.pinnedBands(),a=this.numbering(),u=this.groupLayoutInputs(),{grid:c}=this,p=c.plugins.group,h=p?.getRecentExpansion()??null,f=c.rowDetail.enabled?c.rowDetail.config:null,b=Date.now();return l.visibleRows.map((g,m)=>{let v=l.startRowIndex+m,y=p?.decorationFor(g),d=h!==null&&y!==void 0&&y.groupId===h.id&&b-h.at<Fc;if(ne(g)){let $=g;return{kind:"group",key:`__group_${$.id}`,inputs:{...u,group:$,rowIndex:v,ariaRowIndex:di(v,s.bodyOffset),rowHeight:l.rowHeights?.[m]??l.rowHeight,decoration:y,justExpanded:d}}}let w=g,E=this.rowKey(w,v),k=l.expandedRows?.has(E)??!1,S=f!==null&&(f.isExpandable?.(w)??!0),P=l.rowHeights?.[m]??l.rowHeight,R=k?P-c.rowDetail.panelHeightFor(E):P,T=k?{row:w,rowId:E,rowIndex:v}:null;return{kind:"row",key:E,row:w,rowIndex:v,ariaRowIndex:di(v,s.bodyOffset),rowNumber:a?.textFor(v,w,E)??null,rowHeight:P,stripHeight:R,expanded:k,toggle:S&&f?.toggle==="first-column",detailContent:T?c.options.rowDetail?.renderer?.(T)??null:null,detailParams:T,detailContext:T?{$implicit:T,...T}:null,decoration:y,justExpanded:d}})},...ngDevMode?[{debugName:"entries"}]:[]),this.isLoading=U(this.grid.kernel.store.read("raw").loading,...ngDevMode?[{debugName:"isLoading"}]:[]),this.mounted=U(!1,...ngDevMode?[{debugName:"mounted"}]:[]),this.menu=U(null,...ngDevMode?[{debugName:"menu"}]:[]),this.menus=B(()=>{let l=this.menu();return l===null?[]:[l]},...ngDevMode?[{debugName:"menus"}]:[]),this.verifiedViewport=null,this.verifyQueued=!1;let{grid:t}=this,{eventBus:i}=t.kernel,o=W(ve);mc(t,this.host),vc(t,this.host),ue(()=>{if(this.mounted.set(!0),t.rowHeight.register(gc(()=>this.host.nativeElement)),t.plugins.viewport.setRowHeightSource(t.rowHeight.source),t.rowDetail.enabled){let l=this.host.nativeElement;t.rowDetail.register(s=>{let a=l.querySelector(`.yg-row-detail[id="${CSS.escape(co(s))}"]`);return a?(a.querySelector(".yg-row-detail__content")??a).scrollHeight:null})}}),this.ContextMenu&&(t.contextMenu={open:(l,s)=>this.showContextMenuAt(l,s)});let n=$i(t.plugins.sort?.getSortModel()),r=[i.on(V.VIEWPORT_CHANGED,()=>{let{visibleRows:l}=t.kernel.store.read("viewport");l.length>0&&this.isLoading.set(!1)}),i.on(V.DATA_LOADING,()=>this.isLoading.set(!0)),i.on(V.DATA_SET,()=>this.isLoading.set(!1)),i.on(V.DATA_LOAD_ERROR,()=>this.isLoading.set(!1)),i.on(V.SORT_COMPLETED,l=>{let s=$i(l?.sortModel);s!==n&&(n=s,this.resetScroll())}),i.on(V.PAGE_CHANGED,()=>this.resetScroll()),i.on(V.FILTER_COMPLETED,l=>{l?.filterModelChanged&&this.resetScroll()})];o.onDestroy(()=>{r.forEach(l=>l()),t.rowHeight.unregister(),t.rowDetail.enabled&&t.rowDetail.unregister(),this.ContextMenu&&(t.contextMenu=null)})}ngAfterViewChecked(){let t=this.viewport();if(!(t===this.verifiedViewport||this.verifyQueued)){if(t.rowHeights===null&&!(t.expandedRows?.size??0)){this.verifiedViewport=t;return}this.verifyQueued=!0,queueMicrotask(()=>{this.verifyQueued=!1,this.verifiedViewport=this.viewport(),this.verifyRendered()})}}verifyRendered(){let{grid:t}=this,{visibleRows:i,rowHeights:o,expandedRows:n}=t.kernel.store.read("viewport"),r=!1;if(o!==null){let l=[];for(let s of i){if(ne(s))continue;let a=this.getRowId(s);a!==void 0&&l.push(a)}l.length>0&&t.rowHeight.verifyRendered(l)&&(r=!0)}if(n!==null&&n.size>0){let l=[];for(let s of i){if(ne(s))continue;let a=this.getRowId(s);a!==void 0&&n.has(a)&&l.push(a)}l.length>0&&t.rowDetail.verifyRendered(l)&&(r=!0)}r&&t.plugins.viewport.setRowHeightSource(t.rowHeight.source)}resetScroll(){this.host.nativeElement.scrollTop=0}slotStyle(t){return mt(t,{sticky:!1})}skeletonRows(){let t=this.mounted()?this.host.nativeElement.clientHeight:400;return Array.from({length:Math.ceil(t/this.viewport().rowHeight)})}rowKey(t,i){let o=this.grid.plugins.rowModel.getIdForData(t);return(o!=null?String(o):void 0)??this.getRowId(t)??`__row_${i}`}targetFromElement(t){if(t?.closest?.(`.${qt}`))return{target:{kind:"blank"},rowIndex:null};let i=t?.closest?.("[aria-rowindex]"),o=t?.closest?.("[data-columnid]"),n=i?.getAttribute("aria-rowindex"),r=o?.getAttribute("data-columnid")??null,l=n==null?null:Os(Number(n),this.pinnedBands().bodyOffset),s=l!==null&&l<0?null:l;return{target:hs(this.grid,s,r),rowIndex:s}}openContextMenu(t,i,o){let n=fs(this.grid,o,Ct(this.grid));return n.length===0?!1:(this.menu.set({key:`${t},${i}`,x:t,y:i,target:o,items:n}),!0)}focusContextTarget(t,i){if(t.kind!=="cell"||i===null)return;let o=this.columnIndexMap().get(t.columnId);o!==void 0&&this.grid.kernel.eventBus.emit(V.FOCUS_SET_REQUESTED,{cell:{rowId:t.rowId,columnId:t.columnId,rowIndex:i,columnIndex:o}})}onContextMenu(t){let{grid:i}=this;if(!this.ContextMenu||!Bo(i).enabled)return;let o=t.target;if(o.closest?.(Mo)||zn(this.host.nativeElement))return;let{target:n,rowIndex:r}=this.targetFromElement(o);ps(i,n)||(this.focusContextTarget(n,r),this.openContextMenu(t.clientX,t.clientY,n)&&t.preventDefault())}showContextMenuAt(t,i){let o=this.host.nativeElement,n=document.elementFromPoint?.(t,i),r=n&&o.contains(n)?n:null,{target:l,rowIndex:s}=this.targetFromElement(r);return this.focusContextTarget(l,s),this.openContextMenu(t,i,l)}menuInputs(t){return{items:t.items,target:t.target,x:t.x,y:t.y,container:this.host.nativeElement,onClose:()=>this.menu.set(null)}}onKeyDown(t){let{grid:i}=this,o=this.host.nativeElement;if(t.target.closest?.(Mo))return;let n=t.target.closest?.(Ei);if(n){let{focusedCell:c}=i.kernel.store.read("focus"),p=ra({key:t.key,shift:t.shiftKey,...zu(n,t.target),hasFocusedCell:c!==null});if(p==="release")return;t.preventDefault(),p==="toChevron"?n.closest(".yg-row")?.querySelector(la)?.focus():p==="exitBackward"&&c?o.querySelector(Ni(c.rowId,String(c.columnId)))?.focus():p==="exitForward"&&i.kernel.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:"next",editableOnly:!1});return}let{isEditing:r,editingCell:l}=i.kernel.store.read("editing"),s=!!l&&i.plugins.edit?.getColumnEditor(l.columnId)?.type==="boolean";if(r&&!s)return;if(t.shiftKey&&(t.key==="ArrowUp"||t.key==="ArrowDown")&&i.options.selection?.mode==="multiple"){let c=t.target;if(c!==t.currentTarget&&!c.classList.contains("yg-cell"))return;let{focusedCell:p}=i.kernel.store.read("focus");if(!p)return;t.preventDefault();let h={ctrlKey:!1,metaKey:!1};i.kernel.store.read("selection").anchorId==null&&i.kernel.eventBus.emit(V.ROW_CLICK_SELECTION,{rowId:p.rowId,shiftKey:!1,...h}),i.kernel.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:t.key==="ArrowUp"?"up":"down",editableOnly:!1});let f=i.kernel.store.read("focus").focusedCell;f&&f.rowId!==p.rowId&&i.kernel.eventBus.emit(V.ROW_CLICK_SELECTION,{rowId:f.rowId,shiftKey:!0,...h});return}if(t.key===" "){let c=t.target;if(c!==t.currentTarget&&!c.classList.contains("yg-cell"))return;let{focusedCell:p}=i.kernel.store.read("focus");if(!p)return;t.preventDefault(),gt(i.plugins,i.options)!=="none"&&i.kernel.eventBus.emit(V.CHECKBOX_ROW_CHANGED,{rowId:p.rowId,checked:!i.plugins.selection?.isSelected(p.rowId)});return}if($u(i,t)||Fu(i,t))return;if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&t.key.toLowerCase()==="c"){if(!Ka(i)||zn(o))return;t.preventDefault(),Fr(i);return}if(t.key==="ContextMenu"||t.shiftKey&&t.key==="F10"){if(!this.ContextMenu||!Bo(i).enabled)return;let{focusedCell:c}=i.kernel.store.read("focus");if(!c)return;let p=o.querySelector(Ni(c.rowId,String(c.columnId)));if(!p)return;let h=p.getBoundingClientRect(),{target:f}=this.targetFromElement(p);this.openContextMenu(h.left,h.bottom,f)&&t.preventDefault();return}if(oa(t.key)&&Au(t.target))return;let a={ArrowUp:{direction:"up"},ArrowDown:{direction:"down"},ArrowLeft:{direction:"left"},ArrowRight:{direction:"right"},Tab:{direction:t.shiftKey?"prev":"next"},Home:{direction:t.ctrlKey?"first":"rowStart"},End:{direction:t.ctrlKey?"last":"rowEnd"},Enter:{direction:"none"}};(t.key==="ArrowLeft"||t.key==="ArrowRight")&&ii(t.currentTarget)&&(a.ArrowLeft={direction:"right"},a.ArrowRight={direction:"left"});let u=a[t.key];if(u){if(t.key==="Tab"){let{focusedCell:c}=i.kernel.store.read("focus");if(!c)return;let p=Ou(t.target);if(na({shift:t.shiftKey,rowIndex:c.rowIndex,columnIndex:c.columnIndex,rowCount:i.kernel.store.read("paginated").rows.length,columnCount:this.visibleColumnIds().length,ownPanelTabbable:p.own,prevPanelTabbable:p.prev}))return}if(t.preventDefault(),t.key==="Enter"){let{focusedCell:c}=i.kernel.store.read("focus");c&&!ku(i,c.rowId,c.columnId)&&i.kernel.eventBus.emit(V.EDIT_START_REQUESTED,{cell:c});return}i.kernel.eventBus.emit(V.FOCUS_MOVE_REQUESTED,{direction:u.direction,editableOnly:!1})}}},Xe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Xe,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Xe.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Xe,isStandalone:!0,selector:"[eg-grid-body]",host:{attributes:{tabindex:"0"},listeners:{keydown:"onKeyDown($event)",contextmenu:"onContextMenu($event)"},properties:{"attr.role":"isGrouped() ? 'treegrid' : 'grid'","attr.aria-label":"grid.options.accessibility?.gridLabel ?? grid.locale.gridLabel","attr.aria-rowcount":"pinnedBands().ariaRowCount","attr.aria-multiselectable":"grid.options.selection?.mode === 'multiple' ? true : null","attr.aria-busy":"raw().loading || null","style.--eg-detail-width":"detailWidth()"},styleAttribute:"flex: 1; overflow-y: scroll; overflow-x: auto; position: relative; -webkit-overflow-scrolling: touch;",classAttribute:"yg-body"},providers:[vt],ngImport:x,template:`
    <!-- Sticky header \u2014 inside the unified scroll container so horizontal
         scroll moves header and rows as a single native unit. Zero JS sync. -->
    <eg-grid-header />

    <!-- Pinned top band (E1) \u2014 sticky directly under the header. An ordinary
         flow child, so its own height is the padding the rows need to clear it. -->
    <eg-grid-pinned-rows
      position="top"
      [rows]="pinnedBands().top"
      [label]="grid.locale.pinnedRowsTop"
      [stickyTop]="stickyHeaderHeight"
      [rowHeight]="viewport().rowHeight"
      [scrollableWidth]="scrollableWidth()"
      [renderedColumnIds]="renderedColumnIds()"
      [columnIndexMap]="columnIndexMap()"
      [leftPinnedCount]="viewport().leftPinnedCount"
      [rightPinnedCount]="viewport().rightPinnedCount"
      [offsetLeft]="viewport().offsetLeft"
      [offsetRight]="viewport().offsetRight"
      [columnWidths]="columnWidths()"
      [columnDefMap]="columnDefMap()"
      [columnOptionsMap]="columnOptionsMap()"
      [pinnedPlacements]="pinnedPlacements()"
      [prefixSlots]="prefix.slots"
      [hasLeftPinned]="hasLeftPinnedColumn()"
    />

    <!-- Sticky group headings (B5-UX \xA74) \u2014 a zero-height sticky anchor whose
         one child clips the stack, so the band overlays the rows instead of
         displacing them. aria-hidden: these are COPIES of rows that are still
         in the row list with their own aria-rowindex. -->
    @if (stickyEntries().length > 0 && GroupRow) {
      <div
        [class]="stickyClass"
        aria-hidden="true"
        style="position: sticky; height: 0; z-index: 2; overflow: visible"
        [style.top.px]="stickyHeaderHeight + pinnedTopHeight()"
        [style.min-width.px]="scrollableWidth()"
      >
        <!-- CLIP-PATH, NOT overflow:hidden \u2014 overflow would make this the
             scrollport the frozen cells stick to. -->
        <div
          style="clip-path: inset(0); position: relative;
                 box-shadow: var(--eg-group-sticky-shadow, 0 2px 4px -2px rgba(0, 0, 0, 0.18))"
          [style.height.px]="stickyHeight()"
          [style.min-width.px]="scrollableWidth()"
        >
          @for (heading of stickyEntries(); track heading.key) {
            <div
              [class]="stickyClass + '__item'"
              style="position: absolute; top: 0; will-change: transform;
                     inset-inline-start: 0; background-color: var(--eg-row-bg)"
              [style.transform]="'translateY(' + heading.top + 'px)'"
              [style.min-width.px]="scrollableWidth()"
            >
              <ng-container *ngComponentOutlet="GroupRow; inputs: heading.inputs" />
            </div>
          }
        </div>
      </div>
    }

    <!-- Shimmer \u2014 shown only while waiting for rows to arrive.
         z-index 1 keeps it below the sticky header so column names remain
         visible during loading.

         Suppressed when the developer supplied appearance.loadingComponent:
         GridOverlay renders that custom loader for the same loading flag. -->
    @if (isLoading() && !grid.options.appearance?.loadingComponent) {
      <div
        aria-hidden="true"
        style="position: absolute; top: 0; left: 0; right: 0; bottom: 0;
               background-color: var(--eg-row-bg); display: flex; flex-direction: column;
               overflow: hidden; z-index: 1"
      >
        @for (i of skeletonRows(); track $index) {
          <div
            style="display: flex; align-items: center; border-bottom: 1px solid var(--eg-row-border);
                   box-sizing: border-box; flex-shrink: 0"
            [style.height.px]="viewport().rowHeight"
            [style.min-height.px]="viewport().rowHeight"
            [style.background-color]="$index % 2 === 0 ? 'var(--eg-row-striped-bg)' : 'var(--eg-row-bg)'"
          >
            <!-- Prefix strip \u2014 a real row renders these outside the engine
                 column model. The shimmer must reserve the same slots or every
                 placeholder bar sits the prefix's width left of its column. -->
            @for (slot of prefix.slots; track slot.kind) {
              <div aria-hidden="true" [style]="slotStyle(slot)"></div>
            }
            @if (viewport().offsetLeft > 0) {
              <div
                aria-hidden="true"
                style="flex-shrink: 0"
                [style.width.px]="viewport().offsetLeft"
                [style.min-width.px]="viewport().offsetLeft"
              ></div>
            }
            @for (colId of renderedColumnIds(); track colId) {
              <div
                style="height: 100%; display: flex; align-items: center;
                       padding: var(--eg-cell-padding, 0 12px);
                       box-sizing: border-box; flex-shrink: 0"
                [style.width.px]="columnWidths().get(colId) ?? 150"
                [style.min-width.px]="columnWidths().get(colId) ?? 150"
                [style.max-width.px]="columnWidths().get(colId) ?? 150"
              >
                <div
                  style="width: 100%; height: 12px; border-radius: var(--eg-radius-md, 6px);
                         background: linear-gradient(90deg, var(--eg-skeleton-base) 25%, var(--eg-skeleton-highlight) 50%, var(--eg-skeleton-base) 75%);
                         background-size: 200% 100%; animation: yg-shimmer 1.2s infinite"
                ></div>
              </div>
            }
          </div>
        }
      </div>
    }

    <!-- Spacer \u2014 creates full scrollable area. presentation, so the
         accessibility tree drops this element and the rowgroup below lands
         directly inside role="grid".
         contain:strict tells the browser this subtree is self-contained \u2014
         enables paint and layout isolation for virtualised content. -->
    <div
      role="presentation"
      style="position: relative; pointer-events: none"
      [style.contain]="spacerContain()"
      [style.height.px]="geometry().spacerHeight"
      [style.min-width.px]="scrollableWidth()"
    >
      <!-- Rows wrapper \u2014 translateY positions visible rows.
           role="rowgroup" is LOAD-BEARING: a role="row" is owned by the grid
           only when nothing unroled sits between them, and two generic wrappers
           left Chrome computing each row's position from its tree position
           rather than reading aria-rowindex.
           Anchored to the inline-START edge so rows line up with the header in
           right-to-left grids too. will-change promotes it to its own
           compositor layer so translateY changes never repaint the container. -->
      <div
        role="rowgroup"
        style="position: absolute; top: 0; inset-inline-start: 0; pointer-events: auto; will-change: transform"
        [style.min-width.px]="scrollableWidth()"
        [style.transform]="'translateY(' + rowsOffset() + 'px)'"
        [style.--yg-merge-top]="mergeTop()"
      >
        @for (entry of entries(); track entry.key) {
          @if (entry.kind === 'group') {
            @if (GroupRow) {
              <ng-container *ngComponentOutlet="GroupRow; inputs: entry.inputs" />
            }
          } @else {
            <div
              eg-grid-row
              [rowId]="entry.key"
              [row]="entry.row"
              [rowIndex]="entry.rowIndex"
              [ariaRowIndex]="entry.ariaRowIndex"
              [prefixSlots]="prefix.slots"
              [rowNumber]="entry.rowNumber"
              [rowHeight]="entry.rowHeight"
              [wraps]="gridWraps()"
              [dragHandleColumn]="dragHandleColumn()"
              [dragging]="drag.ui().draggingId === entry.key"
              [detailExpanded]="entry.expanded"
              [cellStripHeight]="entry.stripHeight"
              [detailToggle]="entry.toggle"
              [detailContent]="entry.detailContent"
              [detailParams]="entry.detailParams"
              [detailContext]="entry.detailContext"
              [renderedColumnIds]="renderedColumnIds()"
              [columnIndexMap]="columnIndexMap()"
              [leftPinnedCount]="viewport().leftPinnedCount"
              [rightPinnedCount]="viewport().rightPinnedCount"
              [offsetLeft]="viewport().offsetLeft"
              [offsetRight]="viewport().offsetRight"
              [columnWidths]="columnWidths()"
              [columnDefMap]="columnDefMap()"
              [pinnedPlacements]="pinnedPlacements()"
              [columnOptionsMap]="columnOptionsMap()"
              [decoration]="entry.decoration"
              [justExpanded]="entry.justExpanded"
              [merges]="rowMerges()?.get(entry.key)"
            ></div>
          }
        }
      </div>
    </div>

    <!-- Infinite scroll (C2) \u2014 ONE loading row below the last data row, in
         normal flow after the spacer. Driven by raw.appending, never
         raw.loading: the latter paints the full-body shimmer, which on a scroll
         would blank the rows the user is reading. -->
    @if (raw().appending) {
      <div
        class="yg-loading-more"
        role="status"
        aria-live="polite"
        style="display: flex; align-items: center; justify-content: center; gap: 8px;
               font-size: var(--eg-loading-more-font-size); color: var(--eg-muted-text)"
        [style.height.px]="viewport().rowHeight"
        [style.width.px]="scrollableWidth()"
      >
        @if (grid.options.appearance?.loadingComponent) {
          <eg-content-outlet [content]="grid.options.appearance!.loadingComponent!" />
        } @else {
          {{ grid.locale.loadingMore }}
        }
      </div>
    }

    <!-- Pinned bottom band (E1) \u2014 sticky at the container's bottom edge, and
         the LAST flow child before the overlay, which is what makes it its own
         scroll padding. -->
    <eg-grid-pinned-rows
      position="bottom"
      [rows]="pinnedBands().bottom"
      [label]="grid.locale.pinnedRowsBottom"
      [stickyTop]="stickyHeaderHeight"
      [rowHeight]="viewport().rowHeight"
      [scrollableWidth]="scrollableWidth()"
      [renderedColumnIds]="renderedColumnIds()"
      [columnIndexMap]="columnIndexMap()"
      [leftPinnedCount]="viewport().leftPinnedCount"
      [rightPinnedCount]="viewport().rightPinnedCount"
      [offsetLeft]="viewport().offsetLeft"
      [offsetRight]="viewport().offsetRight"
      [columnWidths]="columnWidths()"
      [columnDefMap]="columnDefMap()"
      [columnOptionsMap]="columnOptionsMap()"
      [pinnedPlacements]="pinnedPlacements()"
      [prefixSlots]="prefix.slots"
      [hasLeftPinned]="hasLeftPinnedColumn()"
    />

    <!-- Empty / Loading / Error overlay -->
    <eg-grid-overlay />

    <!-- Context menu (D4). Keyed by position so a right-click elsewhere while
         one is open is a fresh mount rather than a stale-state update. -->
    @if (ContextMenu) {
      @for (menu of menus(); track menu.key) {
        <ng-container *ngComponentOutlet="ContextMenu; inputs: menuInputs(menu)" />
      }
    }

    <!-- \u2500\u2500 D6 drop indicator \u2500\u2500
         A 2px line between two rows. position: fixed in viewport coordinates:
         the rect came from getBoundingClientRect, so painting it back in the
         same space cannot disagree with it. Rendered OUTSIDE the row list, so
         a pointermove repaints two elements rather than reflowing rows. -->
    @if (drag.ui().target; as target) {
      <div
        class="yg-row-drop-indicator"
        aria-hidden="true"
        style="position: fixed; height: 2px; background-color: var(--eg-drag-indicator-color);
               pointer-events: none; z-index: 20"
        [style.top.px]="target.lineY - 1"
        [style.left.px]="target.left"
        [style.width.px]="target.right - target.left"
      ></div>
    }

    <!-- \u2500\u2500 D6 drag preview \u2500\u2500
         Offset from the pointer rather than centred on it: on touch the row
         under the finger is the row you cannot see. -->
    @if (drag.ui().pointer; as pointer) {
      @if (drag.ui().draggingId !== null) {
        <div
          class="yg-row-drag-preview"
          aria-hidden="true"
          style="position: fixed; pointer-events: none; z-index: 21;
                 padding: var(--eg-drag-ghost-padding); border-radius: var(--eg-radius-sm, 4px);
                 font-size: var(--eg-drag-ghost-font-size); white-space: nowrap;
                 color: var(--eg-drag-ghost-text); background-color: var(--eg-drag-ghost-bg);
                 border: 1px solid var(--eg-drag-ghost-border); box-shadow: var(--eg-drag-ghost-shadow)"
          [style.top.px]="pointer.y + 12"
          [style.left.px]="pointer.x + 12"
        >
          <eg-content-outlet [content]="dragPreviewContent()" />
        </div>
      }
    }
  `,isInline:!0,styles:[`
    @keyframes yg-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `],dependencies:[{kind:"component",type:ao,selector:"eg-grid-header"},{kind:"component",type:St,selector:"[eg-grid-row]",inputs:["rowId","row","rowIndex","ariaRowIndex","rowHeight","wraps","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","pinned","detailExpanded","cellStripHeight","detailToggle","detailContent","detailParams","detailContext","dragHandleColumn","dragging","prefixSlots","rowNumber","decoration","justExpanded","merges"]},{kind:"component",type:uo,selector:"eg-grid-overlay"},{kind:"component",type:fo,selector:"eg-grid-pinned-rows",inputs:["rows","position","label","stickyTop","rowHeight","scrollableWidth","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","prefixSlots","hasLeftPinned"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:x.ChangeDetectionStrategy.OnPush,encapsulation:x.ViewEncapsulation.None}),Xe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:mo,decorators:[{type:ee,args:[{selector:"[eg-grid-body]",standalone:!0,imports:[ao,St,uo,fo,se,de],changeDetection:J.OnPush,providers:[vt],encapsulation:bl.None,host:{class:"yg-body","[attr.role]":"isGrouped() ? 'treegrid' : 'grid'",tabindex:"0","[attr.aria-label]":"grid.options.accessibility?.gridLabel ?? grid.locale.gridLabel","[attr.aria-rowcount]":"pinnedBands().ariaRowCount","[attr.aria-multiselectable]":"grid.options.selection?.mode === 'multiple' ? true : null","[attr.aria-busy]":"raw().loading || null","[style.--eg-detail-width]":"detailWidth()",style:"flex: 1; overflow-y: scroll; overflow-x: auto; position: relative; -webkit-overflow-scrolling: touch;","(keydown)":"onKeyDown($event)","(contextmenu)":"onContextMenu($event)"},template:`
    <!-- Sticky header \u2014 inside the unified scroll container so horizontal
         scroll moves header and rows as a single native unit. Zero JS sync. -->
    <eg-grid-header />

    <!-- Pinned top band (E1) \u2014 sticky directly under the header. An ordinary
         flow child, so its own height is the padding the rows need to clear it. -->
    <eg-grid-pinned-rows
      position="top"
      [rows]="pinnedBands().top"
      [label]="grid.locale.pinnedRowsTop"
      [stickyTop]="stickyHeaderHeight"
      [rowHeight]="viewport().rowHeight"
      [scrollableWidth]="scrollableWidth()"
      [renderedColumnIds]="renderedColumnIds()"
      [columnIndexMap]="columnIndexMap()"
      [leftPinnedCount]="viewport().leftPinnedCount"
      [rightPinnedCount]="viewport().rightPinnedCount"
      [offsetLeft]="viewport().offsetLeft"
      [offsetRight]="viewport().offsetRight"
      [columnWidths]="columnWidths()"
      [columnDefMap]="columnDefMap()"
      [columnOptionsMap]="columnOptionsMap()"
      [pinnedPlacements]="pinnedPlacements()"
      [prefixSlots]="prefix.slots"
      [hasLeftPinned]="hasLeftPinnedColumn()"
    />

    <!-- Sticky group headings (B5-UX \xA74) \u2014 a zero-height sticky anchor whose
         one child clips the stack, so the band overlays the rows instead of
         displacing them. aria-hidden: these are COPIES of rows that are still
         in the row list with their own aria-rowindex. -->
    @if (stickyEntries().length > 0 && GroupRow) {
      <div
        [class]="stickyClass"
        aria-hidden="true"
        style="position: sticky; height: 0; z-index: 2; overflow: visible"
        [style.top.px]="stickyHeaderHeight + pinnedTopHeight()"
        [style.min-width.px]="scrollableWidth()"
      >
        <!-- CLIP-PATH, NOT overflow:hidden \u2014 overflow would make this the
             scrollport the frozen cells stick to. -->
        <div
          style="clip-path: inset(0); position: relative;
                 box-shadow: var(--eg-group-sticky-shadow, 0 2px 4px -2px rgba(0, 0, 0, 0.18))"
          [style.height.px]="stickyHeight()"
          [style.min-width.px]="scrollableWidth()"
        >
          @for (heading of stickyEntries(); track heading.key) {
            <div
              [class]="stickyClass + '__item'"
              style="position: absolute; top: 0; will-change: transform;
                     inset-inline-start: 0; background-color: var(--eg-row-bg)"
              [style.transform]="'translateY(' + heading.top + 'px)'"
              [style.min-width.px]="scrollableWidth()"
            >
              <ng-container *ngComponentOutlet="GroupRow; inputs: heading.inputs" />
            </div>
          }
        </div>
      </div>
    }

    <!-- Shimmer \u2014 shown only while waiting for rows to arrive.
         z-index 1 keeps it below the sticky header so column names remain
         visible during loading.

         Suppressed when the developer supplied appearance.loadingComponent:
         GridOverlay renders that custom loader for the same loading flag. -->
    @if (isLoading() && !grid.options.appearance?.loadingComponent) {
      <div
        aria-hidden="true"
        style="position: absolute; top: 0; left: 0; right: 0; bottom: 0;
               background-color: var(--eg-row-bg); display: flex; flex-direction: column;
               overflow: hidden; z-index: 1"
      >
        @for (i of skeletonRows(); track $index) {
          <div
            style="display: flex; align-items: center; border-bottom: 1px solid var(--eg-row-border);
                   box-sizing: border-box; flex-shrink: 0"
            [style.height.px]="viewport().rowHeight"
            [style.min-height.px]="viewport().rowHeight"
            [style.background-color]="$index % 2 === 0 ? 'var(--eg-row-striped-bg)' : 'var(--eg-row-bg)'"
          >
            <!-- Prefix strip \u2014 a real row renders these outside the engine
                 column model. The shimmer must reserve the same slots or every
                 placeholder bar sits the prefix's width left of its column. -->
            @for (slot of prefix.slots; track slot.kind) {
              <div aria-hidden="true" [style]="slotStyle(slot)"></div>
            }
            @if (viewport().offsetLeft > 0) {
              <div
                aria-hidden="true"
                style="flex-shrink: 0"
                [style.width.px]="viewport().offsetLeft"
                [style.min-width.px]="viewport().offsetLeft"
              ></div>
            }
            @for (colId of renderedColumnIds(); track colId) {
              <div
                style="height: 100%; display: flex; align-items: center;
                       padding: var(--eg-cell-padding, 0 12px);
                       box-sizing: border-box; flex-shrink: 0"
                [style.width.px]="columnWidths().get(colId) ?? 150"
                [style.min-width.px]="columnWidths().get(colId) ?? 150"
                [style.max-width.px]="columnWidths().get(colId) ?? 150"
              >
                <div
                  style="width: 100%; height: 12px; border-radius: var(--eg-radius-md, 6px);
                         background: linear-gradient(90deg, var(--eg-skeleton-base) 25%, var(--eg-skeleton-highlight) 50%, var(--eg-skeleton-base) 75%);
                         background-size: 200% 100%; animation: yg-shimmer 1.2s infinite"
                ></div>
              </div>
            }
          </div>
        }
      </div>
    }

    <!-- Spacer \u2014 creates full scrollable area. presentation, so the
         accessibility tree drops this element and the rowgroup below lands
         directly inside role="grid".
         contain:strict tells the browser this subtree is self-contained \u2014
         enables paint and layout isolation for virtualised content. -->
    <div
      role="presentation"
      style="position: relative; pointer-events: none"
      [style.contain]="spacerContain()"
      [style.height.px]="geometry().spacerHeight"
      [style.min-width.px]="scrollableWidth()"
    >
      <!-- Rows wrapper \u2014 translateY positions visible rows.
           role="rowgroup" is LOAD-BEARING: a role="row" is owned by the grid
           only when nothing unroled sits between them, and two generic wrappers
           left Chrome computing each row's position from its tree position
           rather than reading aria-rowindex.
           Anchored to the inline-START edge so rows line up with the header in
           right-to-left grids too. will-change promotes it to its own
           compositor layer so translateY changes never repaint the container. -->
      <div
        role="rowgroup"
        style="position: absolute; top: 0; inset-inline-start: 0; pointer-events: auto; will-change: transform"
        [style.min-width.px]="scrollableWidth()"
        [style.transform]="'translateY(' + rowsOffset() + 'px)'"
        [style.--yg-merge-top]="mergeTop()"
      >
        @for (entry of entries(); track entry.key) {
          @if (entry.kind === 'group') {
            @if (GroupRow) {
              <ng-container *ngComponentOutlet="GroupRow; inputs: entry.inputs" />
            }
          } @else {
            <div
              eg-grid-row
              [rowId]="entry.key"
              [row]="entry.row"
              [rowIndex]="entry.rowIndex"
              [ariaRowIndex]="entry.ariaRowIndex"
              [prefixSlots]="prefix.slots"
              [rowNumber]="entry.rowNumber"
              [rowHeight]="entry.rowHeight"
              [wraps]="gridWraps()"
              [dragHandleColumn]="dragHandleColumn()"
              [dragging]="drag.ui().draggingId === entry.key"
              [detailExpanded]="entry.expanded"
              [cellStripHeight]="entry.stripHeight"
              [detailToggle]="entry.toggle"
              [detailContent]="entry.detailContent"
              [detailParams]="entry.detailParams"
              [detailContext]="entry.detailContext"
              [renderedColumnIds]="renderedColumnIds()"
              [columnIndexMap]="columnIndexMap()"
              [leftPinnedCount]="viewport().leftPinnedCount"
              [rightPinnedCount]="viewport().rightPinnedCount"
              [offsetLeft]="viewport().offsetLeft"
              [offsetRight]="viewport().offsetRight"
              [columnWidths]="columnWidths()"
              [columnDefMap]="columnDefMap()"
              [pinnedPlacements]="pinnedPlacements()"
              [columnOptionsMap]="columnOptionsMap()"
              [decoration]="entry.decoration"
              [justExpanded]="entry.justExpanded"
              [merges]="rowMerges()?.get(entry.key)"
            ></div>
          }
        }
      </div>
    </div>

    <!-- Infinite scroll (C2) \u2014 ONE loading row below the last data row, in
         normal flow after the spacer. Driven by raw.appending, never
         raw.loading: the latter paints the full-body shimmer, which on a scroll
         would blank the rows the user is reading. -->
    @if (raw().appending) {
      <div
        class="yg-loading-more"
        role="status"
        aria-live="polite"
        style="display: flex; align-items: center; justify-content: center; gap: 8px;
               font-size: var(--eg-loading-more-font-size); color: var(--eg-muted-text)"
        [style.height.px]="viewport().rowHeight"
        [style.width.px]="scrollableWidth()"
      >
        @if (grid.options.appearance?.loadingComponent) {
          <eg-content-outlet [content]="grid.options.appearance!.loadingComponent!" />
        } @else {
          {{ grid.locale.loadingMore }}
        }
      </div>
    }

    <!-- Pinned bottom band (E1) \u2014 sticky at the container's bottom edge, and
         the LAST flow child before the overlay, which is what makes it its own
         scroll padding. -->
    <eg-grid-pinned-rows
      position="bottom"
      [rows]="pinnedBands().bottom"
      [label]="grid.locale.pinnedRowsBottom"
      [stickyTop]="stickyHeaderHeight"
      [rowHeight]="viewport().rowHeight"
      [scrollableWidth]="scrollableWidth()"
      [renderedColumnIds]="renderedColumnIds()"
      [columnIndexMap]="columnIndexMap()"
      [leftPinnedCount]="viewport().leftPinnedCount"
      [rightPinnedCount]="viewport().rightPinnedCount"
      [offsetLeft]="viewport().offsetLeft"
      [offsetRight]="viewport().offsetRight"
      [columnWidths]="columnWidths()"
      [columnDefMap]="columnDefMap()"
      [columnOptionsMap]="columnOptionsMap()"
      [pinnedPlacements]="pinnedPlacements()"
      [prefixSlots]="prefix.slots"
      [hasLeftPinned]="hasLeftPinnedColumn()"
    />

    <!-- Empty / Loading / Error overlay -->
    <eg-grid-overlay />

    <!-- Context menu (D4). Keyed by position so a right-click elsewhere while
         one is open is a fresh mount rather than a stale-state update. -->
    @if (ContextMenu) {
      @for (menu of menus(); track menu.key) {
        <ng-container *ngComponentOutlet="ContextMenu; inputs: menuInputs(menu)" />
      }
    }

    <!-- \u2500\u2500 D6 drop indicator \u2500\u2500
         A 2px line between two rows. position: fixed in viewport coordinates:
         the rect came from getBoundingClientRect, so painting it back in the
         same space cannot disagree with it. Rendered OUTSIDE the row list, so
         a pointermove repaints two elements rather than reflowing rows. -->
    @if (drag.ui().target; as target) {
      <div
        class="yg-row-drop-indicator"
        aria-hidden="true"
        style="position: fixed; height: 2px; background-color: var(--eg-drag-indicator-color);
               pointer-events: none; z-index: 20"
        [style.top.px]="target.lineY - 1"
        [style.left.px]="target.left"
        [style.width.px]="target.right - target.left"
      ></div>
    }

    <!-- \u2500\u2500 D6 drag preview \u2500\u2500
         Offset from the pointer rather than centred on it: on touch the row
         under the finger is the row you cannot see. -->
    @if (drag.ui().pointer; as pointer) {
      @if (drag.ui().draggingId !== null) {
        <div
          class="yg-row-drag-preview"
          aria-hidden="true"
          style="position: fixed; pointer-events: none; z-index: 21;
                 padding: var(--eg-drag-ghost-padding); border-radius: var(--eg-radius-sm, 4px);
                 font-size: var(--eg-drag-ghost-font-size); white-space: nowrap;
                 color: var(--eg-drag-ghost-text); background-color: var(--eg-drag-ghost-bg);
                 border: 1px solid var(--eg-drag-ghost-border); box-shadow: var(--eg-drag-ghost-shadow)"
          [style.top.px]="pointer.y + 12"
          [style.left.px]="pointer.x + 12"
        >
          <eg-content-outlet [content]="dragPreviewContent()" />
        </div>
      }
    }
  `,styles:[`
    @keyframes yg-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]}]}],ctorParameters:()=>[]});function $c(e){return{triggerExport:i=>{let o=e.options.export??{};e.plugins.export?.export({scope:i?.scope??o.scope??"filtered",filename:i?.filename??o.filename??"export"})}}}var zc=28,Ye,vo=(Ye=class{constructor(){if(this.grid=ae(),this.host=W(we),this.locale=this.grid.locale,this.inputHeight=zc,this.search=this.grid.plugins.search,this.visible=this.grid.options.filtering?.searchBar===!0&&this.search!=null,this.placeholder=this.grid.options.filtering?.searchPlaceholder??this.locale.searchPlaceholder,this.value=U(this.search?.getSearch()??"",...ngDevMode?[{debugName:"value"}]:[]),this.timer=null,this.search){let i=this.grid.kernel.store.subscribe("searched",()=>{this.timer===null&&this.value.set(this.grid.kernel.store.read("searched").search)});W(ve).onDestroy(()=>{i(),this.cancelPending()})}}cancelPending(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}commitNow(t){this.cancelPending(),this.value.set(t),this.search?.setSearch(t)}onInput(t){let i=t.target.value;this.value.set(i),this.cancelPending();let o=this.grid.options.filtering?.debounceMs??300;if(o<=0){this.search?.setSearch(i);return}this.timer=setTimeout(()=>{this.timer=null,this.search?.setSearch(i)},o)}onKeyDown(t){if(t.key==="Enter"){t.preventDefault(),this.commitNow(t.currentTarget.value);return}t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.commitNow(""))}clear(){this.commitNow(""),this.host.nativeElement.querySelector(".yg-search-input")?.focus()}},Ye.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ye,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ye.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ye,isStandalone:!0,selector:"eg-grid-search-bar",host:{styleAttribute:"display: contents"},ngImport:x,template:`
    @if (visible) {
      <div class="yg-search" style="position: relative; display: flex; align-items: center">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
          style="position: absolute; inset-inline-start: 8px; color: var(--eg-search-icon-color); pointer-events: none"
        >
          <circle cx="5.5" cy="5.5" r="4" />
          <path d="M8.5 8.5L12 12" stroke-linecap="round" />
        </svg>

        <!-- type="text" with an explicit role, NOT type="search": a search
             input renders its own native clear button in WebKit and Blink,
             which would sit next to ours. -->
        <input
          class="yg-search-input"
          type="text"
          role="searchbox"
          inputmode="search"
          [egValue]="value()"
          [placeholder]="placeholder"
          [attr.aria-label]="placeholder"
          autocomplete="off"
          spellcheck="false"
          (input)="onInput($event)"
          (keydown)="onKeyDown($event)"
          [style.height.px]="inputHeight"
          [style.padding]="value() ? '0 26px 0 26px' : '0 8px 0 26px'"
          style="width: 220px; max-width: 100%; border: 1px solid var(--eg-search-border);
                 border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-search-bg);
                 color: var(--eg-search-text); font-size: var(--eg-search-font-size);
                 font-family: inherit; outline-offset: 1px; box-sizing: border-box"
        />

        @if (value() !== '') {
          <button
            type="button"
            class="yg-search-clear"
            (click)="clear()"
            [attr.title]="locale.searchClear"
            [attr.aria-label]="locale.searchClear"
            style="position: absolute; inset-inline-end: 4px; display: flex; align-items: center;
                   justify-content: center; width: 18px; height: 18px;
                   padding: var(--eg-search-clear-padding); border: none;
                   border-radius: var(--eg-radius-sm, 4px); background: transparent;
                   color: var(--eg-search-icon-color); cursor: pointer; line-height: 1"
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 11 11"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <path d="M2 2l7 7M9 2l-7 7" stroke-linecap="round" />
            </svg>
          </button>
        }
      </div>
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:tt,selector:"input[egValue]",inputs:["egValue"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ye);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:vo,decorators:[{type:ee,args:[{selector:"eg-grid-search-bar",standalone:!0,imports:[tt],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (visible) {
      <div class="yg-search" style="position: relative; display: flex; align-items: center">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
          style="position: absolute; inset-inline-start: 8px; color: var(--eg-search-icon-color); pointer-events: none"
        >
          <circle cx="5.5" cy="5.5" r="4" />
          <path d="M8.5 8.5L12 12" stroke-linecap="round" />
        </svg>

        <!-- type="text" with an explicit role, NOT type="search": a search
             input renders its own native clear button in WebKit and Blink,
             which would sit next to ours. -->
        <input
          class="yg-search-input"
          type="text"
          role="searchbox"
          inputmode="search"
          [egValue]="value()"
          [placeholder]="placeholder"
          [attr.aria-label]="placeholder"
          autocomplete="off"
          spellcheck="false"
          (input)="onInput($event)"
          (keydown)="onKeyDown($event)"
          [style.height.px]="inputHeight"
          [style.padding]="value() ? '0 26px 0 26px' : '0 8px 0 26px'"
          style="width: 220px; max-width: 100%; border: 1px solid var(--eg-search-border);
                 border-radius: var(--eg-radius-md, 6px); background-color: var(--eg-search-bg);
                 color: var(--eg-search-text); font-size: var(--eg-search-font-size);
                 font-family: inherit; outline-offset: 1px; box-sizing: border-box"
        />

        @if (value() !== '') {
          <button
            type="button"
            class="yg-search-clear"
            (click)="clear()"
            [attr.title]="locale.searchClear"
            [attr.aria-label]="locale.searchClear"
            style="position: absolute; inset-inline-end: 4px; display: flex; align-items: center;
                   justify-content: center; width: 18px; height: 18px;
                   padding: var(--eg-search-clear-padding); border: none;
                   border-radius: var(--eg-radius-sm, 4px); background: transparent;
                   color: var(--eg-search-icon-color); cursor: pointer; line-height: 1"
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 11 11"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <path d="M2 2l7 7M9 2l-7 7" stroke-linecap="round" />
            </svg>
          </button>
        }
      </div>
    }
  `}]}],ctorParameters:()=>[]});var Qe,wo=(Qe=class{constructor(){this.grid=ae(),this.locale=this.grid.locale,this.exporter=$c(this.grid),this.showSearch=this.grid.options.filtering?.searchBar===!0&&this.grid.plugins.search!=null}triggerExport(){this.exporter.triggerExport()}},Qe.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Qe,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Qe.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Qe,isStandalone:!0,selector:"[eg-grid-toolbar]",host:{styleAttribute:"display: flex; justify-content: space-between; align-items: center; padding: var(--eg-toolbar-padding); gap: 6px; border-bottom: 1px solid var(--eg-toolbar-border); background-color: var(--eg-toolbar-bg); flex-shrink: 0;",classAttribute:"yg-toolbar"},ngImport:x,template:`
    <!-- Both groups always render, even when empty: space-between with a
         single child would left-align the export button and move it every
         time the search bar was toggled. -->
    <div style="display: flex; align-items: center; gap: 6px">
      @if (showSearch) {
        <eg-grid-search-bar />
      }
    </div>

    <div style="display: flex; align-items: center; gap: 6px">
      @if (grid.options.export) {
        <button
          type="button"
          (click)="triggerExport()"
          [attr.title]="locale.exportButtonTitle"
          [attr.aria-label]="locale.exportButton"
          style="display: flex; align-items: center; gap: 5px;
                 font-size: var(--eg-toolbar-btn-font-size); font-weight: 600;
                 padding: var(--eg-toolbar-btn-padding);
                 border-radius: var(--eg-radius-md, 6px);
                 border: 1px solid var(--eg-toolbar-btn-border);
                 background: var(--eg-toolbar-btn-bg); cursor: pointer;
                 color: var(--eg-toolbar-btn-text); line-height: 1.4"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="1.5">
            <path
              d="M6.5 1v7M3.5 5.5l3 3 3-3M1.5 9.5v1a1 1 0 001 1h8a1 1 0 001-1v-1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {{ locale.exportButton }}
        </button>
      }
    </div>
  `,isInline:!0,dependencies:[{kind:"component",type:vo,selector:"eg-grid-search-bar"}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Qe);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:wo,decorators:[{type:ee,args:[{selector:"[eg-grid-toolbar]",standalone:!0,imports:[vo],changeDetection:J.OnPush,host:{class:"yg-toolbar",style:"display: flex; justify-content: space-between; align-items: center; padding: var(--eg-toolbar-padding); gap: 6px; border-bottom: 1px solid var(--eg-toolbar-border); background-color: var(--eg-toolbar-bg); flex-shrink: 0;"},template:`
    <!-- Both groups always render, even when empty: space-between with a
         single child would left-align the export button and move it every
         time the search bar was toggled. -->
    <div style="display: flex; align-items: center; gap: 6px">
      @if (showSearch) {
        <eg-grid-search-bar />
      }
    </div>

    <div style="display: flex; align-items: center; gap: 6px">
      @if (grid.options.export) {
        <button
          type="button"
          (click)="triggerExport()"
          [attr.title]="locale.exportButtonTitle"
          [attr.aria-label]="locale.exportButton"
          style="display: flex; align-items: center; gap: 5px;
                 font-size: var(--eg-toolbar-btn-font-size); font-weight: 600;
                 padding: var(--eg-toolbar-btn-padding);
                 border-radius: var(--eg-radius-md, 6px);
                 border: 1px solid var(--eg-toolbar-btn-border);
                 background: var(--eg-toolbar-btn-bg); cursor: pointer;
                 color: var(--eg-toolbar-btn-text); line-height: 1.4"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="1.5">
            <path
              d="M6.5 1v7M3.5 5.5l3 3 3-3M1.5 9.5v1a1 1 0 001 1h8a1 1 0 001-1v-1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {{ locale.exportButton }}
        </button>
      }
    </div>
  `}]}]});var Bc=0;function Lc(e){let t=`eg-tooltip-${++Bc}`,i=null,o=new Set,n,r,l=null,s=!1,a=()=>{for(let v of o)v()},u=()=>{n&&(clearTimeout(n),n=void 0),r&&(clearTimeout(r),r=void 0)},c=()=>m(),p=v=>{v.key==="Escape"&&m()},h=()=>{s||(s=!0,document.addEventListener("scroll",c,!0),document.addEventListener("keydown",p,!0))},f=()=>{s&&(s=!1,document.removeEventListener("scroll",c,!0),document.removeEventListener("keydown",p,!0))};function b(v){l&&l!==v&&l.removeAttribute("aria-describedby"),l=v,v&&v.setAttribute("aria-describedby",t)}function g(v,y){n=void 0,i={anchor:v,content:y},b(v),h(),a()}function m(){u(),i&&(i=null,b(null),f(),a())}return{id:t,show(v,y,d,w){if(!d&&e.mode==="whenTruncated"){let E=w??v;if(E.scrollWidth<=E.clientWidth)return}if(u(),i||e.showDelay<=0){g(v,y);return}n=setTimeout(()=>g(v,y),e.showDelay)},hide(v=!1){if(n&&(clearTimeout(n),n=void 0),!!i){if(v||e.hideDelay<=0){m();return}r||(r=setTimeout(m,e.hideDelay))}},subscribe(v){return o.add(v),()=>o.delete(v)},getState:()=>i,destroy(){u(),b(null),f(),o.clear(),i=null}}}var qn=6,Ze,yo=(Ze=class{constructor(){this.state=U(null,...ngDevMode?[{debugName:"state"}]:[]),this.pos=U(null,...ngDevMode?[{debugName:"pos"}]:[]),this.host=W(we),this.injector=W(wt),this.unsubscribe=null}ngOnChanges(){this.unsubscribe?.(),this.state.set(this.controller.getState()),this.unsubscribe=this.controller.subscribe(()=>{let t=this.controller.getState();if(this.state.set(t),!t){this.pos.set(null);return}ue(()=>{let i=this.host.nativeElement.querySelector(".yg-tooltip"),o=this.controller.getState();if(!i||!o)return;let n=o.anchor.getBoundingClientRect(),r=i.getBoundingClientRect(),l=n.bottom+qn,a=l+r.height>window.innerHeight&&n.top>r.height?n.top-r.height-qn:l,u=Math.max(8,Math.min(n.left,window.innerWidth-r.width-8));this.pos.set({top:a,left:u})},{injector:this.injector})})}ngOnDestroy(){this.unsubscribe?.()}},Ze.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Ze,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Ze.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ze,isStandalone:!0,selector:"eg-grid-tooltip-host",inputs:{controller:"controller"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:x,template:`
    @if (state(); as s) {
      <div
        #box
        [attr.id]="controller.id"
        role="tooltip"
        class="yg-tooltip"
        [style.top.px]="pos()?.top ?? -9999"
        [style.left.px]="pos()?.left ?? -9999"
        style="position: fixed; z-index: 1000; max-width: 360px;
               padding: var(--eg-tooltip-padding, 6px 8px);
               border-radius: var(--eg-tooltip-radius, 4px);
               background: var(--eg-tooltip-bg, #1f2937);
               color: var(--eg-tooltip-text, #f9fafb);
               font-size: var(--eg-tooltip-font-size, 0.75rem);
               line-height: 1.4;
               box-shadow: var(--eg-tooltip-shadow, 0 2px 8px rgba(0,0,0,0.25));
               white-space: pre-wrap; overflow-wrap: anywhere;
               pointer-events: none"
      >
        <eg-content-outlet [content]="s.content" />
      </div>
    }
  `,isInline:!0,dependencies:[{kind:"component",type:de,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Ze);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:yo,decorators:[{type:ee,args:[{selector:"eg-grid-tooltip-host",standalone:!0,imports:[de],changeDetection:J.OnPush,host:{style:"display: contents"},template:`
    @if (state(); as s) {
      <div
        #box
        [attr.id]="controller.id"
        role="tooltip"
        class="yg-tooltip"
        [style.top.px]="pos()?.top ?? -9999"
        [style.left.px]="pos()?.left ?? -9999"
        style="position: fixed; z-index: 1000; max-width: 360px;
               padding: var(--eg-tooltip-padding, 6px 8px);
               border-radius: var(--eg-tooltip-radius, 4px);
               background: var(--eg-tooltip-bg, #1f2937);
               color: var(--eg-tooltip-text, #f9fafb);
               font-size: var(--eg-tooltip-font-size, 0.75rem);
               line-height: 1.4;
               box-shadow: var(--eg-tooltip-shadow, 0 2px 8px rgba(0,0,0,0.25));
               white-space: pre-wrap; overflow-wrap: anywhere;
               pointer-events: none"
      >
        <eg-content-outlet [content]="s.content" />
      </div>
    }
  `}]}],propDecorators:{controller:[{type:M,args:[{required:!0}]}]}});var Nc="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;",Je,Hc=(Je=class{constructor(){this.context=W(pt),this.host=W(we),this.injector=W(wt),this.zone=W(yt),this.srOnly=Nc,this.instances=[],this.className="",this.theme="light",this.density="normal",this.style={},this.showToolbar=!1,this.showPagination=!1,this.tooltip=null,this.politeMsg=U("",...ngDevMode?[{debugName:"politeMsg"}]:[]),this.assertiveMsg=U("",...ngDevMode?[{debugName:"assertiveMsg"}]:[]),this.teardown=[]}ngOnChanges(){if(this.instances[0]===this.grid)return;this.disconnect();let t=this.grid,{options:i}=t;this.context.grid=t;let o=qi(i);this.tooltip=o.enabled&&!o.native?Lc(o):null,this.context.tooltip=this.tooltip,this.showToolbar=i.export!=null||i.filtering?.searchBar===!0&&t.plugins.search!=null,this.showPagination=i.pagination?.enabled===!0&&t.plugins.pagination!=null,this.instances=[t],t.setZone(this.zone);let n=i.appearance?.theme??"light",r=i.appearance?.density??"normal";this.theme=n,this.density=r,this.className=["yg-grid",`yg-theme-${n}`,`yg-density-${r}`,i.appearance?.className].filter(Boolean).join(" "),this.style={flex:"1",width:"100%",height:"100%",position:"relative",display:"flex",flexDirection:"column",overflow:"hidden","--yg-flash-duration":`${or(i).duration}ms`,...i.appearance?.style};let l=Ct(t),s=this.tooltip;this.teardown=[()=>s?.destroy(),t.kernel.eventBus.on(V.ANNOUNCE,m=>{m.priority==="assertive"?this.assertiveMsg.set(m.message):this.politeMsg.set(m.message)}),t.kernel.eventBus.on(V.EXPORT_COMPLETED,m=>{let v=new Blob([m.content],{type:"text/csv;charset=utf-8;"}),y=URL.createObjectURL(v),d=document.createElement("a");d.href=y,d.download=m.filename,document.body.appendChild(d),d.click(),document.body.removeChild(d),setTimeout(()=>URL.revokeObjectURL(y),1e3)})];let a=null,u=ue(()=>{a=Ga(t,lc())},{injector:this.injector});this.teardown.push(()=>{u.destroy(),a?.()});let c=null,p,h,f=ue(()=>{c=this.zone.runOutsideAngular(()=>dc(this.host.nativeElement,()=>!!t.options.appearance?.columnHover)),p=this.zone.runOutsideAngular(()=>t.ui.print?.(t,this.host.nativeElement)),h=this.zone.runOutsideAngular(()=>t.ui.columnReorder?.(t,this.host.nativeElement))},{injector:this.injector});this.teardown.push(()=>{f.destroy(),c?.(),p?.(),h?.()}),t.clipboard=cc(),this.teardown.push(()=>{t.clipboard=null}),t.transactions.schedule=(m,v)=>{let y=setTimeout(m,v);return()=>clearTimeout(y)},t.flash.schedule=(m,v)=>{let y=setTimeout(m,v);return()=>clearTimeout(y)},this.teardown.push(()=>{t.transactions.dispose(),t.flash.dispose()});let b=!1,g=ue(()=>queueMicrotask(()=>{if(!b)try{t.runInZone(()=>t.ready.arm(l))}catch(m){lo("events.onReady",m)}}),{injector:this.injector});this.teardown.push(()=>{b=!0,g.destroy()})}ngOnDestroy(){this.disconnect()}disconnect(){this.teardown.forEach(t=>t()),this.teardown=[]}},Je.\u0275fac=x.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Je,deps:[],target:x.\u0275\u0275FactoryTarget.Component}),Je.\u0275cmp=x.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Je,isStandalone:!0,selector:"eg-grid",inputs:{grid:"grid"},host:{styleAttribute:"display: contents"},providers:[pt],usesOnChanges:!0,ngImport:x,template:`
    <!-- Tracked by instance (via its kernel): handing <eg-grid> a different
         grid rebuilds the whole subtree against it, as React's [grid]-keyed
         hooks do. Not \`track instance\` \u2014 Angular's dev mode warns (NG0956)
         whenever a by-identity track recreates a whole list, even on purpose. -->
    @for (instance of instances; track instance.kernel) {
      <!-- Plain layout container \u2014 NOT role="grid". A grid may only contain
           row/rowgroup, so wrapping the toolbar and pagination chrome in it
           would be an aria-required-children violation. role="grid" lives on
           .yg-body, which contains exactly the header row and the data rows. -->
      <div
        [class]="className"
        [style]="style"
        [attr.data-density]="density"
        [attr.data-theme]="theme === 'dark' ? 'dark' : null"
      >
        <!-- Self-gating: the strip holds the search bar and/or the export
             button and is not rendered when it would hold neither. -->
        @if (showToolbar) {
          <div eg-grid-toolbar></div>
        }
        <!-- Module-delivered (GroupModule). Above the header and OUTSIDE the
             scroll container: the chips name the whole model, not a slice of
             it, so they must not move with horizontal scroll. -->
        @if (instance.ui.groupPanel; as GroupPanel) {
          <ng-container *ngComponentOutlet="GroupPanel" />
        }
        <!-- GridHeader is rendered inside GridBody's scroll container (sticky)
             so horizontal scroll moves header + rows as a single native unit -->
        <div eg-grid-body></div>
        @if (showPagination && instance.ui.pagination; as Pagination) {
          <ng-container *ngComponentOutlet="Pagination" />
        }
      </div>

      <!-- A5 \u2014 one tooltip host per grid; absent when tooltips are disabled or
           native (cells then set a plain title). -->
      @if (tooltip; as controller) {
        <eg-grid-tooltip-host [controller]="controller" />
      }

      <!-- \u2500\u2500 Screen reader live regions \u2500\u2500
           Visually hidden \u2014 only for assistive technology.
           Two separate elements required: one per aria-live level.
           These are SIBLINGS of role="grid", not children: a grid may only
           contain row/rowgroup, so nesting status/alert inside it is an
           aria-required-children violation. -->
      <div role="status" aria-live="polite" aria-atomic="true" [attr.style]="srOnly">{{ politeMsg() }}</div>
      <div role="alert" aria-live="assertive" aria-atomic="true" [attr.style]="srOnly">{{ assertiveMsg() }}</div>
    }
  `,isInline:!0,dependencies:[{kind:"component",type:mo,selector:"[eg-grid-body]"},{kind:"component",type:wo,selector:"[eg-grid-toolbar]"},{kind:"component",type:yo,selector:"eg-grid-tooltip-host",inputs:["controller"]},{kind:"directive",type:se,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:x.ChangeDetectionStrategy.OnPush}),Je);x.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:x,type:Hc,decorators:[{type:ee,args:[{selector:"eg-grid",standalone:!0,imports:[mo,wo,yo,se],changeDetection:J.OnPush,providers:[pt],host:{style:"display: contents"},template:`
    <!-- Tracked by instance (via its kernel): handing <eg-grid> a different
         grid rebuilds the whole subtree against it, as React's [grid]-keyed
         hooks do. Not \`track instance\` \u2014 Angular's dev mode warns (NG0956)
         whenever a by-identity track recreates a whole list, even on purpose. -->
    @for (instance of instances; track instance.kernel) {
      <!-- Plain layout container \u2014 NOT role="grid". A grid may only contain
           row/rowgroup, so wrapping the toolbar and pagination chrome in it
           would be an aria-required-children violation. role="grid" lives on
           .yg-body, which contains exactly the header row and the data rows. -->
      <div
        [class]="className"
        [style]="style"
        [attr.data-density]="density"
        [attr.data-theme]="theme === 'dark' ? 'dark' : null"
      >
        <!-- Self-gating: the strip holds the search bar and/or the export
             button and is not rendered when it would hold neither. -->
        @if (showToolbar) {
          <div eg-grid-toolbar></div>
        }
        <!-- Module-delivered (GroupModule). Above the header and OUTSIDE the
             scroll container: the chips name the whole model, not a slice of
             it, so they must not move with horizontal scroll. -->
        @if (instance.ui.groupPanel; as GroupPanel) {
          <ng-container *ngComponentOutlet="GroupPanel" />
        }
        <!-- GridHeader is rendered inside GridBody's scroll container (sticky)
             so horizontal scroll moves header + rows as a single native unit -->
        <div eg-grid-body></div>
        @if (showPagination && instance.ui.pagination; as Pagination) {
          <ng-container *ngComponentOutlet="Pagination" />
        }
      </div>

      <!-- A5 \u2014 one tooltip host per grid; absent when tooltips are disabled or
           native (cells then set a plain title). -->
      @if (tooltip; as controller) {
        <eg-grid-tooltip-host [controller]="controller" />
      }

      <!-- \u2500\u2500 Screen reader live regions \u2500\u2500
           Visually hidden \u2014 only for assistive technology.
           Two separate elements required: one per aria-live level.
           These are SIBLINGS of role="grid", not children: a grid may only
           contain row/rowgroup, so nesting status/alert inside it is an
           aria-required-children violation. -->
      <div role="status" aria-live="polite" aria-atomic="true" [attr.style]="srOnly">{{ politeMsg() }}</div>
      <div role="alert" aria-live="assertive" aria-atomic="true" [attr.style]="srOnly">{{ assertiveMsg() }}</div>
    }
  `}]}],propDecorators:{grid:[{type:M,args:[{required:!0}]}]}});export{Zc as AllModules,nc as ColumnReorderModule,Ju as EditModule,nu as ExportModule,tc as FilterModule,Hc as Grid,pt as GridContext,V as GridEvent,Zu as GroupModule,jc as InfiniteScrollModule,ic as MenuModule,ec as PaginationModule,oc as PrintModule,qd as SearchModule,Yd as SelectionModule,Vd as SortModule,qc as alignGrids,uu as createGrid,Wc as defineBundle,Kc as defineFilter,Vc as defineModule,Xc as generateColumns,io as injectColumnsState,Yc as injectCreateGrid,hu as injectEditState,Jr as injectFilteredState,Qc as injectFocusState,ae as injectGridContext,tl as injectGroupedState,Qr as injectPaginationState,el as injectRawState,cu as injectSelectionState,Zr as injectSortedState,to as injectViewportState,Uc as withUI};
