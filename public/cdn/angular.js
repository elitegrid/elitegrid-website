import*as m from"@angular/core";import{Injectable as Xo,reflectComponentType as Yo,TemplateRef as Qo,Input as S,ChangeDetectionStrategy as K,Component as U,signal as j,inject as _,DestroyRef as le,ElementRef as se,computed as z,afterNextRender as ne,Directive as Zo,effect as yt,ViewChild as ot,EventEmitter as It,Output as St,Injector as Pt,NgZone as st,untracked as Bt,ViewEncapsulation as rr}from"@angular/core";import{NgComponentOutlet as Z,NgTemplateOutlet as pe,DOCUMENT as At}from"@angular/common";var Ut=Symbol.for("@elitegrid/group-row");function Y(e){return e!==null&&typeof e=="object"&&e[Ut]===!0}function ae(e){if(typeof e=="function")return i=>String(e(i));let t=e??"id";return i=>{let o=i?.[t];return o==null?void 0:String(o)}}function tt(e,t){return e.selection?t.selection?.mode??"none":"none"}function lr(e,t){return t.sorting?.multiSort===!1||!e?!1:(t.sorting?.multiSortKey??"shift")==="ctrl"?!!(e.ctrlKey||e.metaKey):!!e.shiftKey}function sr(e,t){let i=e.plugins,o=i.selection;if(!o||tt(i,e.options)==="none"||(e.options.grouping?.selectsChildren??!0)===!1||t.level<0||t.leaves.length===0)return null;let n=ar(e,t);if(n.length===0)return null;let r=0;for(let l of n)o.isSelected(l)&&r++;return{checked:r===n.length,indeterminate:r>0&&r<n.length,leafCount:n.length,setSelected(l){o.setRowsSelected(n,l)}}}function ar(e,t){let i=e.plugins.rowModel,o=ae(e.options.rowId),n=[];for(let r of t.leaves){if(Y(r))continue;let l=i?i.getIdForData(r):o(r);l!=null&&n.push(String(l))}return n}var dr="yg-sticky-groups",Vi=new WeakMap;function ur(e,t){let i=Vi.get(e);if(i!==void 0)return i;let o=[],n=[];for(let r=0;r<t.length;r++)o.push({index:r-t.length,level:t[r].level,endIndex:e.length-1,parent:r===0?-1:r-1,row:t[r]}),n.push(r);for(let r=0;r<e.length;r++){let l=e[r];if(Y(l)){for(;n.length>0&&o[n[n.length-1]].level>=l.level;)o[n.pop()].endIndex=r-1;o.push({index:r,level:l.level,endIndex:e.length-1,parent:n.length>0?n[n.length-1]:-1}),n.push(o.length-1)}}return Vi.set(e,o),o}function cr(e,t){let i=0,o=e.length-1,n=-1;for(;i<=o;){let r=i+o>>1;e[r].index<=t?(n=r,i=r+1):o=r-1}for(;n>=0&&e[n].endIndex<t;)n=e[n].parent;return n}function hr(e){let t=e.plugins.group;if(!t)return[];if(e.options.grouping?.stickyGroups===!1)return[];let{rows:i}=e.kernel.store.read("paginated");if(i.length===0)return[];let o=ur(i,t.ancestorsOf(i[0]));if(o.length===0)return[];let n=e.plugins.viewport,{scrollTop:r}=e.kernel.store.read("viewport"),l=n.getRowAtScrollPosition(r),s=cr(o,l);if(s<0)return[];let a=[];for(;s>=0;)a.unshift(o[s]),s=o[s].parent;let c=[],d=0;for(let h of a){let p=h.row!==void 0,g=p?h.row:i[h.index];if(!Y(g))continue;let y=p?n.getRowHeight():n.getScrollPositionForRow(h.index+1)-n.getScrollPositionForRow(h.index);if(!p&&n.getScrollPositionForRow(h.index)>=r)continue;let v=n.getScrollPositionForRow(h.endIndex+1)-r,b=Math.round(Math.min(d,v-y));d=b+y,!(b+y<=0)&&c.push({row:g,rowIndex:h.index,top:b,height:y})}return c}var pr="yg-group-panel";function gr(e){if(!e.plugins.group)return null;let t=e.options.grouping?.panel??"whenGrouped";if(t===!1)return null;let i=e.kernel.store.read("grouped").model;return t!==!0&&i.length===0?null:i.map((o,n)=>({columnId:o,label:e.plugins.columnModel.getColumn(o)?.header??o,index:n}))}function Wi(e,t,i){let o=e.plugins.group;if(!o)return!1;let n=o.getModel();if(t===i||t<0||t>=n.length||i<0||i>=n.length)return!1;let r=[...n];return r.splice(i,0,...r.splice(t,1)),o.setModel(r),!0}function fr(e,t){let i=e.plugins.group;i&&i.setModel(i.getModel().filter(o=>o!==t))}var mr="yg-group-cell--share";function wr(e,t,i,o){let n=e.options.grouping?.collapsedPreview;if(!n||!e.plugins.group||t.expanded||t.level<0)return null;let r=e.kernel.store.read("sorted").rows.length,l=r>0?Math.max(0,Math.min(1,t.count/r)):0;return n==="share"?{share:l}:{share:l,node:n({group:t,label:i,toggle:o,leafRows:t.leaves,share:l})}}function vr(e){return e.plugins.infiniteScroll?.hasMoreRows()??!1}function Ze(){return typeof ngDevMode<"u"?ngDevMode:!0}var ci=typeof globalThis<"u"&&globalThis.console?globalThis.console:{warn:()=>{},error:()=>{}};function D(e){Ze()&&ci.warn(e)}function Jo(e){if(Ze())throw new Error(e);ci.error(e)}function hi(e,t){Ze()&&ci.error(e,t)}function Xt(e){return Array.isArray(e.children)}function yr(e){let t=e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return t.length>0?t:"group"}var qi=new Set,ji=new Set;function br(e){let t=[],i=[],o=new Set,n=0,r=a=>{for(let c of a)Xt(c)&&(c.id&&o.add(c.id),r(c.children))};r(e);let l=a=>{if(a.id)return a.id;let c=yr(a.header);if(!o.has(c))return o.add(c),c;let d=2;for(;o.has(`${c}_${d}`);)d++;let h=`${c}_${d}`;return o.add(h),h},s=(a,c,d)=>{for(let h of a){if(!Xt(h)){let v=h.display?.groupShow??"always";if(v==="collapsed"&&c.length>0&&!c.some(b=>i.some(f=>f.id===b&&f.collapsible))){v="always";let b=`${c.join("/")}|${h.field??h.header}`;ji.has(b)||(ji.add(b),D(`[EliteGrid] Column "${h.header}" sets \`display.groupShow: 'collapsed'\`, but no group above it is \`collapsible\`, so it could never be shown. It has been kept visible. Set \`collapsible: true\` on the group, or drop \`groupShow\` from the column.`))}t.push({def:h,groupPath:c,groupShow:v});continue}let p=l(h),g=c.length;g+1>n&&(n=g+1),i.push({id:p,header:h.header,depth:g,parentId:d,collapsible:h.collapsible??!1,collapsed:(h.collapsible??!1)&&(h.collapsed??!1),headerClass:h.headerClass});let y=t.length;s(h.children,[...c,p],p),(h.collapsible??!1)&&t.length>y&&!t.slice(y).some(v=>v.groupShow==="always"||v.groupShow==="collapsed")&&(t[y].groupShow="always",qi.has(p)||(qi.add(p),D(`[EliteGrid] Column group "${h.header}" is \`collapsible\` but every column under it sets \`display.groupShow: 'expanded'\`, so collapsing it would remove the group's own header and leave no way to expand it again. "${t[y].def.header}" has been kept visible. Mark the column that should survive the fold with \`display.groupShow: 'collapsed'\` (a summary column) or \`'always'\`.`)))}};return s(e,[],null),{columns:t,groups:i,depth:n}}function We(e){let t=new Set;for(let n of e)n.id&&t.add(n.id);let i=new Set,o=n=>{let r=2;for(;t.has(`${n}_${r}`)||i.has(`${n}_${r}`);)r++;return`${n}_${r}`};return e.map(n=>{if(n.id){if(!i.has(n.id))return i.add(n.id),n.id;let s=o(n.id);return D(`[EliteGrid] Two columns declare the same \`id\` "${n.id}". Each column needs a unique id \u2014 the engine's column map, the cell-value and editor registrations and saved column state are all keyed by it. The later column is using "${s}" instead.`),i.add(s),s}let r=n.field;if(!t.has(r)&&!i.has(r))return t.add(r),i.add(r),r;let l=o(r);return t.add(l),i.add(l),l})}function xr(e,t,i,o,n){return e.map((r,l)=>({id:i[l],field:r.field,header:r.header,width:r.size?.width,minWidth:r.size?.minWidth,maxWidth:r.size?.maxWidth,flex:r.size?.flex,resizable:r.size?.resizable??!0,pinned:r.display?.pinned??null,visible:r.display?.visible??!0,groupPath:o?.[l],groupShow:n?.[l],sortable:r.sort?.enabled??t.sorting?.enabled??!0,filterable:r.filter?.enabled??t.filtering?.enabled??!0,comparator:r.sort?.comparator,editable:t.editing?.enabled!==!1&&r.edit?.enabled?typeof r.edit.enabled=="function"?!0:r.edit.enabled:!1}))}var Cr="yg-header-group",Ir="yg-header-band",ut="yg-header-band-cell",Ki=".yg-header, .yg-header-group";function Sr(e){if(e.pinned==="left")return e.columnIds[0];if(e.pinned==="right")return e.columnIds[e.columnIds.length-1]}function en(e){return e.appearance?.groupHeaderHeight??36}function kr(e,t){let i=t.columnModel.getGroupDepth();return i===0?0:i*en(e)}function Er(e,t,i){let{groups:o,groupDepth:n,definitions:r}=e.kernel.store.read("columns"),l=en(e.options),s=e.options.appearance?.stickyGroupLabels??!0,{visibleColumnIds:a,renderedColumnIds:c,leftPinnedCount:d,rightPinnedCount:h,offsetLeft:p,offsetRight:g}=e.kernel.store.read("viewport"),y=new Map;for(let M of r)y.set(M.id,M.pinned);let v=c.slice(0,d).reduce((M,$)=>M+(t.get($)??0),0),b={rows:[],depth:0,rowHeight:l,totalHeight:0,stickyLeft:i+v,stickyLabels:s};if(n===0||o.size===0)return b;let f=new Map;a.forEach((M,$)=>f.set(M,$));let I=c.length-h,u=[...c.slice(0,d).map(M=>({kind:"col",id:M})),{kind:"spacer",key:"__band_spacer_left",width:p},...c.slice(d,I).map(M=>({kind:"col",id:M})),{kind:"spacer",key:"__band_spacer_right",width:g},...c.slice(I).map(M=>({kind:"col",id:M}))],w=new Map(r.map(M=>[M.id,M])),k=(M,$)=>{let A=w.get(M)?.groupPath?.[$];return A===void 0?void 0:o.get(A)},E=[];for(let M=0;M<n;M++){let $=[],A=null,O=new Map,H=()=>{A&&$.push(A),A=null};for(let P of u){if(P.kind==="spacer"){H(),P.width>0&&$.push({kind:"spacer",key:`${P.key}_${M}`,header:"",width:P.width,ariaColIndex:0,span:0,columnIds:[],pinned:null,collapsible:!1,collapsed:!1});continue}let N=t.get(P.id)??0,F=k(P.id,M),B=y.get(P.id)??null,W=F?"group":"blank",x=F?.id;if(A!==null&&A.kind===W&&A.groupId===x&&A.pinned===B){A.width+=N,A.span+=1,A.columnIds.push(P.id);continue}H();let C=x??"__blank",T=O.get(C)??0;O.set(C,T+1),A={kind:W,key:x===void 0?`${M}:__blank:${P.id}`:`${M}:${x}:${T}`,groupId:x,header:F?.header??"",headerClass:F?.headerClass,width:N,ariaColIndex:(f.get(P.id)??0)+1,span:1,columnIds:[P.id],pinned:B,collapsible:F?.collapsible??!1,collapsed:F?.collapsed??!1}}H(),E.push({depth:M,cells:$})}return{rows:E,depth:n,rowHeight:l,totalHeight:n*l,stickyLeft:i+v,stickyLabels:s}}var Mr=400,Dr=100;function pi(e){let t=e.appearance?.tooltip;return{enabled:t?.enabled??!0,mode:t?.mode??"whenTruncated",showDelay:t?.showDelay??Mr,hideDelay:t?.hideDelay??Dr,native:t?.native??!1}}function Rr(e,t,i,o,n,r){if(!n.enabled)return null;let l=e?.display?.tooltip;if(l===!1)return null;if(typeof l=="function"){let s=l(t,i);return s==null||s===""?null:(tn(s,n,r),{content:s,always:!0})}return l===!0?o?{content:o,always:!0}:null:e?.display?.cellRenderer||!o?null:{content:o,always:n.mode==="always"}}function Tr(e,t,i,o){if(!i.enabled)return null;let n=e?.display?.headerTooltip;return n===!1?null:n===!0?t?{content:t,always:!0}:null:n!=null&&n!==""?(tn(n,i,o),{content:n,always:!0}):e?.display?.headerRenderer||!t?null:{content:t,always:i.mode==="always"}}var Ui=new WeakMap;function tn(e,t,i="<unknown>"){if(!t.native||typeof e=="string")return;let o=Ui.get(t);o||(o=new Set,Ui.set(t,o)),!o.has(i)&&(o.add(i),D(`[EliteGrid] Column "${i}" has a tooltip that returns a node, but \`appearance.tooltip.native\` is true. Native tooltips are the browser's \`title\` attribute, which can only show plain text, so the node will not render. Drop \`native\` to use the grid's own tooltip, or return a string.`))}function Pr(e){if(e.appearance?.tooltip?.enabled!==!1)return;let t=e.columns.find(i=>i.display?.tooltip!==void 0||i.display?.headerTooltip!==void 0);t&&D(`[EliteGrid] Column "${t.id??t.field}" configures a tooltip, but \`appearance.tooltip.enabled\` is false, so no tooltip is shown anywhere in the grid.`)}var Nt=600;function on(e){let t=e.appearance?.flash;return t===!0?{enabled:!0,duration:Nt,onEdit:!1}:t===!1||t===void 0?{enabled:!1,duration:Nt,onEdit:!1}:{enabled:t.enabled??!0,duration:t.duration??Nt,onEdit:t.onEdit??!1}}function Ar(e,t){let i=e?.display?.flash;return i===!1?!1:i==="up-down"?"up-down":i===!0||t.enabled?"neutral":!1}var Xi=new Set;function Lt(e,t,i){if(e==null||t===null||t===void 0)return"neutral";let o=Yi(e),n=Yi(t);return o===null||n===null?(Xi.has(i)||(Xi.add(i),D(`display.flash: 'up-down' on column "${i}" compares numbers, numeric strings, Date objects and ISO-8601 date strings, but got ${Qi(e)} \u2192 ${Qi(t)}. Falling back to a neutral flash for this column. Use display.flash: true if the column holds none of those.`)),"neutral"):n>o?"up":n<o?"down":"neutral"}var Or=/^\d{4}-\d{2}(-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?)?$/;function Yi(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e=="string"&&e.trim()!==""){let t=e.trim(),i=Number(t);if(Number.isFinite(i))return i;if(Or.test(t)){let o=Date.parse(t);return Number.isFinite(o)?o:null}return null}return null}function Qi(e){return e===null?"null":e===void 0?"undefined":typeof e}var Fr="\0";function Ht(e,t){return`${e}${Fr}${t}`}function $r(e){if(e===null)return"";let t=`yg-cell--flash yg-cell--flash-${e.state}`;return e.cycle===1?`${t} yg-cell--flash-b`:t}function zr(e){return e===null||e.elapsed<=0?"":`-${Math.round(e.elapsed)}ms`}function Br(e){let t=new Map,i=new Set,o=null,n=null,r=!1,l=null,s={get schedule(){return l},set schedule(d){l=d,d!==null&&(r=!1)},flash(d,h,p){if(r)return;let g=Date.now(),y=Ht(d,h),v=t.get(y),b=v!==void 0&&v.until>g,f=g+e.duration;t.set(y,{state:p,until:f,startedAt:g,cycle:b&&v.cycle===0?1:0}),c(f),a()},stateFor(d,h){let p=t.get(Ht(d,h));return p===void 0||p.until<=Date.now()?null:p.state},paintFor(d,h){let p=t.get(Ht(d,h));if(p===void 0)return null;let g=Date.now();return p.until<=g?null:{state:p.state,cycle:p.cycle,elapsed:Math.max(0,g-p.startedAt)}},isActive(){return t.size>0},subscribe(d){return i.add(d),()=>{i.delete(d)}},sweep(d=Date.now()){o!==null&&o();let h=!1;t.forEach((g,y)=>{g.until<=d&&(t.delete(y),h=!0)}),n=null,o=null;let p=Number.POSITIVE_INFINITY;t.forEach(g=>{g.until<p&&(p=g.until)}),p!==Number.POSITIVE_INFINITY&&c(p),h&&a()},dispose(){r=!0,o!==null&&o(),o=null,n=null,t.clear(),i.clear()}};function a(){i.forEach(d=>{d()})}function c(d){if(s.schedule===null||n!==null&&n<=d)return;o!==null&&o(),n=d;let h=Math.max(0,d-Date.now());o=s.schedule(()=>{s.sweep()},h)}return s}var J={filterOpContains:"Contains",filterOpNotContains:"Does not contain",filterOpEquals:"Equals",filterOpNotEquals:"Does not equal",filterOpStartsWith:"Starts with",filterOpEndsWith:"Ends with",filterOpIsEmpty:"Is empty",filterOpIsNotEmpty:"Is not empty",filterOpGreaterThan:"Greater than",filterOpGreaterThanOrEqual:"Greater than or equal",filterOpLessThan:"Less than",filterOpLessThanOrEqual:"Less than or equal",filterOpBetween:"Between",filterOpBefore:"Before",filterOpAfter:"After",filterTitle:"Filter",filterClose:"Close filter",filterConditionLabel:"Condition",filterValueLabel:"Value",filterFromLabel:"From",filterToLabel:"To",filterValuePlaceholder:"Filter value...",filterFromPlaceholder:"From...",filterToPlaceholder:"To...",filterTrue:"True",filterFalse:"False",filterApply:"Apply",filterClear:"Clear",filterBetweenRequired:'Both "From" and "To" values are required',filterFromAfterTo:'"From" must be less than or equal to "To"',filterFromDateAfterTo:'"From" date must be before or equal to "To" date',floatingFilterPlaceholder:"Filter\u2026",floatingFilterLabel:e=>`Filter ${e}`,floatingFilterButton:e=>`More filters for ${e}`,floatingFilterAll:"All",floatingFilterRange:(e,t)=>`${e} \u2013 ${t}`,setFilterSummary:e=>`${e} selected`,setFilterAllExcept:e=>`All except ${e}`,setFilterSearchPlaceholder:"Search values\u2026",setFilterSelectAll:"Select all",setFilterBlanks:"(Blanks)",setFilterNoMatches:"No matching values",setFilterLoading:"Loading values\u2026",setFilterMore:(e,t)=>`Showing ${e.toLocaleString()} of ${t.toLocaleString()} \u2014 type to narrow`,setFilterOptionLabel:(e,t)=>`${e}, ${t} rows`,paginationRowCount:(e,t,i)=>`Showing ${e}\u2013${t} of ${i.toLocaleString()}`,paginationRowsPerPage:"Rows per page",paginationFirstPage:"First page",paginationPreviousPage:"Previous page",paginationNextPage:"Next page",paginationLastPage:"Last page",paginationPage:e=>`Page ${e}`,groupColumnHeader:"Group",groupCount:(e,t)=>`(${e.toLocaleString()}${t?"+":""})`,groupCountPartial:"Counts and totals cover the rows loaded so far \u2014 more are still being fetched",groupExpand:e=>`Expand ${e}`,groupCollapse:e=>`Collapse ${e}`,groupExpandAll:"Expand all",groupCollapseAll:"Collapse all",grandTotal:"Total",groupBy:e=>`Group by ${e}`,ungroupBy:e=>`Stop grouping by ${e}`,groupPanelLabel:"Grouped by",groupPanelEmpty:"Group by a column from its header menu",groupPanelReorder:e=>`Reorder ${e}`,emptyTitle:"No data",emptyDescription:"No rows to display",filteredEmptyTitle:"No matching results",filteredEmptyDescription:"Try adjusting your filters",errorTitle:"Failed to load data",headerSelectAll:"Select all rows",headerFilterColumn:e=>`Filter ${e}`,headerColumnMenu:e=>`${e} column menu`,headerResizeHandle:"Double-click to fit column",headerGroupCollapse:e=>`Collapse ${e}`,headerGroupExpand:e=>`Expand ${e}`,rowSelect:e=>`Select row ${e}`,groupSelect:(e,t)=>`Select ${t.toLocaleString()} rows in ${e}`,rowNumber:()=>"#",rowExpand:e=>`Expand details for row ${e}`,rowCollapse:e=>`Collapse details for row ${e}`,rowExpanded:e=>`Row ${e} details expanded`,rowCollapsed:e=>`Row ${e} details collapsed`,rowDragHandle:e=>`Reorder row ${e}. Press space to grab.`,rowDragSortedTitle:"Rows cannot be reordered while a sort is active. Clear the sort first.",rowGrabbed:(e,t)=>`Row ${e} of ${t} grabbed. Use arrow keys to move, enter to drop, escape to cancel.`,rowMovedTo:(e,t)=>`Row moved to position ${e} of ${t}`,rowDropped:(e,t)=>`Row dropped at position ${e} of ${t}`,rowDragCancelled:(e,t)=>`Reorder cancelled. Row returned to position ${e} of ${t}`,pinnedRowsTop:"Pinned top rows",pinnedRowsBottom:"Pinned bottom rows",loadingMore:"Loading more rows\u2026",searchPlaceholder:"Search\u2026",searchClear:"Clear search",exportButton:"Export CSV",exportButtonTitle:"Export visible rows as CSV",rowsExported:(e,t)=>`Exported ${e.toLocaleString()} ${e===1?"row":"rows"} to ${t.toUpperCase()}`,groupsExpanded:e=>`Expanded ${e.toLocaleString()} ${e===1?"group":"groups"}`,groupsCollapsed:e=>`Collapsed ${e.toLocaleString()} ${e===1?"group":"groups"}`,gridLabel:"Data grid",columnMenuSortAsc:"Sort ascending",columnMenuSortDesc:"Sort descending",columnMenuClearSort:"Clear sort",columnMenuFilter:"Filter\u2026",columnMenuPinLeft:"Pin left",columnMenuPinRight:"Pin right",columnMenuUnpin:"Unpin",columnMenuAutoSizeThis:"Size to fit content",columnMenuAutoSizeAll:"Size all columns to fit",columnMenuHide:"Hide column",columnMenuColumns:"Columns",contextMenuLabel:"Grid actions",contextMenuCopy:"Copy",contextMenuCopyWithHeaders:"Copy with headers",contextMenuExport:"Export to CSV",contextMenuExportSelection:"Export selected rows",contextMenuExpandAll:"Expand all groups",contextMenuCollapseAll:"Collapse all groups",contextMenuMoveToTop:"Move to top",contextMenuMoveToBottom:"Move to bottom",editInvalidValue:"Invalid value",editMustBeNumber:"Must be a valid number",editMustBeDate:"Must be a valid date",editMustBeOption:"Must be a valid option",editMinValue:e=>`Must be at least ${e}`,editMaxValue:e=>`Must be at most ${e}`,editMinDate:e=>`Date must be after ${e}`,editMaxDate:e=>`Date must be before ${e}`};function Nr(e,t){if(!e)return J;let i={...J};for(let o of Object.keys(e)){let n=e[o];n!==void 0&&Object.assign(i,{[o]:n})}return t&&Lr(e),i}var Zi=!1;function Lr(e){if(Zi)return;let t=Object.keys(J).filter(i=>e[i]===void 0);t.length!==0&&(Zi=!0,D(`localeStrict: ${t.length} of ${Object.keys(J).length} locale keys are not translated and will render in English:
  ${t.join(", ")}
Set localeStrict: false to silence this.`))}var Ji=!1,eo={gridLabel:"accessibility.gridLabel",emptyTitle:"appearance.emptyState.title",emptyDescription:"appearance.emptyState.description",filteredEmptyTitle:"appearance.filteredEmptyState.title",filteredEmptyDescription:"appearance.filteredEmptyState.description",searchPlaceholder:"filtering.searchPlaceholder"};function Hr(e,t){if(!(Ji||!t))for(let i of Object.keys(eo)){if(e[i]===void 0||t[i]===void 0)continue;let o=eo[i];Ji=!0,D(`Both \`${o}\` and \`locale.${i}\` are set. \`${o}\` wins \u2014 it is the more specific option and it predates \`locale\`, so an app-wide translation never silently replaces a string you set for one grid. Remove \`${o}\` to let the locale apply.`);return}}var Gr={sortAsc:"columnMenuSortAsc",sortDesc:"columnMenuSortDesc",clearSort:"columnMenuClearSort",groupBy:"groupBy",ungroup:"ungroupBy",filter:"columnMenuFilter",pinLeft:"columnMenuPinLeft",pinRight:"columnMenuPinRight",unpin:"columnMenuUnpin",autoSizeThis:"columnMenuAutoSizeThis",autoSizeAll:"columnMenuAutoSizeAll",hide:"columnMenuHide",columns:"columnMenuColumns"};function _r(e,t){return e[Gr[t]]}var Vr={contains:"filterOpContains",notContains:"filterOpNotContains",equals:"filterOpEquals",notEquals:"filterOpNotEquals",startsWith:"filterOpStartsWith",endsWith:"filterOpEndsWith",isEmpty:"filterOpIsEmpty",isNotEmpty:"filterOpIsNotEmpty",greaterThan:"filterOpGreaterThan",greaterThanOrEqual:"filterOpGreaterThanOrEqual",lessThan:"filterOpLessThan",lessThanOrEqual:"filterOpLessThanOrEqual",between:"filterOpBetween",before:"filterOpBefore",after:"filterOpAfter"};function nn(e,t){return e[Vr[t]]}J.columnMenuSortAsc,J.columnMenuSortDesc,J.columnMenuClearSort,J.columnMenuFilter,J.columnMenuPinLeft,J.columnMenuPinRight,J.columnMenuUnpin,J.columnMenuAutoSizeThis,J.columnMenuAutoSizeAll,J.columnMenuHide,J.columnMenuColumns;function je(e,t){let i=We(e).indexOf(t);return i===-1?void 0:e[i]}var to=!1;function Wr(e,t,i,o){let{options:n,plugins:r,kernel:l}=e,{definitions:s}=l.store.read("columns"),a=s.find(w=>w.id===t);if(!a)return[];let c=je(n.columns,t),d=[],h=(w,k)=>{d.push({id:w,label:_r(e.locale,w),...k})},p=r.sort;if(p&&a.sortable&&n.sorting?.enabled!==!1){let w=i.getSortModel().find(k=>k.columnId===t)?.direction??null;h("sortAsc",{checked:w==="asc",action:()=>p.addSort(t,"asc")}),h("sortDesc",{checked:w==="desc",action:()=>p.addSort(t,"desc")}),w!==null&&h("clearSort",{action:()=>p.removeSort(t)})}let g=r.group;if(g&&c?.group?.enabled!==!1){let w=g.getModel(),k=w.includes(t);d.push({id:k?"ungroup":"groupBy",label:k?e.locale.ungroupBy(a.header):e.locale.groupBy(a.header),separator:d.length>0,checked:k,action:()=>g.setModel(k?w.filter(E=>E!==t):[...w,t])})}r.filter&&a.filterable&&n.filtering?.enabled!==!1&&h("filter",{separator:d.length>0,action:()=>{o.close(),o.openFilter(t)}});let y=a.pinned;h("pinLeft",{separator:d.length>0,checked:y==="left",action:()=>i.setColumnPinned(t,"left")}),h("pinRight",{checked:y==="right",action:()=>i.setColumnPinned(t,"right")}),y!==null&&h("unpin",{action:()=>i.setColumnPinned(t,null)}),c?.size?.autoSize!==!1&&h("autoSizeThis",{separator:!0,action:()=>i.autoSizeColumns({columns:[t]})}),h("autoSizeAll",{separator:c?.size?.autoSize===!1,action:()=>i.autoSizeColumns()});let v=s.filter(w=>w.visible).length;h("hide",{separator:!0,disabled:v<=1,action:()=>{o.close(),i.setColumnVisible(t,!1)}});let b=n.columnMenu?.showColumnChooser!==!1;b&&h("columns",{separator:!0,columns:qr(e,i)});let f=d,I=n.columnMenu?.items,u=c?.menu?.items;if(c){let w=k=>({column:c,columnId:t,defaultItems:k,api:i});I&&(f=I(w(f))),u&&(f=u(w(f)))}return!b&&!to&&f.some(w=>w.id==="hide")&&(to=!0,D(`[EliteGrid] columnMenu.showColumnChooser is false while the menu still offers "Hide column". A user who hides a column has no way to restore it \u2014 the header that held the menu is gone. Either keep the chooser, or drop the hide item too:
  columnMenu: { items: ({ defaultItems }) => defaultItems.filter((i) => i.id !== 'hide') }`)),f}function qr(e,t){let{definitions:i}=e.kernel.store.read("columns"),o=i.filter(n=>n.visible).length;return i.map(n=>({columnId:n.id,label:n.header,checked:n.visible,disabled:n.visible&&o<=1,toggle:()=>t.setColumnVisible(n.id,!n.visible)}))}var io={top:-9999,left:-9999},ct=4,ce=8,jr=64;function Kr(e,t,i,o="auto"){let n=i.height-e.bottom-ct-ce,r=e.top-ct-ce,l=o==="top"||o==="auto"&&t.height>n&&r>n,s=Math.max(jr,Math.min(t.height,l?r:n)),a=l?e.top-s-ct:e.bottom+ct;return{top:Math.max(ce,Math.min(a,i.height-s-ce)),left:Math.min(e.left,i.width-t.width-ce),maxHeight:s}}function Ur(e,t,i){let o=e.x+t.width+ce>i.width,n=e.y+t.height+ce>i.height,r=o?e.x-t.width:e.x,l=n?e.y-t.height:e.y;return{left:Math.max(ce,Math.min(r,i.width-t.width-ce)),top:Math.max(ce,Math.min(l,i.height-t.height-ce))}}function oo(e){let t=e.options.contextMenu;return{enabled:t?.enabled!==!1,openColumnMenuOnHeader:t?.openColumnMenuOnHeader!==!1}}function Xr(e,t,i){if(t===null||i===null)return{kind:"blank"};let o=e.kernel.store.read("paginated").rows[t];if(o===void 0)return{kind:"blank"};let n=je(e.options.columns,i);if(Y(o))return{kind:"groupRow",group:o,columnId:i,column:n};let r=ae(e.options.rowId)(o);return{kind:"cell",row:o,rowId:r??String(t),columnId:i,column:n,value:e.plugins.cellValue.getRawValue(o,i)}}function Yr(e,t){if(t.kind!=="cell")return!1;let i=e.plugins.edit?.getEditingCell();return i?i.rowId===t.rowId&&i.columnId===t.columnId:!1}function Qr(e,t){if(t.kind!=="cell")return"focused";let i=e.plugins.selection;if(!i)return"focused";let o=i.getSelectedIds();return o.length===0?"focused":o.includes(t.rowId)?"selected":"focused"}var no=!1;function Zr(e,t,i){let{options:o,plugins:n,locale:r}=e,l=[],s=Qr(e,t);if(l.push({id:"copy",label:r.contextMenuCopy,action:()=>{i.copyToClipboard({scope:s})}}),s==="selected"&&l.push({id:"copyWithHeaders",label:r.contextMenuCopyWithHeaders,action:()=>{i.copyToClipboard({scope:s,includeHeaders:!0})}}),n.export&&(l.push({id:"export",label:r.contextMenuExport,separator:!0,action:()=>i.exportCSV()}),tt(n,o)!=="none"&&(n.selection?.getSelectedIds().length??0)>0&&l.push({id:"exportSelection",label:r.contextMenuExportSelection,action:()=>i.exportCSV({scope:"selected"})})),n.group&&i.getGroupModel().length>0&&(l.push({id:"expandAll",label:r.contextMenuExpandAll,separator:!0,action:()=>i.expandAllGroups()}),l.push({id:"collapseAll",label:r.contextMenuCollapseAll,action:()=>i.collapseAllGroups()})),t.kind==="cell"&&e.rowDrag.enabled&&e.rowDrag.blockerFor(t.row)==="ok"&&i.getSortModel().length===0){let g=e.kernel.store.read("raw").rows,y=ae(e.options.rowId),v=g.findIndex(f=>!Y(f)&&y(f)===t.rowId),b=g.length-1;l.push({id:"moveToTop",label:r.contextMenuMoveToTop,separator:!0,disabled:v===0,action:()=>i.moveRow(t.rowId,0)}),l.push({id:"moveToBottom",label:r.contextMenuMoveToBottom,disabled:v===b,action:()=>i.moveRow(t.rowId,b)})}l.push({id:"autoSizeAll",label:r.columnMenuAutoSizeAll,separator:!0,action:()=>i.autoSizeColumns()});let a=l,c=(g,y)=>{try{return g({target:t,defaultItems:a,api:i})}catch(v){return D(`[EliteGrid] ${y} threw while building the context menu, so the browser's own menu will appear instead: ${v instanceof Error?v.stack||v.message:String(v)}`),[]}},d=o.contextMenu?.items;d&&(a=c(d,"contextMenu.items"));let h=t.kind==="blank"?void 0:t.column,p=h?.menu?.contextItems;return p&&(a=c(p,`column.menu.contextItems for '${String(h?.field??"")}'`)),a.length===0&&!no&&!d&&!p&&(no=!0,D("[EliteGrid] The context menu resolved to zero items with no items callback configured. The browser's own menu will appear instead. This is a bug \u2014 'copy' and 'autoSizeAll' are ungated.")),a}function gi(e){let t=e.appearance?.theme??"light",i=e.appearance?.density??"normal";return`yg-grid yg-theme-${t} yg-density-${i}`}function Jr(){let e=null;return{register(t){e=t},unregister(){e=null},resolve(){return e?e():null},warned:new Set}}var rn=2,el=90;function tl(e,t,i){let o=i?.includeHeader??!0,n=i?.sample??"all",r=i?.columns?new Set(i.columns):null,l=n==="rendered"?e.renderedRows:e.allRows,s=new Map;for(let a of e.columns){if(!a.visible||!a.autoSize||r&&!r.has(a.id))continue;let c;a.hasRenderer?c=ol(e,t,a):c=il(e,t,a,l);let d=c==null?null:c+t.chrome.cell;if(o){let h=t.measure(a.header,"header")+rn+t.chrome.header;a.hasFloatingFilter&&(h=Math.max(h,el+(t.chrome.floatingFilter??t.chrome.header))),d=d==null?h:Math.max(d,h)}d!=null&&s.set(a.id,bt(Math.ceil(d),a))}return s}function il(e,t,i,o){if(o.length===0)return null;let n=new Set;for(let l of o)n.add(e.getDisplayValue(l,i.id));let r=0;for(let l of n){if(l==="")continue;let s=t.measure(l,"cell");s>r&&(r=s)}return r===0?null:r+rn}function ol(e,t,i){return e.warned.has(i.id)||(e.warned.add(i.id),D(`[EliteGrid] Column "${i.id}" has a \`display.cellRenderer\`, so auto-size measured its rendered cells instead of its values. The fitted width therefore covers only the rows currently rendered, not the whole column. Set \`size.width\` if you need an exact width.`)),t.measureRenderedColumn?.(i.id)??null}function bt(e,t){return Math.min(t.maxWidth??1/0,Math.max(t.minWidth??0,e))}function nl(e,t,i){let o=e.filter(g=>g.visible),n=new Map;if(o.length===0||i<=0)return n;let r=new Map,l=0;for(let g of o){let y=Math.max(1,t.get(g.id)??g.minWidth??1);r.set(g.id,y),l+=y}let s=new Map,a=[...o],c=i,d=l;for(let g=0;g<o.length&&a.length>0;g++){let y=[],v=!1;for(let b of a){let f=r.get(b.id)/d*c,I=bt(f,b);I!==f?(s.set(b.id,I),v=!0):y.push(b)}if(!v)break;c=i,d=0;for(let b of y)d+=r.get(b.id);for(let b of s.values())c-=b;if(a=y,c<=0||d<=0)break}for(let g of a){let y=d>0?r.get(g.id)/d*c:c/a.length;s.set(g.id,bt(y,g))}let h=0;for(let[g,y]of s){let v=Math.floor(y);n.set(g,v),h+=v}let p=Math.floor(i)-h;if(p>0&&a.length>0){let g=a.reduce((v,b)=>(n.get(v.id)??0)>=(n.get(b.id)??0)?v:b),y=n.get(g.id)+p;n.set(g.id,bt(y,g))}return n}function ln(e){if(!e)return null;let t=e.split("-").map(Number);if(t.length!==3||t.some(r=>isNaN(r)))return null;let[i,o,n]=t;return new Date(i,o-1,n)}function Yt(e){if(!e)return"";let t;if(e instanceof Date?t=e:typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)?t=ln(e):t=new Date(e),!t||isNaN(t.getTime()))return"";let i=t.getFullYear(),o=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${i}-${o}-${n}`}var rl=34;function fi(e,t){return{enabled:!!t.filter&&e.filtering?.enabled!==!1&&(e.filtering?.floatingFilters===!0||e.columns.some(i=>i.filter?.floating===!0)),height:e.appearance?.floatingFilterHeight??rl,showButton:e.filtering?.floatingFilterButton!==!1}}var ro=!1;function ll(e){ro||!(e.filtering?.floatingFilters===!0||e.columns.some(t=>t.filter?.floating===!0))||e.locale?.floatingFilterPlaceholder!==void 0&&e.columns.some(t=>t.filter?.floatingPlaceholder!==void 0)&&(ro=!0,D("[EliteGrid] Both `column.filter.floatingPlaceholder` and `locale.floatingFilterPlaceholder` are set. The column option wins \u2014 it is the more specific intent, so an app-wide translation never silently replaces a placeholder you set for one column."))}function sl(e,t){return e?.filter?.defaultOperator||(t==="text"?"contains":"equals")}var al=new Set(["between","isEmpty","isNotEmpty"]);function dl(e,t,i,o,n,r,l){if(!o.enabled)return null;let s=e?.filter?.type??"text",a=sl(e,s),c=r.floatingFilterLabel(i),d=r.floatingFilterButton(i),h={columnId:t,type:s,control:"none",inputType:"text",placeholder:e?.filter?.floatingPlaceholder??r.floatingFilterPlaceholder,label:c,buttonLabel:d,showButton:!1,value:"",readOnly:!1,summary:null,operator:a},p=e?.filter?.floating??!0;if(!l||!p)return h;if(e?.filter?.customFilter&&!e.filter.floatingFilter)return D(`[EliteGrid] Column "${t}" has \`filter.customFilter\`, so its floating filter is left empty \u2014 a built-in control cannot drive a custom predicate. Supply \`filter.floatingFilter\` to give it one, or \`filter.floating: false\` to hide it.`),h;let g=n.columns[t];return s==="set"?{...h,control:"input",inputType:"text",showButton:o.showButton,readOnly:!0,summary:g?so(g,r):null}:g&&(al.has(g.operator)||g.customFilter||g.operator!==a)&&g?{...h,control:s==="boolean"?"select":"input",inputType:lo(s),showButton:o.showButton,readOnly:!0,summary:so(g,r)}:{...h,control:s==="boolean"?"select":"input",inputType:lo(s),showButton:o.showButton,value:g?sn(g):""}}function lo(e){return e==="number"?"number":e==="date"?"date":"text"}function sn(e){if(e.type==="date")return Yt(e.value);if(e.type==="boolean")return String(e.value);let t=e.value;return t==null?"":String(t)}function so(e,t){if(e.type==="set"){let o=e.values??[];return e.operator==="notIn"&&o.length===1?t.setFilterAllExcept(o[0]):t.setFilterSummary(o.length)}let i=nn(t,e.operator);if(e.operator==="isEmpty"||e.operator==="isNotEmpty")return i;if(e.operator==="between"){let o=e,n=o.type==="date"?Yt(o.value):String(o.value??""),r=o.type==="date"?Yt(o.valueTo):String(o.valueTo??"");return t.floatingFilterRange(n,r)}return`${i}: ${sn(e)}`}function ul(e,t,i){if(i.trim()==="")return null;if(e==="number"){let o=Number(i);return Number.isNaN(o)?null:{type:"number",operator:t,value:o}}if(e==="date"){let o=ln(i);return o?{type:"date",operator:t,value:o}:null}return e==="boolean"?{type:"boolean",operator:"equals",value:i==="true"}:{type:"text",operator:t,value:i}}function ao(e,t,i,o){let n={...t.columns};o===null?delete n[i]:n[i]=o,e.filter?.setFilterModel({columns:n})}function an(e){D(`[EliteGrid] api.${e}() did nothing: the grid has not rendered yet, so there is no font to measure against. Call it after the first paint (e.g. from a layout effect or a requestAnimationFrame in onReady) rather than during it.`)}function dn(e){let t=We(e.options.columns),i=new Map(e.options.columns.map((r,l)=>[t[l],r])),{definitions:o}=e.kernel.store.read("columns"),n=fi(e.options,e.plugins);return o.map(r=>{let l=i.get(r.id);return{id:r.id,header:r.header,minWidth:r.minWidth,maxWidth:r.maxWidth,visible:r.visible!==!1,autoSize:l?.size?.autoSize??!0,hasRenderer:l?.display?.cellRenderer!=null,hasFloatingFilter:n.enabled&&l?.filter?.enabled!==!1&&(l?.filter?.floating??!0)}})}function cl(e){return{columns:dn(e),allRows:e.kernel.store.read("sorted").rows,renderedRows:e.kernel.store.read("viewport").visibleRows,getDisplayValue:(t,i)=>e.plugins.cellValue.getDisplayValue(t,i),warned:e.autoSize.warned}}function un(e,t){let i=e.autoSize.resolve();if(!i)return an("autoSizeColumns");let o=tl(cl(e),i,t);o.size!==0&&e.plugins.columnModel.setWidths([...o].map(([n,r])=>({columnId:n,width:r})),e.kernel.store.read("viewport").containerWidth)}function hl(e){if(!e.autoSize.resolve())return an("sizeColumnsToFit");let t=e.kernel.store.read("viewport").containerWidth;if(!t||t<=0)return;let{widths:i}=e.kernel.store.read("columns"),o=nl(dn(e),i,t);o.size!==0&&e.plugins.columnModel.setWidths([...o].map(([n,r])=>({columnId:n,width:r})),t)}function pl(e){let t=null,i=!1,o=()=>{if(i||t===null)return;let n=e();n&&(i=!0,n(t))};return{arm(n){t=n,o()},flush:o}}var gl=500,uo=10;function fl(e,t,i){if(!e||t<=0||e.indexOf(`
`)===-1&&i(e,"cell")<=t)return 1;let o=0;for(let n of e.split(`
`))o+=ml(n,t,i);return Math.max(1,o)}function ml(e,t,i){let o=e.split(/\s+/).filter(Boolean);if(o.length===0)return 1;let n=1,r="";for(let l of o){let s=r?`${r} ${l}`:l;if(i(s,"cell")<=t){r=s;continue}r!==""&&(n++,r="");let a=i(l,"cell");if(a<=t){r=l;continue}n+=Math.ceil(a/t)-1,r=""}return n}function wl(e,t){let i=null,o=new Map,n=new Map,r=0,l=0,s=0,a=!1,c=null,d=()=>{r++,c=null},h=()=>s>0?l/s:e.baseHeight,p=(f,I)=>{let u=o.get(f);u!==I&&(u!==void 0&&(l-=u,s--),o.set(f,I),l+=I,s++,r++)},g=f=>{let I=Math.max(e.baseHeight,f);return e.maxHeight!=null&&e.maxHeight>0?I=Math.min(I,e.maxHeight):!a&&I>e.baseHeight*uo&&(a=!0,D(`[EliteGrid] a row auto-sized to ${Math.round(I)}px, more than ${uo}\xD7 appearance.rowHeight (${e.baseHeight}px). That is usually one very long value in a display.wrap column. Set appearance.maxRowHeight to cap it \u2014 auto-height is deliberately uncapped by default, because silently clipping content is worse than one tall row.`)),I},y=(f,I)=>{if(!e.getRowHeight)return;let u=Y(f)?{kind:"group",group:f,index:I}:{kind:"row",row:f,index:I},w=e.getRowHeight(u);return typeof w=="number"&&w>0?g(w):void 0},v=(f,I,u,w)=>{let k=y(f,I);if(k!==void 0)return k;if(Y(f)||!u||w.length===0)return e.baseHeight;let E=e.baseHeight;for(let M of w){if(M.hasRenderer)continue;let $=e.getDisplayValue(f,M.id),A=M.width-u.horizontalChrome,O=fl($,A,u.measure)*u.lineHeight+u.verticalChrome;O>E&&(E=O)}return g(E)},b=f=>t?gl:f;return{register(f){i=f,o.clear(),l=0,s=0,d()},unregister(){i=null},source:{get uniform(){return!t&&!e.getRowHeight&&n.size===0&&!e.detail?.anyExpanded},get version(){return r+(e.detail?.version??0)},ensure(f,I,u){if(this.uniform)return;let w=f.length<=b(f.length),k=w?0:Math.max(0,I),E=w?f.length-1:Math.min(f.length-1,u);if(c&&c.rows===f&&k>=c.from&&E<=c.to)return;let M=i?i():null,$=e.wrapColumns();for(let A=k;A<=E;A++){let O=f[A],H=e.rowIdOf(O);H!==void 0&&(n.has(H)||o.has(H)||p(H,v(O,A,M,$)))}c={rows:f,from:k,to:E}},heightOf(f){if(this.uniform)return e.baseHeight;let I=e.rowIdOf(f);if(I!==void 0){let u=e.detail?.panelHeightFor(I)??0,w=n.get(I);if(w!==void 0)return w+u;let k=o.get(I);return k!==void 0?k+u:h()+u}return h()}},heightForId(f){let I=n.get(f)??o.get(f);if(I===void 0&&e.rowExists?.(f)===!1){D(`[EliteGrid] api.getRowHeight('${f}') \u2014 no row with that id. Returning undefined. Ids come from the configured \`rowId\`, the same ones setRowHeight(), flashCells() and \`data-rowid\` use.`);return}return(I??h())+(e.detail?.panelHeightFor(f)??0)},setOverride(f,I){if(I===null){if(!n.delete(f))return}else{let w=Math.max(1,I);if(n.get(f)===w)return;n.set(f,w)}let u=o.get(f);u!==void 0&&(o.delete(f),l-=u,s--),d()},invalidateAll(){if(o.size===0){d();return}o.clear(),l=0,s=0,d()},invalidateRows(f){let I=!1;for(let u of f){let w=o.get(u);w!==void 0&&(o.delete(u),l-=w,s--,I=!0)}I&&d()},verifyRendered(f){let I=i?i():null;if(!I?.measureRenderedRow)return!1;let u=!1;for(let w of f){if(n.has(w))continue;let k=I.measureRenderedRow(w);if(k===null||!Number.isFinite(k))continue;let E=g(k);Math.abs((o.get(w)??0)-E)<1||(p(w,E),u=!0)}return u&&(c=null),u}}}var vl=200,yl=1e3,co=!1;function bl(e){let t=new Set,i=new Map,o=null,n=0,r=!1,l=()=>{n++};return{get enabled(){return e.enabled},config:e,get version(){return n},register(s){o=s,l()},unregister(){o=null},isExpanded(s){return t.has(s)},expandedIds(){return Array.from(t)},get anyExpanded(){return t.size>0},setExpanded(s,a){return!e.enabled||a===t.has(s)?!1:(a?(e.single&&t.clear(),t.add(s)):t.delete(s),l(),!0)},toggle(s){return this.setExpanded(s,!t.has(s))},expandAll(s,a){if(!e.enabled)return!1;let c=[];for(let h of s){let p=a(h);p!==void 0&&(e.isExpandable&&!e.isExpandable(h)||c.push(p))}if(e.single){D("[EliteGrid] expandAllRows() does nothing useful with rowDetail.single: true \u2014 only one row can be open at a time. The last expandable row was opened.");let h=c[c.length-1];return h===void 0?!1:this.setExpanded(h,!0)}!r&&c.length>yl&&(r=!0,D(`[EliteGrid] expandAllRows() opened ${c.length} detail panels. Every one of them becomes a measured row height, so the grid will be slow to settle and will use a lot of memory. This is usually a mistake on a large grid \u2014 consider rowDetail.single, or expanding only the rows you need.`));let d=!1;for(let h of c)t.has(h)||(t.add(h),d=!0);return d&&l(),d},collapseAll(){return t.size===0?!1:(t.clear(),l(),!0)},panelHeightFor(s){return t.has(s)?i.get(s)??e.estimatedHeight:0},verifyRendered(s){if(!o||t.size===0)return!1;let a=!1;for(let c of s){if(!t.has(c))continue;let d=o(c);d===null||!Number.isFinite(d)||d<=0||Math.abs((i.get(c)??0)-d)<1||(i.set(c,d),a=!0)}return a&&l(),a},pruneTo(s){let a=!1;for(let c of Array.from(t))s.has(c)||(t.delete(c),a=!0);for(let c of Array.from(i.keys()))s.has(c)||i.delete(c);return a&&l(),a},restore(s){if(!e.enabled)return!1;let a=e.single?s.slice(-1):s;if(a.length===t.size&&a.every(c=>t.has(c)))return!1;t.clear();for(let c of a)t.add(c);return l(),!0}}}function xl(e,t){return t&&e?.toggle==="none"&&!co&&(co=!0,D("[EliteGrid] rowDetail.toggle: 'none' removes the expand chevron, which is the only built-in way to open a row \u2014 with a pointer or with the keyboard. Expansion is now reachable ONLY through api.expandRow() / api.toggleRowExpanded(), so render your own control and wire it to one of those. If you did not mean to opt out of the built-in chevron, drop the `toggle` option.")),{enabled:t,isExpandable:e?.isExpandable,estimatedHeight:typeof e?.estimatedHeight=="number"&&e.estimatedHeight>0?e.estimatedHeight:vl,single:e?.single===!0,toggle:e?.toggle??"first-column"}}function Cl(e){return e==="Enter"||e===" "||e==="Spacebar"}function Il(e){let{shift:t,rowIndex:i,columnIndex:o,rowCount:n,columnCount:r,ownPanelTabbable:l,prevPanelTabbable:s}=e,a=i===0&&o===0,c=i===n-1&&o===r-1;return!!((t?a:c)||!t&&o===r-1&&l||t&&o===0&&s)}function Sl(e){return e.key==="Escape"?"toChevron":e.key!=="Tab"||!e.hasFocusedCell?"release":e.shift?e.atFirstStop?"exitBackward":"release":e.atLastStop?"exitForward":"release"}var Qt=".yg-row-detail",kl=".yg-row-detail-toggle",Zt=48,kt=56,El={slots:[],width:0};function mi(e){return tt(e.plugins,e.options)!=="none"&&(e.options.selection?.showCheckboxes??!0)}function cn(e){return e.options.rowNumbers!=null&&e.options.rowNumbers!==!1}function hn(e){let t=e.options.rowNumbers;return t==null||t===!1?0:t===!0?kt:t.width??kt}function pn(e){let t=cn(e),i=mi(e);if(!t&&!i)return El;let o=[],n=0;if(t){let r=hn(e);o.push({kind:"row-number",width:r,offset:n}),n+=r}return i&&(o.push({kind:"checkbox",width:Zt,offset:n}),n+=Zt),{slots:o,width:n}}function Ot(e){return mi(e)?1:0}function Ml(e){return(cn(e)?hn(e):0)+(mi(e)?Zt:0)}var ho=new WeakMap;function gn(e,t){let i=e.rowNumbers;return i==null||i===!1?null:i===!0?{count:"result",start:1,width:t,header:void 0}:{count:i.count==="page"||i.count==="source"?i.count:"result",start:i.start??1,width:i.width??t,header:i.header,format:i.format}}function Dl(e,t){let i=gn(e.options,t);if(!i)return null;let o=e.kernel.store,n=i.count==="result"?o.read("paginated").startRow:1,r=o.read("grouped"),l=r.groupCount>0,s=i.count==="result",a=null,c=p=>{if(a===null){let y=s?r.rows:o.read("paginated").rows,v=new Array(y.length),b=0;for(let f=0;f<y.length;f++)v[f]=b,Y(y[f])||b++;a=v}let g=s?n-1+p:p;return a[g]??g},d=null,h=p=>{if(d===null){let y=o.read("raw").rows,v=ho.get(y);if(v===void 0||v.rowId!==e.options.rowId){let b=new Map,f=ae(e.options.rowId);for(let I=0;I<y.length;I++){let u=f(y[I]);u!==void 0&&!b.has(u)&&b.set(u,I)}v={rowId:e.options.rowId,map:b},ho.set(y,v)}d=v.map}let g=d.get(p);return g===void 0?null:g};return{config:i,textFor(p,g,y){if(Y(g))return null;let v;if(i.count==="source"){let b=h(y);if(b===null)return null;v=i.start+b}else{let b=l?c(p):p+(s?n-1:0);v=i.start+b}return i.format?i.format({row:g,rowId:y,number:v,rowIndex:p}):String(v)}}}function Rl(e){let t=typeof e=="object"&&e!==null?e:void 0;return t?.handle==="row"&&D("[EliteGrid] rowDrag: `handle: 'row'` is not implemented, so no drag handle was rendered and the grid cannot be reordered by pointer. Use the default `handle: 'first-column'`, or `handle: { column: '<id>' }` to put the grip in one specific column."),{enabled:e===!0||t!==void 0,handle:t?.handle??"first-column",isDraggable:t?.isDraggable,canDrop:t?.canDrop,whenSorted:t?.whenSorted==="clear-sort"?"clear-sort":"disable"}}function Gt(e,t,i){return e.enabled?t.groupingActive?"grouped":t.streaming?"streaming":t.sortActive&&e.whenSorted==="disable"?"sorted":i!==void 0&&e.isDraggable?.(i)===!1?"row":"ok":"off"}function po(e){let{rawIndexOf:t,draggedId:i,targetId:o,position:n}=e,r=t(i),l=t(o);if(r===void 0||l===void 0)return null;let s=n==="above"?l:l+1,a=s>r?s-1:s;return a===r?null:a}function Tl(e,t,i){let o=0,n=null,r=null,l=!1,s=!1,a=()=>{o++},c=()=>{let b=new Map;return t.rawRows().forEach((f,I)=>{let u=t.idOf(f);u!==""&&!b.has(u)&&b.set(u,I)}),f=>b.get(f)},d=b=>{if(b!=="")return t.rawRows().find(f=>t.idOf(f)===b)},h=b=>t.displayIds().indexOf(b)+1,p=(b,f,I,u=!1)=>{let w=b[0];if(w===void 0)return!1;let k=d(w);if(k===void 0)return!1;let E=c()(w);if(E===void 0)return!1;let M={row:k,rowId:w,fromIndex:E,toIndex:f};return!u&&e.canDrop?.(M)===!1||I!=="api"&&t.state().sortActive||!t.commit(b,f)?!1:(t.onMoved({...M,source:I}),!0)},g=b=>{let f=d(b);if(f===void 0)return b===""&&y(),null;let I=Gt(e,t.state(),f);return I!=="ok"?(I==="sorted"&&v(),null):(t.state().sortActive&&e.whenSorted==="clear-sort"&&t.freezeSortedOrder(),f)},y=()=>{s||(s=!0,D("[EliteGrid] rowDrag: a row was dragged but it has no resolvable id, so the grid cannot say which row moved. Set `rowId` to a field your rows actually carry, or to a function returning a stable id."))},v=()=>{l||(l=!0,D("[EliteGrid] rowDrag: a row was dragged while a sort is active, so the drop was refused \u2014 reordering the data cannot change an order the sort recomputes. Set `rowDrag: { whenSorted: 'clear-sort' }` to freeze the visible order and drop the sort on the first drag instead."))};return{get enabled(){return e.enabled},config:e,get version(){return o},get draggingId(){return n},get grabbedId(){return r===null?null:r.rowId},get blocker(){return Gt(e,t.state())},blockerFor(b){return Gt(e,t.state(),b)},pointerStart(b){return g(b)===null?!1:(n=b,a(),!0)},pointerDrop(b,f){let I=n;if(n=null,a(),I===null||b===I)return!1;let u=po({rawIndexOf:c(),draggedId:I,targetId:b,position:f});return u===null?!1:p([I],u,"drag")},pointerCancel(){n!==null&&(n=null,a())},keyboardGrab(b){if(g(b)===null)return!1;let f=c()(b);return f===void 0?!1:(r={rowId:b,originalIndex:f},a(),t.announce(i.grabbed(h(b),t.displayIds().length)),!0)},keyboardMove(b){if(r===null)return!1;let f=t.displayIds(),I=f.indexOf(r.rowId);if(I===-1)return!1;let u=f[I+b];if(u===void 0)return!1;let w=po({rawIndexOf:c(),draggedId:r.rowId,targetId:u,position:b===-1?"above":"below"});return w===null||!p([r.rowId],w,"keyboard")?!1:(a(),t.announce(i.movedTo(h(r.rowId),f.length)),!0)},keyboardDrop(){if(r===null)return;let{rowId:b}=r;r=null,a(),t.announce(i.dropped(h(b),t.displayIds().length))},keyboardCancel(){if(r===null)return;let{rowId:b,originalIndex:f}=r;r=null;let I=c()(b);I!==void 0&&I!==f&&p([b],f,"keyboard",!0),a(),t.announce(i.cancelled(h(b),t.displayIds().length))},move(b,f){return p(b,f,"api")},reset(){n=null,r=null,a()}}}var Et="yg-pinned-rows",Pl=6,go=new Set;function Al(e,t){go.has(e)||(go.add(e),D(`[EliteGrid] pinnedRows.${e} contains ${t} row(s) whose rowId is already used by an earlier row in the same band. Each duplicate now renders under an index-based key so no row is dropped, but the keyed diff can no longer follow those rows across a reorder. Give every pinned row a unique id.`))}function Ol(e){return e+1}function Fl(e){let{pinnedTopRows:t,pinnedBottomRows:i}=e.kernel.store.read("viewport"),{startRow:o,totalRows:n}=e.kernel.store.read("paginated"),r=Ol(e.plugins.columnModel.getGroupDepth()),l=ae(e.options.rowId),s=(d,h,p)=>{let g=new Set,y=0,v=d.map((b,f)=>{let I=Y(b),u=I?`__pinned_${h}_group_${b.id}`:`__pinned_${h}_${l(b)??f}`,w=u;if(g.has(w)){y++;let k=f;for(;g.has(`${u}__${k}`);)k++;w=`${u}__${k}`}return g.add(w),{row:b,key:w,ariaRowIndex:p+f,isGroup:I}});return y>0&&Al(h,y),v},a=s(t,"top",r+1),c=s(i,"bottom",r+a.length+n+1);return{top:a,bottom:c,topCount:a.length,bodyOffset:r+a.length+o-1,headerRows:r,ariaRowCount:r+n+a.length+c.length}}function _t(e,t){return t+e+1}function $l(e,t){return e-1-t}function wi(e,t){let i=e.appearance?.headerHeight??44,o=fi(e,t);return kr(e,t)+i+(o.enabled?o.height:0)}function zl(e){let{pinnedTopRows:t,pinnedBottomRows:i,rowHeight:o}=e.kernel.store.read("viewport");return{top:wi(e.options,e.plugins)+t.length*o,bottom:i.length*o}}var Bl=500,Nl=220;function fn(e,t){return{enabled:t?.filter?.type==="set",showSearch:t?.filter?.showSearch!==!1,showCounts:t?.filter?.showCounts!==!1,listLimit:e.filtering?.setFilterListLimit??Bl,scope:e.filtering?.setFilterScope??"unfilteredByThisColumn"}}function nt(e,t){if(!e)return!0;let i=e.values.includes(t);return e.operator==="notIn"?!i:i}function mn(e){return e&&e.type==="set"?e:null}function Ll(e){let{rows:t,keyOf:i,active:o,providedValues:n,comparator:r}=e,l=new Map;for(let s of t){let a=i(s);l.set(a,(l.get(a)??0)+1)}return n?n.map(s=>({value:s,count:l.get(s)??0,checked:nt(o,s)})):[...l.keys()].sort(r??Wl).map(s=>({value:s,count:l.get(s)??0,checked:nt(o,s)}))}function Hl(e,t){return e.map(i=>({...i,checked:nt(t,i.value)}))}function Gl(e,t,i){let{plugins:o,kernel:n,options:r}=e;if(!o.filter)return[];let l=vn(r.columns,t),s=fn(r,l).scope==="all"?n.store.read("raw").rows:Vl(e,o.filter.getRowsExcludingColumn(t)),a=o.filter.getFilterModel();return Ll({rows:s,keyOf:o.filter.makeSetKeyGetter(t),active:mn(a.columns?.[t]),providedValues:i,comparator:l?.filter?.valueComparator})}var fo=new WeakMap,mo=new WeakMap;function _l(e){let t=fo.get(e);return t||(t=[...e],fo.set(e,t)),t}async function wn(e,t){if(!e.plugins.filter)return[];let i=vn(e.options.columns,t)?.filter?.values;if(i===void 0&&e.plugins.infiniteScroll?.hasMoreRows()){let n=mo.get(e);n||(n=new Set,mo.set(e,n)),n.has(t)||(n.add(t),D(`[EliteGrid] The set filter on column "${t}" lists only the values in the rows loaded so far \u2014 InfiniteScrollModule has more rows to fetch, and a value that first appears in one of them is not in the list. Give the column a \`filter.values\` function that returns the server's distinct values for it.`))}let o;if(typeof i=="function")try{o=await i()}catch(n){return D(`[EliteGrid] The \`filter.values\` function on column "${t}" rejected, so its set filter list is empty. ${String(n)}`),[]}else i&&(o=_l(i));return Gl(e,t,o)}function Vl(e,t){return e.plugins.search?e.plugins.search.applyTo(t):t}function vn(e,t){let i=We(e).indexOf(t);return i===-1?void 0:e[i]}function Wl(e,t){return e===t?0:e===""?-1:t===""?1:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function yn(e,t,i,o){let n=new Set(t),r=new Set(o.filter(s=>n.has(s)?i:nt(e,s)));if(r.size===o.length)return null;if(r.size===0)return{type:"set",operator:"in",values:[]};let l=o.filter(s=>!r.has(s));return l.length<r.size?{type:"set",operator:"notIn",values:l}:{type:"set",operator:"in",values:o.filter(s=>r.has(s))}}function ql(e,t,i){return yn(e,[t],!nt(e,t),i)}function jl(e,t){let i=t.trim().toLowerCase();return i===""?e:e.filter(o=>o.value.toLowerCase().includes(i))}function Kl(e){if(e.length===0)return"none";let t=0;for(let i of e)i.checked&&t++;return t===0?"none":t===e.length?"all":"some"}function Ul(e,t,i){return t<=i?null:`[EliteGrid] The set filter on "${e}" has ${t} distinct values, past the ${i} painted at once. The search box reaches all of them, but a list this long is usually a sign the column wants \`filter.type: 'text'\`, or \`filter.values\` to supply a shorter domain. Raise \`filtering.setFilterListLimit\` to paint more.`}var G=(e=>(e.DATA_SET="data:set",e.DATA_CHANGED="data:changed",e.DATA_LOADING="data:loading",e.DATA_LOAD_ERROR="data:loadError",e.DATA_REFRESH_REQUESTED="data:refreshRequested",e.ROW_ADDED="data:rowAdded",e.ROW_UPDATED="data:rowUpdated",e.ROW_DELETED="data:rowDeleted",e.ROW_ORDER_CHANGED="data:rowOrderChanged",e.TRANSACTION_APPLIED="data:transactionApplied",e.ROWS_APPENDED="data:rowsAppended",e.LOAD_MORE_ERROR="data:loadMoreError",e.SORT_REQUESTED="sort:requested",e.SORT_COMPLETED="sort:completed",e.FILTER_REQUESTED="filter:requested",e.FILTER_COMPLETED="filter:completed",e.SEARCH_REQUESTED="search:requested",e.SEARCH_COMPLETED="search:completed",e.GROUP_MODEL_REQUESTED="group:modelRequested",e.GROUP_EXPAND_REQUESTED="group:expandRequested",e.GROUP_COMPLETED="group:completed",e.GROUP_MODEL_CHANGED="group:modelChanged",e.GROUP_EXPANDED_CHANGED="group:expandedChanged",e.PAGE_CHANGED="pagination:pageChanged",e.PAGE_SIZE_CHANGED="pagination:pageSizeChanged",e.PAGINATED_DATA_CHANGED="pagination:dataChanged",e.ROW_CLICK_SELECTION="selection:rowClick",e.CHECKBOX_ROW_CHANGED="selection:checkboxRow",e.SELECT_ALL_TOGGLED="selection:selectAllToggled",e.SELECTION_CHANGED="selection:changed",e.SELECT_ALL_CHANGED="selection:selectAllChanged",e.EDIT_START_REQUESTED="edit:startRequested",e.EDIT_VALUE_CHANGED="edit:valueChanged",e.EDIT_COMMIT_REQUESTED="edit:commitRequested",e.EDIT_CANCEL_REQUESTED="edit:cancelRequested",e.EDIT_STARTED="edit:started",e.EDIT_COMMITTED="edit:committed",e.EDIT_CANCELLED="edit:cancelled",e.EDIT_VALIDATION_FAILED="edit:validationFailed",e.COLUMN_VISIBILITY_CHANGED="column:visibilityChanged",e.COLUMN_RESIZED="column:resized",e.COLUMN_REORDERED="column:reordered",e.COLUMN_PINNED_CHANGED="column:pinnedChanged",e.COLUMN_GROUP_COLLAPSED="column:groupCollapsed",e.ROW_EXPAND_REQUESTED="rowDetail:expandRequested",e.ROW_EXPANDED_CHANGED="rowDetail:expandedChanged",e.CONTAINER_RESIZED="viewport:containerResized",e.VIEWPORT_CHANGED="viewport:changed",e.SCROLL_CHANGED="viewport:scrollChanged",e.SCROLL_REQUESTED="viewport:scrollRequested",e.FOCUS_SET_REQUESTED="focus:setRequested",e.FOCUS_MOVE_REQUESTED="focus:moveRequested",e.FOCUS_CHANGED="focus:changed",e.FOCUS_CLEARED="focus:cleared",e.EXPORT_REQUESTED="export:requested",e.EXPORT_STARTED="export:started",e.EXPORT_COMPLETED="export:completed",e.CLIPBOARD_COPIED="clipboard:copied",e.ANNOUNCE="a11y:announce",e.GRID_READY="lifecycle:ready",e.GRID_DESTROYED="lifecycle:destroyed",e))(G||{}),Jt=1,Xl={sort:"SortModule",filters:"FilterModule",search:"SearchModule",grouping:"GroupModule",pagination:"PaginationModule",selection:"SelectionModule"},wo=new WeakMap;function vi(e,t,i){let o=wo.get(e);o||(o=new Set,wo.set(e,o)),!o.has(t)&&(o.add(t),D(i))}function bn(e){let{plugins:t}=e,i={schema:Jt};i.columns=t.columnModel.getColumnState();let o=t.columnModel.getColumnGroupState();o.length>0&&(i.columnGroups=o),t.sort&&(i.sort=Zl(e,t.sort.getSortModel())),t.filter&&(i.filters=Jl(e,t.filter.getFilterModel())),t.search&&(i.search=t.search.getSearch()),t.group&&(i.grouping={model:t.group.getModel(),expanded:t.group.getExpandedPaths()}),t.pagination&&(i.pagination={page:t.pagination.getCurrentPage(),pageSize:t.pagination.getPageSize()}),t.selection&&(i.selection={ids:[...t.selection.getSelectedIds()]}),e.rowDetail.enabled&&(i.rowDetail={expanded:e.rowDetail.expandedIds()});let n=t.viewport.getViewportState(),r=n.scrollTop??0,l=Yl(e,r);return i.scroll={top:r,left:n.scrollLeft??0,...l?{anchor:l}:{}},i}function xn(e,t){if(Y(e))return{rowId:e.id,group:!0};let i=t(e);return i===void 0?null:{rowId:i}}function Yl(e,t){let i=e.kernel.store.read("paginated").rows;if(i.length===0)return;let o=e.plugins.viewport.getRowAtScrollPosition(t),n=i[o];if(n===void 0)return;let r=xn(n,ae(e.options.rowId));if(r)return{...r,offset:t-e.plugins.viewport.getScrollPositionForRow(o)}}function Ql(e,t){let i=t.anchor;if(!i)return t.top;let o=e.kernel.store.read("paginated").rows,n=ae(e.options.rowId),r=o.findIndex(l=>{let s=xn(l,n);return s!==null&&s.rowId===i.rowId&&!!s.group==!!i.group});return r===-1?t.top:e.plugins.viewport.getScrollPositionForRow(r)+i.offset}function Zl(e,t){return t.map(i=>(i.comparator&&vi(e,`sort:${i.columnId}`,`[EliteGrid] getState(): the comparator on sort for column "${i.columnId}" is a function and cannot be serialised, so it is not in the saved state. A comparator declared on the column (\`sort.comparator\`) is re-attached on restore; one passed to api.setSortModel() must be passed again.`),{columnId:i.columnId,direction:i.direction,...i.nullsFirst!==void 0?{nullsFirst:i.nullsFirst}:{}}))}function Jl(e,t){let i={};for(let[o,n]of Object.entries(t.columns??{}))n.customFilter&&vi(e,`filter:${o}`,`[EliteGrid] getState(): the customFilter on column "${o}" is a function and cannot be serialised, so it is not in the saved state. One declared on the column (\`filter.customFilter\`) is re-attached on restore; one passed to api.setColumnFilter() must be passed again.`),n.type==="date"?i[o]={type:"date",operator:n.operator,value:vo(n.value),...n.valueTo!==void 0?{valueTo:vo(n.valueTo)}:{}}:n.type==="number"?i[o]={type:"number",operator:n.operator,value:n.value,...n.valueTo!==void 0?{valueTo:n.valueTo}:{}}:n.type==="boolean"?i[o]={type:"boolean",operator:n.operator,value:n.value}:n.type==="set"?i[o]={type:"set",operator:n.operator,values:[...n.values??[]]}:i[o]={type:"text",operator:n.operator,value:n.value,...n.caseSensitive!==void 0?{caseSensitive:n.caseSensitive}:{}};return{columns:i}}function vo(e){return e instanceof Date?e.toISOString():String(e)}var xt=["columns","filters","search","sort","grouping","pagination","selection","rowDetail","scroll"];function ei(e,t,i){let o={applied:[],skipped:[]},n=i?.only?new Set(i.only):null,r=(l,s,a)=>o.skipped.push({slice:l,reason:s});if(!t||typeof t!="object"){D("[EliteGrid] api.setState() was called with no state object.");for(let l of xt)r(l,"not-in-state");return o}if(t.schema!==Jt){D(`[EliteGrid] api.setState(): saved state has schema ${String(t.schema)} but this grid reads schema ${Jt}. The state was discarded and the grid left in its current arrangement.`);for(let l of xt)t[l]!==void 0&&r(l,"schema-mismatch");return o}for(let l of xt){if(n&&!n.has(l)){t[l]!==void 0&&r(l,"excluded");continue}es(e,t,l,o)}return o}function es(e,t,i,o){let{plugins:n}=e,r=(c,d)=>o.skipped.push({slice:i,reason:c,...d?{detail:d}:{}}),l=()=>o.applied.push(i);if(t[i]===void 0){r("not-in-state");return}let s=Xl[i],a={sort:n.sort,filters:n.filter,search:n.search,grouping:n.group,pagination:n.pagination,selection:n.selection};if(s&&!a[i]){vi(e,`restore-module:${i}`,`[EliteGrid] The saved state carries a \`${i}\` slice but ${s} is not in the \`modules\` list, so it was skipped. Add ${s} to restore it.`),r("absent-module",`${s} is not registered`);return}switch(i){case"columns":t.columnGroups&&n.columnModel.applyColumnGroupState(t.columnGroups),n.columnModel.applyColumnState(t.columns);break;case"filters":n.filter.setFilterModel(is(e,t.filters));break;case"search":n.search.setSearch(t.search);break;case"sort":n.sort.setSortModel(ts(e,t.sort));break;case"grouping":n.group.setModel(t.grouping.model),n.group.setExpandedPaths(t.grouping.expanded);break;case"pagination":n.pagination.setPageSize(t.pagination.pageSize),n.pagination.setPage(t.pagination.page);break;case"selection":n.selection.setSelectedIds(yo(e,t.selection.ids));break;case"rowDetail":if(!e.rowDetail.enabled){r("absent-module","no rowDetail.renderer is configured");return}e.rowDetail.restore(yo(e,t.rowDetail.expanded)),n.viewport.setRowHeightSource(e.rowHeight.source);break;case"scroll":n.viewport.scrollTo({top:Ql(e,t.scroll),left:t.scroll.left});break}l()}function ts(e,t){let i=e.options.columns;return t.filter(o=>je(i,o.columnId)!==void 0).map(o=>{let n=je(i,o.columnId);return{columnId:o.columnId,direction:o.direction,...o.nullsFirst!==void 0?{nullsFirst:o.nullsFirst}:{},...n?.sort?.comparator?{comparator:n.sort.comparator}:{}}})}function is(e,t){let i=e.options.columns,o={};for(let[n,r]of Object.entries(t.columns??{})){let l=je(i,n);if(!l)continue;let s=r.type==="date"?{type:"date",operator:r.operator,value:new Date(r.value),...r.valueTo!==void 0?{valueTo:new Date(r.valueTo)}:{}}:r.type==="set"?{type:"set",operator:r.operator,values:[...r.values??[]]}:r;o[n]={...s,...l.filter?.customFilter?{customFilter:l.filter.customFilter}:{}}}return{columns:o}}function os(e,t){if(!t)return e;let i=new Set(t),o={schema:e.schema};for(let n of xt){if(!i.has(n))continue;let r=e[n];r!==void 0&&(o[n]=r)}return o}function ns(e,t){let i;try{i=e.getItem(t)}catch{return null}if(i==null)return null;try{let o=JSON.parse(i);if(!o||typeof o!="object")throw new Error("not an object");return o}catch{D(`[EliteGrid] state.key "${t}" holds a value that is not readable grid state. It has been discarded and the grid left in its default arrangement.`);try{e.removeItem(t)}catch{}return null}}function rs(e,t,i){try{e.setItem(t,JSON.stringify(i))}catch{D(`[EliteGrid] could not persist grid state under key "${t}" \u2014 storage rejected the write (quota or private mode).`)}}var ls=["sort:completed","filter:completed","search:completed","pagination:pageChanged","pagination:pageSizeChanged","selection:changed","column:resized","column:reordered","column:visibilityChanged","column:pinnedChanged","viewport:scrollChanged","group:modelChanged","group:expandedChanged","rowDetail:expandedChanged"],ss=["columns","filters","search","sort"],as=["grouping","pagination","selection","rowDetail","scroll"],ds=200;function us(e,t){let i=e.options.state,o=t.storage??null,n=i?.key,r=[];i?.key&&!o&&D(`[EliteGrid] state.key "${i.key}" is set but this grid has no storage \u2014 nothing will be persisted or restored.`);let l=(o&&n?ns(o,n):null)??i?.initial??null;if(l&&(ei(e,l,{only:ss}),cs(e,r,()=>{ei(e,l,{only:as})})),!!(o&&n||e.options.events?.onStateChange)){let s=i?.debounce??ds,a=null,c=()=>{a=null;let h=os(bn(e),i?.include);o&&n&&rs(o,n,h),e.options.events?.onStateChange?.(h)},d=()=>{a?.(),a=t.schedule(c,s)};for(let h of ls)r.push(e.kernel.eventBus.on(h,d));r.push(()=>{a?.(),a=null})}return()=>{for(let s of r.splice(0))s()}}function cs(e,t,i){let o=()=>e.kernel.store.read("raw").rows.length>0;if(o()){i();return}let n=["data:set","data:changed"].map(r=>e.kernel.eventBus.on(r,()=>{o()&&(n.forEach(l=>l()),i())}));t.push(...n)}function yo(e,t){if(t.length===0)return t;let i=ae(e.options.rowId),o=e.kernel.store.read("raw").rows,n=new Set(o.map(r=>i(r)??""));return t.filter(r=>n.has(r))}var hs=/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;function bo(e,t=","){if(e==null)return"";let i=String(e);return/^[=+\-@]/.test(i)&&!hs.test(i)&&(i=`'${i}`),i.includes(t)||i.includes('"')||i.includes(`
`)||i.includes("\r")?`"${i.replace(/"/g,'""')}"`:i}function ti(e){let{rows:t,columnIds:i,definitions:o,getValue:n,delimiter:r,includeHeader:l,bom:s,lineEnding:a=`\r
`}=e,c=[];l&&c.push(i.map(d=>{let h=o.find(p=>p.id===d);return bo(h?.header??d,r)}).join(r));for(let d of t)c.push(i.map(h=>bo(n(d,h),r)).join(r));return(s?"\uFEFF":"")+c.join(a)}var Cn="column-model",te="__group__",ps=class{constructor(){this.id=Cn,this.config={columns:[]},this.columnMap=new Map,this.columnOrder=[],this.groupMap=new Map,this.groupOrder=[],this.groupDepth=0,this.renderedGroupDepth=0,this.warnedPinWholeGroup=!1,this.warnedPinTooWide={left:!1,right:!1},this.autoIdCounter=0,this.cleanups=[]}configure(e){this.config=e}init(e){this.context=e,this.buildFromConfig(),this.syncToStore()}buildFromConfig(){this.columnMap.clear(),this.columnOrder=[],this.autoIdCounter=0,this.groupMap=new Map,this.groupOrder=[],this.groupDepth=0;for(let l of this.config.groups??[])this.groupMap.set(l.id,{...l}),this.groupOrder.push(l.id),l.depth+1>this.groupDepth&&(this.groupDepth=l.depth+1);let{columns:e,defaultWidth:t=150,defaultMinWidth:i=50,defaultResizable:o=!0,defaultSortable:n=!0,defaultFilterable:r=!0}=this.config;e.forEach(l=>{let s=l.id??this.generateId(l.field),a=l.minWidth??i,c=l.maxWidth,d=l.flex!=null&&l.flex>0?void 0:l.width??t,h=d==null?void 0:Math.min(c??1/0,Math.max(a,d)),p=l.visible??!0,g=p&&this.isHiddenByCollapse(l.groupPath,l.groupShow),y={id:s,field:l.field,header:l.header,width:h,minWidth:a,maxWidth:c,flex:l.flex,visible:p&&!g,pinned:l.pinned??null,resizable:l.resizable??o,sortable:l.sortable??n,filterable:l.filterable??r,editable:l.editable??!1,groupPath:l.groupPath,groupShow:l.groupShow,hiddenByCollapse:g||void 0};this.columnMap.set(s,y),this.columnOrder.push(s)}),this.enforceGroupContiguity()}isHiddenByCollapse(e,t){if(!e||e.length===0)return!1;let i=t??"always";if(i==="always")return!1;let o=e.some(n=>this.groupMap.get(n)?.collapsed===!0);return i==="expanded"?o:!o}topGroupOf(e){return this.columnMap.get(e)?.groupPath?.[0]??null}parentGroupOf(e){let t=this.columnMap.get(e)?.groupPath;return t&&t.length>0?t[t.length-1]:null}columnsInGroup(e){return this.columnOrder.filter(t=>this.columnMap.get(t)?.groupPath?.includes(e))}enforceGroupContiguity(){if(this.groupMap.size===0)return;let e=[...this.groupOrder].sort((t,i)=>(this.groupMap.get(i)?.depth??0)-(this.groupMap.get(t)?.depth??0));for(let t of e){let i=this.columnsInGroup(t);if(i.length<2)continue;let o=new Set(i),n=this.columnOrder.findIndex(l=>o.has(l)),r=this.columnOrder.filter(l=>!o.has(l));this.columnOrder=[...r.slice(0,n),...i,...r.slice(n)]}}setGroupCollapsed(e,t){let i=this.groupMap.get(e);if(!i){D(`[EliteGrid] setColumnGroupCollapsed('${e}') \u2014 no column group with that id. Known groups: ${this.groupOrder.length>0?this.groupOrder.join(", "):"(none)"}.`);return}if(!i.collapsible){D(`[EliteGrid] Column group "${i.header}" is not \`collapsible\`, so setColumnGroupCollapsed('${e}', ${t}) did nothing. Set \`collapsible: true\` on the group.`);return}i.collapsed!==t&&(this.groupMap.set(e,{...i,collapsed:t}),this.applyCollapseVisibility(),this.syncToStore(),this.context.eventBus.emit("column:groupCollapsed",{groupId:e,collapsed:t}))}applyCollapseVisibility(){this.columnMap.forEach((e,t)=>{if(e.synthetic)return;let i=this.isHiddenByCollapse(e.groupPath,e.groupShow);i&&!e.hiddenByCollapse&&e.visible?this.columnMap.set(t,{...e,visible:!1,hiddenByCollapse:!0}):!i&&e.hiddenByCollapse&&this.columnMap.set(t,{...e,visible:!0,hiddenByCollapse:void 0})})}getGroupDepth(){return this.renderedGroupDepth}visibleGroupDepth(){if(this.groupDepth===0)return 0;let e=0;return this.columnMap.forEach(t=>{if(!t.visible)return;let i=t.groupPath?.length??0;i>e&&(e=i)}),Math.min(e,this.groupDepth)}getColumnGroups(){return this.groupOrder.map(e=>this.toGroupModel(this.groupMap.get(e)))}toGroupModel(e){return{...e,columnIds:this.columnsInGroup(e.id)}}getColumnGroupState(){return this.groupOrder.map(e=>this.groupMap.get(e)).filter(e=>e.collapsible).map(e=>({groupId:e.id,collapsed:e.collapsed}))}applyColumnGroupState(e){let t=[];for(let{groupId:i,collapsed:o}of e){let n=this.groupMap.get(i);!n||!n.collapsible||n.collapsed===o||(this.groupMap.set(i,{...n,collapsed:o}),t.push({groupId:i,collapsed:o}))}if(t.length!==0){this.applyCollapseVisibility(),this.syncToStore();for(let i of t)this.context.eventBus.emit("column:groupCollapsed",i)}}syncToStore(){let e=this.columnOrder.map(r=>this.columnMap.get(r));this.renderedGroupDepth=this.visibleGroupDepth();let t=new Map,i=new Map,o=new Map;this.columnMap.forEach((r,l)=>{t.set(l,r.width??150),i.set(l,r.visible),o.set(l,r.pinned)});let n=new Map;for(let r of this.groupOrder)n.set(r,this.toGroupModel(this.groupMap.get(r)));this.context.store.write("columns",{definitions:e,order:[...this.columnOrder],widths:t,visibility:i,pinState:o,groups:n,groupDepth:this.renderedGroupDepth})}generateId(e){return this.columnMap.has(e)?`${e}_${++this.autoIdCounter}`:e}getColumn(e){return this.columnMap.get(e)??null}getAllColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>!e.synthetic)}getVisibleColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>e.visible)}getPinnedColumns(e){return this.columnOrder.map(t=>this.columnMap.get(t)).filter(t=>t.pinned===e&&t.visible)}getCenterColumns(){return this.columnOrder.map(e=>this.columnMap.get(e)).filter(e=>e.pinned===null&&e.visible)}getColumnCount(){return this.columnMap.size}hasColumn(e){return this.columnMap.has(e)}applyGroupModel(e,t={}){let{keepGroupedColumns:i=!1,displayType:o="singleColumn",groupColumn:n={}}=t,r=new Set(e),l=!1;this.columnMap.forEach((c,d)=>{if(c.synthetic)return;let h=!i&&r.has(d);h&&!c.hiddenByGroup&&c.visible?(this.columnMap.set(d,{...c,visible:!1,hiddenByGroup:!0}),l=!0):!h&&c.hiddenByGroup&&(this.columnMap.set(d,{...c,visible:!0,hiddenByGroup:!1}),l=!0)});let s=e.length>0&&o==="singleColumn",a=this.columnMap.has(te);if(s&&!a){let c=n.minWidth??120;this.columnMap.set(te,{id:te,field:"",header:n.header??"Group",width:Math.max(c,n.width??220),minWidth:c,maxWidth:void 0,flex:void 0,visible:!0,pinned:null,resizable:!0,sortable:!1,filterable:!1,editable:!1,synthetic:!0}),this.columnOrder.unshift(te),l=!0}else if(!s&&a)this.columnMap.delete(te),this.columnOrder=this.columnOrder.filter(c=>c!==te),l=!0;else if(s&&a&&n.header!==void 0){let c=this.columnMap.get(te);c.header!==n.header&&(this.columnMap.set(te,{...c,header:n.header}),l=!0)}l&&(this.syncToStore(),this.context.eventBus.emit("column:visibilityChanged",{columnId:te,visible:s}))}setVisible(e,t){let i=this.columnMap.get(e);i&&(this.columnMap.set(e,{...i,visible:t}),this.syncToStore(),this.context.eventBus.emit("column:visibilityChanged",{columnId:e,visible:t}))}setWidth(e,t,i){this.setWidths([{columnId:e,width:t}],i)}setWidths(e,t){let i=e.filter(r=>this.columnMap.has(r.columnId));if(i.length===0)return;let o=[],n=new Set(i.map(r=>r.columnId));if(t!=null&&t>0){let{definitions:r}=this.context.store.read("columns"),l=r.filter(c=>c.visible!==!1&&c.width!=null).reduce((c,d)=>c+(d.width??0),0),s=r.filter(c=>c.visible!==!1&&c.width==null),a=s.filter(c=>!n.has(c.id));if(a.length>0){let c=Math.max(0,t-l),d=s.reduce((h,p)=>h+(p.flex??1),0);a.forEach(h=>{let p=(h.flex??1)/d*c,g=Math.max(h.minWidth??50,Math.floor(p)),y={...h,width:g};this.columnMap.set(h.id,y)})}}for(let{columnId:r,width:l}of i){let s=this.columnMap.get(r),a=Math.min(s.maxWidth??1/0,Math.max(s.minWidth??0,l));this.columnMap.set(r,{...s,width:a}),o.push({columnId:r,width:a})}if(o.length!==0){this.syncToStore();for(let{columnId:r,width:l}of o)this.context.eventBus.emit("column:resized",{columnId:r,width:l})}}setPinned(e,t){let i=this.columnMap.get(e);if(!i)return;let o=this.topGroupOf(e),n=o===null?[e]:this.columnsInGroup(o);o!==null&&n.length>1&&!this.warnedPinWholeGroup&&(this.warnedPinWholeGroup=!0,D(`[EliteGrid] Pinning "${i.header}" also pinned the ${n.length} columns of its column group "${this.groupMap.get(o)?.header??o}". A column group is pinned as a unit, because a group split across the pinned edge renders its header band twice.`));let r=!1;for(let l of n){let s=this.columnMap.get(l);!s||s.pinned===t||(this.columnMap.set(l,{...s,pinned:t}),r=!0)}if(r){this.warnIfPinnedStripTooWide(t),this.syncToStore();for(let l of n)this.context.eventBus.emit("column:pinnedChanged",{columnId:l,pinned:t})}}warnIfPinnedStripTooWide(e){if(e===null||this.warnedPinTooWide[e])return;let{containerWidth:t}=this.context.store.read("viewport");if(t<=0)return;let i=0;this.columnMap.forEach(o=>{o.visible&&o.pinned===e&&(i+=o.width??150)}),!(i<=t*.6)&&(this.warnedPinTooWide[e]=!0,D(`[EliteGrid] The ${e}-pinned columns are now ${Math.round(i)}px wide in a ${Math.round(t)}px grid, so the scrolling columns have ${Math.max(0,Math.round(t-i))}px left and some of them cannot be reached. Pinning one column of a column group pins the whole group, so this is easy to reach by accident \u2014 unpin the group, or pin a column that is not in one.`))}moveColumn(e,t){let i=this.columnOrder.indexOf(e);if(i===-1)return;let o=Math.min(Math.max(0,t),this.columnOrder.length-1),n=this.parentGroupOf(e);if(n!==null){let r=this.columnsInGroup(n);if(r.length>1){let l=r.map(d=>this.columnOrder.indexOf(d)),s=Math.min(...l),a=Math.max(...l),c=Math.min(Math.max(o,s),a);c!==o&&(D(`[EliteGrid] moveColumn('${e}', ${t}) was clamped to ${c}: the column belongs to column group "${this.groupMap.get(n)?.header??n}" and a group's columns stay together, or its header band would render twice. Move the group's columns among themselves, or take the column out of the group in your \`columns\` definition.`),o=c)}}this.columnOrder.splice(i,1),this.columnOrder.splice(o,0,e),this.syncToStore(),this.context.eventBus.emit("column:reordered",{columnIds:[...this.columnOrder]})}getColumnState(){return this.columnOrder.map((e,t)=>({id:e,index:t})).filter(({id:e})=>!this.columnMap.get(e).synthetic).map(({id:e,index:t})=>{let i=this.columnMap.get(e);return{columnId:e,width:i.width??null,flex:i.flex,visible:i.visible,pinned:i.pinned,index:t}})}applyColumnState(e){e.forEach(({columnId:i,width:o,flex:n,visible:r,pinned:l})=>{let s=this.columnMap.get(i);s&&this.columnMap.set(i,{...s,width:o===null?void 0:o??s.width,flex:n!==void 0?n:s.flex,visible:r??s.visible,pinned:l!==void 0?l:s.pinned})});let t=e.filter(i=>i.index!==void 0).sort((i,o)=>(i.index??0)-(o.index??0));if(t.length>0){let i=t.map(r=>r.columnId).filter(r=>this.columnMap.has(r)),o=new Set(i),n=this.columnOrder.filter(r=>!o.has(r));this.columnOrder=[...i,...n]}this.enforceGroupContiguity(),this.syncToStore()}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnMap.clear(),this.columnOrder=[],this.groupMap.clear(),this.groupOrder=[],this.groupDepth=0,this.renderedGroupDepth=0}},gs=ae(void 0);function In(e,t){let{store:i}=t;switch(e){case"all":return i.read("raw").rows;case"filtered":return t.getGroupedRows?.(t.exportGroups===!0)??i.read("sorted").rows;case"page":return fs(i.read("paginated").rows,t);case"selected":return Sn(t)}}function fs(e,t){return t.exportGroups===!0?e:e.filter(i=>!Y(i))}function Sn(e){let{store:t,getSelectedIds:i,getIdForData:o,getRowId:n}=e,r=t.read("sorted").rows,l=i?new Set(i().map(String)):new Set([...t.read("selection").selectedIds].map(String));if(l.size===0)return[];let s=o?h=>o(h)??"":n??gs,a=r.filter(h=>l.has(String(s(h)??"")));if(e.includeHiddenSelected!==!0||a.length>=l.size)return a;let c=new Set(a),d=t.read("raw").rows.filter(h=>!c.has(h)&&l.has(String(s(h)??"")));return a.concat(d)}function kn(e,t={}){let{definitions:i}=e.read("columns"),o=l=>t.exportGroups===!0?!0:i.find(s=>s.id===l)?.synthetic!==!0,{visibleColumnIds:n}=e.read("viewport"),r=n.length>0?n.filter(o):e.read("columns").order.filter(l=>i.find(s=>s.id===l)?.visible!==!1&&o(l));return ms(e,r)}function ms(e,t){let{model:i}=e.read("grouped");if(i===void 0||i.length===0)return t;let o=i.filter(r=>!t.includes(r));if(o.length===0)return t;let n=t[0]===te?1:0;return[...t.slice(0,n),...o,...t.slice(n)]}var ws="	";function En(e){let t=e.options.clipboard;return{enabled:t?.enabled!==!1,includeHeaders:t?.includeHeaders===!0,delimiter:t?.delimiter??ws}}function vs(e){return En(e).enabled}function xo(e){let t=e.plugins,i=t.selection,o=t.rowModel;return{store:e.kernel.store,getSelectedIds:i?()=>i.getSelectedIds():void 0,getIdForData:o?n=>o.getIdForData(n):void 0,getRowId:ae(e.options.rowId),exportGroups:e.options.grouping?.exportGroups??!1,getGroupedRows:t.group?n=>t.group.getExportRows(n):void 0}}var Co=new WeakSet;function Io(e,t){if(Co.has(e))return;let i=t.filter(o=>{let n=e.options.columns.find(r=>r.id===o);return!!n?.display?.cellRenderer&&!n.display?.formatter&&!n.display?.exportFormatter});i.length!==0&&(Co.add(e),D(`[EliteGrid] Copying column(s) ${i.map(o=>`"${o}"`).join(", ")} which render with display.cellRenderer but have no formatter. A rendered node has no text, so the copied value is the underlying data. Set display.exportFormatter to control what is copied (it governs CSV export too).`))}function ys(e,t={}){let i=En(e),o=t.delimiter??i.delimiter,n=t.includeHeaders??i.includeHeaders,r=t.scope??"auto",l=e.kernel.store,{definitions:s}=e.kernel.store.read("columns"),a=e.plugins.cellValue,c=(g,y)=>a.getExportValue(g,y),d=t.columns??kn(l,{exportGroups:e.options.grouping?.exportGroups??!1});if(d.length===0)return null;let h=()=>{let g=e.plugins.focus.getFocusedCell();if(!g||!d.includes(g.columnId))return null;let y=e.kernel.store.read("paginated").rows[g.rowIndex];return y===void 0?null:(Io(e,[g.columnId]),{text:ti({rows:[y],columnIds:[g.columnId],definitions:s,getValue:c,delimiter:o,includeHeader:!1,bom:!1}),rowCount:1,columnCount:1})},p=g=>g.length===0?null:(Io(e,d),{text:ti({rows:g,columnIds:d,definitions:s,getValue:c,delimiter:o,includeHeader:n,bom:!1}),rowCount:g.length,columnCount:d.length});switch(r){case"focused":return h();case"auto":{let g=Sn(xo(e));return g.length>0?p(g):h()}default:return p(In(r,xo(e)))}}function ht(e,t){return e.kernel.eventBus.emit("clipboard:copied",t),t}async function Mn(e,t={}){let i=ys(e,t);if(!i)return ht(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"empty"});let o=e.clipboard;return o?await o.write(i.text)?ht(e,{ok:!0,...i}):ht(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"denied"}):ht(e,{ok:!1,text:"",rowCount:0,columnCount:0,reason:"unavailable"})}var bs=class{constructor(){this.handlers=new Map}on(e,t){return this.handlers.has(e)||this.handlers.set(e,new Set),this.handlers.get(e).add(t),()=>{this.off(e,t)}}once(e,t){let i=o=>{this.off(e,i),t(o)};this.on(e,i)}emit(e,t){let i=this.handlers.get(e);if(!i||i.size===0)return;let o=Array.from(i);for(let n of o)try{n(t)}catch(r){hi(`[EliteGrid] EventBus handler for "${e}" threw:`,r)}}off(e,t){let i=this.handlers.get(e);i&&(i.delete(t),i.size===0&&this.handlers.delete(e))}clear(e){this.handlers.delete(e)}clearAll(){this.handlers.clear()}};function So(){return{raw:{rows:[],totalCount:0,loading:!1,error:null,appending:!1},filtered:{rows:[],matchCount:0,filterModel:{columns:{}}},searched:{rows:[],matchCount:0,search:""},sorted:{rows:[],sortModel:[]},grouped:{rows:[],tree:[],model:[],expanded:new Set,groupCount:0,leafCount:0,grandTotal:null},paginated:{rows:[],currentPage:1,pageSize:25,totalPages:0,totalRows:0,startRow:0,endRow:0,hasNextPage:!1,hasPreviousPage:!1},columns:{definitions:[],order:[],widths:new Map,visibility:new Map,pinState:new Map,groups:new Map,groupDepth:0},viewport:{visibleRows:[],pinnedTopRows:[],pinnedBottomRows:[],visibleColumnIds:[],renderedColumnIds:[],startRowIndex:0,endRowIndex:0,startColumnIndex:0,endColumnIndex:0,offsetTop:0,offsetLeft:0,offsetRight:0,leftPinnedCount:0,rightPinnedCount:0,totalHeight:0,totalWidth:0,scrollTop:0,scrollLeft:0,containerWidth:0,containerHeight:0,rowHeight:40,rowHeights:null,expandedRows:null},selection:{selectedIds:new Set,mode:"none",isAllSelected:!1,isIndeterminate:!1,count:0,anchorId:null},editing:{isEditing:!1,editingCell:null,originalValue:null,currentValue:null,isValid:!0,validationError:null},focus:{focusedCell:null,previousCell:null}}}var xs=class{constructor(){this.state=So(),this.subscribers=new Map,this.rowSubscribers=new Map,this.namespaceOwners=new Map}registerOwner(e,t){if(Ze()){if(this.namespaceOwners.has(e)){let i=this.namespaceOwners.get(e);i!==t&&D(`[EliteGrid] Dev warning: Plugin "${t}" is trying to own namespace "${e}" but it is already owned by "${i}". One plugin must own one namespace \u2014 no exceptions.`);return}this.namespaceOwners.set(e,t)}}read(e){return{...this.state[e]}}write(e,t,i){if(Ze()&&i!==void 0){let o=this.namespaceOwners.get(e);o!==void 0&&o!==i&&D(`[EliteGrid] Dev warning: Plugin "${i}" is writing to namespace "${e}" which is owned by "${o}". Only the owning plugin should write to its namespace.`)}this.state[e]={...this.state[e],...t},this.notify(e)}subscribe(e,t){this.subscribers.has(e)||this.subscribers.set(e,new Set);let i=this.subscribers.get(e);return i.add(t),()=>{i.delete(t),i.size===0&&this.subscribers.delete(e)}}snapshot(){return{...this.state}}clear(){this.subscribers.clear(),this.rowSubscribers.clear(),this.namespaceOwners.clear(),this.state=So()}notify(e){let t=this.subscribers.get(e);if(!t||t.size===0)return;let i=this.state[e];for(let o of t)try{o(i)}catch(n){hi(`[EliteGrid] DataStore subscriber for "${e}" threw:`,n)}}subscribeToRow(e,t){this.rowSubscribers.has(e)||this.rowSubscribers.set(e,new Set);let i=this.rowSubscribers.get(e);return i.add(t),()=>{i.delete(t),i.size===0&&this.rowSubscribers.delete(e)}}notifyRow(e,t){let i=this.rowSubscribers.get(e);if(!(!i||i.size===0))for(let o of i)o(t)}},Cs=class{constructor(){this.plugins=new Map,this.initialized=!1,this.eventBus=new bs,this.store=new xs}register(e){if(this.initialized)throw new Error(`[EliteGrid] Cannot register plugin "${e.id}" after kernel is initialized. Register all plugins before calling kernel.init()`);if(this.plugins.has(e.id))throw new Error(`[EliteGrid] Plugin "${e.id}" is already registered. Each plugin must have a unique ID.`);this.plugins.set(e.id,e)}init(){if(this.initialized)throw new Error("[EliteGrid] Kernel is already initialized. Call kernel.init() only once.");let e={eventBus:this.eventBus,store:this.store,getPlugin:i=>this.plugins.get(i)||null},t=[];try{this.plugins.forEach(i=>{i.init(e),t.push(i)})}catch(i){throw[...t].reverse().forEach(o=>{try{o.destroy()}catch{}}),this.plugins.clear(),this.initialized=!1,i}this.initialized=!0,this.eventBus.emit("lifecycle:ready")}get(e){if(!this.initialized)throw new Error(`[EliteGrid] Cannot call kernel.get("${e}") before kernel.init(). Call kernel.init() first, then access plugins.`);return this.plugins.get(e)||null}destroy(){this.eventBus.emit("lifecycle:destroyed"),[...this.plugins.values()].reverse().forEach(e=>{try{e.destroy()}catch(t){hi(`[EliteGrid] Plugin "${e.id}" threw during destroy:`,t)}}),this.eventBus.clearAll(),this.store.clear(),this.plugins.clear(),this.initialized=!1}};function iu(e){return e}function ou(e){return{id:e.id,order:0,dependsOn:e.includes}}function Is(e=[]){let t=new Map,i=new Set,o=n=>{let r=t.get(n.id);if(r){r!==n&&D(`[EliteGrid] Two different modules are both registered as "${n.id}". This usually means two copies of the package are installed. The first one wins.`);return}i.has(n.id)||(i.add(n.id),n.dependsOn?.forEach(o),i.delete(n.id),t.set(n.id,n))};return e.forEach(o),[...t.values()].filter(n=>n.create!==void 0).sort((n,r)=>n.order-r.order)}var re="row-model",Ss=class{constructor(){this.id=re,this.config={},this.rowMap=new Map,this.rowOrder=[],this.dataToId=new WeakMap,this.autoIdCounter=0,this.cleanups=[],this.handleDataSet=()=>{let{rows:e}=this.context.store.read("raw");this.buildFromRows(e)},this.handleRowAdded=e=>{let t=this.normalizeRow(e.row,e.index);if(this.rowMap.has(t._id)){D(`[EliteGrid] Duplicate row ID on add: "${t._id}". Each row must have a unique ID. The added row will be ignored. Check your data or rowId config.`);return}this.rowMap.set(t._id,t),e.row!==null&&typeof e.row=="object"&&this.dataToId.set(e.row,t._id),e.index>=this.rowOrder.length?this.rowOrder.push(t._id):this.rowOrder.splice(e.index,0,t._id)},this.handleRowUpdated=e=>{let t=this.rowMap.get(e.rowId);if(!t)return;let i=e.row!==void 0?e.row:e.changes!==void 0?{...t._data,...e.changes}:t._data;this.rowMap.set(e.rowId,{...t,_data:i}),i!==null&&typeof i=="object"&&this.dataToId.set(i,e.rowId)},this.handleRowDeleted=e=>{this.rowMap.delete(e.rowId);let t=this.rowOrder.indexOf(e.rowId);t!==-1&&this.rowOrder.splice(t,1)}}configure(e){this.config=e}init(e){this.context=e,this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowAdded",this.handleRowAdded)),this.cleanups.push(e.eventBus.on("data:rowUpdated",this.handleRowUpdated)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted));let{rows:t}=e.store.read("raw");t.length>0&&this.buildFromRows(t)}adoptRowData(e,t){let i=this.rowMap.get(e);!i||i._data===t||(this.rowMap.set(e,{...i,_data:t}),t!==null&&typeof t=="object"&&this.dataToId.set(t,e))}buildFromRows(e){this.rowMap.clear(),this.rowOrder=[],this.autoIdCounter=0,this.dataToId=new WeakMap,e.forEach((t,i)=>{let o=this.normalizeRow(t,i);if(this.rowMap.has(o._id)){D(`[EliteGrid] Duplicate row ID detected: "${o._id}". Each row must have a unique ID. The second occurrence (index ${i}) will be ignored. Check your data or rowId config.`);return}this.rowMap.set(o._id,o),this.rowOrder.push(o._id),t!==null&&typeof t=="object"&&this.dataToId.set(t,o._id)})}normalizeRow(e,t){return{_id:this.extractId(e),_index:t,_data:e}}extractId(e){let{rowId:t}=this.config;if(typeof t=="function")return t(e);let i=t??"id",o=e;return o[i]!==void 0&&o[i]!==null?String(o[i]):`__row_${++this.autoIdCounter}`}getRow(e){return this.rowMap.get(e)??null}getIdForData(e){return e===null||typeof e!="object"?null:this.dataToId.get(e)??null}getRowData(e){let t=this.rowMap.get(e);return t?t._data:null}getAllRows(){return this.rowOrder.map(e=>this.rowMap.get(e))}getAllRowData(){return this.rowOrder.map(e=>this.rowMap.get(e)._data)}getRowIndex(e){return this.rowOrder.indexOf(e)}getRowCount(){return this.rowMap.size}hasRow(e){return this.rowMap.has(e)}getRowIds(){return[...this.rowOrder]}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.rowMap.clear(),this.rowOrder=[]}},yi="data-source";function ko(e){return{pageSize:e,nextPage:2,nextToAppend:2,buffered:new Map,inFlight:0,fetchedCount:0,serverTotal:0,localDelta:0,exhausted:!1,retainedRemovals:new Set}}var ks={"duplicate-id":"A row with that id is already in the grid. Each row must have a unique id.","unknown-id":"No row with that id is in the grid \u2014 check that the ids in your transaction match the `rowId` you configured.","unresolvable-id":"The configured `rowId` could not derive an id from this partial. Include the id field in each update entry \u2014 and if `rowId` is a function, include every field it reads.","invalid-entry":"`remove` takes row IDS (strings), and `add`/`update` take objects. If you are moving from AG Grid, note that its `remove` takes row objects and ours does not."},Es=class{constructor(){this.id=yi,this.config={},this.generation=0,this.mutationEpoch=0,this.append=null,this.cleanups=[],this.handleRefresh=()=>{this.load()}}configure(e){this.config=e}init(e){this.context=e,this.cleanups.push(e.eventBus.on("data:refreshRequested",this.handleRefresh)),this.load()}async load(e){let{data:t,dataSource:i}=this.config;if(t!==void 0){this.loadStatic(t);return}if(i!==void 0){await this.loadAsync(i,e);return}this.context.store.write("raw",{rows:[],totalCount:0,loading:!1,error:null,appending:!1})}invalidatePendingLoad(){this.generation++,this.append&&(this.append=ko(this.append.pageSize))}onLocalMutation(){this.mutationEpoch++}retainRemovals(e){let t=this.append;t&&e.forEach(i=>{i.removedIds.forEach(o=>t.retainedRemovals.add(o)),i.result.skipped.forEach(o=>{o.op==="remove"&&o.reason==="unknown-id"&&o.id!==void 0&&t.retainedRemovals.add(o.id)})})}loadStatic(e){if(this.invalidatePendingLoad(),e==null){let t=`[EliteGrid] DataSource received ${e} as static data. Pass an empty array [] to show an empty grid, not null or undefined.`;Jo(t),e=[]}this.context.store.write("raw",{rows:e,totalCount:e.length,loading:!1,error:null,appending:!1}),this.context.eventBus.emit("data:set",{totalCount:e.length})}async loadAsync(e,t){this.invalidatePendingLoad();let i=this.generation,o=this.mutationEpoch;this.context.store.write("raw",{loading:!0,error:null,appending:!1}),this.context.eventBus.emit("data:loading");try{let n=this.checkedResult(await e.getRows(this.buildParams(t)));if(i!==this.generation||o!==this.mutationEpoch)return;this.context.store.write("raw",{rows:n.rows,totalCount:n.totalCount,loading:!1,error:null,appending:!1}),this.append&&(this.append.fetchedCount=n.rows.length,this.append.serverTotal=n.totalCount,this.append.exhausted=n.rows.length===0||this.append.fetchedCount>=n.totalCount),this.context.eventBus.emit("data:set",{totalCount:n.totalCount})}catch(n){if(i!==this.generation||o!==this.mutationEpoch)return;this.context.store.write("raw",{loading:!1,appending:!1,error:n instanceof Error?n:new Error(String(n))}),this.context.eventBus.emit("data:loadError",{error:n})}}buildParams(e){let{currentPage:t,pageSize:i}=this.context.store.read("paginated"),{sortModel:o}=this.context.store.read("sorted"),{filterModel:n}=this.context.store.read("filtered"),{search:r}=this.context.store.read("searched");return{page:e?.page??(this.append?1:t),pageSize:e?.pageSize??this.append?.pageSize??i,sortModel:e?.sortModel??o,filterModel:e?.filterModel??n,search:e?.search??r}}enableAppend(e){this.append=ko(e)}isAppendEnabled(){return this.append!==null}getLoadedRowCount(){let e=this.append;return e?e.fetchedCount:this.context.store.read("raw").rows.length}hasMoreRows(){let e=this.append;return!e||e.exhausted?!1:e.fetchedCount<e.serverTotal}isAppending(){return this.append!==null&&this.append.inFlight>0}async loadMore(){let e=this.append,{dataSource:t}=this.config;if(!e||t===void 0||e.exhausted)return;let i=e.nextPage++;e.inFlight++;let o=this.generation;this.syncAppending();try{let n=this.checkedResult(await t.getRows(this.buildParams({page:i,pageSize:e.pageSize})));if(o!==this.generation)return;this.receivePage(i,n)}catch(n){if(o!==this.generation)return;let r=n instanceof Error?n:new Error(String(n));e.nextPage=Math.min(e.nextPage,i),this.context.eventBus.emit("data:loadMoreError",{error:r,page:i})}finally{e.inFlight=Math.max(0,e.inFlight-1),o===this.generation&&this.syncAppending()}}checkedResult(e){if(Array.isArray(e?.rows)&&Number.isFinite(e?.totalCount))return e;throw D("[EliteGrid] dataSource.getRows() resolved without a `{ rows, totalCount }` page, so it is being treated as a failed fetch. The usual cause is a `fetch` whose response was not checked: an HTTP error body still parses as JSON. Reject (or throw) on `!response.ok`."),new Error("dataSource.getRows() resolved without a { rows, totalCount } page")}receivePage(e,t){let i=this.append;if(!i)return;i.buffered.set(e,t.rows);let o=i.nextToAppend,n=[];for(;i.buffered.has(i.nextToAppend);)n.push({page:i.nextToAppend,rows:i.buffered.get(i.nextToAppend)}),i.buffered.delete(i.nextToAppend),i.nextToAppend++;let r=n.flatMap(p=>p.rows);i.serverTotal=t.totalCount;let l=i.serverTotal+i.localDelta;if(i.nextToAppend===o){this.context.store.write("raw",{totalCount:l});return}let s=i.retainedRemovals.size===0?n:n.map(p=>({page:p.page,rows:p.rows.filter(g=>!i.retainedRemovals.has(this.extractRowId(g)))})),a=i.retainedRemovals.size===0?r:s.flatMap(p=>p.rows),c=this.context.store.read("raw").rows,d=a.length===0?c:[...c,...a];if(i.fetchedCount+=r.length,this.context.store.write("raw",{rows:d,totalCount:l,loading:!1,error:null,appending:i.inFlight>1}),i.exhausted=r.length===0||i.fetchedCount>=i.serverTotal,a.length===0)return;a.forEach((p,g)=>{this.context.eventBus.emit("data:rowAdded",{row:p,index:c.length+g,appended:!0})}),this.context.eventBus.emit("data:changed",{type:"add"});let h=c.length;for(let p of s)p.rows.length!==0&&(h+=p.rows.length,this.context.eventBus.emit("data:rowsAppended",{page:p.page,count:p.rows.length,loadedCount:h,totalCount:l}))}syncAppending(){let e=this.append!==null&&this.append.inFlight>0;this.context.store.read("raw").appending!==e&&this.context.store.write("raw",{appending:e})}setData(e){this.config.data=e,this.loadStatic(e)}addRow(e,t){this.runTransaction({add:[e],addIndex:t,changeType:"add"})}updateRow(e,t){if(e===""){D("[EliteGrid] updateRow() called with an empty row id \u2014 ignored. Pass the row's id (e.g. from getSelectedIds or the rowId field).");return}this.runTransaction({updates:[{id:e,changes:t,index:0}],changeType:"update",changedRowId:e})}deleteRow(e){if(e===""){D("[EliteGrid] deleteRow() called with an empty row id \u2014 ignored. Pass the row's id (e.g. from getSelectedIds or the rowId field).");return}this.runTransaction({remove:[e],changeType:"delete",changedRowId:e})}moveRows(e,t){let i=this.context.store.read("raw").rows;if(i.length===0)return!1;let o=this.buildIdIndex(i),n=[],r=new Set,l=0;for(let h of e){if(typeof h!="string"||h===""){l++;continue}if(r.has(h))continue;let p=o.get(h);if(p===void 0){l++;continue}r.add(h),n.push(p)}if(l>0&&D(`[EliteGrid] moveRows: ${l} of ${e.length} ids could not be resolved and were ignored. Pass ids as returned by api.getRowOrder() or api.getSelectedIds().`),n.length===0)return!1;n.sort((h,p)=>h-p);let s=new Set(n),a=n.map(h=>i[h]),c=i.filter((h,p)=>!s.has(p)),d=Math.min(Math.max(0,t),c.length);return this.applyOrder([...c.slice(0,d),...a,...c.slice(d)])}setRowOrder(e){return this.applyOrder([...e])}applyOrder(e){let t=this.context.store.read("raw").rows;return e.length===t.length&&e.every((i,o)=>i===t[o])?!1:(this.onLocalMutation(),this.context.store.write("raw",{rows:e,loading:!1,error:null}),this.context.eventBus.emit("data:changed",{type:"reorder"}),!0)}applyTransaction(e){return this.runTransaction(this.normalize(e))}applyTransactionBatch(e){if(e.length===0)return[];let t=this.context.store.read("raw").rows,i=e.map(o=>{let n=this.computeTransaction(t,this.normalize(o));return t=n.rows,n});return this.commit(t,i,"transaction",void 0),i.map(o=>o.result)}normalize(e){let t=[],i=[];return(e.update??[]).forEach((o,n)=>{if(o===null||typeof o!="object"){t.push({op:"update",reason:"invalid-entry",index:n});return}let r=this.extractRowId(o);if(r===""){t.push({op:"update",reason:"unresolvable-id",index:n});return}i.push({id:r,changes:o,index:n})}),{add:e.add,addIndex:e.addIndex,updates:i,remove:e.remove===void 0?void 0:[...e.remove],preSkipped:t,changeType:"transaction",announce:!0}}runTransaction(e){let t=this.context.store.read("raw").rows,i=this.computeTransaction(t,e);return this.commit(i.rows,[i],e.changeType,e.changedRowId),i.result}computeTransaction(e,t){let i=[],o=[],n=[],r=[...t.preSkipped??[]],l=e,s=new Set;if(t.remove!==void 0&&t.remove.length>0){let h=this.buildIdIndex(l);t.remove.forEach((p,g)=>{if(typeof p!="string"){r.push({op:"remove",reason:"invalid-entry",index:g});return}let y=h.get(p);if(y===void 0){r.push({op:"remove",id:p,reason:"unknown-id",index:g});return}s.has(p)||(s.add(p),n.push(l[y]))})}s.size>0?l=l.filter(h=>!s.has(this.extractRowId(h))):(t.add!==void 0&&t.add.length>0||t.updates!==void 0)&&(l=[...l]);let a=[];if(t.add!==void 0&&t.add.length>0){let h=new Set(this.buildIdIndex(l).keys()),p=t.addIndex;t.add.forEach((g,y)=>{if(g===null||typeof g!="object"){r.push({op:"add",reason:"invalid-entry",index:y});return}let v=this.extractRowId(g);if(v!==""&&h.has(v)){r.push({op:"add",id:v,reason:"duplicate-id",index:y});return}if(v!==""&&h.add(v),p!==void 0){let b=Math.max(0,Math.min(p,l.length));l.splice(b,0,g),a.push({row:g,index:b}),p=b+1}else l.push(g),a.push({row:g,index:l.length-1});i.push(g)})}let c=[];if(t.updates!==void 0&&t.updates.length>0){let h=this.buildIdIndex(l);t.updates.forEach(({id:p,changes:g,index:y})=>{let v=h.get(p);if(v===void 0){r.push({op:"update",id:p,reason:"unknown-id",index:y});return}let b=l[v],f={...b,...g};l[v]=f,o.push(f),c.push({id:p,changes:g,row:f,previous:b})})}let d=i.length>0||o.length>0||n.length>0;return r.length>0&&this.warnSkips(r),{rows:l,addedAt:a,updatedRows:c,removedIds:n.map(h=>this.extractRowId(h)),countChanged:i.length>0||n.length>0,announce:t.announce,result:{added:i,updated:o,removed:n,skipped:r,applied:d}}}commit(e,t,i,o){if(this.retainRemovals(t),!t.some(r=>r.result.applied))return;this.onLocalMutation();let n={rows:e,loading:!1,error:null};t.some(r=>r.countChanged)&&(this.append?(this.append.localDelta+=t.reduce((r,l)=>r+l.addedAt.length-l.removedIds.length,0),n.totalCount=Math.max(e.length,this.append.serverTotal+this.append.localDelta)):n.totalCount=e.length),this.context.store.write("raw",n),t.forEach(r=>{r.removedIds.forEach(l=>{this.context.eventBus.emit("data:rowDeleted",{rowId:l})}),r.addedAt.forEach(({row:l,index:s})=>{this.context.eventBus.emit("data:rowAdded",{row:l,index:s})}),r.updatedRows.forEach(({id:l,changes:s,row:a,previous:c})=>{this.context.eventBus.emit("data:rowUpdated",{rowId:l,changes:s,row:a,previous:c})})}),this.context.eventBus.emit("data:changed",{type:i,...o!==void 0?{rowId:o}:{}}),t.forEach(r=>{r.announce&&r.result.applied&&this.context.eventBus.emit("data:transactionApplied",r.result)})}buildIdIndex(e){let t=new Map;return e.forEach((i,o)=>{let n=this.extractRowId(i);n!==""&&!t.has(n)&&t.set(n,o)}),t}warnSkips(e){let t=new Map;e.forEach(i=>{if(this.append&&i.op==="remove"&&i.reason==="unknown-id")return;let o=`${i.op}:${i.reason}`,n=t.get(o);n?n.push(i):t.set(o,[i])}),t.forEach(i=>{let o=i[0],n=o.id!==void 0?`index ${o.index}, id "${o.id}"`:`index ${o.index}`;D(`[EliteGrid] applyTransaction: ${i.length} ${o.op} ${i.length===1?"entry was":"entries were"} skipped (${o.reason}). First: ${n}. ${ks[o.reason]}`)})}extractRowId(e){let t=this.context.getPlugin(re);if(t){let r=t.getIdForData(e);if(r!=null)return String(r)}let{rowId:i}=this.config;if(typeof i=="function")return i(e);let o=i??"id",n=e;return n[o]!==void 0&&n[o]!==null?String(n[o]):""}destroy(){this.generation=Number.MAX_SAFE_INTEGER,this.append=null,this.cleanups.forEach(e=>e()),this.cleanups=[]}};function ii(e){return!e||e.length===0?"":e.map(t=>`${t.columnId}:${t.direction}`).join(",")}function Je(e,t){let i=new Map,o=e.filter(d=>d.visible!==!1),n=o.filter(d=>d.width!=null),r=o.filter(d=>d.width==null),l=0;for(let d of n){let h=d.width??0;i.set(d.id,h),l+=h}if(r.length===0)return i;let s=d=>d.minWidth??50,a=t-l,c=r.reduce((d,h)=>d+(h.flex??1),0);if(a>0&&c>0)for(let d of r){let h=(d.flex??1)/c*a;i.set(d.id,Math.max(s(d),Math.floor(h)))}else for(let d of r)i.set(d.id,s(d));return i}var Ms=class{constructor(e){this.count=e.length,this.offsets=new Float64Array(e.length+1);let t=0;for(let i=0;i<e.length;i++){this.offsets[i]=t;let o=e[i];t+=Number.isFinite(o)&&o>0?o:0}this.offsets[e.length]=t}total(){return this.offsets[this.count]}heightOf(e){return e<0||e>=this.count?0:this.offsets[e+1]-this.offsets[e]}offsetOf(e){return e<=0?0:e>=this.count?this.total():this.offsets[e]}indexAt(e){if(this.count===0||e<=0)return 0;if(e>=this.total())return this.count-1;let t=0,i=this.count-1;for(;t<i;){let o=t+i+1>>1;this.offsets[o]<=e?t=o:i=o-1}return t}countToCover(e,t){if(this.count===0||t<=0)return 0;let i=this.offsetOf(e)+t,o=this.indexAt(Math.min(i,this.total()));return Math.max(1,o-e+1)}};function Ds(e,t){let i=new Float64Array(e.length);for(let o=0;o<e.length;o++)i[o]=t.heightOf(e[o],o);return new Ms(i)}var Dn="viewport",Rs=2560;function Vt(e,t){if(e===void 0)return[];if(!Array.isArray(e))return D(`[EliteGrid] ${t} expects an array of row objects, received ${e===null?"null":typeof e}.`),null;let i=e.filter(o=>typeof o=="object"&&o!==null);return i.length!==e.length&&D(`[EliteGrid] ${t} dropped ${e.length-i.length} of ${e.length} entries that are not row objects. A pinned row is read field by field like any other row, so a primitive or null renders an empty strip rather than content.`),i}function Eo(e){return e==="top"||e==="bottom"}var Ts=class{constructor(){this.id=Dn,this.containerWidth=0,this.containerHeight=0,this.scrollTop=0,this.scrollLeft=0,this.lastPage=1,this.lastSortKey="",this.rowHeight=40,this.headerHeight=44,this.bufferSize=3,this.columnBufferSize=1,this.virtualizeColumns=!0,this.pinnedTopRows=[],this.pinnedBottomRows=[],this.rowHeightSource=null,this.rowIndexCache=null,this.cleanups=[],this.handleContainerResized=e=>{this.containerWidth=e.width,this.containerHeight=e.height,this.calculateViewport()},this.handleScrollChanged=e=>{this.scrollTop=Math.max(0,e.scrollTop),this.scrollLeft=Math.max(0,e.scrollLeft),this.calculateViewport()},this.handleSortCompleted=e=>{let t=ii(e?.sortModel);t!==this.lastSortKey&&(this.lastSortKey=t,this.scrollTop=0)},this.handleFilterCompleted=e=>{e?.filterModelChanged&&(this.scrollTop=0)},this.handlePaginationChanged=()=>{let{currentPage:e}=this.context.store.read("paginated");e!==this.lastPage&&(this.lastPage=e,this.scrollTop=0),this.calculateViewport()},this.handleColumnChanged=()=>{this.calculateViewport()}}configure(e){let t=e.rowHeight??40;if(t<=0){let i=`[EliteGrid] rowHeight must be greater than 0 (received ${t}). A zero or negative rowHeight causes infinite virtualization loops. Falling back to 40px.`;Jo(i),this.rowHeight=40}else this.rowHeight=t;this.headerHeight=e.headerHeight??44,this.bufferSize=e.bufferSize??3,this.columnBufferSize=Math.max(0,e.columnBufferSize??1),this.virtualizeColumns=e.virtualizeColumns??!0,this.pinnedTopRows=Vt(e.pinnedTopRows,"pinnedRows.top")??[],this.pinnedBottomRows=Vt(e.pinnedBottomRows,"pinnedRows.bottom")??[]}setPinnedRows(e,t){if(!Eo(e)){D(`[EliteGrid] setPinnedRows(): unknown position ${JSON.stringify(e)} \u2014 expected 'top' or 'bottom'. No band was changed.`);return}let i=Vt(t,`setPinnedRows('${e}')`);i!==null&&(e==="top"?this.pinnedTopRows=i:this.pinnedBottomRows=i,this.calculateViewport())}getPinnedRows(e){return Eo(e)?[...e==="top"?this.pinnedTopRows:this.pinnedBottomRows]:(D(`[EliteGrid] getPinnedRows(): unknown position ${JSON.stringify(e)} \u2014 expected 'top' or 'bottom'. Returning an empty band.`),[])}setRowHeightSource(e){this.rowHeightSource=e,this.rowIndexCache=null,this.calculateViewport()}variableSource(){let e=this.rowHeightSource;return e&&!e.uniform?e:null}rowIndexFor(e,t){let i=this.rowIndexCache;if(i&&i.rows===e&&i.version===t.version)return i.index;let o=Ds(e,t);return this.rowIndexCache={rows:e,version:t.version,index:o},o}init(e){this.context=e,this.cleanups.push(e.eventBus.on("viewport:containerResized",this.handleContainerResized)),this.cleanups.push(e.eventBus.on("viewport:scrollChanged",this.handleScrollChanged)),this.cleanups.push(e.eventBus.on("pagination:dataChanged",this.handlePaginationChanged)),this.cleanups.push(e.eventBus.on("sort:completed",this.handleSortCompleted)),this.cleanups.push(e.eventBus.on("filter:completed",this.handleFilterCompleted)),this.cleanups.push(e.eventBus.on("column:visibilityChanged",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:reordered",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:pinnedChanged",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:groupCollapsed",this.handleColumnChanged)),this.cleanups.push(e.eventBus.on("column:resized",this.handleColumnChanged)),this.calculateViewport()}computeColumnWindow(e,t,i){let o={start:0,end:e.length-1,offsetLeft:0,offsetRight:0};if(!this.virtualizeColumns||e.length===0)return o;let n=i>0?i:Rs,r=v=>t.get(v)??0,l=e.reduce((v,b)=>v+r(b),0);if(l<=n)return o;let s=this.scrollLeft,a=this.scrollLeft+n,c=-1,d=-1,h=0,p=[];for(let v=0;v<e.length;v++){p.push(h);let b=h+r(e[v]);b>s&&h<a&&(c===-1&&(c=v),d=v),h=b}c===-1&&(c=e.length-1,d=c),c=Math.max(0,c-this.columnBufferSize),d=Math.min(e.length-1,d+this.columnBufferSize);let g=p[c],y=l-(p[d]+r(e[d]));return{start:c,end:d,offsetLeft:g,offsetRight:y}}computeRowWindow(e,t,i){if(!e){let l=i>0?Math.ceil(i/this.rowHeight):0,s=this.rowHeight>0?Math.floor(this.scrollTop/this.rowHeight):0,a=Math.max(0,s-this.bufferSize);return{startRowIndex:a,endRowIndex:Math.min(t-1,s+l+this.bufferSize),offsetTop:a*this.rowHeight,totalHeight:t*this.rowHeight}}let o=e.indexAt(this.scrollTop),n=e.countToCover(o,i),r=Math.max(0,o-this.bufferSize);return{startRowIndex:r,endRowIndex:Math.min(t-1,o+n+this.bufferSize),offsetTop:e.offsetOf(r),totalHeight:e.total()}}calculateViewport(){let{rows:e}=this.context.store.read("paginated"),{definitions:t,order:i}=this.context.store.read("columns"),o=e.length,n=Je(t,this.containerWidth),r=0;for(let F of n.values())r+=F;let{grandTotal:l}=this.context.store.read("grouped"),s=l?.position==="top"?[l.row,...this.pinnedTopRows]:this.pinnedTopRows,a=l?.position==="bottom"?[...this.pinnedBottomRows,l.row]:this.pinnedBottomRows,c=(s.length+a.length)*this.rowHeight,d=Math.max(0,this.containerHeight-this.headerHeight-c),h=this.variableSource(),p=h?this.rowIndexFor(e,h):null,g=this.computeRowWindow(p,o,d);if(h){let F=h.version;h.ensure(e,g.startRowIndex,g.endRowIndex),h.version!==F&&(p=this.rowIndexFor(e,h),g=this.computeRowWindow(p,o,d))}let{startRowIndex:y,endRowIndex:v,offsetTop:b,totalHeight:f}=g,I=new Map(t.map(F=>[F.id,F])),u=i.filter(F=>I.get(F)?.visible??!0),w=F=>I.get(F)?.pinned??null,k=u.filter(F=>w(F)==="left"),E=u.filter(F=>w(F)==null),M=u.filter(F=>w(F)==="right"),$=[...k,...E,...M],A=[...k,...M].reduce((F,B)=>F+(n.get(B)??0),0),O=this.computeColumnWindow(E,n,this.containerWidth-A),H=E.length===0?$:[...k,...E.slice(O.start,O.end+1),...M],P=e.slice(y,v+1),N=p?Array.from({length:P.length},(F,B)=>p.heightOf(y+B)):null;this.context.store.write("viewport",{visibleRows:P,rowHeights:N,pinnedTopRows:s,pinnedBottomRows:a,visibleColumnIds:$,renderedColumnIds:H,startRowIndex:y,endRowIndex:v,startColumnIndex:k.length+O.start,endColumnIndex:k.length+O.end,leftPinnedCount:k.length,rightPinnedCount:M.length,offsetTop:b,offsetLeft:O.offsetLeft,offsetRight:O.offsetRight,totalHeight:f,totalWidth:r,scrollTop:this.scrollTop,scrollLeft:this.scrollLeft,containerWidth:this.containerWidth,containerHeight:this.containerHeight,rowHeight:this.rowHeight}),this.context.eventBus.emit("viewport:changed",{startRowIndex:y,endRowIndex:v,startColumnIndex:k.length+O.start,endColumnIndex:k.length+O.end})}scrollToRow(e){let{rows:t}=this.context.store.read("paginated"),i=t.length===0?0:Math.min(Math.max(0,e),t.length-1);this.scrollTop=this.offsetForRow(t,i),this.requestScroll(),this.calculateViewport()}requestScroll(){this.context.eventBus.emit("viewport:scrollRequested",{scrollTop:this.scrollTop,scrollLeft:this.scrollLeft})}scrollTo(e){e.top!==void 0&&(this.scrollTop=Math.max(0,e.top)),e.left!==void 0&&(this.scrollLeft=Math.max(0,e.left)),this.requestScroll(),this.calculateViewport()}scrollToColumn(e,t="auto"){let{definitions:i}=this.context.store.read("columns"),o=Je(i,this.containerWidth),n=new Map(i.map(f=>[f.id,f])),r=i.filter(f=>f.visible!==!1).map(f=>f.id),l=f=>n.get(f)?.pinned??null,s=r.filter(f=>l(f)==="left"),a=r.filter(f=>l(f)==null),c=r.filter(f=>l(f)==="right");if(l(e)!=null)return;let d=a.indexOf(e);if(d===-1)return;let h=f=>o.get(f)??0,p=0;for(let f=0;f<d;f++)p+=h(a[f]);let g=h(e),y=[...s,...c].reduce((f,I)=>f+h(I),0),v=Math.max(0,this.containerWidth-y),b;if(t==="start")b=p;else if(t==="end")b=p+g-v;else if(p<this.scrollLeft)b=p;else if(p+g>this.scrollLeft+v)b=p+g-v;else return;this.scrollLeft=Math.max(0,b),this.requestScroll(),this.calculateViewport()}getViewportState(){return this.context.store.read("viewport")}getRowHeight(){return this.rowHeight}offsetForRow(e,t){let i=this.variableSource();return i?this.rowIndexFor(e,i).offsetOf(t):t*this.rowHeight}getTotalHeight(){let{rows:e}=this.context.store.read("paginated"),t=this.variableSource();return t?this.rowIndexFor(e,t).total():e.length*this.rowHeight}getRowAtScrollPosition(e){let t=this.variableSource();if(!t)return Math.floor(e/this.rowHeight);let{rows:i}=this.context.store.read("paginated");return this.rowIndexFor(i,t).indexAt(e)}getScrollPositionForRow(e){let{rows:t}=this.context.store.read("paginated");return this.offsetForRow(t,e)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},he="cell-value",Ps=class{constructor(){this.id=he,this.columnConfigs=new Map}init(e){this.context=e}registerColumnConfig(e,t){this.columnConfigs.set(e,t)}unregisterColumnConfig(e){this.columnConfigs.delete(e)}getColumnConfig(e){return this.columnConfigs.get(e)}getRawValue(e,t){let i=this.columnConfigs.get(t);if(i?.getter)return i.getter(e);let o=this.getField(t);if(o)return oi(e,o)}getDisplayValue(e,t){let i=this.getRawValue(e,t),o=this.columnConfigs.get(t);return o?.formatter?o.formatter(i,e):Mt(i)}getExportValue(e,t){if(Y(e))return t===te||t===e.columnId?e.key:ni(e.aggregates[t]);let i=this.getRawValue(e,t),o=this.columnConfigs.get(t);return o?.exportFormatter?o.exportFormatter(i,e):o?.formatter?o.formatter(i,e):ni(i)}parseValue(e,t){let i=this.columnConfigs.get(t);return i?.parser?i.parser(e):e}setValue(e,t,i){let o=this.columnConfigs.get(t);if(o?.setter)return o.setter(e,i);let n=this.getField(t);return n?As(e,n,i):e}getDisplayRow(e,t){let i={};for(let o of t)i[o]=this.getDisplayValue(e,o);return i}getExportRow(e,t){let i={};for(let o of t)i[o]=this.getExportValue(e,o);return i}getField(e){let{definitions:t}=this.context.store.read("columns");return t.find(i=>i.id===e)?.field}destroy(){this.columnConfigs.clear()}};function oi(e,t){if(e==null||!t)return;let i=t.split("."),o=e;for(let n of i){if(o==null||typeof o!="object")return;o=o[n]}return o}function As(e,t,i){let o=t.split(".");function n(r,l){let s=l[0],a=l.slice(1),c=r!==null&&typeof r=="object"?r:{};return a.length===0?{...c,[s]:i}:{...c,[s]:n(c[s],a)}}return n(e,o)}function ni(e){if(e instanceof Date){if(isNaN(e.getTime()))return"";let t=l=>String(l).padStart(2,"0"),i=e.getFullYear(),o=t(e.getMonth()+1),n=t(e.getDate()),r=`${i}-${o}-${n}`;return e.getHours()!==0||e.getMinutes()!==0||e.getSeconds()!==0||e.getMilliseconds()!==0?`${r}T${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}`:r}return Mt(e)}function Mt(e){if(e==null)return"";if(typeof e=="string")return e;if(typeof e=="number"||typeof e=="boolean")return String(e);if(e instanceof Date)return isNaN(e.getTime())?"":e.toLocaleDateString();try{return JSON.stringify(e)}catch{return""}}var Os="focus",Fs=class{constructor(){this.id=Os,this.cleanups=[],this.handleDataChanged=()=>{let e=this.getFocusedCell();if(!e)return;let t=this.context.getPlugin(re),i=this.getRowIds();if(!(t?t.hasRow(e.rowId):i.includes(e.rowId))){this.clearFocus();return}let o=i.indexOf(e.rowId);o!==-1&&o!==e.rowIndex&&this.context.store.write("focus",{focusedCell:{...e,rowIndex:o}})}}init(e){this.context=e,e.store.write("focus",{focusedCell:null,previousCell:null}),this.cleanups.push(e.eventBus.on("focus:setRequested",t=>{let{cell:i}=t;this.setFocus(i)})),this.cleanups.push(e.eventBus.on("focus:moveRequested",t=>{let{direction:i,editableOnly:o}=t;this.moveFocus(i,o??!1)})),this.cleanups.push(e.eventBus.on("data:set",()=>this.clearFocus())),this.cleanups.push(e.eventBus.on("data:changed",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("pagination:pageChanged",()=>this.clearFocus()))}getFocusedCell(){return this.context.store.read("focus").focusedCell}setFocus(e){let t=this.getFocusedCell();t?.rowId===e.rowId&&t?.columnId===e.columnId||(this.context.store.write("focus",{focusedCell:e,previousCell:t}),this.scrollRowIntoWindow(e.rowId),this.context.eventBus.emit("focus:changed",{cell:e,previousCell:t}))}scrollRowIntoWindow(e){let t=this.context.getPlugin(Dn);if(typeof t?.scrollToRow!="function")return;let{startRowIndex:i,endRowIndex:o}=this.context.store.read("viewport"),n=this.getRowIds().indexOf(e);n!==-1&&(n>=i&&n<=o||t.scrollToRow(n))}clearFocus(){let e=this.getFocusedCell();e&&(this.context.store.write("focus",{focusedCell:null,previousCell:e}),this.context.eventBus.emit("focus:changed",{cell:null,previousCell:e}))}moveFocus(e,t=!1){let i=this.getFocusedCell();if(!i){let n=this.resolveFirst(t);n&&this.setFocus(n);return}let o=this.resolve(i,e,t);o&&this.setFocus(o)}resolve(e,t,i=!1){let o=this.getRowIds(),n=this.getColumnIds(i);if(o.length===0||n.length===0)return null;let r=o.indexOf(e.rowId),l=n.indexOf(e.columnId),s=r===-1?0:r,a=l===-1?0:l;switch(t){case"up":return this.resolveUp(o,n,s,a);case"down":return this.resolveDown(o,n,s,a);case"left":return this.resolveLeft(o,n,s,a);case"right":return this.resolveRight(o,n,s,a);case"next":return this.resolveNext(o,n,s,a);case"prev":return this.resolvePrev(o,n,s,a);case"rowStart":return this.makeCell(o,n,s,0);case"rowEnd":return this.makeCell(o,n,s,n.length-1);case"first":return this.resolveFirst(i);case"last":return this.resolveLast(i)}}resolveUp(e,t,i,o){return i===0?null:this.makeCell(e,t,i-1,o)}resolveDown(e,t,i,o){return i===e.length-1?null:this.makeCell(e,t,i+1,o)}resolveLeft(e,t,i,o){return o===0?null:this.makeCell(e,t,i,o-1)}resolveRight(e,t,i,o){return o===t.length-1?null:this.makeCell(e,t,i,o+1)}resolveNext(e,t,i,o){let n=o+1,r=i;return n>=t.length&&(n=0,r=i+1),r>=e.length?null:this.makeCell(e,t,r,n)}resolvePrev(e,t,i,o){let n=o-1,r=i;return n<0&&(n=t.length-1,r=i-1),r<0?null:this.makeCell(e,t,r,n)}resolveFirst(e){let t=this.getRowIds(),i=this.getColumnIds(e);return t.length===0||i.length===0?null:this.makeCell(t,i,0,0)}resolveLast(e){let t=this.getRowIds(),i=this.getColumnIds(e);return t.length===0||i.length===0?null:this.makeCell(t,i,t.length-1,i.length-1)}getRowIds(){let{rows:e}=this.context.store.read("paginated"),t=this.context.getPlugin(re);return t?e.map(i=>String(t.getIdForData(i)??"")):e.map(i=>String(i.id))}getColumnIds(e){let{definitions:t,order:i}=this.context.store.read("columns"),{visibleColumnIds:o}=this.context.store.read("viewport"),n=o.length>0?[...o]:i.filter(r=>{let l=t.find(s=>s.id===r);return l?l.visible!==!1:!1});return e?n.filter(r=>t.find(l=>l.id===r)?.editable===!0):n}makeCell(e,t,i,o){let n=e[i],r=t[o];if(!n||!r)return null;let l=this.getColumnIds(!1).indexOf(r);return{rowId:n,columnId:r,rowIndex:i,columnIndex:l===-1?o:l}}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.context.store.write("focus",{focusedCell:null,previousCell:null})}},$s="announcement",zs={focusCell:(e,t,i)=>`Row ${e+1}, ${i} column`,sortApplied:(e,t)=>`Sorted by ${e}, ${t==="asc"?"ascending":"descending"}`,sortCleared:e=>`Sort cleared for ${e}`,allSortsCleared:()=>"All sorts cleared",filterApplied:e=>e===1?"1 result found":`${e} results found`,filterCleared:()=>"Filter cleared, showing all rows",searchApplied:(e,t)=>e===1?`1 row matches ${t}`:`${e} rows match ${t}`,searchCleared:()=>"Search cleared, showing all rows",pageChanged:(e,t)=>`Page ${e} of ${t}`,selectionChanged:e=>e===1?"1 row selected":`${e} rows selected`,selectionCleared:()=>"Selection cleared",editStarted:(e,t)=>`Editing ${e}. Current value: ${t||"empty"}`,editCommitted:(e,t)=>`Saved. ${e} updated to ${t||"empty"}`,editCancelled:()=>"Edit cancelled",rowsCopied:(e,t)=>e===1&&t===1?"Cell copied to clipboard":`${e} ${e===1?"row":"rows"} copied to clipboard`,rowsLoaded:(e,t)=>`${e} of ${t} rows loaded`},Bs=class{constructor(e={}){this.id=$s,this.lastAnnouncedSearch="",this.lastAnnouncedFilter=JSON.stringify({}),this.lastAnnouncedSort=JSON.stringify([]),this.announceToggle={polite:!1,assertive:!1},this.messages={...zs,...e.messages},this.toggles={focus:e.announce?.focus??!0,sort:e.announce?.sort??!0,filter:e.announce?.filter??!0,search:e.announce?.search??!0,page:e.announce?.page??!0,selection:e.announce?.selection??!0,edit:e.announce?.edit??!0,clipboard:e.announce?.clipboard??!0,infiniteScroll:e.announce?.infiniteScroll??!0}}init(e){this.context=e,this.subscribe()}subscribe(){let{eventBus:e}=this.context;e.on("focus:changed",t=>{if(!this.toggles.focus)return;let{cell:i}=t;if(!i)return;let o=this.getHeaderById(i.columnId);this.announce(this.messages.focusCell(i.rowIndex,i.columnId,o),"polite")}),e.on("sort:completed",t=>{if(!this.toggles.sort)return;let{sortModel:i}=t,o=JSON.stringify(i);if(o===this.lastAnnouncedSort)return;if(this.lastAnnouncedSort=o,i.length===0){this.announce(this.messages.allSortsCleared(),"polite");return}let n=i[0],r=this.getHeaderById(n.columnId);this.announce(this.messages.sortApplied(r,n.direction),"polite")}),e.on("filter:completed",t=>{if(!this.toggles.filter)return;let{matchCount:i,filterModel:o}=t,n=o?.columns??{},r=JSON.stringify(n);if(r!==this.lastAnnouncedFilter){if(this.lastAnnouncedFilter=r,!(Object.keys(n).length>0)){this.announce(this.messages.filterCleared(),"polite");return}this.announce(this.messages.filterApplied(i),"polite")}}),e.on("search:completed",t=>{if(!this.toggles.search)return;let{matchCount:i,search:o}=t,n=o.trim();if(n!==this.lastAnnouncedSearch){if(this.lastAnnouncedSearch=n,n===""){this.announce(this.messages.searchCleared(),"polite");return}this.announce(this.messages.searchApplied(i,n),"polite")}}),e.on("pagination:pageChanged",t=>{if(!this.toggles.page)return;let{page:i}=t,{totalPages:o}=this.context.store.read("paginated");this.announce(this.messages.pageChanged(i,o),"polite")}),e.on("selection:changed",t=>{if(!this.toggles.selection)return;let{count:i}=t;if(i===0){this.announce(this.messages.selectionCleared(),"polite");return}this.announce(this.messages.selectionChanged(i),"polite")}),e.on("edit:started",t=>{if(!this.toggles.edit)return;let{cell:i,originalValue:o}=t,n=this.getHeaderById(i.columnId);this.announce(this.messages.editStarted(n,String(o??"")),"polite")}),e.on("edit:committed",t=>{if(!this.toggles.edit)return;let{cell:i,newValue:o}=t,n=this.getHeaderById(i.columnId);this.announce(this.messages.editCommitted(n,String(o??"")),"polite")}),e.on("edit:cancelled",()=>{this.toggles.edit&&this.announce(this.messages.editCancelled(),"polite")}),e.on("clipboard:copied",t=>{if(!this.toggles.clipboard)return;let{ok:i,rowCount:o,columnCount:n}=t;i&&this.announce(this.messages.rowsCopied(o,n),"polite")}),e.on("data:rowsAppended",t=>{if(!this.toggles.infiniteScroll)return;let{loadedCount:i,totalCount:o}=t;this.announce(this.messages.rowsLoaded(i,o),"polite")})}announce(e,t="polite"){if(!e)return;this.announceToggle[t]=!this.announceToggle[t];let i=this.announceToggle[t]?e:e+"\u200B";this.context.eventBus.emit("a11y:announce",{message:i,priority:t})}updateMessages(e){this.messages={...this.messages,...e}}updateToggles(e){this.toggles={...this.toggles,...e}}getHeaderById(e){let{definitions:t}=this.context.store.read("columns");return t.find(i=>i.id===e)?.header??e}destroy(){}},Rn="filter",Ns=/^(\d{4})-(\d{2})-(\d{2})$/;function Wt(e){if(e instanceof Date)return e.getTime();if(typeof e=="string"){let t=Ns.exec(e);if(t)return new Date(Number(t[1]),Number(t[2])-1,Number(t[3])).getTime()}return new Date(e).getTime()}var Ls=class{constructor(){this.id=Rn,this.config={},this.filterModel={columns:{}},this.compiledFilters=[],this.setColumnConfigs=new Map,this.warned=new Set,this.cleanups=[],this.handleDataChanged=()=>{this.applyFilters(!1)},this.handleFilterRequested=e=>{this.filterModel=e.filterModel,this.compiledFilters=this.compileFilters(this.filterModel),this.applyFilters(!0)}}configure(e){this.config=e}registerColumnConfig(e,t){this.setColumnConfigs.set(e,t)}getColumnConfig(e){return this.setColumnConfigs.get(e)}init(e){this.context=e,this.cleanups.push(e.eventBus.on("data:set",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("data:changed",this.handleDataChanged)),this.cleanups.push(e.eventBus.on("filter:requested",this.handleFilterRequested)),this.applyFilters()}compileFilters(e){let t=Object.entries(e.columns),i=[];for(let[o,n]of t){let r=this.setColumnConfigs.get(o)?.customFilter,l=r&&!n.customFilter?{...n,customFilter:r}:n,s=l.type==="set"?this.makeSetKeyGetter(o):this.makeColumnGetter(o),a,c;if(l.type==="set")a=new Set(l.values??[]);else if(l.type==="text"){let d=l;if(d.value!==void 0&&d.value!==null){let h=String(d.value);a=this.isCaseSensitive(d)?h:h.toLowerCase()}}else if(l.type==="number"){let d=l;if(a=d.value!==void 0?Number(d.value):void 0,c=d.valueTo!==void 0?Number(d.valueTo):void 0,this.hasInvalidNumericBound(d,a,c)){D(`[EliteGrid] Ignoring number filter on "${o}" \u2014 filter value is not a valid number.`);continue}}else if(l.type==="date"){let d=l;if(a=d.value?Wt(d.value):void 0,c=d.valueTo?Wt(d.valueTo):void 0,this.hasInvalidNumericBound(d,a,c)){D(`[EliteGrid] Ignoring date filter on "${o}" \u2014 filter value is not a valid date.`);continue}}i.push({columnId:o,getter:s,filter:l,resolvedA:a,resolvedB:c})}return i}isCaseSensitive(e){return e.caseSensitive??this.config.caseSensitive??!1}hasInvalidNumericBound(e,t,i){if(e.customFilter||e.operator==="isEmpty"||e.operator==="isNotEmpty")return!1;let o=n=>typeof n=="number"&&Number.isNaN(n);return!!(o(t)||e.operator==="between"&&o(i))}applyFilters(e=!1){let{rows:t}=this.context.store.read("raw"),i=this.compiledFilters.length>0,o=Date.now(),n=i?t.filter(l=>this.rowMatchesAllFilters(l)):t,r=Date.now()-o;this.context.store.write("filtered",{rows:n,matchCount:n.length,filterModel:this.filterModel}),this.context.eventBus.emit("filter:completed",{filterModel:this.filterModel,matchCount:n.length,filterModelChanged:e,_ms:r})}rowMatchesAllFilters(e){for(let t of this.compiledFilters){let i=t.getter(e);if(!this.matchesCompiledFilter(i,t,e))return!1}return!0}matchesCompiledFilter(e,t,i){switch(t.filter.type){case"text":return this.matchesTextFilter(e,t.filter,t.resolvedA,i);case"number":return this.matchesNumberFilter(e,t.filter,t.resolvedA,t.resolvedB,i);case"date":return this.matchesDateFilter(e,t.filter,t.resolvedA,t.resolvedB,i);case"boolean":return this.matchesBooleanFilter(e,t.filter,i);case"set":return this.matchesSetFilter(e,t.filter,t.resolvedA,i);default:return!0}}matchesSetFilter(e,t,i,o){if(t.customFilter)return t.customFilter(e,o);let n=i.has(e);return t.operator==="notIn"?!n:n}matchesTextFilter(e,t,i,o){if(t.customFilter)return t.customFilter(e,o);if(t.operator==="isEmpty")return e==null||String(e).trim()==="";if(t.operator==="isNotEmpty")return e!=null&&String(e).trim()!=="";if(e==null)return!1;let n=this.isCaseSensitive(t),r=String(e),l=n?r:r.toLowerCase(),s=i;switch(t.operator){case"contains":return l.includes(s);case"notContains":return!l.includes(s);case"equals":return l===s;case"notEquals":return l!==s;case"startsWith":return l.startsWith(s);case"endsWith":return l.endsWith(s);default:return!0}}matchesNumberFilter(e,t,i,o,n){if(t.customFilter)return t.customFilter(e,n);if(t.operator==="isEmpty")return e==null;if(t.operator==="isNotEmpty")return e!=null;if(e==null)return!1;let r=Number(e);if(isNaN(r))return!1;let l=i;switch(t.operator){case"equals":return r===l;case"notEquals":return r!==l;case"greaterThan":return r>l;case"greaterThanOrEqual":return r>=l;case"lessThan":return r<l;case"lessThanOrEqual":return r<=l;case"between":return r>=l&&r<=o;default:return!0}}matchesDateFilter(e,t,i,o,n){if(t.customFilter)return t.customFilter(e,n);if(t.operator==="isEmpty")return e==null;if(t.operator==="isNotEmpty")return e!=null;if(e==null)return!1;let r=e instanceof Date?e.getTime():Wt(e);if(isNaN(r))return!1;let l=i,s=d=>{let h=new Date(d);return h.setHours(0,0,0,0),h.getTime()},a=s(r),c=s(l);switch(t.operator){case"equals":return a===c;case"notEquals":return a!==c;case"before":return a<c;case"after":return a>c;case"between":return a>=c&&a<=s(o);default:return!0}}matchesBooleanFilter(e,t,i){return t.customFilter?t.customFilter(e,i):t.operator==="isEmpty"?e==null:t.operator==="isNotEmpty"?e!=null:!!e===t.value}makeColumnGetter(e){let t=this.context.getPlugin(he)?.getColumnConfig(e)?.getter;if(t)return o=>t(o);let i=this.context.store.read("columns").definitions.find(o=>o.id===e);return this.makeGetter(i?.field??e)}makeGetter(e){if(!e.includes("."))return i=>i[e];let t=e.split(".");return i=>{let o=i;for(let n of t){if(o==null)return;o=o[n]}return o}}getRowsExcludingColumn(e){let{rows:t}=this.context.store.read("raw"),i=this.compiledFilters.filter(o=>o.columnId!==e);return i.length===0?t:t.filter(o=>{for(let n of i)if(!this.matchesCompiledFilter(n.getter(o),n,o))return!1;return!0})}makeSetKeyGetter(e){let t=this.setColumnConfigs.get(e);if(t?.valueGetter){let n=t.valueGetter;return r=>String(n(r)??"")}let i=this.context.getPlugin(he);if(t?.hasCellRenderer&&this.warnOnce(`set-renderer:${e}`,`[EliteGrid] The set filter on "${e}" keys off the column's display value, but the column has a display.cellRenderer \u2014 a rendered node has no text, so the list falls back to the raw value stringified. Set \`filter.valueGetter\` on the column to control it.`),!i){let n=this.makeGetter(e);return this.rawSetKey(e,n)}let o=i.getColumnConfig(e);if(!o?.formatter&&!o?.getter){let n=this.fieldFor(e)??e,r=this.makeGetter(n);return this.rawSetKey(e,r)}return n=>i.getDisplayValue(n,e)}rawSetKey(e,t){return Ze()?i=>{let o=t(i);return o!==null&&typeof o=="object"&&!(o instanceof Date)&&this.warnOnce(`set-object:${e}`,`[EliteGrid] The set filter on "${e}" keys off the column's display value, but the value is an object \u2014 the list falls back to the raw value stringified as JSON. Set \`filter.valueGetter\` on the column to control it.`),Mt(o)}:i=>Mt(t(i))}fieldFor(e){return this.context.store.read("columns")?.definitions?.find(t=>t.id===e)?.field}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),D(t))}getFilterModel(){return{...this.filterModel}}setFilterModel(e){this.context.eventBus.emit("filter:requested",{filterModel:e})}setColumnFilter(e,t){let i={columns:{...this.filterModel.columns,[e]:t}};this.setFilterModel(i)}clearColumnFilter(e){let{[e]:t,...i}=this.filterModel.columns;this.setFilterModel({columns:i})}clearAll(){this.setFilterModel({columns:{}})}getMatchCount(){return this.context.store.read("filtered").matchCount}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.compiledFilters=[],this.setColumnConfigs.clear(),this.warned.clear()}},Tn="search",Hs=class{constructor(){this.id=Tn,this.config={},this.search="",this.terms=[],this.columnConfigs=new Map,this.lastRuleWasPhrase=!1,this.textCache=new WeakMap,this.cleanups=[],this.invalidateCache=()=>{this.textCache=new WeakMap},this.handleFilterCompleted=e=>{this.applySearch(e?.filterModelChanged??!1)},this.handleSearchRequested=e=>{let t=e.search??"";t!==this.search&&(this.search=t,this.terms=this.compileTerms(t),this.applySearch(!0))}}configure(e){this.config=e,e.initialSearch&&(this.search=e.initialSearch,this.terms=this.compileTerms(this.search))}registerColumnConfig(e,t){this.columnConfigs.set(e,t),this.textCache=new WeakMap}init(e){this.context=e,this.cleanups.push(e.eventBus.on("filter:completed",this.handleFilterCompleted)),this.cleanups.push(e.eventBus.on("search:requested",this.handleSearchRequested)),this.cleanups.push(e.eventBus.on("data:set",this.invalidateCache),e.eventBus.on("data:changed",this.invalidateCache)),this.applySearch(!1)}compileTerms(e){let t=e.trim();return t===""?[]:(this.config.caseSensitive?t:t.toLowerCase()).split(/\s+/)}applySearch(e){let{rows:t}=this.context.store.read("filtered"),i=this.terms.length>0?this.matchRows(t):t;this.context.store.write("searched",{rows:i,matchCount:i.length,search:this.search}),this.context.eventBus.emit("search:completed",{search:this.search,matchCount:i.length,filterModelChanged:e})}matchRows(e){let t=this.config.matcher;if(t)return e.filter(n=>t(n,this.terms));if(this.terms.length<2){let n=this.terms[0];return this.lastRuleWasPhrase=!0,e.filter(r=>this.getRowText(r).includes(n))}let i=this.terms.join(" "),o=e.filter(n=>this.getRowText(n).includes(i));return o.length>0?(this.lastRuleWasPhrase=!0,o):(this.lastRuleWasPhrase=!1,e.filter(n=>this.matchesAllTerms(this.getRowText(n))))}applyTo(e){if(this.terms.length===0)return e;let t=this.config.matcher;if(t)return e.filter(i=>t(i,this.terms));if(this.lastRuleWasPhrase){let i=this.terms.join(" ");return e.filter(o=>this.getRowText(o).includes(i))}return e.filter(i=>this.matchesAllTerms(this.getRowText(i)))}matchesAllTerms(e){for(let t of this.terms)if(!e.includes(t))return!1;return!0}getRowText(e){let t=typeof e=="object"&&e!==null;if(t){let l=this.textCache.get(e);if(l!==void 0)return l}let i=this.context.getPlugin(he),o=[];for(let l of this.getSearchableColumnIds()){let s=this.columnConfigs.get(l);if(s?.searchText){let a=i?.getRawValue(e,l);o.push(s.searchText(a,e));continue}o.push(i?i.getDisplayValue(e,l):"")}let n=o.join(`
`),r=this.config.caseSensitive?n:n.toLowerCase();return t&&this.textCache.set(e,r),r}getSearchableColumnIds(){let{definitions:e}=this.context.store.read("columns"),t=[];for(let i of e)this.columnConfigs.get(i.id)?.searchable!==!1&&(!i.visible&&!this.config.searchHiddenColumns||t.push(i.id));return t}setSearch(e){this.context.eventBus.emit("search:requested",{search:e??""})}getSearch(){return this.search}getMatchCount(){return this.context.store.read("searched").matchCount}refresh(){this.textCache=new WeakMap,this.applySearch(!1)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnConfigs.clear(),this.textCache=new WeakMap}},Pn="sort",Gs=5,_s=class{constructor(){this.id=Pn,this.config={},this.sortModel=[],this.columnConfigs=new Map,this.cache=new Map,this.cacheKeys=[],this.filteredVersion=0,this.collator=new Intl.Collator(void 0,{numeric:!0}),this.warnedMixedColumns=new Set,this.comparators=new Map,this.cleanups=[],this.handleUpstreamCompleted=e=>{this.filteredVersion++,this.applySort(e?.filterModelChanged??!1)},this.handleSortRequested=e=>{this.sortModel=this.resolveModel(e.sortModel),this.applySort(!1)}}configure(e){this.config=e}init(e){this.context=e,this.cleanups.push(e.eventBus.on("search:completed",this.handleUpstreamCompleted)),this.cleanups.push(e.eventBus.on("sort:requested",this.handleSortRequested)),this.applySort()}registerColumnConfig(e,t){this.columnConfigs.set(e,t)}resolveModel(e){return this.columnConfigs.size===0&&this.comparators.size===0?e:e.map(t=>{let i=this.columnConfigs.get(t.columnId),o=i?.comparator??this.comparators.get(t.columnId);return!i&&!o?t:{...t,...t.comparator===void 0&&o?{comparator:o}:{},...t.nullsFirst===void 0&&i?.nullsFirst!==void 0?{nullsFirst:i.nullsFirst}:{}}})}applySort(e=!1){let{rows:t}=this.context.store.read("searched");if(this.sortModel.length===0){this.context.store.write("sorted",{rows:t,sortModel:[]}),this.context.eventBus.emit("sort:completed",{sortModel:[],rowCount:t.length,filterModelChanged:e});return}let i=this.getCacheKey(),o=this.cache.get(i);if(o){this.context.store.write("sorted",{rows:o,sortModel:this.sortModel}),this.context.eventBus.emit("sort:completed",{sortModel:this.sortModel,rowCount:o.length,fromCache:!0,filterModelChanged:e});return}let n=Date.now(),r=this.performSort(t),l=Date.now()-n;if(this.cache.set(i,r),this.cacheKeys.push(i),this.cacheKeys.length>Gs){let s=this.cacheKeys.shift();this.cache.delete(s)}this.context.store.write("sorted",{rows:r,sortModel:this.sortModel}),this.context.eventBus.emit("sort:completed",{sortModel:this.sortModel,rowCount:r.length,fromCache:!1,filterModelChanged:e,_ms:l})}performSort(e){if(e.length===0)return e;let t=this.config.nullsFirst??!1;if(this.sortModel.length===1){let d=this.sortModel[0],{columnId:h,direction:p}=d,g=d.nullsFirst??t,y=p!=="desc",v=this.makeColumnGetter(h);if(d.comparator){let E=y?1:-1,M=g?-1:1,{comparator:$}=d,A=e.slice();return A.sort((O,H)=>{let P=v(O),N=v(H),F=P==null,B=N==null;if(F||B)return F&&B?0:F?M:-M;try{return $(P,N)*E}catch{return 0}}),A}let{type:b,mixed:f}=this.detectType(e,v);if(f&&this.warnMixedColumn(d.columnId,b),b==="number")return this.numericIndexSort(e,v,y,g);let I=e.slice(),u=y?1:-1,w=g?-1:1;if(b==="string"){let{collator:E}=this;return I.sort((M,$)=>{let A=v(M),O=v($),H=A==null,P=O==null;return H||P?H&&P?0:H?w:-w:E.compare(String(A),String(O))*u}),I}if(b==="boolean")return I.sort((E,M)=>{let $=v(E),A=v(M),O=$==null,H=A==null;return O||H?O&&H?0:O?w:-w:($===A?0:$?1:-1)*u}),I;if(b==="date"){let{toTimestamp:E}=this;return I.sort((M,$)=>{let A=v(M),O=v($),H=A==null?NaN:E(A),P=O==null?NaN:E(O),N=Number.isNaN(H),F=Number.isNaN(P);return N||F?N&&F?0:N?w:-w:(H-P)*u}),I}let{collator:k}=this;return I.sort((E,M)=>{let $=v(E),A=v(M),O=$==null,H=A==null;return O||H?O&&H?0:O?w:-w:k.compare(String($),String(A))*u}),I}let i=this.sortModel.map(d=>this.makeColumnGetter(d.columnId)),o=this.sortModel.map((d,h)=>{let{type:p,mixed:g}=this.detectType(e,i[h]);return g&&this.warnMixedColumn(d.columnId,p),p}),n=this.sortModel.map(d=>d.direction==="desc"?-1:1),r=this.sortModel.map(d=>d.nullsFirst??t?-1:1),{collator:l}=this,{toTimestamp:s}=this,a=this.sortModel,c=e.slice();return c.sort((d,h)=>{for(let p=0;p<a.length;p++){let g=i[p](d),y=i[p](h),v=g==null,b=y==null;if(v||b){let w=r[p];if(!(v&&b))return v?w:-w;continue}let f=a[p];if(f.comparator){try{let w=f.comparator(g,y);if(w!==0)return w*n[p]}catch{}continue}let I=0,u=o[p];if(u==="number"){let w=typeof g=="number"?g:Number(g),k=typeof y=="number"?y:Number(y),E=Number.isNaN(w),M=Number.isNaN(k);E||M?I=E&&M?0:E?1:-1:I=w-k}else if(u==="string")I=l.compare(String(g),String(y));else if(u==="boolean")I=g===y?0:g?1:-1;else if(u==="date"){let w=s(g),k=s(y),E=Number.isNaN(w),M=Number.isNaN(k);E||M?I=E&&M?0:E?1:-1:I=w-k}else I=l.compare(String(g),String(y));if(I!==0)return I*n[p]}return 0}),c}numericIndexSort(e,t,i,o){let n=e.length,r=new Float64Array(n),l=new Uint32Array(n);for(let d=0;d<n;d++){let h=t(e[d]);r[d]=h??NaN,l[d]=d}let s=o?-1:1,a=i?1:-1;l.sort((d,h)=>{let p=r[d],g=r[h],y=isNaN(p),v=isNaN(g);return y||v?y&&v?0:y?s:-s:(p-g)*a});let c=new Array(n);for(let d=0;d<n;d++)c[d]=e[l[d]];return c}detectType(e,t){let i="unknown",o=!1;for(let n=0;n<e.length;n++){let r=t(e[n]);if(r==null)continue;let l;if(r instanceof Date)l="date";else{let s=typeof r;if(s==="number")l="number";else if(s==="string")l="string";else if(s==="boolean")l="boolean";else continue}if(i==="unknown")i=l;else if(i!==l){o=!0;break}}return{type:i,mixed:o}}warnMixedColumn(e,t){this.warnedMixedColumns.has(e)||(this.warnedMixedColumns.add(e),D(`[EliteGrid] Column "${e}" contains mixed value types. Sorting it as "${t}" (from the first value); off-type values are pushed to the end. Supply a custom comparator or clean the data for predictable ordering.`))}toTimestamp(e){return e instanceof Date?e.getTime():typeof e=="number"?e:typeof e=="string"?new Date(e).getTime():NaN}makeColumnGetter(e){let t=this.context.getPlugin(he)?.getColumnConfig(e)?.getter;if(t)return o=>t(o);let i=this.context.store.read("columns").definitions.find(o=>o.id===e);return this.makeGetter(i?.field??e)}makeGetter(e){if(!e.includes("."))return i=>i[e];let t=e.split(".");return i=>{let o=i;for(let n of t){if(o==null)return;o=o[n]}return o}}getCacheKey(){let e="";for(let t of this.sortModel)e+=`${t.columnId}:${t.direction}:${t.nullsFirst??0}|`;return e+=this.filteredVersion,e}registerComparator(e,t){t?this.comparators.set(e,t):this.comparators.delete(e)}getSortModel(){return[...this.sortModel]}setSortModel(e){this.context.eventBus.emit("sort:requested",{sortModel:e})}addSort(e,t,i=!0){if((this.config.multiSort??!0)&&i){let o=this.sortModel.filter(n=>n.columnId!==e);this.setSortModel([...o,{columnId:e,direction:t}])}else this.setSortModel([{columnId:e,direction:t}])}removeSort(e){let t=this.sortModel.filter(i=>i.columnId!==e);this.setSortModel(t)}clearSort(){this.setSortModel([])}cycleSort(e,t=!1){let i=this.sortModel.find(n=>n.columnId===e),o=this.columnConfigs.get(e)?.defaultDirection??this.config.defaultDirection??"asc";i?i.direction===o?this.addSort(e,o==="asc"?"desc":"asc",t):this.removeSort(e):this.addSort(e,o,t)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.cache.clear(),this.cacheKeys=[]}},bi="group",Vs=class{constructor(){this.id=bi,this.config={},this.model=[],this.defaultExpanded=!1,this.explicit=new Map,this.columnConfigs=new Map,this.warned=new Set,this.cleanups=[],this.handleSortCompleted=e=>{this.applyGrouping(e?.filterModelChanged??!1)},this.handleModelRequested=e=>{let t=[...e.model??[]];Qs(t,this.model)||(this.model=t,this.defaultExpanded=this.config.expandedByDefault??!1,this.syncColumns(),this.applyGrouping(!0),this.context.eventBus.emit("group:modelChanged",{model:[...this.model]}))},this.handleExpandRequested=e=>{let{path:t,expanded:i,subtree:o=!1}=e;if(t===null)this.explicit.clear(),this.defaultExpanded=i;else{let n=qt(t);if(!o&&this.resolveExpandedById(n,t.length-1)===i)return;if(this.explicit.set(n,i),o){let r=this.findNode(t);r&&this.markSubtree(r.children,i)}}this.recentExpansion=t!==null&&i?{id:qt(t),at:Date.now()}:null,this.reflatten(),this.context.eventBus.emit("group:expandedChanged",{path:t,expanded:i})},this.lastTree=[],this.lastLeafCount=0,this.lastFilterModelChanged=!1,this.decorations=new WeakMap,this.headings=new Map,this.recentExpansion=null,this.aggregatedCache=null}configure(e){this.config=e,this.model=[...e.model??[]],this.defaultExpanded=e.expandedByDefault??!1}registerColumnConfig(e,t){this.columnConfigs.set(e,t),this.aggregatedCache=null}init(e){this.context=e,this.cleanups.push(e.eventBus.on("sort:completed",this.handleSortCompleted)),this.cleanups.push(e.eventBus.on("group:modelRequested",this.handleModelRequested)),this.cleanups.push(e.eventBus.on("group:expandRequested",this.handleExpandRequested)),this.syncColumns(),this.applyGrouping(!1)}syncColumns(){let e=this.context.getPlugin(Cn);e&&e.applyGroupModel(this.model,{keepGroupedColumns:this.config.keepGroupedColumns,displayType:this.config.displayType,groupColumn:this.config.groupColumn})}findNode(e){let t=this.lastTree,i=null;for(let o of e){if(i=t.find(n=>n.key===o)??null,i===null)return null;t=i.children}return i}markSubtree(e,t){for(let i of e)this.explicit.set(i.id,t),this.markSubtree(i.children,t)}resolveExpandedById(e,t){let i=this.explicit.get(e);if(i!==void 0)return i;let o=this.defaultExpanded;return typeof o=="number"?t<o:o}applyGrouping(e){let{rows:t}=this.context.store.read("sorted");if(this.model.length===0){this.decorations=new WeakMap,this.write(t,[],new Set,0,t.length,this.grandTotalRow(t)),this.emitCompleted(e);return}let i=this.buildTree(t,0,[]);this.lastTree=i,this.lastFilterModelChanged=e,this.flattenAndWrite(i,t.length,e)}reflatten(){this.model.length!==0&&this.flattenAndWrite(this.lastTree,this.lastLeafCount,this.lastFilterModelChanged)}flattenAndWrite(e,t,i){let o=[],n=new Set,r=0,l=new WeakMap,s=new Map,a=null,c=(h,p)=>{h===null||typeof h!="object"||(l.set(h,p),a=h)},d=(h,p,g)=>{for(let y=0;y<h.length;y++){let v=h[y],b=v.level===0?y%2:p,f=this.resolveExpandedById(v.id,v.level);f&&n.add(v.id);let I=this.toGroupRow(v,f);if(o.push(I),s.set(v.id,I),r++,c(I,{depth:v.level,band:b,endsAt:v.level,groupId:g}),f)if(v.children.length>0)d(v.children,b,v.id);else for(let u of v.leaves)o.push(u),c(u,{depth:v.level+1,band:b,endsAt:v.level+1,groupId:v.id});if(a!==null){let u=l.get(a);u!==void 0&&v.level<u.endsAt&&l.set(a,{...u,endsAt:v.level})}}};d(e,0,""),this.decorations=l,this.headings=s,this.lastLeafCount=t,this.write(o,e,n,r,t,this.grandTotalRow(this.allLeaves(e))),this.emitCompleted(i)}allLeaves(e){let t=[];for(let i of e)t.push(...i.leaves);return t}write(e,t,i,o,n,r){this.context.store.write("grouped",{rows:e,tree:t,model:[...this.model],expanded:i,groupCount:o,leafCount:n,grandTotal:r})}emitCompleted(e){let{groupCount:t,leafCount:i}=this.context.store.read("grouped");this.context.eventBus.emit("group:completed",{model:[...this.model],groupCount:t,leafCount:i,filterModelChanged:e})}buildTree(e,t,i){let o=this.model[t],n=new Map;for(let s of e){let a=this.groupKey(s,o),c=n.get(a);c?c.push(s):n.set(a,[s])}let r=[...n.keys()];r.sort(this.keyComparator(o));let l=t===this.model.length-1;return r.map(s=>{let a=n.get(s),c=[...i,s];return{path:c,id:qt(c),columnId:o,key:s,level:t,leaves:a,children:l?[]:this.buildTree(a,t+1,c),aggregates:this.aggregatesFor(a)}})}groupKey(e,t){let i=this.columnConfigs.get(t);if(i?.valueGetter)return String(i.valueGetter(e)??"");let o=this.context.getPlugin(he);if(!o)return"";let n=o.getDisplayValue(e,t);return i?.hasCellRenderer?this.warnOnce(`renderer:${t}`,`[EliteGrid] Grouping by "${t}", which has a display.cellRenderer. A rendered node has no text, so the group key falls back to the raw value stringified. Set \`group.valueGetter\` on the column to control it.`):o.getRawValue(e,t)instanceof Date&&this.warnOnce(`date:${t}`,`[EliteGrid] Grouping by "${t}", which holds Date values. Every distinct date becomes its own group, ordered as a localized string. Set \`group.valueGetter\` to bucket them (e.g. \`(row) => String(row.date.getFullYear())\`).`),n}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),D(t))}keyComparator(e){let t=this.columnConfigs.get(e)?.comparator??An,{sortModel:i}=this.context.store.read("sorted");return i.find(o=>o.columnId===e)?.direction==="desc"?(o,n)=>t(n,o):t}aggregatesFor(e){if(this.aggregatedColumns.length===0)return qs;let t=this.context.getPlugin(he),i={};for(let o of this.aggregatedColumns){let n=this.columnConfigs.get(o).aggregate,r=t?e.map(l=>t.getRawValue(l,o)):[];i[o]=typeof n=="function"?n(r,e):Ks(n,r)}return i}get aggregatedColumns(){if(this.aggregatedCache)return this.aggregatedCache;let e=[];return this.columnConfigs.forEach((t,i)=>{t.aggregate!==void 0&&e.push(i)}),this.aggregatedCache=e,e}grandTotalRow(e){let t=this.config.grandTotal;return t?{row:{[Ut]:!0,path:[],id:js,columnId:"",key:this.config.grandTotalLabel??"Total",level:-1,count:e.length,aggregates:this.aggregatesFor(e),expanded:!0,leaves:e},position:t}:null}toGroupRow(e,t){return{[Ut]:!0,path:e.path,id:e.id,columnId:e.columnId,key:e.key,level:e.level,count:e.leaves.length,aggregates:e.aggregates,expanded:t,leaves:e.leaves}}setModel(e){this.context.eventBus.emit("group:modelRequested",{model:[...e??[]]})}getModel(){return[...this.model]}getExportGroups(){return this.config.exportGroups??!1}getExportRows(e){if(this.model.length===0)return null;let t=[],i=o=>{for(let n of o)if(e&&t.push(this.toGroupRow(n,!0)),n.children.length>0)i(n.children);else for(let r of n.leaves)t.push(r)};return i(this.lastTree),t}setExpanded(e,t,i){this.context.eventBus.emit("group:expandRequested",{path:[...e],expanded:t,subtree:i?.subtree??!1})}decorationFor(e){if(!(e===null||typeof e!="object"))return this.decorations.get(e)}headingById(e){return this.headings.get(e)}ancestorsOf(e){let t=[],i=this.decorationFor(e)?.groupId??"";for(;i!=="";){let o=this.headings.get(i);if(o===void 0)break;t.unshift(o),i=this.decorationFor(o)?.groupId??""}return t}getRecentExpansion(){return this.recentExpansion}expandAll(){this.context.eventBus.emit("group:expandRequested",{path:null,expanded:!0})}collapseAll(){this.context.eventBus.emit("group:expandRequested",{path:null,expanded:!1})}getExpandedPaths(){return[...this.context.store.read("grouped").expanded]}setExpandedPaths(e){this.explicit.clear(),this.defaultExpanded=!1;for(let t of e)this.explicit.set(t,!0);this.reflatten()}getTree(){return this.context.store.read("grouped").tree}refresh(){this.aggregatedCache=null,this.applyGrouping(!1)}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnConfigs.clear(),this.explicit.clear(),this.warned.clear(),this.lastTree=[]}};function Ws(e){return e==null?"":typeof e=="number"?Number.isFinite(e)?e.toLocaleString():"":String(e)}var qs=Object.freeze({}),js="__grand_total__";function qt(e){return e.join("\0")}function Ks(e,t){if(e==="count")return t.length;if(e==="first")return t.length>0?t[0]:void 0;if(e==="last")return t.length>0?t[t.length-1]:void 0;if(e==="min"||e==="max")return Ys(e,t);let i=[];for(let o of t)if(typeof o=="number"&&Number.isFinite(o))i.push(o);else if(typeof o=="string"&&o.trim()!==""){let n=Number(o);Number.isFinite(n)&&i.push(n)}if(i.length!==0)return e==="sum"?i.reduce((o,n)=>o+n,0):i.reduce((o,n)=>o+n,0)/i.length}function Us(e){return e==null?!0:typeof e=="number"?!Number.isFinite(e):typeof e=="string"?e.trim()==="":e instanceof Date?!Number.isFinite(e.getTime()):!1}var Xs=/^[^\d]*[-+]?\d[\d,\s]*(?:\.\d+)?[^\d]*$/;function jt(e){if(typeof e=="number")return e;if(e instanceof Date)return e.getTime();if(typeof e!="string")return NaN;let t=Number(e);return Number.isFinite(t)?t:Xs.test(e)?Number(e.replace(/[^\d.-]/g,"")):NaN}function Ys(e,t){let i=t.filter(r=>!Us(r));if(i.length===0)return;let o=i.every(r=>Number.isFinite(jt(r)))?(r,l)=>jt(r)-jt(l):(r,l)=>An(String(r),String(l)),n=i[0];for(let r=1;r<i.length;r++){let l=o(i[r],n);(e==="min"?l<0:l>0)&&(n=i[r])}return n}function Qs(e,t){if(e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!==t[i])return!1;return!0}function An(e,t){return e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}var xi="pagination",Zs=class{constructor(){this.id=xi,this.currentPage=1,this.pageSize=25,this.enabled=!0,this.cleanups=[],this.handleUpstreamCompleted=e=>{e?.filterModelChanged?this.resetToFirstPage():this.applyPagination()}}configure(e){this.enabled=e.enabled??!0;let t=e.pageSize??25;!Number.isFinite(t)||t<=0?(D(`[EliteGrid] pagination.pageSize (${t}) is invalid \u2014 page size must be a positive integer. Falling back to 25.`),this.pageSize=25):this.pageSize=t}init(e){this.context=e,this.cleanups.push(e.eventBus.on("group:completed",this.handleUpstreamCompleted)),this.applyPagination()}resetToFirstPage(){let e=this.currentPage===1;this.currentPage=1,this.applyPagination(),e||this.context.eventBus.emit("pagination:pageChanged",{page:1,pageSize:this.pageSize})}applyPagination(){let{rows:e}=this.context.store.read("grouped"),t=e.length,i=t===0?0:Math.ceil(t/this.pageSize),o=this.currentPage;i>0&&this.currentPage>i&&(this.currentPage=i);let n=t===0?0:(this.currentPage-1)*this.pageSize+1,r=Math.min(this.currentPage*this.pageSize,t),l=(this.currentPage-1)*this.pageSize,s=l+this.pageSize,a=this.enabled?e.slice(l,s):e;this.context.store.write("paginated",{rows:a,currentPage:this.currentPage,pageSize:this.pageSize,totalPages:i,totalRows:t,startRow:n,endRow:r,hasNextPage:this.currentPage<i,hasPreviousPage:this.currentPage>1}),this.context.eventBus.emit("pagination:dataChanged"),this.currentPage!==o&&this.context.eventBus.emit("pagination:pageChanged",{page:this.currentPage,pageSize:this.pageSize})}setPage(e){let{totalPages:t}=this.context.store.read("paginated"),i=Math.min(Math.max(1,e),Math.max(1,t));i!==this.currentPage&&(this.currentPage=i,this.applyPagination(),this.context.eventBus.emit("pagination:pageChanged",{page:this.currentPage,pageSize:this.pageSize}))}setPageSize(e){if(e<=0){D(`[EliteGrid] setPageSize(${e}) ignored \u2014 page size must be a positive integer.`);return}e!==this.pageSize&&(this.pageSize=e,this.currentPage=1,this.applyPagination(),this.context.eventBus.emit("pagination:pageSizeChanged",{pageSize:e}))}nextPage(){let{hasNextPage:e}=this.context.store.read("paginated");e&&this.setPage(this.currentPage+1)}previousPage(){let{hasPreviousPage:e}=this.context.store.read("paginated");e&&this.setPage(this.currentPage-1)}firstPage(){this.setPage(1)}lastPage(){let{totalPages:e}=this.context.store.read("paginated");this.setPage(e)}getPaginationState(){return this.context.store.read("paginated")}getCurrentPage(){return this.currentPage}getPageSize(){return this.pageSize}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},On="pipeline-bridge",Js=class{constructor(){this.id=On,this.unsubscribes=[]}init(e){let t=e.getPlugin(Rn)!==null,i=e.getPlugin(Tn)!==null,o=e.getPlugin(Pn)!==null,n=e.getPlugin(bi)!==null,r=e.getPlugin(xi)!==null,l=()=>{let{rows:h}=e.store.read("raw");e.store.write("filtered",{rows:h,matchCount:h.length,filterModel:{columns:{}}}),e.eventBus.emit("filter:completed",{filterModel:{columns:{}},matchCount:h.length,filterModelChanged:!1})},s=h=>{let{rows:p}=e.store.read("filtered");e.store.write("searched",{rows:p,matchCount:p.length,search:""}),e.eventBus.emit("search:completed",{search:"",matchCount:p.length,filterModelChanged:h?.filterModelChanged??!1})},a=h=>{let{rows:p}=e.store.read("searched");e.store.write("sorted",{rows:p,sortModel:[]}),e.eventBus.emit("sort:completed",{sortModel:[],rowCount:p.length,fromCache:!1,filterModelChanged:h?.filterModelChanged??!1})},c=h=>{let{rows:p}=e.store.read("sorted");e.store.write("grouped",{rows:p,tree:[],model:[],expanded:new Set,groupCount:0,leafCount:p.length,grandTotal:null}),e.eventBus.emit("group:completed",{model:[],groupCount:0,leafCount:p.length,filterModelChanged:h?.filterModelChanged??!1})},d=()=>{let{rows:h}=e.store.read("grouped");e.store.write("paginated",{rows:h,currentPage:1,pageSize:h.length,totalPages:h.length===0?0:1,totalRows:h.length,startRow:h.length===0?0:1,endRow:h.length,hasNextPage:!1,hasPreviousPage:!1}),e.eventBus.emit("pagination:dataChanged")};t||this.unsubscribes.push(e.eventBus.on("data:set",l),e.eventBus.on("data:changed",l)),i||this.unsubscribes.push(e.eventBus.on("filter:completed",s)),o||this.unsubscribes.push(e.eventBus.on("search:completed",a)),n||this.unsubscribes.push(e.eventBus.on("sort:completed",c)),r||this.unsubscribes.push(e.eventBus.on("group:completed",d)),t?i?o?n?r||d():c():a():s():l()}destroy(){this.unsubscribes.forEach(e=>e()),this.unsubscribes=[]}},ea=typeof globalThis<"u"&&globalThis.console?globalThis.console:{error:()=>{}},Mo=new Set;function Fn(e,t){Mo.has(e)||(Mo.add(e),ea.error(`[EliteGrid] ${e} threw \u2014 the grid carried on without it.`,t))}function Ke(e,t,i){return(...o)=>{try{return t(...o)}catch(n){return Fn(e,n),i(...o)}}}var ta={id:"data-source",key:"dataSource",order:10,create(e){let t=new Es;t.configure({data:e.options.data,dataSource:e.options.dataSource,pageSize:e.options.pagination?.pageSize,rowId:e.options.rowId});let i=e.options.pagination;if(i?.enabled&&typeof i.pageSize=="number"&&i.pageSize>0){let o=i.pageSize,n=t.init.bind(t);t.init=r=>{r.store.write("paginated",{pageSize:o}),n(r)}}return t}},ia={id:"row-model",key:"rowModel",order:20,create(e){let t=new Ss;return t.configure({rowId:e.options.rowId}),t}},oa={id:"column-model",key:"columnModel",order:30,create(e){let t=new ps;return t.configure({columns:xr(e.options.columns,e.options,e.columnIds,e.columnGroupPaths,e.columnGroupShows),groups:e.columnGroups,defaultWidth:150,defaultMinWidth:50,defaultResizable:!0,defaultSortable:e.options.sorting?.enabled??!0,defaultFilterable:e.options.filtering?.enabled??!0}),t}},na={id:"viewport",key:"viewport",order:70,create(e){let t=new Ts;return t.configure({rowHeight:e.options.appearance?.rowHeight??40,headerHeight:e.options.appearance?.headerHeight??44,bufferSize:e.options.scroll?.bufferSize??10,columnBufferSize:e.options.scroll?.columnBufferSize??1,virtualizeColumns:e.options.scroll?.virtualizeColumns??!0,pinnedTopRows:e.options.pinnedRows?.top,pinnedBottomRows:e.options.pinnedRows?.bottom}),t}},ra={id:On,order:65,create(){return new Js}},$n={id:"focus",key:"focus",order:90,create(){return new Fs}},la={id:"announcement",key:"announcement",order:100,create(e){let t=e.options.accessibility;return new Bs({announce:{focus:t?.announceFocus??!0,sort:t?.announceSort??!0,filter:t?.announceFilter??!0,page:t?.announcePage??!0,selection:t?.announceSelection??!0,edit:t?.announceEdit??!0,infiniteScroll:t?.announceRowsLoaded??!0}})}},sa={id:"cell-value",key:"cellValue",order:35,create(){return new Ps},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{if(!(o.value?.getter||o.value?.setter||o.display?.formatter||o.display?.exportFormatter||o.edit?.parser))return;let r=t.columnIds[n],l=s=>s==null?"":String(s);i.registerColumnConfig(r,{getter:o.value?.getter?Ke(`Column "${r}" value.getter`,s=>o.value.getter(s),()=>{}):void 0,setter:o.value?.setter?Ke(`Column "${r}" value.setter`,(s,a)=>o.value.setter(s,a),s=>s):void 0,formatter:o.display?.formatter?Ke(`Column "${r}" display.formatter`,(s,a)=>o.display.formatter(s,a),s=>l(s)):void 0,exportFormatter:o.display?.exportFormatter?Ke(`Column "${r}" display.exportFormatter`,(s,a)=>o.display.exportFormatter(s,a),s=>l(s)):void 0,parser:o.edit?.parser?Ke(`Column "${r}" edit.parser`,s=>o.edit.parser(s),s=>s):void 0})})}},aa=[ta,ia,oa,sa,ra,na,$n,la];function da(e,t,i,o){let n=e.read("filtered"),r=e.read("sorted"),l=e.read("paginated"),s=e.read("viewport");if(o(),t===void 0||!r.rows.includes(t))return!1;let a=c=>c.map(d=>d===t?i:d);return e.write("filtered",{...n,rows:a(n.rows)}),e.write("sorted",{...r,rows:a(r.rows)}),e.write("paginated",{...l,rows:a(l.rows)}),e.write("viewport",{...s,visibleRows:a(s.visibleRows)}),!0}var Do=()=>({added:[],updated:[],removed:[],skipped:[],applied:!1});function ua(e){let t=[],i=null,o=!1,n=()=>{if(i=null,t.length===0)return;let s=t.splice(0,t.length),a=e.applyBatch(s.map(c=>c.tx));s.forEach((c,d)=>c.resolve(a[d]??Do()))},r=null,l={get schedule(){return r},set schedule(s){r=s,s!==null&&(o=!1)},enqueue(s){if(o||l.schedule===null){let[a]=e.applyBatch([s]);return Promise.resolve(a??Do())}return new Promise(a=>{t.push({tx:s,resolve:a}),i===null&&(i=l.schedule(n,e.waitMs))})},flush(){i!==null&&(i(),i=null),n()},hasPending:()=>t.length>0,dispose(){l.flush(),o=!0,l.schedule=null}};return l}function zn(e){let t=e.length;for(let i of e)t+=zn(i.children);return t}function ri(e){if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(ri);if(e&&typeof e=="object"){let t={};for(let[i,o]of Object.entries(e))t[i]=ri(o);return t}return e}function li(e,t){if(e===t)return!0;if(e instanceof Date&&t instanceof Date)return e.getTime()===t.getTime();if(typeof e!="object"||typeof t!="object"||e===null||t===null)return Object.is(e,t);if(Array.isArray(e)!==Array.isArray(t))return!1;let i=Object.keys(e);return i.length!==Object.keys(t).length?!1:i.every(o=>li(e[o],t[o]))}function ca(e){let t=br(e.columns),i={...e,columns:t.columns.map(x=>x.def)},o=ga(e.columns,t.groups.map(x=>x.id)),n=new Cs,r=We(i.columns),l=Nr(i.locale,i.localeStrict);Hr({gridLabel:i.accessibility?.gridLabel,emptyTitle:i.appearance?.emptyState?.title,emptyDescription:i.appearance?.emptyState?.description,filteredEmptyTitle:i.appearance?.filteredEmptyState?.title,filteredEmptyDescription:i.appearance?.filteredEmptyState?.description,searchPlaceholder:i.filtering?.searchPlaceholder},i.locale);let s=ae(i.rowId),a=new Map,c=x=>{a.clear(),x.forEach((C,T)=>{let R=s(C);R!==void 0&&a.set(R,T)})},d=x=>{let C=a.get(x);if(C!==void 0)return n.store.read("raw").rows[C]},h=Is([...aa,...i.modules??[]]);i.modules===void 0&&D(`[EliteGrid] createGrid() was called without a \`modules\` list, so only the built-in core is active \u2014 sorting, filtering, pagination, selection, editing and export are not registered. Upgrading from 0.1.x? Add:

  import { AllModules } from '@elitegrid/react'
  createGrid({ \u2026, modules: [AllModules] })

That restores 0.1.x behaviour exactly. Pass \`modules: []\` to silence this and keep the minimal grid.`);let p={kernel:n,options:i,columnIds:r,columnGroups:t.groups,columnGroupPaths:t.columns.map(x=>x.groupPath),columnGroupShows:t.columns.map(x=>x.groupShow),locale:l,getRowId:x=>s(x),rowById:x=>d(x),rowIndexOf:x=>a.get(x)},g={},y=[];h.forEach(x=>{let C=x.create(p);x.key&&(g[x.key]=C),y.push({module:x,plugin:C}),n.register(C)}),n.init(),c(n.store.read("raw").rows),n.store.subscribe("raw",()=>{c(n.store.read("raw").rows)}),y.forEach(({module:x,plugin:C})=>x.wire?.(C,p));let v=g;i.modules!==void 0&&pa(i,v),Pr(i),ll(i),ha(i);let b=0;n.eventBus.on("focus:moveRequested",x=>{x.editableOnly&&b++}),n.eventBus.on("focus:changed",x=>{if(b<=0)return;b--;let{cell:C}=x;C&&n.eventBus.emit("edit:startRequested",{cell:C})});let f=!1;n.eventBus.on("data:rowUpdated",x=>{let{rowId:C,columnId:T,newValue:R}=x,{definitions:L}=n.store.read("columns");if(!L.find(oe=>oe.id===T))return;let{rows:V}=n.store.read("raw"),q=a.get(C);if(q===void 0){let oe=n.get(re)?.getRowData(C);if(oe!=null){let fe=V.indexOf(oe);fe!==-1&&(q=fe)}}if(q===void 0)return;let X=[...V],ie=X[q];X[q]=v.cellValue.setValue(ie,T,R),n.store.write("raw",{rows:X}),n.get(re)?.adoptRowData(C,X[q]),f=da(n.store,ie,X[q],()=>n.eventBus.emit("data:changed",{}))}),n.eventBus.on("filter:completed",()=>{f=!1}),n.eventBus.on("sort:completed",()=>{f&&(f=!1,Promise.resolve().then(()=>n.eventBus.emit("data:changed",{})))});let I=v.edit;if(I){let x=!1,C=!1,T=L=>{let V=n.get(re)?.getIdForData(L);return V!=null?String(V):s(L)},R=L=>{C||(C=L),!(x||!n.store.read("editing").isEditing)&&(x=!0,Promise.resolve().then(()=>{x=!1;let V=C;C=!1;let{isEditing:q,editingCell:X}=n.store.read("editing");if(!q||!X)return;let ie=n.store.read("viewport").visibleColumnIds.includes(X.columnId),oe=(v.group?.getModel().length??0)>0,fe=!V||(oe?n.store.read("sorted").rows:n.store.read("paginated").rows).some(de=>T(de)===X.rowId);if(ie&&fe)return;let Xe=de=>{let _i=de.cell;return _i?.rowId===X.rowId&&_i?.columnId===X.columnId},it=[],zt=()=>it.splice(0).forEach(de=>de());it.push(n.eventBus.on("edit:committed",de=>Xe(de)&&zt()),n.eventBus.on("edit:cancelled",de=>Xe(de)&&zt()),n.eventBus.on("edit:validationFailed",de=>{Xe(de)&&(zt(),I.cancelEdit())})),I.commitEdit()}))};n.store.subscribe("paginated",()=>R(!0)),n.store.subscribe("viewport",()=>R(!1))}let u=[];n.eventBus.on("sort:completed",x=>{let C=(x.sortModel??[]).map(({columnId:T,direction:R})=>({columnId:T,direction:R}));li(C,u)||(u=C,i.events?.onSortChange?.(C))});let w={columns:{}};n.eventBus.on("filter:completed",x=>{let C=x.filterModel??{};li(C,w)||(w=ri(C),i.events?.onFilterChange?.(C))}),v.search&&n.eventBus.on("search:completed",x=>{let C=x;i.events?.onSearchChange?.(C.search??"",C.matchCount??0)}),n.eventBus.on("group:modelChanged",x=>{let C=x;i.events?.onGroupModelChange?.(C.model??[])}),n.eventBus.on("group:expandedChanged",x=>{let C=x;i.events?.onGroupExpand?.(C.path??null,C.expanded??!1)}),n.eventBus.on("edit:started",x=>{let C=x;i.events?.onEditStart?.(C.cell.rowId,C.cell.columnId)}),n.eventBus.on("edit:committed",x=>{let C=x;i.events?.onEditCommit?.(C.cell.rowId,C.cell.columnId,C.newValue)}),n.eventBus.on("edit:cancelled",x=>{let C=x;i.events?.onEditCancel?.(C.cell.rowId,C.cell.columnId)});let k=v.selection;k&&n.eventBus.on("selection:changed",()=>{let x=i.events?.onSelectionChange;if(!x)return;let C=new Set(k.getSelectedIds()),{rows:T}=n.store.read("raw"),R=T.filter(L=>{let V=s(L);return V!==void 0&&C.has(V)});x(R)}),n.eventBus.on("pagination:pageChanged",x=>{let C=x;i.events?.onPageChange?.(C.page,C.pageSize)}),n.eventBus.on("pagination:pageSizeChanged",x=>{let C=x,{currentPage:T}=n.store.read("paginated");i.events?.onPageChange?.(T,C.pageSize)}),n.eventBus.on("column:resized",x=>{let C=x;i.events?.onColumnResize?.(C.columnId,C.width)}),n.eventBus.on("column:reordered",x=>{let C=x;i.events?.onColumnReorder?.(C.columnIds)}),n.eventBus.on("column:visibilityChanged",x=>{let C=x;i.events?.onColumnVisibilityChange?.(C.columnId,C.visible)}),n.eventBus.on("column:groupCollapsed",x=>{let C=x;i.events?.onColumnGroupCollapse?.(C.groupId,C.collapsed)}),n.eventBus.on("viewport:scrollChanged",x=>{let C=x;i.events?.onScrollChange?.(C.scrollTop,C.scrollLeft)}),n.eventBus.on("clipboard:copied",x=>{i.events?.onCopy?.(x)}),n.eventBus.on("data:rowAdded",x=>{let C=x;C.appended||i.events?.onRowAdd?.(C.row)}),n.eventBus.on("data:rowDeleted",x=>{let C=x;i.events?.onRowDelete?.(C.rowId)}),n.eventBus.on("data:rowUpdated",x=>{let C=x;C.changes!==void 0&&i.events?.onRowUpdate?.(C.rowId,C.changes)}),n.eventBus.on("data:rowsAppended",x=>{let C=x;i.events?.onLoadMore?.({page:C.page,loadedCount:C.loadedCount,totalCount:C.totalCount})});let E=!1;n.eventBus.on("data:loadMoreError",x=>{let C=x;if(i.events?.onLoadMoreError===void 0){E||(E=!0,D(`[EliteGrid] Page ${C.page} failed to load and no \`events.onLoadMoreError\` is wired, so the grid shows nothing: the loaded rows stay, the loading row disappears and there is no error overlay by design. Wire onLoadMoreError and render a retry that calls api.loadMore() \u2014 it re-requests the same page. Cause: ${C.error.message}`));return}i.events.onLoadMoreError({error:C.error,page:C.page})}),n.eventBus.on("data:transactionApplied",x=>{i.events?.onTransaction?.(x)}),n.eventBus.on("data:rowOrderChanged",x=>{let C=i.events?.onRowOrderChanged;if(!C)return;let T=x,R=n.store.read("raw").rows,L=T.rowIds[0];if(L===void 0)return;let V=R[T.toIndex];V!==void 0&&C({rows:R,row:V,rowId:L,fromIndex:T.fromIndex,toIndex:T.toIndex,source:T.source})});let M=on(i),$=Br(M),A=new Map,O=new Map;{let x=We(i.columns);i.columns.forEach((C,T)=>{let R=Ar(C,M);if(R===!1)return;let L=x[T];if(L===void 0)return;let V=A.get(C.field);V===void 0?A.set(C.field,[{id:L,mode:R}]):V.push({id:L,mode:R});let q=C.field.indexOf(".");if(q<=0)return;let X=C.field.slice(0,q),ie=O.get(X),oe={id:L,mode:R,field:C.field};ie===void 0?O.set(X,[oe]):ie.push(oe)})}(A.size>0||O.size>0)&&n.eventBus.on("data:rowUpdated",x=>{let C=x;if(C.changes!==void 0){Object.keys(C.changes).forEach(R=>{let L=O.get(R);L!==void 0&&L.forEach(({id:ie,mode:oe,field:fe})=>{let Xe=oi(C.previous,fe),it=oi(C.changes,fe);C.previous!==void 0&&Object.is(Xe,it)||$.flash(C.rowId,ie,oe==="up-down"?Lt(Xe,it,ie):"neutral")});let V=A.get(R);if(V===void 0)return;let q=C.previous?.[R],X=C.changes?.[R];C.previous!==void 0&&Object.is(q,X)||V.forEach(({id:ie,mode:oe})=>{let fe=oe==="up-down"?Lt(q,X,ie):"neutral";$.flash(C.rowId,ie,fe)})});return}if(!M.onEdit||C.columnId===void 0)return;let T=[...A.values()].flat().find(R=>R.id===C.columnId);T!==void 0&&$.flash(C.rowId,T.id,T.mode==="up-down"?Lt(C.oldValue,C.newValue,T.id):"neutral")});let H=[];{let x=We(i.columns);i.columns.forEach((C,T)=>{if(C.display?.wrap!==!0)return;let R=x[T];R!==void 0&&H.push({id:R,hasRenderer:C.display?.cellRenderer!==void 0})})}let P=bl(xl(i.rowDetail,i.rowDetail?.renderer!==void 0)),N=i.appearance?.maxRowHeight,F=i.appearance?.rowHeight??40;N!=null&&N>0&&N<F&&D(`[EliteGrid] appearance.maxRowHeight (${N}px) is below appearance.rowHeight (${F}px), so the cap wins and every row paints at ${N}px \u2014 shorter than the height you asked for. rowHeight is a FLOOR once auto-height is on and maxRowHeight is the ceiling above it; set the cap higher than the floor, or lower the floor.`);let B=wl({baseHeight:i.appearance?.rowHeight??40,maxHeight:i.appearance?.maxRowHeight,getRowHeight:i.appearance?.getRowHeight,wrapColumns(){let{definitions:x}=n.store.read("columns"),{containerWidth:C}=n.store.read("viewport"),T=Je(x,C),R=[];for(let{id:L,hasRenderer:V}of H){let q=T.get(L);q===void 0||q<=0||R.push({id:L,width:q,hasRenderer:V})}return R},getDisplayValue:(x,C)=>v.cellValue.getDisplayValue(x,C),rowIdOf:x=>Y(x)?x.id:s(x),rowExists:x=>{if(a.has(x))return!0;let{pinnedTopRows:C,pinnedBottomRows:T}=n.store.read("viewport"),R=V=>V.some(q=>(Y(q)?q.id:s(q))===x);if(R(C)||R(T))return!0;let L=n.store.read("grouped");return L.groupCount>0&&R(L.rows)},detail:{get version(){return P.version},get anyExpanded(){return P.anyExpanded},panelHeightFor:x=>P.panelHeightFor(x)}},H.length>0);if(v.viewport.setRowHeightSource(B.source),!B.source.uniform){let x=()=>{B.invalidateAll(),v.viewport.setRowHeightSource(B.source)};n.eventBus.on("column:resized",x);let C=-1;n.eventBus.on("viewport:containerResized",T=>{let R=T?.width;typeof R!="number"||R===C||(C=R,x())}),n.eventBus.on("column:visibilityChanged",x),n.eventBus.on("data:rowUpdated",T=>{let R=T;typeof R?.rowId=="string"&&B.invalidateRows([R.rowId])}),n.eventBus.on("data:set",x)}if(P.enabled){let x=i.rowDetail?.defaultExpanded;if(x&&x.length>0){let T=new Set;for(let L of n.store.read("raw").rows){let V=s(L);V!==void 0&&T.add(V)}let R=x.filter(L=>T.has(L));R.length!==x.length&&D(`[EliteGrid] rowDetail.defaultExpanded named ${x.length-R.length} row id(s) that are not in the data: ${x.filter(L=>!T.has(L)).join(", ")}. They were dropped. Check the ids against \`rowId\` \u2014 defaultExpanded is row ids, not row indices.`),R.length>0&&(P.restore(R),v.viewport.setRowHeightSource(B.source))}let C=()=>{n.store.write("viewport",{expandedRows:new Set(P.expandedIds())})};C(),n.eventBus.on("rowDetail:expandedChanged",C),n.eventBus.on("rowDetail:expandRequested",T=>{let R=T?.rowId;if(typeof R!="string")return;let L=!P.isExpanded(R);if(!P.setExpanded(R,L))return;v.viewport.setRowHeightSource(B.source),n.eventBus.emit("rowDetail:expandedChanged",{rowId:R,expanded:L});let V=n.store.read("paginated").rows.findIndex(X=>s(X)===R),q=L?l.rowExpanded(V+1):l.rowCollapsed(V+1);n.eventBus.emit("a11y:announce",{message:q})}),n.eventBus.on("data:set",()=>{let T=n.store.read("raw").rows,R=new Set;for(let L of T){let V=s(L);V!==void 0&&R.add(V)}P.pruneTo(R)&&(v.viewport.setRowHeightSource(B.source),C())}),n.eventBus.on("data:rowDeleted",T=>{let R=T?.rowId;typeof R!="string"||!P.isExpanded(R)||(P.setExpanded(R,!1),v.viewport.setRowHeightSource(B.source),C())})}let W=Tl(Rl(i.rowDrag),{state:()=>({sortActive:(v.sort?.getSortModel().length??0)>0,groupingActive:(v.group?.getModel().length??0)>0,streaming:i.dataSource!==void 0}),rawRows:()=>n.store.read("raw").rows,displayIds:()=>n.store.read("paginated").rows.filter(x=>!Y(x)).map(x=>s(x)??""),idOf:x=>s(x)??"",commit:(x,C)=>v.dataSource.moveRows(x,C),freezeSortedOrder:()=>{let x=n.store.read("sorted").rows,C=new Set(x),T=n.store.read("raw").rows.filter(R=>!C.has(R));v.dataSource.setRowOrder([...x,...T]),v.sort?.clearSort()},onMoved:x=>{n.eventBus.emit("data:rowOrderChanged",{rowIds:[x.rowId],fromIndex:x.fromIndex,toIndex:x.toIndex,source:x.source})},announce:x=>{n.eventBus.emit("a11y:announce",{message:x})}},{grabbed:(x,C)=>l.rowGrabbed(x,C),movedTo:(x,C)=>l.rowMovedTo(x,C),dropped:(x,C)=>l.rowDropped(x,C),cancelled:(x,C)=>l.rowDragCancelled(x,C)});return v.export&&n.eventBus.on("export:completed",x=>{let{rowCount:C,format:T}=x;n.eventBus.emit("a11y:announce",{message:l.rowsExported(C,T)})}),v.group&&n.eventBus.on("group:expandedChanged",x=>{let{path:C,expanded:T}=x;if(C!==null)return;let R=zn(n.store.read("grouped").tree);n.eventBus.emit("a11y:announce",{message:T?l.groupsExpanded(R):l.groupsCollapsed(R)})}),{kernel:n,plugins:v,flash:$,rowHeight:B,rowDetail:P,rowDrag:W,options:i,columnGroups:o,autoSize:Jr(),locale:l,transactions:ua({applyBatch:x=>v.dataSource.applyTransactionBatch(x),waitMs:i.transactions?.waitMs??50}),ready:pl(()=>i.events?.onReady)}}function ha(e){let t=[];e.filtering?.showIconOnHover!==void 0&&t.push("filtering.showIconOnHover"),e.columnMenu?.showOnHover!==void 0&&t.push("columnMenu.showOnHover"),t.length!==0&&D(`[EliteGrid] \`${t.join("` and `")}\` ${t.length>1?"are":"is"} deprecated and ignored. The header's controls always reveal on hover, on keyboard focus and on coarse pointers \u2014 the behaviour the flag used to opt into \u2014 so that the column label gets the full cell width. Remove ${t.length>1?"them":"it"}.`)}function pa(e,t){let i=(o,n)=>D(`[EliteGrid] \`${o}\` is configured but ${n} is not in the \`modules\` list, so it has no effect. Add ${n} to enable it.`);e.pagination?.enabled&&!t.pagination&&i("pagination.enabled","PaginationModule"),e.selection?.mode&&e.selection.mode!=="none"&&!t.selection&&i("selection.mode","SelectionModule"),t.search||(e.filtering?.searchBar?i("filtering.searchBar","SearchModule"):e.filtering?.search&&i("filtering.search","SearchModule")),t.filter||(e.filtering?.floatingFilters?i("filtering.floatingFilters","FilterModule"):e.columns.some(o=>o.filter?.floating)?i("column.filter.floating","FilterModule"):e.columns.some(o=>o.filter)&&i("column.filter","FilterModule")),e.editing?.enabled&&!t.edit&&i("editing.enabled","EditModule"),!t.edit&&e.columns.some(o=>o.edit?.enabled)&&i("column.edit.enabled","EditModule"),e.grouping?.model?.length&&!t.group&&i("grouping.model","GroupModule"),e.export&&!t.export&&i("export","ExportModule"),e.infiniteScroll&&!t.infiniteScroll&&i("infiniteScroll","InfiniteScrollModule"),t.infiniteScroll&&e.dataSource===void 0&&D("[EliteGrid] InfiniteScrollModule is registered but no `dataSource` was passed, so there is nothing to fetch further pages from. Infinite scroll needs `dataSource: { getRows }`; a static `data` array is already fully loaded.")}function ga(e,t){let i=new Map;if(t.length===0)return i;let o=0,n=r=>{for(let l of r){if(!Xt(l))continue;let s=t[o++];s!==void 0&&i.set(s,l),n(l.children)}};return n(e),i}function Ft(e){let{plugins:t,kernel:i,options:o}=e,n=ae(o.rowId),r=u=>i.store.read(u).rows,l=u=>n(u)??"",s=u=>{let w=t.rowModel.getIdForData(u);return w!=null?String(w):n(u)},a=(u,w)=>t.rowModel.hasRow(u)?!0:(D(`[EliteGrid] ${w}(): no row with id "${u}" \u2014 ignored.`),!1),c=We(o.columns),d=new Map(c.map((u,w)=>[u,o.columns[w]])),h=u=>i.store.read("columns").definitions.find(w=>w.id===u),p=(u,w)=>h(u)?!0:(D(`[EliteGrid] ${w}(): no column with id "${u}" \u2014 ignored.`),!1),g=u=>{let w={};if(u&&typeof u=="object"){let E=u;"columns"in E&&!h("columns")?w=E.columns??{}:Object.keys(E).length>0&&(D("[EliteGrid] setFilterModel(): expected { columns: { [columnId]: filter } } \u2014 treating the argument as the per-column map."),w=E)}let k={};for(let[E,M]of Object.entries(w))p(E,"setFilterModel")&&M&&(k[E]=M);return{columns:k}},y=(u,w)=>{D(`[EliteGrid] api.${u}() did nothing: ${w} is not registered. Add it to the \`modules\` list passed to createGrid().`)},v=u=>{D(`[EliteGrid] api.${u}() did nothing: no rowDetail.renderer is configured, so there is no panel to open. Pass \`rowDetail: { renderer }\` to createGrid().`)},b=u=>{let w=e.rowDetail.config.isExpandable;if(!w)return!0;let k=r("raw").find(E=>l(E)===u);return k===void 0||w(k)},f=(u,w)=>{D(`[EliteGrid] api.${u}('${w}') did nothing: rowDetail.isExpandable returned false for that row, so it has no chevron and cannot be opened. Opening it anyway would leave a panel the user cannot close.`)},I=(u,w)=>{t.viewport.setRowHeightSource(e.rowHeight.source),i.eventBus.emit("rowDetail:expandedChanged",{rowId:u,expanded:w})};return{setData:u=>{if(!Array.isArray(u)){D(`[EliteGrid] setData(): expected an array of rows, got ${u} \u2014 ignored.`);return}t.dataSource.setData(u)},getData:()=>r("raw"),getDisplayedRows:()=>r("paginated"),refreshData:async()=>{await t.dataSource.load();let{error:u}=i.store.read("raw");if(u)throw u},loadMore:async()=>{if(!t.infiniteScroll){y("loadMore","InfiniteScrollModule");return}await t.infiniteScroll.loadMore()},hasMoreRows:()=>t.infiniteScroll?.hasMoreRows()??!1,getLoadedRowCount:()=>t.dataSource.getLoadedRowCount(),getTotalRowCount:()=>i.store.read("raw").totalCount,getPinnedRows:u=>t.viewport.getPinnedRows(u),setPinnedRows:(u,w)=>t.viewport.setPinnedRows(u,w),addRow:(u,w)=>{if(u==null||typeof u!="object"){D(`[EliteGrid] addRow(): expected a row object, got ${u} \u2014 ignored.`);return}t.dataSource.addRow(u,w)},updateRow:(u,w)=>{if(u!==""&&!a(u,"updateRow"))return;let k=u!==""?t.rowModel.getRowData(u):null;if(k&&w&&typeof w=="object"){let E=n(k),M=n({...k,...w});if(E!==void 0&&M!==E){D(`[EliteGrid] updateRow(): changes would change the row id from "${E}" to "${M}" \u2014 ignored. Row ids are fixed; use deleteRow() then addRow().`);return}}t.dataSource.updateRow(u,w)},deleteRow:u=>{u!==""&&!a(u,"deleteRow")||t.dataSource.deleteRow(u)},deleteRows:u=>{t.dataSource.applyTransaction({remove:u})},applyTransaction:u=>(e.transactions.hasPending()&&e.transactions.flush(),t.dataSource.applyTransaction(u)),applyTransactionAsync:u=>e.transactions.enqueue(u),flushTransactions:()=>e.transactions.flush(),setColumnVisible:(u,w)=>t.columnModel.setVisible(u,w),setColumnWidth:(u,w)=>{if(!Number.isFinite(w)){D(`[EliteGrid] setColumnWidth(): width must be a finite number, got ${w} \u2014 ignored.`);return}t.columnModel.setWidth(u,w)},setColumnPinned:(u,w)=>t.columnModel.setPinned(u,w),moveRow:(u,w)=>{e.rowDrag.move([u],w)},moveRows:(u,w)=>{e.rowDrag.move(u,w)},getRowOrder:()=>r("raw").map(u=>l(u)),moveColumn:(u,w)=>t.columnModel.moveColumn(u,w),getAllColumns:()=>o.columns,getVisibleColumns:()=>t.columnModel.getVisibleColumns().map(u=>d.get(u.id)).filter(u=>u!==void 0),getColumnState:()=>t.columnModel.getColumnState(),applyColumnState:u=>{let w=()=>{let{definitions:$,order:A}=i.store.read("columns");return{order:[...A],byId:new Map($.map(O=>[O.id,{width:O.width,visible:O.visible,pinned:O.pinned}]))}},k=w(),E=u.flatMap($=>{let A=h($.columnId);if(!A)return D(`[EliteGrid] applyColumnState(): no column with id "${$.columnId}" \u2014 skipped.`),[];let{flex:O,width:H,...P}=$,N=O!=null&&A.width==null,F=typeof H=="number"&&Number.isFinite(H),B={...P};return!N&&F&&(B.width=Math.min(A.maxWidth??1/0,Math.max(A.minWidth??0,H))),[B]});t.columnModel.applyColumnState(E);let M=w();for(let[$,A]of M.byId){let O=k.byId.get($);O&&(O.visible!==A.visible&&i.eventBus.emit("column:visibilityChanged",{columnId:$,visible:A.visible}),O.pinned!==A.pinned&&i.eventBus.emit("column:pinnedChanged",{columnId:$,pinned:A.pinned}),O.width!==A.width&&A.width!=null&&i.eventBus.emit("column:resized",{columnId:$,width:A.width}))}M.order.join("\0")!==k.order.join("\0")&&i.eventBus.emit("column:reordered",{columnIds:M.order})},setColumnGroupCollapsed:(u,w)=>t.columnModel.setGroupCollapsed(u,w),getColumnGroups:()=>t.columnModel.getColumnGroups(),autoSizeColumns:u=>un(e,u),sizeColumnsToFit:()=>hl(e),getRowHeight:u=>e.rowHeight.heightForId(u),setRowHeight:(u,w)=>{e.rowHeight.setOverride(u,w),t.viewport.setRowHeightSource(e.rowHeight.source)},resetRowHeights:()=>{e.rowHeight.invalidateAll(),t.viewport.setRowHeightSource(e.rowHeight.source)},expandRow:u=>{if(!e.rowDetail.enabled)return v("expandRow");if(!b(u))return f("expandRow",u);e.rowDetail.setExpanded(u,!0)&&I(u,!0)},collapseRow:u=>{e.rowDetail.setExpanded(u,!1)&&I(u,!1)},toggleRowExpanded:u=>{if(!e.rowDetail.enabled)return v("toggleRowExpanded");let w=!e.rowDetail.isExpanded(u);if(w&&!b(u))return f("toggleRowExpanded",u);e.rowDetail.setExpanded(u,w)&&I(u,w)},isRowExpanded:u=>e.rowDetail.isExpanded(u),getExpandedRows:()=>e.rowDetail.expandedIds(),expandAllRows:()=>{if(!e.rowDetail.enabled)return v("expandAllRows");let u=i.store.read("paginated").rows;e.rowDetail.expandAll(u,w=>n(w))&&I(null,!0)},collapseAllRows:()=>{e.rowDetail.collapseAll()&&I(null,!1)},setSortModel:u=>{if(!t.sort)return y("setSortModel","SortModule");if(!Array.isArray(u)){D(`[EliteGrid] setSortModel(): expected an array, got ${u} \u2014 clearing the sort.`),t.sort.setSortModel([]);return}t.sort.setSortModel(u.filter(w=>p(w?.columnId,"setSortModel")))},getSortModel:()=>t.sort?.getSortModel()??[],clearSort:()=>t.sort?.clearSort(),setFilterModel:u=>{if(!t.filter)return y("setFilterModel","FilterModule");t.filter.setFilterModel(g(u))},getFilterModel:()=>t.filter?.getFilterModel()??{},setColumnFilter:(u,w)=>{if(!t.filter)return y("setColumnFilter","FilterModule");if(p(u,"setColumnFilter")){if(w==null){D(`[EliteGrid] setColumnFilter("${u}", null) is not a way to remove a filter \u2014 use clearColumnFilter("${u}"). Clearing it for you.`),t.filter.clearColumnFilter(u);return}t.filter.setColumnFilter(u,w)}},clearColumnFilter:u=>t.filter?.clearColumnFilter(u),getColumnValues:u=>t.filter?wn(e,u):(y("getColumnValues","FilterModule"),Promise.resolve([])),clearFilters:()=>t.filter?.clearAll(),setSearch:u=>{if(!t.search)return y("setSearch","SearchModule");t.search.setSearch(u)},getSearch:()=>t.search?.getSearch()??"",setGroupModel:u=>{if(!t.group)return y("setGroupModel","GroupModule");t.group.setModel(u)},getGroupModel:()=>t.group?.getModel()??[],setGroupExpanded:(u,w)=>{if(!t.group)return y("setGroupExpanded","GroupModule");t.group.setExpanded(u,w)},expandAllGroups:()=>{if(!t.group)return y("expandAllGroups","GroupModule");t.group.expandAll()},collapseAllGroups:()=>{if(!t.group)return y("collapseAllGroups","GroupModule");t.group.collapseAll()},selectRow:u=>{if(!t.selection)return y("selectRow","SelectionModule");a(u,"selectRow")&&t.selection.selectRow(u)},deselectRow:u=>t.selection?.deselectRow(u),toggleRow:u=>{if(!t.selection)return y("toggleRow","SelectionModule");a(u,"toggleRow")&&t.selection.toggleRow(u)},selectAll:()=>{if(!t.selection)return y("selectAll","SelectionModule");t.selection.selectAll()},deselectAll:()=>t.selection?.deselectAll(),isRowSelected:u=>t.rowModel.hasRow(u)&&(t.selection?.isSelected(u)??!1),getSelectedRows:()=>{if(!t.selection)return[];let u=new Set(t.selection.getSelectedIds()),w=M=>u.has(s(M)??""),k=r("sorted").filter(w);if(k.length>=u.size)return k;let E=new Set(k);return k.concat(r("raw").filter(M=>!E.has(M)&&w(M)))},getSelectedIds:()=>new Set(t.selection?.getSelectedIds()??[]),startEditing:(u,w)=>{let k=t.edit;if(!k)return y("startEditing","EditModule");let E=r("paginated"),M=E.findIndex(P=>s(P)===u),{definitions:$}=i.store.read("columns"),A=$.findIndex(P=>P.id===w);if(A===-1){D(`[EliteGrid] startEditing(): no column with id "${w}" \u2014 ignored.`);return}if(M===-1){D(`[EliteGrid] startEditing(): row "${u}" is not on the current page (or does not exist) \u2014 ignored. Use scrollToRow() to bring it into view first.`);return}if(o.editing?.enabled===!1){D("[EliteGrid] startEditing(): editing.enabled is false for this grid \u2014 ignored.");return}let O=d.get(w)?.edit?.enabled;if(typeof O=="function"&&!O(E[M])){D(`[EliteGrid] startEditing(): edit.enabled(row) returned false for row "${u}" in column "${w}" \u2014 ignored.`);return}let H={rowId:u,columnId:w,rowIndex:M,columnIndex:A};i.eventBus.emit("focus:setRequested",{cell:H}),k.startEdit(H)},stopEditing:(u=!0)=>{t.edit&&(u?t.edit.commitEdit():t.edit.cancelEdit())},isEditing:()=>t.edit?.isEditing()??!1,getEditingCell:()=>t.edit?.getEditingCell()??null,setPage:u=>{if(!t.pagination)return y("setPage","PaginationModule");if(!Number.isFinite(u)){D(`[EliteGrid] setPage(): page must be a finite number, got ${u} \u2014 ignored.`);return}t.pagination.setPage(Math.trunc(u))},setPageSize:u=>{if(!t.pagination)return y("setPageSize","PaginationModule");if(!Number.isFinite(u)){D(`[EliteGrid] setPageSize(): size must be a finite number, got ${u} \u2014 ignored.`);return}t.pagination.setPageSize(Math.floor(u))},nextPage:()=>t.pagination?.nextPage(),previousPage:()=>t.pagination?.previousPage(),firstPage:()=>t.pagination?.firstPage(),lastPage:()=>t.pagination?.lastPage(),getPaginationState:()=>{if(!t.pagination){let w=r("sorted").length;return{currentPage:1,pageSize:w,totalRows:w,totalPages:1,startRow:w===0?0:1,endRow:w,hasNextPage:!1,hasPreviousPage:!1}}let u=t.pagination.getPaginationState();return{currentPage:u.currentPage,pageSize:u.pageSize,totalRows:u.totalRows,totalPages:u.totalPages,startRow:u.startRow,endRow:u.endRow,hasNextPage:u.hasNextPage,hasPreviousPage:u.hasPreviousPage}},scrollToRow:u=>{let w=r("paginated").findIndex(k=>l(k)===u);if(w===-1&&t.pagination){let k=r("sorted").findIndex(M=>l(M)===u);if(k===-1)return;let E=i.store.read("paginated").pageSize??0;if(E>0){let M=Math.floor(k/E)+1;t.pagination.setPage(M),w=r("paginated").findIndex($=>l($)===u)}}w!==-1&&t.viewport.scrollToRow(w)},scrollToColumn:(u,w)=>t.viewport.scrollToColumn(u,w),scrollToCell:(u,w)=>{let k=r("paginated").findIndex(E=>l(E)===u);if(k===-1&&t.pagination){let E=r("sorted").findIndex(M=>l(M)===u);if(E!==-1){let M=i.store.read("paginated").pageSize??0;M>0&&(t.pagination.setPage(Math.floor(E/M)+1),k=r("paginated").findIndex($=>l($)===u))}}k!==-1&&t.viewport.scrollToRow(k),t.viewport.scrollToColumn(w)},flashCells:u=>{let w=We(o.columns);u.forEach(({rowId:k,columnId:E})=>{(E===void 0?w:[E]).forEach(M=>{e.flash.flash(k,M,"neutral")})})},exportCSV:u=>{if(!t.export)return y("exportCSV","ExportModule");let w=u?.columns?.filter(k=>p(k,"exportCSV"));if(u?.columns&&u.columns.length>0&&w.length===0){D("[EliteGrid] exportCSV(): none of the requested columns exist \u2014 nothing exported.");return}t.export.export({filename:u?.filename??o.export?.filename??"export",scope:u?.scope??o.export?.scope??"filtered",columns:w,includeHeader:u?.includeHeader,delimiter:u?.delimiter})},copyToClipboard:u=>Mn(e,u),showContextMenu:u=>{let w=e.contextMenu;if(!w){D("[EliteGrid] api.showContextMenu() did nothing: no grid body has registered a menu. Either the grid is not mounted yet, or MenuModule is not in the `modules` list passed to createGrid() \u2014 it is what carries the menu component.");return}w.open(u.x,u.y)},getState:()=>bn(e),setState:(u,w)=>ei(e,u,w),destroy:()=>i.destroy()}}var fa={id:"sort",key:"sort",order:50,create(e){let t=new _s;return t.configure({multiSort:e.options.sorting?.multiSort??!0,multiSortKey:e.options.sorting?.multiSortKey??"shift",defaultDirection:e.options.sorting?.defaultDirection??"asc",nullsFirst:e.options.sorting?.nullsFirst??!1}),t},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{let{comparator:r,defaultDirection:l,nullsFirst:s}=o.sort??{};!r&&!l&&s===void 0||i.registerColumnConfig(t.columnIds[n],{comparator:r,defaultDirection:l,nullsFirst:s})})}},ma={id:"filter",key:"filter",order:40,create(e){let t=new Ls;return t.configure({caseSensitive:e.options.filtering?.caseSensitive??!1,debounceMs:e.options.filtering?.debounceMs??300}),t},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{let r=o.filter?.valueGetter,l=o.filter?.customFilter,s=!!o.display?.cellRenderer;o.filter?.type!=="set"&&!r&&!l||i.registerColumnConfig(t.columnIds[n],{valueGetter:r?Ke(`Column "${t.columnIds[n]}" filter.valueGetter`,a=>o.filter.valueGetter(a),()=>""):void 0,customFilter:l?Ke(`Column "${t.columnIds[n]}" filter.customFilter`,(a,c)=>l(a,c),()=>!1):void 0,hasCellRenderer:s})})}},wa={id:"search",key:"search",order:45,create(e){let t=new Hs;return t.configure({caseSensitive:e.options.filtering?.caseSensitive??!1,searchHiddenColumns:e.options.filtering?.searchHiddenColumns??!1,matcher:e.options.filtering?.searchMatcher,initialSearch:e.options.filtering?.search}),t},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{let r=o.filter?.searchable,l=o.filter?.searchText;o.display?.cellRenderer&&!o.display?.formatter&&!l&&r!==!1&&D(`[EliteGrid] Column "${t.columnIds[n]}" has a cellRenderer but no display.formatter or filter.searchText, so search matches its underlying value rather than what the renderer shows. Add filter.searchText to search the rendered label, or filter.searchable: false to exclude the column.`),!(r===void 0&&!l)&&i.registerColumnConfig(t.columnIds[n],{searchable:r,searchText:l?(s,a)=>o.filter.searchText(s,a):void 0})}),i.getSearch()!==""&&i.refresh()}};function va(e,t,i){if(!e)return;let o=e.map(r=>{if(typeof r=="string")return r;let l=t.indexOf(r);return l>=0?i[l]:r.id??r.field}),n=o.filter(r=>!i.includes(r));return n.length>0&&D(`[EliteGrid] \`grouping.model\` names ${n.map(r=>`"${r}"`).join(", ")}, which matches no column id. Known ids: ${i.join(", ")}.`),o}var ya={id:"group",key:"group",order:55,create(e){let t=new Vs;return t.configure({model:va(e.options.grouping?.model,e.options.columns,e.columnIds),expandedByDefault:e.options.grouping?.expandedByDefault??!1,keepGroupedColumns:e.options.grouping?.keepGroupedColumns??!1,displayType:e.options.grouping?.displayType??"singleColumn",groupColumn:{header:e.options.grouping?.groupColumn?.header??e.locale.groupColumnHeader,width:e.options.grouping?.groupColumn?.width,minWidth:e.options.grouping?.groupColumn?.minWidth},grandTotal:e.options.grouping?.grandTotal??!1,exportGroups:e.options.grouping?.exportGroups??!1,grandTotalLabel:e.locale.grandTotal}),t},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{(o.group?.valueGetter||o.group?.comparator||o.value?.aggregate!==void 0||o.display?.cellRenderer)&&i.registerColumnConfig(t.columnIds[n],{valueGetter:o.group?.valueGetter?r=>o.group.valueGetter(r):void 0,comparator:o.group?.comparator?(r,l)=>o.group.comparator(r,l):void 0,aggregate:o.value?.aggregate===void 0?void 0:typeof o.value.aggregate=="function"?(r,l)=>o.value.aggregate(r,l):o.value.aggregate,hasCellRenderer:o.display?.cellRenderer!==void 0})}),i.refresh()}},ba={id:"pagination",key:"pagination",order:60,create(e){let t=new Zs;return t.configure({enabled:e.options.pagination?.enabled??!1,pageSize:e.options.pagination?.pageSize??25,pageSizeOptions:e.options.pagination?.pageSizeOptions??[10,25,50,100]}),t}},Bn="selection",xa=class{constructor(){this.id=Bn,this.config={},this.mode="none",this.selectedIds=new Set,this._selectAllActive=!1,this._deselectedAfterSelectAll=new Set,this.anchorId=null,this.cleanups=[],this.handleRowClick=e=>{if(this.mode==="none")return;let{rowId:t,shiftKey:i,ctrlKey:o,metaKey:n}=e,r=o||n;if(this.mode==="single"){this.applySingleClick(t);return}i&&this.anchorId!==null?this.applyShiftClick(t):r?this.applyCtrlClick(t):(this.selectedIds.clear(),this.selectedIds.add(t),this.anchorId=t,this.commit())},this.handleCheckboxRow=e=>{if(this.mode==="none")return;let{rowId:t,checked:i}=e;if(this.mode==="single"){this.selectedIds.clear(),i?(this.selectedIds.add(t),this.anchorId=t):this.anchorId=null,this.commit();return}i?(this._selectAllActive?this._deselectedAfterSelectAll.delete(t):this.selectedIds.add(t),this.anchorId=t):(this._selectAllActive?this._deselectedAfterSelectAll.add(t):this.selectedIds.delete(t),this.anchorId===t&&(this.anchorId=null)),this.commit()},this.handleSelectAllToggled=e=>{if(this.mode!=="multiple")return;let t=this.config.selectAllScope??"page",i=this.context.store.read("paginated").rows,o=this.context.store.read("sorted").rows,n=t==="all"||i.length===0?o:i;if(e.checked)if(t==="all"||i.length===0){let r=this.context.store.read("raw").rows.length;o.length<r?(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),o.forEach(l=>{let s=this.extractRowId(l);s&&this.selectedIds.add(s)})):(this._selectAllActive=!0,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear())}else this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),n.forEach(r=>{let l=this.extractRowId(r);l&&this.selectedIds.add(l)});else this._selectAllActive?t==="all"||i.length===0?(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear()):n.forEach(r=>{let l=this.extractRowId(r);l&&this._deselectedAfterSelectAll.add(l)}):n.forEach(r=>{let l=this.extractRowId(r);l&&this.selectedIds.delete(l)}),this.anchorId=null;this.commit()},this.handlePageChanged=()=>{let e=this.computeSelectAllState();this.syncToStore(e),this.context.eventBus.emit("selection:selectAllChanged",{...e})},this.handleDataSet=()=>{this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null,this.commit()},this.handleRowDeleted=e=>{if(this._selectAllActive)this._deselectedAfterSelectAll.delete(e.rowId);else{if(!this.selectedIds.has(e.rowId))return;this.selectedIds.delete(e.rowId)}this.anchorId===e.rowId&&(this.anchorId=null),this.commit()}}configure(e){this.config=e,this.mode=e.mode??"none"}extractRowId(e){let t=e;if(t._id!==void 0&&t._id!==null)return String(t._id);let i=this.context?.getPlugin(re);if(i){let o=i.getIdForData(e);if(o!==null)return o}return String(t.id??"")}init(e){this.context=e,this.syncToStore(),this.cleanups.push(e.eventBus.on("selection:rowClick",this.handleRowClick)),this.cleanups.push(e.eventBus.on("selection:checkboxRow",this.handleCheckboxRow)),this.cleanups.push(e.eventBus.on("selection:selectAllToggled",this.handleSelectAllToggled)),this.cleanups.push(e.eventBus.on("pagination:dataChanged",this.handlePageChanged)),this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted))}applySingleClick(e){let t=this.selectedIds.has(e),i=this.config.deselectOnClick??!0;t&&i?(this.selectedIds.clear(),this.anchorId=null):(this.selectedIds.clear(),this.selectedIds.add(e),this.anchorId=e),this.commit()}applyCtrlClick(e){if(this.isSelected(e)){if(this._selectAllActive?this._deselectedAfterSelectAll.add(e):this.selectedIds.delete(e),this.anchorId===e){let t=[...this.selectedIds];this.anchorId=t.length>0?t[t.length-1]??null:null}}else this._selectAllActive?this._deselectedAfterSelectAll.delete(e):this.selectedIds.add(e),this.anchorId=e;this.commit()}applyShiftClick(e){let t=this.context.store.read("paginated").rows,i=t.length>0?t:this.context.store.read("sorted").rows,o=this.context.getPlugin(re),n=null;o&&(n=new Map(o.getAllRows().map(d=>[d._data,d._id])));let r=i.map(d=>{if(n){let h=n.get(d);if(h!==void 0)return h}return this.extractRowId(d)}),l=r.indexOf(this.anchorId),s=r.indexOf(e);if(l===-1||s===-1){this.selectedIds.add(e),this.commit();return}let a=Math.min(l,s),c=Math.max(l,s);this.selectedIds.clear();for(let d=a;d<=c;d++)this.selectedIds.add(r[d]);this.commit()}commit(){let e=this.computeSelectAllState();this.syncToStore(e),this.emitEvents(e)}selectAllActiveCount(){let e=this.context.store.read("sorted").rows,t=this.context.store.read("paginated").rows,i=e.length>0?e:t;if(this._deselectedAfterSelectAll.size===0)return i.length;let o=0;for(let n of i)this._deselectedAfterSelectAll.has(this.extractRowId(n))&&o++;return i.length-o}syncToStore(e){let{isAllSelected:t,isIndeterminate:i}=e??this.computeSelectAllState(),o;this._selectAllActive?o=this.selectAllActiveCount():o=this.selectedIds.size,this.context.store.write("selection",{selectedIds:this.selectedIds,mode:this.mode,isAllSelected:t,isIndeterminate:i,count:o,anchorId:this.anchorId})}emitEvents(e){let{isAllSelected:t,isIndeterminate:i}=e??this.computeSelectAllState(),o;this._selectAllActive?o=this.selectAllActiveCount():o=this.selectedIds.size,this.context.eventBus.emit("selection:changed",{selectedIds:new Set(this.selectedIds),count:o}),this.context.eventBus.emit("selection:selectAllChanged",{isAllSelected:t,isIndeterminate:i})}computeSelectAllState(){if(this._selectAllActive){let a=this._deselectedAfterSelectAll.size>0;return{isAllSelected:!a,isIndeterminate:a}}if(this.mode==="none"||this.selectedIds.size===0)return{isAllSelected:!1,isIndeterminate:!1};let e=this.config.selectAllScope??"page",t=this.context.store.read("paginated").rows,i=this.context.store.read("sorted").rows,o=e==="all"||t.length===0?i:t,n=o.length,r=o.filter(a=>this.selectedIds.has(this.extractRowId(a))).length,l=n>0&&r===n,s=r>0&&!l;return{isAllSelected:l,isIndeterminate:s}}selectRow(e){if(this.mode==="none")return;let t=this.context?.getPlugin(re);t&&!t.hasRow(e)||(this.mode==="single"&&(this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear()),this._selectAllActive?this._deselectedAfterSelectAll.delete(e):this.selectedIds.add(e),this.anchorId=e,this.commit())}deselectRow(e){if(this._selectAllActive)this._deselectedAfterSelectAll.add(e);else{if(!this.selectedIds.has(e))return;this.selectedIds.delete(e)}this.anchorId===e&&(this.anchorId=null),this.commit()}toggleRow(e){this.isSelected(e)?this.deselectRow(e):this.selectRow(e)}selectAll(){this.mode==="multiple"&&this.handleSelectAllToggled({checked:!0})}deselectAll(){this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null,this.commit()}setSelectedIds(e){if(this.mode==="none")return;let t=this.mode==="single"?e.slice(-1):e;this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear();for(let i of t)this.selectedIds.add(i);this.anchorId=t.length>0?t[t.length-1]:null,this.commit()}setRowsSelected(e,t){if(this.mode!=="none"&&e.length!==0){if(this.mode==="single"){t?this.selectRow(e[e.length-1]):this.deselectAll();return}for(let i of e)this._selectAllActive?t?this._deselectedAfterSelectAll.delete(i):this._deselectedAfterSelectAll.add(i):t?this.selectedIds.add(i):this.selectedIds.delete(i);this.anchorId=t?e[e.length-1]??null:null,this.commit()}}isSelected(e){return this._selectAllActive?!this._deselectedAfterSelectAll.has(e):this.selectedIds.has(e)}getSelectedIds(){return this._selectAllActive?this.context.store.read("sorted").rows.map(e=>this.extractRowId(e)).filter(e=>!this._deselectedAfterSelectAll.has(e)):[...this.selectedIds]}getSelectedCount(){return this._selectAllActive?this.selectAllActiveCount():this.selectedIds.size}getMode(){return this.mode}setMode(e){if(this.mode=e,e==="none")this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),this.anchorId=null;else if(e==="single"&&(this._selectAllActive||this.selectedIds.size>1)){let t=this.anchorId??this.getSelectedIds()[0];this._selectAllActive=!1,this._deselectedAfterSelectAll.clear(),this.selectedIds.clear(),t&&this.selectedIds.add(t),this.anchorId=t??null}this.commit()}getSelectionState(){return this.context.store.read("selection")}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.selectedIds.clear(),this.anchorId=null}},Ca={id:"selection",key:"selection",order:80,create(e){let t=new xa;return t.configure({mode:e.options.selection?.mode??"none",selectAllScope:e.options.selection?.selectAllScope??"page",deselectOnClick:!0}),t}},Ia="edit",Ro={invalidValue:"Invalid value",mustBeNumber:"Must be a valid number",mustBeDate:"Must be a valid date",mustBeOption:"Must be a valid option",minValue:e=>`Must be at least ${e}`,maxValue:e=>`Must be at most ${e}`,minDate:e=>`Date must be after ${e}`,maxDate:e=>`Date must be before ${e}`},Sa=class{constructor(){this.id=Ia,this.config={},this.messages=Ro,this.columnEditors=new Map,this.validationGeneration=0,this.cleanups=[],this.handleStartRequested=e=>{let{cell:t}=e,i=this.context.store.read("editing");if(i.isEditing&&i.editingCell?.rowId===t.rowId&&i.editingCell?.columnId===t.columnId)return;let o=i.editingCell,n=i.currentValue,r=i.isEditing&&!!o;this.validationGeneration++,r&&o&&this.doCommit(o,n,!1);let{definitions:l}=this.context.store.read("columns");if(!l.find(a=>a.id===t.columnId)?.editable)return;let s=this.readCellValue(t);this.context.store.write("editing",{isEditing:!0,editingCell:t,originalValue:s,currentValue:s,isValid:!0,validationError:null}),this.context.eventBus.emit("edit:started",{cell:t,originalValue:s,editorType:this.getEditorType(t.columnId),editorConfig:this.columnEditors.get(t.columnId)??null})},this.handleValueChanged=e=>{let t=this.context.store.read("editing");if(!t.isEditing)return;this.context.store.write("editing",{currentValue:e.value});let i=this.validationGeneration,o=e.cell??t.editingCell;this.runValidation(e.value,o).then(n=>{this.validationGeneration===i&&(this.context.store.write("editing",{isValid:n.valid,validationError:n.error??null}),n.valid||this.context.eventBus.emit("edit:validationFailed",{cell:o,value:e.value,error:n.error??this.messages.invalidValue}))},this.onValidationError)},this.handleCommitRequested=e=>{let t=this.context.store.read("editing");!t.isEditing||!t.editingCell||this.doCommit(t.editingCell,t.currentValue)},this.handleCancelRequested=e=>{let t=this.context.store.read("editing");if(!t.isEditing||!t.editingCell)return;let{editingCell:i,originalValue:o}=t;this.validationGeneration++,this.writeIdle(),this.context.eventBus.emit("edit:cancelled",{cell:i,originalValue:o})},this.handleDataSet=()=>{this.context.store.read("editing").isEditing&&(this.validationGeneration++,this.writeIdle())},this.handleRowDeleted=e=>{let t=this.context.store.read("editing");!t.isEditing||t.editingCell?.rowId!==e.rowId||(this.validationGeneration++,this.writeIdle())},this.handleColumnsHidden=()=>{let e=this.context.store.read("editing");if(!e.isEditing||!e.editingCell)return;let{visibility:t}=this.context.store.read("columns");t.get(e.editingCell.columnId)===!1&&this.doCommit(e.editingCell,e.currentValue)},this.onValidationError=e=>{D(`[EliteGrid] A validator threw while validating an edit: ${e instanceof Error?e.message:String(e)}. The edit was left open and not committed.`)}}configure(e){this.config=e,this.messages=e.messages??Ro}init(e){this.context=e,this.writeIdle(),this.cleanups.push(e.eventBus.on("edit:startRequested",this.handleStartRequested)),this.cleanups.push(e.eventBus.on("edit:valueChanged",this.handleValueChanged)),this.cleanups.push(e.eventBus.on("edit:commitRequested",this.handleCommitRequested)),this.cleanups.push(e.eventBus.on("edit:cancelRequested",this.handleCancelRequested)),this.cleanups.push(e.eventBus.on("data:set",this.handleDataSet)),this.cleanups.push(e.eventBus.on("data:rowDeleted",this.handleRowDeleted)),this.cleanups.push(e.eventBus.on("column:groupCollapsed",this.handleColumnsHidden)),this.cleanups.push(e.eventBus.on("column:visibilityChanged",this.handleColumnsHidden))}doCommit(e,t,i=!0){let o=this.context.store.read("editing");i&&this.validationGeneration++;let n=this.validationGeneration;this.runValidation(t,e).then(r=>{if(this.validationGeneration!==n)return;let l=this.context.store.read("editing").editingCell,s=l?.rowId===e.rowId&&l?.columnId===e.columnId;if(!r.valid){s&&this.context.store.write("editing",{isValid:!1,validationError:r.error??this.messages.invalidValue}),this.context.eventBus.emit("edit:validationFailed",{cell:e,value:t,error:r.error??this.messages.invalidValue});return}let a=o.originalValue,c=this.context.getPlugin(he),d=c?c.parseValue(t,e.columnId):t;s&&this.writeIdle(),this.context.eventBus.emit("data:rowUpdated",{rowId:e.rowId,columnId:e.columnId,newValue:d,oldValue:a}),this.context.eventBus.emit("edit:committed",{cell:e,newValue:d,oldValue:a})},this.onValidationError)}async runValidation(e,t){let i=this.columnEditors.get(t.columnId);if(i?.validator)return i.validator(e,t);let o=this.runBuiltInValidation(e,t);return o.valid?this.config.validator?this.config.validator(e,t):{valid:!0}:o}runBuiltInValidation(e,t){let i=this.columnEditors.get(t.columnId);if(!i)return{valid:!0};if(e==null||e==="")return{valid:!0};switch(i.type){case"number":{let o=Number(e);return isNaN(o)?{valid:!1,error:this.messages.mustBeNumber}:i.min!==void 0&&o<i.min?{valid:!1,error:this.messages.minValue(i.min)}:i.max!==void 0&&o>i.max?{valid:!1,error:this.messages.maxValue(i.max)}:{valid:!0}}case"date":{let o=e instanceof Date?e:new Date(e);return isNaN(o.getTime())?{valid:!1,error:this.messages.mustBeDate}:i.minDate&&o<i.minDate?{valid:!1,error:this.messages.minDate(i.minDate.toLocaleDateString())}:i.maxDate&&o>i.maxDate?{valid:!1,error:this.messages.maxDate(i.maxDate.toLocaleDateString())}:{valid:!0}}case"select":{let o=typeof i.options=="function"?[]:i.options??[];return o.length>0&&!o.some(n=>n.value===e)?{valid:!1,error:this.messages.mustBeOption}:{valid:!0}}default:return{valid:!0}}}readCellValue(e){let t=this.context.getPlugin(re)?.getRow(e.rowId)?._data??null;if(!t)return null;let i=this.context.getPlugin(he);if(i)return i.getRawValue(t,e.columnId);let{definitions:o}=this.context.store.read("columns"),n=o.find(r=>r.id===e.columnId);return n?t[n.field]:null}getEditorType(e){return this.columnEditors.get(e)?.type??"text"}writeIdle(){this.context.store.write("editing",{isEditing:!1,editingCell:null,originalValue:null,currentValue:null,isValid:!0,validationError:null})}registerColumnEditor(e,t){this.columnEditors.set(e,t)}unregisterColumnEditor(e){this.columnEditors.delete(e)}getColumnEditor(e){return this.columnEditors.get(e)}startEdit(e){let{definitions:t}=this.context.store.read("columns"),i=t.find(o=>o.id===e.columnId);if(!i){D(`[EliteGrid] startEdit(): column "${e.columnId}" not found \u2014 check the columnId.`);return}if(!i.editable){D(`[EliteGrid] startEdit(): column "${e.columnId}" is not editable \u2014 set edit.enabled on the column to allow editing.`);return}this.context.eventBus.emit("edit:startRequested",{cell:e})}commitEdit(){let e=this.context.store.read("editing");!e.isEditing||!e.editingCell||this.context.eventBus.emit("edit:commitRequested",{cell:e.editingCell})}cancelEdit(){let e=this.context.store.read("editing");!e.isEditing||!e.editingCell||this.context.eventBus.emit("edit:cancelRequested",{cell:e.editingCell})}isEditing(){return this.context.store.read("editing").isEditing}getEditingCell(){return this.context.store.read("editing").editingCell}getEditState(){return this.context.store.read("editing")}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.columnEditors.clear()}},ka={id:"edit",key:"edit",order:130,dependsOn:[$n],create(e){let t=new Sa;return t.configure({validator:void 0,messages:{invalidValue:e.locale.editInvalidValue,mustBeNumber:e.locale.editMustBeNumber,mustBeDate:e.locale.editMustBeDate,mustBeOption:e.locale.editMustBeOption,minValue:i=>e.locale.editMinValue(i),maxValue:i=>e.locale.editMaxValue(i),minDate:i=>e.locale.editMinDate(i),maxDate:i=>e.locale.editMaxDate(i)}}),t},wire(e,t){let i=e;t.options.columns.forEach((o,n)=>{if(!o.edit?.enabled)return;let r=t.kernel.store.read("columns").definitions.find(s=>s.id===t.columnIds[n]);if(!r)return;let l={text:"text",number:"number",dropdown:"select",date:"date",boolean:"boolean",textarea:"textarea"}[o.edit.type??"text"]??"text";i.registerColumnEditor(r.id,{type:l,options:o.edit.options?.map(s=>({label:String(s),value:s})),min:o.edit.min,max:o.edit.max,minDate:o.edit.minDate,maxDate:o.edit.maxDate,maxLength:o.edit.maxLength,validator:async(s,a)=>{let c=t.rowById(a.rowId)??{};if(o.edit?.type==="number"&&s!==null&&s!==void 0&&s!==""){if(typeof s=="number"&&!Number.isFinite(s))return{valid:!1,error:"Must be a valid number"};let d=Number(s);if(isNaN(d))return{valid:!1,error:"Must be a valid number"};if(o.edit.min!==void 0&&d<o.edit.min)return{valid:!1,error:`Must be at least ${o.edit.min}`};if(o.edit.max!==void 0&&d>o.edit.max)return{valid:!1,error:`Must be at most ${o.edit.max}`}}if(o.edit?.type==="date"&&s){let d=s instanceof Date?s:new Date(s);if(isNaN(d.getTime()))return{valid:!1,error:"Invalid date"};if(o.edit.minDate&&d<o.edit.minDate)return{valid:!1,error:`Date must be after ${o.edit.minDate.toLocaleDateString()}`};if(o.edit.maxDate&&d>o.edit.maxDate)return{valid:!1,error:`Date must be before ${o.edit.maxDate.toLocaleDateString()}`}}if(o.edit?.validator){let d;try{d=await o.edit.validator(s,c)}catch(h){Fn(`Column "${r.id}" edit.validator`,h),d="Could not validate this value"}if(d)return{valid:!1,error:d}}return{valid:!0}}})})}},Ea="export",Ma=class{constructor(){this.id=Ea,this.config={}}configure(e){this.config={...this.config,...e}}init(e){this.context=e,e.eventBus.on("export:requested",t=>{let i=t;this.export({scope:i.scope,filename:i.filename,columns:i.columns,includeHeader:i.includeHeader,delimiter:i.delimiter})})}export(e={}){let t=e.scope??"filtered",i=e.filename??"export",o=e.delimiter??",",n=e.includeHeader??!0,r=this.resolveRows(t);t==="all"&&this.context.getPlugin(yi)?.hasMoreRows()&&D(`[EliteGrid] exportCSV({ scope: 'all' }) exported ${r.length} rows, which is what is loaded \u2014 not the data source's ${this.context.store.read("raw").totalCount}. Infinite scroll fetches rows as the user scrolls, so the grid cannot export what it has never been sent. Await api.loadMore() until api.hasMoreRows() is false, or export on the server.`);let l=e.columns??this.resolveColumnIds();this.context.eventBus.emit("export:started",{format:"csv",rowCount:r.length});let s=this.buildCsv(r,l,o,n),a=`${i}.csv`;this.context.eventBus.emit("export:completed",{format:"csv",rowCount:r.length,filename:a,content:s})}rowScopeSources(){let e=this.context.getPlugin(Bn),t=this.context.getPlugin(re),i=this.context.getPlugin(bi);return{store:this.context.store,getSelectedIds:e?()=>e.getSelectedIds():void 0,getIdForData:t?o=>t.getIdForData(o):void 0,getRowId:this.config.getRowId,exportGroups:i?.getExportGroups()??!1,getGroupedRows:i?o=>i.getExportRows(o):void 0,includeHiddenSelected:!0}}resolveRows(e){return In(e,this.rowScopeSources())}resolveColumnIds(){return kn(this.context.store,{exportGroups:this.rowScopeSources().exportGroups})}buildCsv(e,t,i,o){let{definitions:n}=this.context.store.read("columns"),r=this.context.getPlugin(he);return ti({rows:e,columnIds:t,definitions:n,getValue:(l,s)=>r?r.getExportValue(l,s):Da(l,s,n),delimiter:i,includeHeader:o,bom:!0})}destroy(){}};function Da(e,t,i){let o=i.find(r=>r.id===t);if(!o)return"";let n=e[o.field];return n==null?"":ni(n)}var Ra={id:"export",key:"export",order:120,create(e){let t=new Ma;return t.configure({getRowId:e.getRowId}),t}},Ta="infinite-scroll",Pa=class{constructor(){this.id=Ta,this.config={threshold:20,pageSize:100},this.disabled=!1,this.blocked=!1,this.lastModels=null,this.warnedGrouping=!1,this.lastEndRowIndex=null,this.cleanups=[],this.handleViewport=e=>{if(this.disabled||this.blocked)return;let t=this.dataSource();if(!t||!t.hasMoreRows()||t.isAppending())return;let{endRowIndex:i}=e;this.lastEndRowIndex=i,this.nearEndOfDisplay(i)&&(this.warnOnGrouping(),t.loadMore())},this.handleAppended=()=>{if(this.blocked=!1,this.disabled||this.lastEndRowIndex===null||!this.nearEndOfDisplay(this.lastEndRowIndex))return;let e=this.dataSource();!e||!e.hasMoreRows()||(this.warnOnGrouping(),e.loadMore())},this.handleError=()=>{this.blocked=!0},this.handleDataSet=()=>{this.blocked=!1,this.lastModels=this.serializeModels()},this.handleModelChange=()=>{if(this.disabled)return;let e=this.serializeModels();if(this.lastModels===null){this.lastModels=e;return}e!==this.lastModels&&(this.lastModels=e,this.dataSource()?.load())}}configure(e){this.config={...this.config,...e},this.config.threshold<0&&(D(`[EliteGrid] infiniteScroll.threshold is ${this.config.threshold}. A negative threshold can never be reached, so no page past the first would ever load. Using 0, which fetches when the last loaded row comes on screen.`),this.config.threshold=0)}init(e){if(this.context=e,e.getPlugin(xi)){this.disabled=!0,D("[EliteGrid] Both PaginationModule and InfiniteScrollModule are registered. They are two answers to the same question \u2014 a pagination bar cannot page a set that grows as you scroll \u2014 so infinite scroll is disabled and pagination is left working. Remove one of the two from your `modules` list.");return}let t=this.dataSource();t&&(t.enableAppend(this.config.pageSize),this.cleanups.push(e.eventBus.on("viewport:changed",this.handleViewport),e.eventBus.on("data:rowsAppended",this.handleAppended),e.eventBus.on("data:loadMoreError",this.handleError),e.eventBus.on("data:set",this.handleDataSet),e.eventBus.on("sort:completed",this.handleModelChange),e.eventBus.on("filter:completed",this.handleModelChange),e.eventBus.on("search:completed",this.handleModelChange)))}nearEndOfDisplay(e){let{rows:t}=this.context.store.read("paginated");return e>=t.length-1-this.config.threshold}warnOnGrouping(){if(this.warnedGrouping)return;let{model:e}=this.context.store.read("grouped");e.length!==0&&(this.warnedGrouping=!0,D("[EliteGrid] Row grouping is active with InfiniteScrollModule. Group counts, aggregates, the set filter's value list and exportCSV({ scope: 'all' }) can only describe the rows that are loaded, so the grid keeps fetching pages until the data source is exhausted \u2014 collapsed groups do not scroll, and anything unfetched would otherwise be unreachable. On a large table, group on a filtered result set instead, or page it with PaginationModule."))}serializeModels(){let{sortModel:e}=this.context.store.read("sorted"),{filterModel:t}=this.context.store.read("filtered"),{search:i}=this.context.store.read("searched");return JSON.stringify({sort:e.map(o=>[o.columnId,o.direction]),filter:t.columns??{},search:i})}dataSource(){return this.context.getPlugin(yi)}async loadMore(){this.disabled||await this.dataSource()?.loadMore()}hasMoreRows(){return this.disabled?!1:this.dataSource()?.hasMoreRows()??!1}getLoadedRowCount(){return this.dataSource()?.getLoadedRowCount()??0}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},nu={id:"infinite-scroll",key:"infiniteScroll",order:5,create(e){let t=new Pa;return t.configure({threshold:e.options.infiniteScroll?.threshold??20,pageSize:e.options.infiniteScroll?.pageSize??e.options.pagination?.pageSize??100}),t}};function ru(e,t){return{...e,ui:t}}function Aa(e=[]){let t={},i=new Set,o=n=>{if(i.has(n))return;i.add(n);let r=n.ui;if(r)for(let l of Object.keys(r)){let s=r[l];s!==void 0&&t[l]===void 0&&(t[l]=s)}n.dependsOn?.forEach(o)};return e.forEach(o),t}function pt(e,t){D(`[EliteGrid] ${t} is registered but its "${e}" component is missing, so its output will not render. Import ${t} from your adapter package (@elitegrid/react, @elitegrid/vue, @elitegrid/vanilla) rather than from @elitegrid/core \u2014 the adapter's copy is the one that carries the component.`)}function Oa(){D("[EliteGrid] The column menu and context menu need MenuModule, which is not registered, so the \u22EE button and the right-click menu will not render. Add MenuModule to `modules` (it is already in AllModules), or set `columnMenu: { enabled: false }` to silence this.")}function Nn(e,t,i,o=0){let n=new Map,r=e.filter(c=>i(c)==="left"),l=e.filter(c=>i(c)==="right"),s=o;r.forEach((c,d)=>{n.set(c,{side:"left",offset:s,isEdge:d===r.length-1}),s+=t.get(c)??150});let a=0;for(let c=l.length-1;c>=0;c--){let d=l[c];n.set(d,{side:"right",offset:a,isEdge:c===0}),a+=t.get(d)??150}return n}function Dt(e,t=2){if(!e)return{};let i={position:"sticky",[e.side==="left"?"insetInlineStart":"insetInlineEnd"]:`${e.offset}px`,zIndex:String(t),backgroundColor:"inherit",backgroundImage:"inherit"};if(e.isEdge){let o=e.side==="left"?2:-2;i.boxShadow=`calc(${o}px * var(--eg-dir, 1)) 0 4px rgba(0, 0, 0, 0.08)`}return i}function To(e,t,i){let o=0;return e.forEach((n,r)=>{if(n.side!==i)return;let l=n.offset+(t.get(r)??150);l>o&&(o=l)}),o}function si(e){return e===void 0||e.depth===0?{}:{"--eg-rail-depth":String(e.depth),"--eg-rail-end":String(Math.max(0,Math.min(e.depth,e.endsAt)))}}function Ln(e){if(e!==void 0)return e.band===0?"var(--eg-group-band-1)":"var(--eg-group-band-2)"}function Po(e){return e!==void 0&&e.depth>0}var Fa=/["\\]/g;function Ao(e){return e.replace(Fa,t=>`\\${t}`)}function ai(e,t){return`[data-rowid="${Ao(e)}"][data-columnid="${Ao(t)}"]`}function $a(e){let t=null,i=u=>t?t.run(u):u(),o={},n=u=>{if(!u)return u;let w={};for(let[k,E]of Object.entries(u))w[k]=typeof E=="function"?(...M)=>i(()=>E.apply(o.options?.events??u,M)):E;return w},{kernel:r,plugins:l,autoSize:s,locale:a,transactions:c,flash:d,rowHeight:h,rowDetail:p,rowDrag:g,ready:y,options:v,columnGroups:b}=ca({...e,events:n(e.events)}),f=v;o.options=f;let I=Aa(e.modules);return l.group&&!I.groupRow&&pt("groupRow","GroupModule"),l.edit&&!I.cellEditor&&pt("cellEditor","EditModule"),l.pagination&&!I.pagination&&pt("pagination","PaginationModule"),l.filter&&(!I.filterPopover||!I.floatingFilter)&&pt("filterPopover","FilterModule"),!I.columnMenu&&f.columnMenu?.enabled!==!1&&Oa(),{kernel:r,options:f,plugins:l,ui:I,autoSize:s,transactions:c,flash:d,rowHeight:h,rowDetail:p,rowDrag:g,clipboard:null,contextMenu:null,locale:a,columnGroups:b,ready:y,updateEvents(u){f.events={...f.events,...n(u)},y.flush()},setZone(u){t=u},runInZone:i}}function lu(e){let t=_(le),i=$a(e);return i.setZone(_(st)),t.onDestroy(()=>i.kernel.destroy()),i}var me,et=(me=class{constructor(){this.grid=null,this.tooltip=null}},me.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:me,deps:[],target:m.\u0275\u0275FactoryTarget.Injectable}),me.\u0275prov=m.\u0275\u0275ngDeclareInjectable({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:me}),me);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:et,decorators:[{type:Xo}]});function Q(){let e=_(et,{optional:!0});if(!e?.grid)throw new Error("[EliteGrid] Grid components must be rendered inside <eg-grid>. Make sure you are not using grid components outside of the Grid component tree.");return e.grid}function Hn(){return _(et,{optional:!0})?.tooltip??null}function rt(e,t){let i={flexShrink:"0",boxSizing:"border-box",width:`${e.width}px`,minWidth:`${e.width}px`,maxWidth:`${e.width}px`,height:"100%"};return t.sticky&&(i.position="sticky",i.insetInlineStart=`${e.offset}px`,i.zIndex=String(t.zIndex??2),i.backgroundColor=t.background??"inherit",t.background||(i.backgroundImage="inherit")),i}var we,ee=(we=class{constructor(){this.context=null}ngOnChanges(){let t=this.asComponent();if(!t||!this.inputs){this.declaredInputs=void 0;return}let i=new Set((Yo(t)?.inputs??[]).map(n=>n.templateName)),o={};for(let n of Object.keys(this.inputs))i.has(n)&&(o[n]=this.inputs[n]);this.declaredInputs=o}asText(){return typeof this.content=="string"?this.content:null}asTemplate(){return this.content instanceof Qo?this.content:null}asComponent(){return typeof this.content=="function"?this.content:null}},we.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:we,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),we.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:we,isStandalone:!0,selector:"eg-content-outlet",inputs:{content:"content",inputs:"inputs",context:"context"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:m,template:`
    @if (asText(); as text) {
      <ng-container>{{ text }}</ng-container>
    } @else if (asTemplate()) {
      <ng-container *ngTemplateOutlet="asTemplate(); context: context" />
    } @else if (asComponent()) {
      <ng-container *ngComponentOutlet="asComponent(); inputs: declaredInputs" />
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:pe,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),we);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ee,decorators:[{type:U,args:[{selector:"eg-content-outlet",standalone:!0,imports:[Z,pe],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
    @if (asText(); as text) {
      <ng-container>{{ text }}</ng-container>
    } @else if (asTemplate()) {
      <ng-container *ngTemplateOutlet="asTemplate(); context: context" />
    } @else if (asComponent()) {
      <ng-container *ngComponentOutlet="asComponent(); inputs: declaredInputs" />
    }
  `}]}],propDecorators:{content:[{type:S,args:[{required:!0}]}],inputs:[{type:S}],context:[{type:S}]}});var Oo=16,ve,Gn=(ve=class{constructor(){this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.prefixSlots=[],this.hasLeftPinned=!1,this.justExpanded=!1,this.grid=Q(),this.indent=Oo,this.groupColumnId=te,this.options=this.grid.options,this.showCounts=this.options.grouping?.showCounts??!0,this.fullWidth=this.options.grouping?.displayType==="fullWidth",this.custom=this.options.grouping?.cellRenderer,this.selectionTick=j(0,...ngDevMode?[{debugName:"selectionTick"}]:[]),this.hostClass="",this.hostStyle={},this.fullClass="",this.fullStyle={},this.collapsible=!0,this.colOffset=0,this.partialCounts=!1,this.label="",this.segments=[],this.previewNode=null,this.customInputs={},this.previewVars={},this.previewClass="";let t=this.grid.kernel.store.subscribe("selection",()=>this.selectionTick.update(i=>i+1));_(le).onDestroy(t)}selection(){return this.selectionTick(),sr(this.grid,this.group)}ngOnChanges(t){let{grid:i,group:o,decoration:n}=this;this.colOffset=Ot(i),this.partialCounts=vr(i),this.label=this.showCounts?`${o.key} ${i.locale.groupCount(o.count,this.partialCounts)}`:o.key,this.collapsible=o.level>=0,this.customInputs={group:o,label:this.label,toggle:l=>this.toggle(l)};let r=wr(i,o,this.label,l=>this.toggle(l));this.previewVars=r&&r.node===void 0?{"--eg-group-share":String(r.share)}:{},this.previewClass=r&&r.node===void 0?` ${mr}`:"",this.previewNode=r&&r.node!==void 0?r.node:null,this.hostClass=`yg-row yg-row--group yg-row--group-level-${o.level}`+(n?` yg-row--group-band-${n.band}`:"")+(this.justExpanded?" yg-row--group-enter":""),this.hostStyle={display:"flex",flexDirection:"row",alignItems:"center",boxSizing:"border-box",userSelect:"none",cursor:this.collapsible?"pointer":"default",height:`${this.rowHeight}px`,minHeight:`${this.rowHeight}px`,maxHeight:`${this.rowHeight}px`,fontWeight:600,backgroundColor:Ln(n)??"var(--eg-group-row-bg)",borderBottom:"var(--eg-row-border)"},this.fullClass="yg-group-cell yg-group-cell--full"+(Po(n)?" yg-cell--group-rail":"")+this.previewClass,this.fullStyle={...si(n),...this.previewVars},this.segments=this.buildSegments()}buildSegments(){let t=this.renderedColumnIds,i=r=>({kind:"cell",key:r,columnId:r}),o=(r,l)=>l>0?[{kind:"spacer",key:r,width:l}]:[],n=t.length-this.rightPinnedCount;return[...t.slice(0,this.leftPinnedCount).map(i),...o("__spacer_left",this.offsetLeft),...t.slice(this.leftPinnedCount,n).map(i),...o("__spacer_right",this.offsetRight),...t.slice(n).map(i)]}slotStyle(t){return rt(t,{sticky:this.hasLeftPinned})}cellClass(t){let i=t===te;return(i?"yg-cell yg-group-cell":"yg-cell yg-group-cell__aggregate")+(i&&Po(this.decoration)?" yg-cell--group-rail":"")+(i?this.previewClass:"")}cellStyle(t){let i=this.columnWidths.get(t)??150;return{...t===te?{paddingInlineStart:`${12+this.group.level*Oo}px`,...si(this.decoration),...this.previewVars}:{},width:`${i}px`,minWidth:`${i}px`,maxWidth:`${i}px`,...Dt(this.pinnedPlacements.get(t))}}aggregateText(t){let i=this.group.aggregates[t];return i===void 0?null:String(Ws(i))}toggle(t){this.grid.plugins.group?.setExpanded(this.group.path,!this.group.expanded,{subtree:t?.altKey===!0})}onRowClick(t){this.collapsible&&this.toggle(t)}onKeyDown(t){if(!this.collapsible)return;let{group:i}=this,o=this.grid.plugins.group;t.key==="Enter"||t.key===" "?(t.preventDefault(),t.stopPropagation(),this.toggle(t)):t.key==="*"?(t.preventDefault(),t.stopPropagation(),o?.expandAll()):t.key==="ArrowRight"&&!i.expanded?(t.preventDefault(),t.stopPropagation(),o?.setExpanded(i.path,!0)):t.key==="ArrowLeft"&&i.expanded&&(t.preventDefault(),t.stopPropagation(),o?.setExpanded(i.path,!1))}},ve.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ve,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),ve.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:ve,isStandalone:!0,selector:"[eg-grid-group-row]",inputs:{group:"group",rowIndex:"rowIndex",ariaRowIndex:"ariaRowIndex",rowHeight:"rowHeight",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",pinnedPlacements:"pinnedPlacements",prefixSlots:"prefixSlots",hasLeftPinned:"hasLeftPinned",decoration:"decoration",justExpanded:"justExpanded"},host:{attributes:{role:"row",tabindex:"-1"},listeners:{click:"onRowClick($event)",keydown:"onKeyDown($event)"},properties:{class:"hostClass","attr.aria-rowindex":"ariaRowIndex ?? rowIndex + 1","attr.aria-expanded":"collapsible ? group.expanded : null","attr.aria-level":"group.level + 1",style:"hostStyle"}},usesOnChanges:!0,ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]},{kind:"directive",type:pe,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),ve);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Gn,decorators:[{type:U,args:[{selector:"[eg-grid-group-row]",standalone:!0,imports:[ee,pe],changeDetection:K.OnPush,host:{"[class]":"hostClass",role:"row","[attr.aria-rowindex]":"ariaRowIndex ?? rowIndex + 1","[attr.aria-expanded]":"collapsible ? group.expanded : null","[attr.aria-level]":"group.level + 1",tabindex:"-1","[style]":"hostStyle","(click)":"onRowClick($event)","(keydown)":"onKeyDown($event)"},template:`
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
  `}]}],ctorParameters:()=>[],propDecorators:{group:[{type:S,args:[{required:!0}]}],rowIndex:[{type:S,args:[{required:!0}]}],ariaRowIndex:[{type:S}],rowHeight:[{type:S,args:[{required:!0}]}],renderedColumnIds:[{type:S,args:[{required:!0}]}],columnIndexMap:[{type:S,args:[{required:!0}]}],leftPinnedCount:[{type:S}],rightPinnedCount:[{type:S}],offsetLeft:[{type:S}],offsetRight:[{type:S}],columnWidths:[{type:S,args:[{required:!0}]}],pinnedPlacements:[{type:S,args:[{required:!0}]}],prefixSlots:[{type:S}],hasLeftPinned:[{type:S}],decoration:[{type:S}],justExpanded:[{type:S}]}});function ge(e,t,i){let o=i?.injector?i.injector.get(le):_(le),n=j(e.kernel.store.read(t),...ngDevMode?[{debugName:"state"}]:[]),r=e.kernel.store.subscribe(t,()=>{n.set(e.kernel.store.read(t))});return o.onDestroy(r),n.asReadonly()}function Ci(e,t){return ge(e,"viewport",t)}function Ii(e,t){return ge(e,"columns",t)}function _n(e,t){return ge(e,"paginated",t)}function Vn(e,t){return ge(e,"sorted",t)}function Wn(e,t){return ge(e,"filtered",t)}function qn(e,t){return ge(e,"raw",t)}function za(e,t){return ge(e,"selection",t)}function Ba(e,t){return ge(e,"editing",t)}function su(e,t){return ge(e,"focus",t)}function jn(e,t){return ge(e,"grouped",t)}function Na(e,t,i,o){let n=()=>{let{focusedCell:r}=e.kernel.store.read("focus");return r?.rowId===t&&r?.columnId===i};return o.set(n()),e.kernel.store.subscribe("focus",()=>o.set(n()))}function La(e,t,i,o){let n=()=>{let r=e.kernel.store.read("editing");return r.isEditing&&r.editingCell?.rowId===t&&r.editingCell?.columnId===i};return o.set(n()),e.kernel.store.subscribe("editing",()=>o.set(n()))}function Ha(e,t,i){let o=()=>e.plugins.selection?.isSelected(t)??!1;return i.set(o()),e.kernel.store.subscribe("selection",()=>i.set(o()))}function Ga(e,t,i,o){let n=()=>{let r=e.flash.paintFor(t,i),l=o();if(l===null||r===null){l!==r&&o.set(r);return}(l.state!==r.state||l.cycle!==r.cycle)&&o.set(r)};return o.set(e.flash.paintFor(t,i)),e.flash.subscribe(n)}var ye,Kn=(ye=class{constructor(){this.grid=Q(),this.host=_(se),this.locale=this.grid.locale,this.panelClass=pr,this.grouped=jn(this.grid),this.chips=z(()=>(this.grouped(),gr(this.grid)),...ngDevMode?[{debugName:"chips"}]:[]),this.draggingIndex=null}onDragOver(t){this.draggingIndex!==null&&t.preventDefault()}onDrop(t,i){let o=this.draggingIndex;this.draggingIndex=null,o!==null&&(t.preventDefault(),Wi(this.grid,o,i))}remove(t){fr(this.grid,t)}onGripKeyDown(t,i,o){let n=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;n!==0&&(t.preventDefault(),Wi(this.grid,i,i+n),queueMicrotask(()=>this.refocus(o)),setTimeout(()=>this.refocus(o),0))}refocus(t){let i=this.host.nativeElement.querySelector(`[data-group-chip="${CSS.escape(t)}"] .yg-group-panel-grip`);i&&document.activeElement!==i&&i.focus()}},ye.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ye,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),ye.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:ye,isStandalone:!0,selector:"eg-grid-group-panel",host:{styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,changeDetection:m.ChangeDetectionStrategy.OnPush}),ye);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Kn,decorators:[{type:U,args:[{selector:"eg-grid-group-panel",standalone:!0,changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}]});var _a=".yg-body",Va=".yg-header",Wa=".yg-header-cell";function Un(e){return e.style.position!=="sticky"?null:e.style.left!==""?"left":e.style.right!==""?"right":null}function qa(e,t,i){let o=e;for(;o&&o!==t;){if(Un(o)===i)return!0;o=o.parentElement}return!1}function ja(e){let t=e.getBoundingClientRect(),i={top:t.top,left:t.left,width:t.width},o=e.closest(_a);if(!(o instanceof HTMLElement))return{...i,clip:{top:0,left:0,right:window.innerWidth,bottom:window.innerHeight}};let n=o.getBoundingClientRect(),r={top:n.top,left:n.left,right:n.left+o.clientWidth,bottom:n.top+o.clientHeight},l=o.querySelector(Va);return l&&!l.contains(e)&&(r.top=Math.max(r.top,l.getBoundingClientRect().bottom)),l&&l.querySelectorAll(Wa).forEach(s=>{if(!(s instanceof HTMLElement))return;let a=Un(s);if(!a||qa(e,o,a))return;let c=s.getBoundingClientRect();c.width!==0&&(a==="left"?r.left=Math.max(r.left,c.right):r.right=Math.min(r.right,c.left))}),o.querySelectorAll(`.${Et}`).forEach(s=>{if(s.contains(e))return;let a=s.getBoundingClientRect();a.height!==0&&(a.top<=r.top?r.top=Math.max(r.top,a.bottom):r.bottom=Math.min(r.bottom,a.top))}),{...i,clip:r}}function Ye(e){if(!e)return null;let t=e.split("-").map(Number);if(t.length!==3||t.some(r=>isNaN(r)))return null;let[i,o,n]=t;return new Date(i,o-1,n)}function Ct(e){if(!e)return"";let t;if(e instanceof Date?t=e:typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)?t=Ye(e):t=new Date(e),!t||isNaN(t.getTime()))return"";let i=t.getFullYear(),o=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${i}-${o}-${n}`}function Ka(e,t){return e?typeof t=="string"?e:Ye(e):null}function Ua(e){let t=new Set;for(let i of e)i.id&&t.add(i.id);return e.map(i=>{if(i.id)return i.id;let o=i.field;if(!t.has(o))return t.add(o),o;let n=2;for(;t.has(`${o}_${n}`);)n++;let r=`${o}_${n}`;return t.add(r),r})}function Si(e){let t=Ua(e);return new Map(t.map((i,o)=>[i,e[o]]))}var Rt=new WeakMap;function Xa(e,t,i){if(e.options.editing?.enabled===!1||!e.kernel.store.read("columns").definitions.find(s=>s.id===i)?.editable)return!1;let n=Rt.get(e);n||(n=Si(e.options.columns),Rt.set(e,n));let r=n.get(i)?.edit?.enabled;if(typeof r!="function")return!0;let l=e.plugins.rowModel.getRowData(t);return l!=null&&!!r(l)}function Ya(e,t,i){let o=Rt.get(e);o||(o=Si(e.options.columns),Rt.set(e,o));let n=o.get(i)?.edit?.enabled;if(typeof n!="function")return!1;let r=e.plugins.rowModel.getRowData(t);return r==null||!n(r)}var be,Ue=(be=class{constructor(){this.egAutoFocusSelect=!1;let t=_(se).nativeElement;ne(()=>{t.focus(),this.egAutoFocusSelect&&t instanceof HTMLInputElement&&t.select()})}},be.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:be,deps:[],target:m.\u0275\u0275FactoryTarget.Directive}),be.\u0275dir=m.\u0275\u0275ngDeclareDirective({minVersion:"14.0.0",version:"20.3.33",type:be,isStandalone:!0,selector:"[egAutoFocus]",inputs:{egAutoFocusSelect:"egAutoFocusSelect"},ngImport:m}),be);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ue,decorators:[{type:Zo,args:[{selector:"[egAutoFocus]",standalone:!0}]}],ctorParameters:()=>[],propDecorators:{egAutoFocusSelect:[{type:S}]}});var xe,qe=(xe=class{constructor(){this.el=_(se).nativeElement}ngOnChanges(){let t=this.egValue,i=this.el.value;(this.el.type==="number"?!(i===t||i!==""&&t!==""&&Number(i)===Number(t)):i!==t)&&(this.el.value=t)}},xe.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:xe,deps:[],target:m.\u0275\u0275FactoryTarget.Directive}),xe.\u0275dir=m.\u0275\u0275ngDeclareDirective({minVersion:"14.0.0",version:"20.3.33",type:xe,isStandalone:!0,selector:"input[egValue]",inputs:{egValue:"egValue"},usesOnChanges:!0,ngImport:m}),xe);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:qe,decorators:[{type:Zo,args:[{selector:"input[egValue]",standalone:!0}]}],propDecorators:{egValue:[{type:S,args:[{required:!0}]}]}});function Xn(e){let t=e.getBoundingClientRect(),i=parseFloat(e.style.top)||0,o=parseFloat(e.style.left)||0;return{x:t.left-o,y:t.top-i}}var Ce,ki=(Ce=class{constructor(){this.document=_(At),this.tooltip=null,this.update=()=>{if(!this.tooltip)return;let t=this.anchor.getBoundingClientRect(),i=Xn(this.tooltip);this.tooltip.style.top=`${t.bottom+2-i.y}px`,this.tooltip.style.left=`${t.left-i.x}px`}}ngOnInit(){let t=this.document.createElement("div");t.setAttribute("role","alert"),Object.assign(t.style,{position:"fixed",zIndex:"9999",backgroundColor:"var(--eg-editor-error-bg)",color:"var(--eg-editor-error-text)",fontSize:"var(--eg-editor-error-font-size)",padding:"var(--eg-editor-error-padding)",borderRadius:"var(--eg-radius-sm, 4px)",whiteSpace:"nowrap",boxShadow:"var(--eg-shadow-float)",pointerEvents:"none",top:"0px",left:"0px"}),t.textContent=this.message,(this.anchor.closest(".yg-grid")??this.document.body).appendChild(t),this.tooltip=t,this.update(),window.addEventListener("resize",this.update),window.addEventListener("scroll",this.update,!0)}ngOnChanges(){this.tooltip&&(this.tooltip.textContent=this.message)}ngOnDestroy(){window.removeEventListener("resize",this.update),window.removeEventListener("scroll",this.update,!0),this.tooltip?.remove(),this.tooltip=null}},Ce.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ce,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ce.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Ce,isStandalone:!0,selector:"eg-validation-tooltip",inputs:{message:"message",anchor:"anchor"},host:{styleAttribute:"display: none"},usesOnChanges:!0,ngImport:m,template:"",isInline:!0,changeDetection:m.ChangeDetectionStrategy.OnPush}),Ce);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ki,decorators:[{type:U,args:[{selector:"eg-validation-tooltip",standalone:!0,changeDetection:K.OnPush,host:{style:"display: none"},template:""}]}],propDecorators:{message:[{type:S,args:[{required:!0}]}],anchor:[{type:S,args:[{required:!0}]}]}});function Qa(e,t,i){if(!e||!t)return;let o=e;for(;o&&o.parentElement!==document.body;)o=o.parentElement;!o||t.has(o)||console.warn(`[EliteGrid] The custom editor for column "${i}" lost focus to an element rendered outside it \u2014 most likely its own popup, portalled to document.body \u2014 so the edit was committed mid-interaction. Render the popup inside the editor instead (for a component library, its \`disablePortal\` / inline-render option).`)}var Ie,Yn=(Ie=class{constructor(){this.editorConfig=null,this.colWidth=0,this.rowHeight=40,this.row=null,this.grid=Q(),this.themeClass=gi(this.grid.options),this.destroyRef=_(le),this.editState=Ba(this.grid),this.committed=!1,this.resetGuardOnInvalid=yt(()=>{let{isEditing:t,isValid:i}=this.editState();t&&!i&&(this.committed=!1)},...ngDevMode?[{debugName:"resetGuardOnInvalid"}]:[]),this.editorType="text",this.selectOptions=[],this.ariaLabel="Edit cell",this.dateMinWidth=150,this.minDate=null,this.maxDate=null,this.declaredInputs=new Set,this.bodyChildrenAtOpen=null,this.customInputs=z(()=>{let t=this.editState(),i={value:t.currentValue,row:this.row,cell:this.cell,isValid:t.isValid,validationError:t.validationError??null,colWidth:this.colWidth,rowHeight:this.rowHeight,onChange:this.emitChangeBound,commit:this.emitCommitBound,cancel:this.emitCancelBound,moveFocus:this.moveFocusBound},o={};for(let n of Object.keys(i))this.declaredInputs.has(n)&&(o[n]=i[n]);return o},...ngDevMode?[{debugName:"customInputs"}]:[]),this.emitChangeBound=t=>{this.committed=!1,this.emitChange(t)},this.emitCommitBound=()=>this.emitCommit(),this.emitCancelBound=()=>this.emitCancel(),this.moveFocusBound=t=>{this.emitCommit(),this.grid.kernel.eventBus.emit(G.FOCUS_MOVE_REQUESTED,{direction:t,editableOnly:!0})},this.reposition=()=>this.placeOverlay()}ngOnInit(){this.editorType=this.editorConfig?.type??"text",this.customEditor&&this.initCustomEditor();let t=this.grid.kernel.store.read("columns").definitions.find(i=>i.id===this.cell.columnId)?.header;if(t&&(this.ariaLabel=`Edit ${t}`),this.selectOptions=Array.isArray(this.editorConfig?.options)?this.editorConfig.options:[],this.minDate=this.editorConfig?.minDate?Ct(this.editorConfig.minDate):null,this.maxDate=this.editorConfig?.maxDate?Ct(this.editorConfig.maxDate):null,this.editorType==="boolean"&&!this.customEditor){this.emitChange(!this.editState().currentValue);let i=setTimeout(()=>this.emitCommit(),0);this.destroyRef.onDestroy(()=>clearTimeout(i))}this.customEditor||this.warnOnUnrepresentableValue()}initCustomEditor(){let t=Yo(this.customEditor);this.declaredInputs=new Set((t?.inputs??[]).map(i=>i.propName)),this.bodyChildrenAtOpen=new Set(Array.from(document.body.children))}handleFocusOut(){clearTimeout(this.focusOutTimer),this.focusOutTimer=setTimeout(()=>{let t=document.activeElement,i=this.wrapperRef?.nativeElement,o=this.overlayRef?.nativeElement;i?.contains(t)||o?.contains(t)||!i&&!o||(Qa(t,this.bodyChildrenAtOpen,this.cell.columnId),this.emitCommit())},0)}ngAfterViewInit(){let t=this.clipRef?.nativeElement;if(!t)return;document.body.appendChild(t),this.placeOverlay(),window.addEventListener("resize",this.reposition),window.addEventListener("scroll",this.reposition,!0),this.inputRef?.nativeElement?.focus()}placeOverlay(){let t=this.wrapperRef?.nativeElement,i=this.clipRef?.nativeElement,o=this.overlayRef?.nativeElement;if(!t||!i||!o)return;let n=ja(t);Object.assign(i.style,{top:`${n.clip.top}px`,left:`${n.clip.left}px`,width:`${Math.max(0,n.clip.right-n.clip.left)}px`,height:`${Math.max(0,n.clip.bottom-n.clip.top)}px`}),Object.assign(o.style,{top:`${n.top-n.clip.top}px`,left:`${n.left-n.clip.left}px`,width:`${n.width}px`})}ngOnDestroy(){clearTimeout(this.focusOutTimer),window.removeEventListener("resize",this.reposition),window.removeEventListener("scroll",this.reposition,!0),this.clipRef?.nativeElement.remove()}handleTextareaKeyDown(t){t.stopPropagation(),t.key==="Enter"&&(t.ctrlKey||t.metaKey)?(t.preventDefault(),this.emitCommit()):t.key==="Escape"?(t.preventDefault(),this.emitCancel()):t.key==="Tab"&&(t.preventDefault(),this.moveFocusBound(t.shiftKey?"prev":"next"))}warnOnUnrepresentableValue(){let{editorType:t,cell:i,editorConfig:o}=this,n=this.grid.kernel.store.read("editing").currentValue;if(!(n==null||n==="")){if(t==="number"&&Number.isNaN(Number(n)))console.warn(`[EliteGrid] The number editor for column "${i.columnId}" received a non-numeric value ${JSON.stringify(n)} \u2014 the input will render blank. Provide a numeric value or use a text editor for this column.`);else if(t==="select"){let r=Array.isArray(o?.options)?o.options:[];r.length>0&&!r.some(l=>String(l.value)===String(n))&&console.warn(`[EliteGrid] The select editor for column "${i.columnId}" received value ${JSON.stringify(n)}, which is not among its options \u2014 no option will appear selected. Add it to the options or clean the data.`)}}}stringValue(){let t=this.editState().currentValue;return t==null?"":String(t)}dateValue(){return Ct(this.editState().currentValue)}optionValue(t){return String(t)}validationError(){return this.editState().validationError??null}showError(){let{isValid:t,validationError:i}=this.editState();return!t&&!!i}baseStyle(){return{width:"100%",height:`${this.rowHeight-4}px`,boxSizing:"border-box",border:this.editState().isValid?"2px solid var(--eg-editor-focus-ring)":"2px solid var(--eg-editor-invalid-ring)",borderRadius:"var(--eg-radius-sm, 4px)",padding:"var(--eg-editor-padding)",fontSize:"var(--eg-editor-font-size)",color:"var(--eg-editor-text)",backgroundColor:"var(--eg-editor-bg)",outline:"none"}}textareaStyle(){return{...this.baseStyle(),height:"auto",minHeight:`${this.rowHeight*3}px`,padding:"var(--eg-editor-textarea-padding)",lineHeight:"1.4",resize:"vertical",whiteSpace:"pre-wrap",boxShadow:"var(--eg-shadow-float)"}}emitChange(t){this.grid.kernel.eventBus.emit(G.EDIT_VALUE_CHANGED,{cell:this.cell,value:t})}onBlur(t){let i=t.target;queueMicrotask(()=>{i.isConnected&&this.emitCommit()})}emitCommit(){this.committed||(this.committed=!0,this.grid.kernel.eventBus.emit(G.EDIT_COMMIT_REQUESTED,{cell:this.cell}))}emitCancel(){this.committed||(this.committed=!0,this.grid.kernel.eventBus.emit(G.EDIT_CANCEL_REQUESTED,{cell:this.cell}))}onDateInput(t){let i=t.target.value;this.emitChange(Ka(i,this.dateTypeSample()))}dateTypeSample(){let t=this.editState().originalValue;if(t!=null&&t!=="")return t;let i=this.grid.kernel.store.read("raw").rows,{cellValue:o}=this.grid.plugins;for(let n=0;n<i.length&&n<200;n++){let r=o.getRawValue(i[n],this.cell.columnId);if(r!=null&&r!=="")return r}return t}onSelectChange(t){let i=this.selectOptions.find(o=>String(o.value)===t);this.emitChange(i?i.value:t)}onNumberInput(t){let i=t.target.value;this.emitChange(i===""?null:Number(i))}handleKeyDown(t){if((t.key==="Enter"||t.key==="Escape"||t.key==="Tab")&&t.stopPropagation(),t.key==="Enter")t.preventDefault(),this.emitCommit();else if(t.key==="Escape")t.preventDefault(),this.emitCancel();else if(t.key==="Tab"){if(t.preventDefault(),this.committed)return;if(this.emitCommit(),!this.grid.kernel.store.read("editing").isEditing){this.openNextEditor(t.shiftKey);return}let{eventBus:i}=this.grid.kernel,o=r=>{let l=r.cell;return l?.rowId===this.cell.rowId&&l?.columnId===this.cell.columnId},n=[i.on(G.EDIT_COMMITTED,r=>{o(r)&&(n.forEach(l=>l()),this.openNextEditor(t.shiftKey))}),i.on(G.EDIT_VALIDATION_FAILED,r=>{o(r)&&n.forEach(l=>l())}),i.on(G.EDIT_CANCELLED,r=>{o(r)&&n.forEach(l=>l())})]}}openNextEditor(t){let{grid:i}=this,{kernel:o}=i,n=o.store.read("focus").focusedCell,r=n;for(let l=0;l<500;l++){o.eventBus.emit(G.FOCUS_MOVE_REQUESTED,{direction:t?"prev":"next",editableOnly:!0});let s=o.store.read("focus").focusedCell;if(!s||s.rowId===r?.rowId&&s.columnId===r?.columnId)break;if(Xa(i,s.rowId,s.columnId)){o.eventBus.emit(G.EDIT_START_REQUESTED,{cell:s});return}r=s}n&&r!==n&&o.eventBus.emit(G.FOCUS_SET_REQUESTED,{cell:n})}},Ie.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ie,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ie.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ie,isStandalone:!0,selector:"eg-grid-cell-editor",inputs:{cell:"cell",editorConfig:"editorConfig",colWidth:"colWidth",rowHeight:"rowHeight",row:"row",customEditor:"customEditor"},host:{styleAttribute:"display: contents"},viewQueries:[{propertyName:"clipRef",first:!0,predicate:["clip"],descendants:!0},{propertyName:"overlayRef",first:!0,predicate:["overlay"],descendants:!0},{propertyName:"wrapperRef",first:!0,predicate:["wrapper"],descendants:!0},{propertyName:"inputRef",first:!0,predicate:["input"],descendants:!0}],ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"directive",type:Ue,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]},{kind:"directive",type:qe,selector:"input[egValue]",inputs:["egValue"]},{kind:"component",type:ki,selector:"eg-validation-tooltip",inputs:["message","anchor"]},{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ie);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Yn,decorators:[{type:U,args:[{selector:"eg-grid-cell-editor",standalone:!0,imports:[Ue,qe,ki,Z],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{cell:[{type:S,args:[{required:!0}]}],editorConfig:[{type:S}],colWidth:[{type:S}],rowHeight:[{type:S}],row:[{type:S}],customEditor:[{type:S}],clipRef:[{type:ot,args:["clip"]}],overlayRef:[{type:ot,args:["overlay"]}],wrapperRef:[{type:ot,args:["wrapper"]}],inputRef:[{type:ot,args:["input"]}]}});var Ei={display:"inline-flex",alignItems:"center",justifyContent:"center",height:"32px",minWidth:"32px",padding:"var(--eg-pagination-btn-padding)",borderWidth:"1px",borderStyle:"solid",borderColor:"var(--eg-pagination-btn-border)",borderRadius:"var(--eg-radius-md, 6px)",backgroundColor:"var(--eg-pagination-btn-bg)",color:"var(--eg-pagination-btn-text)",fontSize:"var(--eg-pagination-font-size)",cursor:"pointer",userSelect:"none",transition:"background-color 0.15s, border-color 0.15s",fontFamily:"inherit"},Za={...Ei,backgroundColor:"var(--eg-pagination-active-bg)",borderColor:"var(--eg-pagination-active-bg)",color:"var(--eg-pagination-active-text)",fontWeight:"600"},Ja={...Ei,opacity:"0.4",cursor:"not-allowed"},Se,Qn=(Se=class{constructor(){this.grid=Q(),this.pagination=_n(this.grid),this.locale=this.grid.locale,this.buttonBase=Ei,this.activeButton=Za,this.disabledButton=Ja,this.paginationOptions=this.grid.options.pagination,this.pageSizeOptions=this.paginationOptions?.pageSizeOptions??[10,25,50,100],this.showPageSizeSelector=this.paginationOptions?.showPageSizeSelector??!0,this.showRowCount=this.paginationOptions?.showRowCount??!0,this.showPageNumbers=this.paginationOptions?.showPageNumbers??!0,this.pageSizeChoices=z(()=>{let{pageSize:t}=this.pagination();return this.pageSizeOptions.includes(t)?this.pageSizeOptions:[...this.pageSizeOptions,t].sort((i,o)=>i-o)},...ngDevMode?[{debugName:"pageSizeChoices"}]:[]),this.pageNumbers=z(()=>{let{currentPage:t,totalPages:i}=this.pagination();if(i<=7)return Array.from({length:i},(a,c)=>c+1);let o=[],n=t>3,r=t<i-2;o.push(1),n&&o.push("...");let l=Math.max(2,t-1),s=Math.min(i-1,t+1);for(let a=l;a<=s;a++)o.push(a);return r&&o.push("..."),o.push(i),o},...ngDevMode?[{debugName:"pageNumbers"}]:[])}handlePageChange(t){this.grid.plugins.pagination?.setPage(t)}handlePageSizeChange(t){let i=Number(t.target.value);this.grid.plugins.pagination?.setPageSize(i)}},Se.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Se,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Se.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Se,isStandalone:!0,selector:"[eg-grid-pagination]",host:{styleAttribute:"display: flex; align-items: center; justify-content: space-between; padding: var(--eg-pagination-padding); border-top: var(--eg-pagination-border); background-color: var(--eg-pagination-bg); flex-shrink: 0; gap: 8px; flex-wrap: wrap;",classAttribute:"yg-pagination"},ngImport:m,template:`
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
  `,isInline:!0,changeDetection:m.ChangeDetectionStrategy.OnPush}),Se);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Qn,decorators:[{type:U,args:[{selector:"[eg-grid-pagination]",standalone:!0,changeDetection:K.OnPush,host:{class:"yg-pagination",style:"display: flex; align-items: center; justify-content: space-between; padding: var(--eg-pagination-padding); border-top: var(--eg-pagination-border); background-color: var(--eg-pagination-bg); flex-shrink: 0; gap: 8px; flex-wrap: wrap;"},template:`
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
  `}]}]});function Zn(){let e=typeof window<"u"?window.visualViewport:null;return e?{left:e.offsetLeft,top:e.offsetTop,width:e.width,height:e.height}:{left:0,top:0,width:window.innerWidth,height:window.innerHeight}}var gt=4,ft=4,ed=8;function td(e,t,i,o=Zn()){let{left:n,top:r,width:l,height:s}=o,a=Math.max(n+ft,Math.min(e.left,n+l-t.width-ed)),c=r+s-e.bottom,d=e.top-r,h=d>=t.height+gt,p=c>=t.height+gt,y=(i==="top"?h||d>c:i==="bottom"?!p&&d>c:c<t.height&&d>c)?e.top-t.height-gt:e.bottom+gt;return{top:Math.max(r+ft,Math.min(y,r+s-t.height-ft)),left:a,maxHeight:Math.max(0,s-2*ft)}}var ke,Mi=(ke=class{constructor(){this.draftChange=new It,this.apply=new It,this.grid=Q(),this.host=_(se),this.destroyRef=_(le),this.locale=this.grid.locale,this.listHeight=Nl,this.draftSignal=j(null,...ngDevMode?[{debugName:"draftSignal"}]:[]),this.entries=j(null,...ngDevMode?[{debugName:"entries"}]:[]),this.query=j("",...ngDevMode?[{debugName:"query"}]:[]),this.checkedEntries=z(()=>{let t=this.entries();return t?Hl(t,this.draftSignal()):[]},...ngDevMode?[{debugName:"checkedEntries"}]:[]),this.allValues=z(()=>this.checkedEntries().map(t=>t.value),...ngDevMode?[{debugName:"allValues"}]:[]),this.matching=z(()=>jl(this.checkedEntries(),this.query()),...ngDevMode?[{debugName:"matching"}]:[]),this.shown=z(()=>this.query().trim()===""?this.matching().slice(0,this.config.listLimit):this.matching(),...ngDevMode?[{debugName:"shown"}]:[]),this.selectAll=z(()=>Kl(this.matching()),...ngDevMode?[{debugName:"selectAll"}]:[])}set draft(t){this.draftSignal.set(t)}ngOnInit(){let t=!1;this.destroyRef.onDestroy(()=>{t=!0}),wn(this.grid,this.columnId).then(i=>{if(t)return;this.entries.set(i);let o=Ul(this.columnId,i.length,this.config.listLimit);o&&console.warn(o)})}optionLabel(t){return this.locale.setFilterOptionLabel(t.value===""?this.locale.setFilterBlanks:t.value,t.count)}commit(t){this.draftSignal.set(t),this.draftChange.emit(t)}handleToggle(t){this.commit(ql(this.draftSignal(),t,this.allValues()))}handleSelectAll(){let t=this.matching().map(i=>i.value);this.commit(yn(this.draftSignal(),t,this.selectAll()!=="all",this.allValues()))}onSearchKeyDown(t){t.key==="Enter"&&this.apply.emit(),t.key==="Escape"&&this.query()!==""&&(t.stopPropagation(),t.target.value="",this.query.set(""))}onListKeyDown(t){let i=Array.from(this.host.nativeElement.querySelectorAll('[role="option"]')),o=i.indexOf(document.activeElement);if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault(),t.stopPropagation();let n=t.key==="ArrowDown"?o+1:o-1;i[Math.max(0,Math.min(i.length-1,n))]?.focus();return}if(t.key==="Home"||t.key==="End"){t.preventDefault(),t.stopPropagation(),(t.key==="Home"?i[0]:i[i.length-1])?.focus();return}if(t.key===" "){t.preventDefault(),t.stopPropagation(),o>=0&&this.handleToggle(this.shown()[o].value);return}if(t.key==="Enter"){t.preventDefault(),t.stopPropagation(),this.apply.emit();return}if(t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey){t.preventDefault(),t.stopPropagation();let n=this.host.nativeElement.querySelector(".yg-set-filter__search");this.query.update(r=>r+t.key),n&&(n.value=this.query(),n.focus())}}},ke.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ke,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),ke.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:ke,isStandalone:!0,selector:"eg-grid-set-filter",inputs:{columnId:"columnId",config:"config",draft:"draft"},outputs:{draftChange:"draftChange",apply:"apply"},host:{styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"directive",type:Ue,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),ke);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Mi,decorators:[{type:U,args:[{selector:"eg-grid-set-filter",standalone:!0,imports:[Ue],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{columnId:[{type:S,args:[{required:!0}]}],config:[{type:S,args:[{required:!0}]}],draft:[{type:S}],draftChange:[{type:St}],apply:[{type:St}]}});var Fo=["contains","notContains","equals","notEquals","startsWith","endsWith","isEmpty","isNotEmpty"],id=["equals","notEquals","greaterThan","greaterThanOrEqual","lessThan","lessThanOrEqual","between","isEmpty","isNotEmpty"],od=["equals","notEquals","before","after","between","isEmpty","isNotEmpty"],nd=["equals","isEmpty","isNotEmpty"],rd=["isEmpty","isNotEmpty"],ld=["between"];function sd(e,t,i=0,o=280){return e?td(e.getBoundingClientRect(),{width:260,height:i>0?i:o},t):{top:-9999,left:-9999,maxHeight:Zn().height}}var ad="width: 100%; height: 32px; padding: var(--eg-popover-input-padding); border: 1px solid var(--eg-popover-border); border-radius: var(--eg-radius-md, 6px); font-size: var(--eg-popover-font-size); color: var(--eg-text); background-color: var(--eg-popover-bg); box-sizing: border-box; outline: none; font-family: inherit;",dd=0,Ee,Jn=(Ee=class{close(){this.closed.emit(),this.onClose?.()}get box(){return this.boxRef.nativeElement}constructor(){this.placement="auto",this.closed=new It,this.onClose=null,this.grid=Q(),this.document=_(At),this.uid=`eg-filter-${++dd}`,this.locale=this.grid.locale,this.dialogLabel=this.locale.filterTitle,this.setDraft=j(null,...ngDevMode?[{debugName:"setDraft"}]:[]),this.restoreFocus=!0,this.inputStyle=ad,this.labelStyle="font-size: var(--eg-popover-label-font-size); font-weight: 600; color: var(--eg-muted-text); margin-bottom: 4px; display: block; text-transform: uppercase; letter-spacing: 0.05em;",this.operator=j("",...ngDevMode?[{debugName:"operator"}]:[]),this.value=j("",...ngDevMode?[{debugName:"value"}]:[]),this.valueTo=j("",...ngDevMode?[{debugName:"valueTo"}]:[]),this.betweenError=j(null,...ngDevMode?[{debugName:"betweenError"}]:[]),this.boolValue=j("true",...ngDevMode?[{debugName:"boolValue"}]:[]),this.position=j({top:-9999,left:-9999,maxHeight:0},...ngDevMode?[{debugName:"position"}]:[]),this.operators=Fo,this.inputType="text",this.calculate=()=>{let t=this.box,i=sd(this.anchor,this.placement,t.offsetHeight,this.filterType==="set"?400:280);if(i.top===-9999){this.position.set(i);return}let o=Xn(t);this.position.set({top:i.top-o.y,left:i.left-o.x,maxHeight:i.maxHeight})},this.resizeObserver=null,this.handleClickOutside=t=>{!this.box.contains(t.target)&&!this.anchor?.contains(t.target)&&(this.restoreFocus=!1,this.close())},this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.close()},ne(()=>{this.calculate(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.calculate()),this.resizeObserver.observe(this.box))})}ngOnInit(){let t=this.box;t.classList.add(...gi(this.grid.options).split(" ").filter(Boolean)),this.document.body.appendChild(t);let i=this.grid.kernel.store.read("columns").definitions.find(r=>r.id===this.columnId)?.header;if(this.dialogLabel=i?`${this.locale.filterTitle} ${i}`:this.locale.filterTitle,this.filterType==="set"){let r=We(this.grid.options.columns).indexOf(this.columnId);this.setConfig=fn(this.grid.options,r===-1?void 0:this.grid.options.columns[r])}let o=this.grid.kernel.store.read("filtered").filterModel.columns[this.columnId];this.setDraft.set(mn(o)),this.operator.set(o?.operator??this.getDefaultOperator());let n=r=>r==null?"":this.filterType==="date"?Ct(r):String(r);this.value.set(n(o?.value)),this.valueTo.set(n(o?.valueTo)),this.boolValue.set(o?.value!=null?String(o.value):"true"),this.operators={text:Fo,number:id,date:od,boolean:nd,set:[]}[this.filterType],this.inputType=this.filterType==="number"?"number":this.filterType==="date"?"date":"text",this.calculate(),window.addEventListener("resize",this.calculate),window.addEventListener("scroll",this.calculate,!0),window.visualViewport?.addEventListener("resize",this.calculate),window.visualViewport?.addEventListener("scroll",this.calculate),document.addEventListener("mousedown",this.handleClickOutside),document.addEventListener("keydown",this.handleDocumentKeyDown)}ngOnDestroy(){let t=this.document.activeElement;this.restoreFocus&&this.anchor?.isConnected&&(!t||t===this.document.body||this.box.contains(t))&&this.anchor.focus({preventScroll:!0}),this.resizeObserver?.disconnect(),this.box.remove(),window.removeEventListener("resize",this.calculate),window.removeEventListener("scroll",this.calculate,!0),window.visualViewport?.removeEventListener("resize",this.calculate),window.visualViewport?.removeEventListener("scroll",this.calculate),document.removeEventListener("mousedown",this.handleClickOutside),document.removeEventListener("keydown",this.handleDocumentKeyDown)}getDefaultOperator(){switch(this.filterType){case"text":return"contains";case"number":return"equals";case"date":return"equals";case"boolean":return"equals";case"set":return"equals"}}operatorLabel(t){return nn(this.locale,t)}needsNoInput(){return rd.includes(this.operator())}needsTwoInputs(){return ld.includes(this.operator())}handleApply(){let{grid:t,columnId:i,filterType:o}=this,n=this.operator(),r=this.value(),l=this.valueTo(),s=this.needsNoInput(),a=this.needsTwoInputs();this.betweenError.set(null);let c=t.kernel.store.read("filtered").filterModel;if(o==="set"){let h={...c.columns},p=this.setDraft();p===null?delete h[i]:h[i]=p,t.plugins.filter?.setFilterModel({columns:h}),this.close();return}let d=()=>{let h={...c.columns};delete h[i],t.plugins.filter?.setFilterModel({columns:h}),this.close()};if(!s&&o==="number"){let h=r.trim()==="",p=l.trim()==="";if(a?h&&p:h){d();return}if(a&&(h||p)){this.betweenError.set(this.locale.filterBetweenRequired);return}}if(!s&&o==="text"&&r===""){d();return}if(!s&&o==="date"&&(a?!r&&!l:!r)){d();return}if(a&&o==="number"){let h=Number(r),p=Number(l);if(!isNaN(h)&&!isNaN(p)&&h>p){this.betweenError.set(this.locale.filterFromAfterTo);return}}if(a&&o==="date"&&r&&l){let h=Ye(r),p=Ye(l);if(h&&p&&h>p){this.betweenError.set(this.locale.filterFromDateAfterTo);return}}s?t.plugins.filter?.setFilterModel({columns:{...c.columns,[i]:{type:o,operator:n}}}):o==="boolean"?t.plugins.filter?.setFilterModel({columns:{...c.columns,[i]:{type:"boolean",operator:n,value:this.boolValue()==="true"}}}):o==="number"?t.plugins.filter?.setFilterModel({columns:{...c.columns,[i]:{type:"number",operator:n,value:Number(r),...a?{valueTo:Number(l)}:{}}}}):o==="date"?t.plugins.filter?.setFilterModel({columns:{...c.columns,[i]:{type:"date",operator:n,value:Ye(r),...a?{valueTo:Ye(l)}:{}}}}):t.plugins.filter?.setFilterModel({columns:{...c.columns,[i]:{type:"text",operator:n,value:r}}}),this.close()}handleClear(){let i={...this.grid.kernel.store.read("filtered").filterModel.columns};delete i[this.columnId],this.grid.plugins.filter?.setFilterModel({columns:i}),this.close()}trapTab(t){if(t.key!=="Tab")return;let i=Array.from(this.box.querySelectorAll("button, select, input")).filter(l=>!l.disabled);if(i.length===0)return;t.preventDefault();let o=i.indexOf(this.document.activeElement),n=t.shiftKey?-1:1,r=o===-1?t.shiftKey?i.length-1:0:(o+n+i.length)%i.length;i[r].focus()}handleKeyPress(t){t.key==="Enter"&&this.handleApply()}},Ee.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ee,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ee.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ee,isStandalone:!0,selector:"[eg-grid-filter-popover]",inputs:{columnId:"columnId",filterType:"filterType",anchor:"anchor",placement:"placement",onClose:"onClose"},outputs:{closed:"closed"},host:{styleAttribute:"display: contents"},viewQueries:[{propertyName:"boxRef",first:!0,predicate:["box"],descendants:!0,static:!0}],ngImport:m,template:`
    <div
      #box
      class="yg-filter-popover"
      role="dialog"
      [attr.aria-label]="dialogLabel"
      (keydown)="trapTab($event)"
      [style.max-height.px]="position().maxHeight"
      [style.top.px]="position().top"
      [style.left.px]="position().left"
      style="position: fixed; width: 260px; box-sizing: border-box; background-color: var(--eg-popover-bg);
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

    <!-- Set filter (B2) \u2014 a value list instead of an operator and a box -->
    @if (filterType === 'set') {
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
    @if (filterType !== 'set' && !needsNoInput()) {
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
    @if (betweenError(); as error) {
      <div
        role="alert"
        style="margin-top: 6px; font-size: var(--eg-popover-error-font-size); color: var(--eg-error);
               padding: var(--eg-popover-error-padding)"
      >{{ error }}</div>
    }
    </div>
  `,isInline:!0,dependencies:[{kind:"directive",type:Ue,selector:"[egAutoFocus]",inputs:["egAutoFocusSelect"]},{kind:"directive",type:qe,selector:"input[egValue]",inputs:["egValue"]},{kind:"component",type:Mi,selector:"eg-grid-set-filter",inputs:["columnId","config","draft"],outputs:["draftChange","apply"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ee);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Jn,decorators:[{type:U,args:[{selector:"[eg-grid-filter-popover]",standalone:!0,imports:[Ue,qe,Mi],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
    <div
      #box
      class="yg-filter-popover"
      role="dialog"
      [attr.aria-label]="dialogLabel"
      (keydown)="trapTab($event)"
      [style.max-height.px]="position().maxHeight"
      [style.top.px]="position().top"
      [style.left.px]="position().left"
      style="position: fixed; width: 260px; box-sizing: border-box; background-color: var(--eg-popover-bg);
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

    <!-- Set filter (B2) \u2014 a value list instead of an operator and a box -->
    @if (filterType === 'set') {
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
    @if (filterType !== 'set' && !needsNoInput()) {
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
    @if (betweenError(); as error) {
      <div
        role="alert"
        style="margin-top: 6px; font-size: var(--eg-popover-error-font-size); color: var(--eg-error);
               padding: var(--eg-popover-error-padding)"
      >{{ error }}</div>
    }
    </div>
  `}]}],ctorParameters:()=>[],propDecorators:{columnId:[{type:S,args:[{required:!0}]}],filterType:[{type:S,args:[{required:!0}]}],anchor:[{type:S,args:[{required:!0}]}],placement:[{type:S}],closed:[{type:St}],onClose:[{type:S}],boxRef:[{type:ot,args:["box",{static:!0}]}]}});var Me,er=(Me=class{constructor(){this.height=0,this.grid=Q(),this.timer=null,this.value="",this.custom=void 0,this.controlStyle="flex: 1; min-width: 0; height: 24px; padding: var(--eg-floating-filter-control-padding); border: 1px solid var(--eg-floating-filter-border); border-radius: var(--eg-radius-sm, 4px); font-size: var(--eg-floating-filter-font-size); font-family: inherit; font-weight: 400; color: var(--eg-floating-filter-text); background-color: var(--eg-floating-filter-bg); box-sizing: border-box; outline-offset: 1px;"}inputStyle(){return this.controlStyle+`cursor: ${this.cell.readOnly?"pointer":"text"};`+(this.cell.inputType==="date"?"padding-inline-end: 2px;":"")}ngOnChanges(t){t.columnDef&&(this.custom=this.columnDef?.filter?.floatingFilter),this.lastModelValue===void 0?this.value=this.cell.value:this.lastModelValue!==this.cell.value&&this.timer===null&&(this.value=this.cell.value),this.lastModelValue=this.cell.value}ngOnDestroy(){this.cancelPending()}cancelPending(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}apply(t){let i=this.grid.kernel.store.read("filtered").filterModel;ao(this.grid.plugins,i,this.cell.columnId,ul(this.cell.type,this.cell.operator,t))}commitNow(t){this.cancelPending(),this.value=t,this.apply(t)}onInput(t){if(this.cell.inputType==="date"){this.commitNow(t);return}this.value=t,this.cancelPending();let i=this.grid.options.filtering?.debounceMs??300;if(i<=0){this.apply(t);return}this.timer=setTimeout(()=>{this.timer=null,this.grid.runInZone(()=>this.apply(t))},i)}onKeyDown(t){if(t.key==="Enter"){t.preventDefault(),this.commitNow(t.currentTarget.value);return}t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.commitNow(""))}openPopover(){this.cancelPending(),this.onOpenPopover(this.cell.columnId)}customInputs(){let t=this.cell,i=this.grid.kernel.store.read("filtered").filterModel.columns[t.columnId]??null,o=n=>{let r=this.grid.kernel.store.read("filtered").filterModel;ao(this.grid.plugins,r,t.columnId,n)};return{columnId:t.columnId,filterType:t.type,filter:i,placeholder:t.placeholder,setFilter:o,clearFilter:()=>o(null),openPopover:()=>this.openPopover()}}},Me.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Me,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Me.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Me,isStandalone:!0,selector:"[eg-floating-filter]",inputs:{cell:"cell",columnDef:"columnDef",height:"height",onOpenPopover:"onOpenPopover"},host:{listeners:{click:"$event.stopPropagation()",mousedown:"$event.stopPropagation()",dblclick:"$event.stopPropagation()"},properties:{"attr.data-eg-floating":"cell.columnId","style.height.px":"height","style.min-height.px":"height"},styleAttribute:"display: flex; align-items: center; gap: 2px; box-sizing: border-box; cursor: auto; user-select: text; font-weight: 400; padding: var(--eg-floating-filter-padding)",classAttribute:"yg-floating-filter"},usesOnChanges:!0,ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:qe,selector:"input[egValue]",inputs:["egValue"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Me);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:er,decorators:[{type:U,args:[{selector:"[eg-floating-filter]",standalone:!0,imports:[Z,qe],changeDetection:K.OnPush,host:{class:"yg-floating-filter","[attr.data-eg-floating]":"cell.columnId","(click)":"$event.stopPropagation()","(mousedown)":"$event.stopPropagation()","(dblclick)":"$event.stopPropagation()",style:"display: flex; align-items: center; gap: 2px; box-sizing: border-box; cursor: auto; user-select: text; font-weight: 400; padding: var(--eg-floating-filter-padding)","[style.height.px]":"height","[style.min-height.px]":"height"},template:`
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
  `}]}],propDecorators:{cell:[{type:S,args:[{required:!0}]}],columnDef:[{type:S}],height:[{type:S}],onOpenPopover:[{type:S,args:[{required:!0}]}]}});var $o=30,zo=420,ud=150,De,at=(De=class{constructor(){this.itemsSig=j([],...ngDevMode?[{debugName:"itemsSig"}]:[]),this.scrollBehavior="follow",this.width=220,this.restoreFocus=null,this.grid=Q(),this.host=_(se),this.doc=_(At),this.injector=_(Pt),this.itemHeight=$o,this.themeClasses=gi(this.grid.options),this.expanded=j(!1,...ngDevMode?[{debugName:"expanded"}]:[]),this.activeIndex=j(0,...ngDevMode?[{debugName:"activeIndex"}]:[]),this.position=j(io,...ngDevMode?[{debugName:"position"}]:[]),this.rows=z(()=>{let t=this.expanded(),i=[];for(let o of this.itemsSig())if(i.push({kind:"item",item:o,disabled:o.disabled===!0}),o.columns&&t)for(let n of o.columns)i.push({kind:"entry",entry:n,disabled:n.disabled});return i},...ngDevMode?[{debugName:"rows"}]:[]),this.view=z(()=>{let t=this.expanded(),i=-1,o=!1;return this.itemsSig().map(n=>{i++;let r=n.separator===!0&&o;o=!0;let l={item:n,index:i,disabled:n.disabled===!0,showRule:r,isChooser:n.columns!=null,columns:[]};return n.columns&&t&&(l.columns=n.columns.map(s=>({entry:s,index:++i}))),l})},...ngDevMode?[{debugName:"view"}]:[]),this.boxStyle=z(()=>{let t=this.position();return{position:"fixed",top:`${t.top}px`,left:`${t.left}px`,zIndex:1e3,minWidth:`${this.width}px`,maxHeight:`${t.maxHeight??zo}px`,overflowY:"auto",padding:"var(--eg-menu-padding)",backgroundColor:"var(--eg-menu-bg)",border:"1px solid var(--eg-menu-border)",borderRadius:"var(--eg-menu-radius)",boxShadow:"var(--eg-menu-shadow)",fontSize:"var(--eg-menu-font-size)",color:"var(--eg-menu-text)"}},...ngDevMode?[{debugName:"boxStyle"}]:[]),this.onResize=()=>this.position.set(this.place()),this.docX=0,this.docY=0,this.onScroll=t=>{if(t.target===this.doc){if(window.scrollX===this.docX&&window.scrollY===this.docY)return;this.docX=window.scrollX,this.docY=window.scrollY}if(this.scrollBehavior==="close"){if(performance.now()-this.openedAt<ud)return;this.closeAndRestoreFocus()}else this.position.set(this.place())},this.openedAt=0,this.onClickOutside=t=>{let i=this.anchor,o=t.target;this.host.nativeElement.contains(o)||i.kind==="element"&&i.el?.contains(o)||this.onClose()}}set items(t){this.itemsSig.set(t)}place(){let t=this.anchor,i={width:window.innerWidth,height:window.innerHeight},o={width:this.width,height:Math.min(this.rows().length*$o+16,zo)};if(t.kind==="point")return Ur({x:t.x,y:t.y},o,i);if(!t.el)return io;let n=t.el.getBoundingClientRect();return Kr({top:n.top,left:n.left,bottom:n.bottom,right:n.right},o,i,"auto")}ngOnInit(){this.doc.body.appendChild(this.host.nativeElement),this.openedAt=performance.now(),this.docX=window.scrollX,this.docY=window.scrollY,this.position.set(this.place());let t=this.rows().findIndex(i=>!i.disabled);this.activeIndex.set(t===-1?0:t),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.onScroll,!0),this.doc.addEventListener("mousedown",this.onClickOutside),ne(()=>this.focusActive(),{injector:this.injector})}ngOnDestroy(){window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.onScroll,!0),this.doc.removeEventListener("mousedown",this.onClickOutside),this.host.nativeElement.remove()}asContent(t){return t}itemClass(t){return[`${this.classPrefix}__item`,t.disabled?`${this.classPrefix}__item--disabled`:"",t.item.checked?`${this.classPrefix}__item--checked`:""].filter(Boolean).join(" ")}focusActive(){this.host.nativeElement.querySelectorAll("[data-eg-menu-row]")[this.activeIndex()]?.focus()}setActive(t){this.activeIndex.set(t),ne(()=>this.focusActive(),{injector:this.injector})}closeAndRestoreFocus(){this.onClose(),this.restoreFocus?this.restoreFocus():this.anchor.kind==="element"&&this.anchor.el?.focus()}activate(t){if(t.disabled)return;if(t.kind==="entry"){t.entry.toggle();return}let{item:i}=t;if(i.columns){this.expanded.update(o=>!o),ne(()=>this.position.set(this.place()),{injector:this.injector});return}this.onActivate(i,()=>this.closeAndRestoreFocus()),i.keepOpen||this.closeAndRestoreFocus()}move(t,i){let o=this.rows(),n=t;for(let r=0;r<o.length;r++)if(n=(n+i+o.length)%o.length,!o[n].disabled)return n;return t}onKeyDown(t){["ArrowDown","ArrowUp","Home","End","Escape","Tab","Enter"," "].includes(t.key)&&t.stopPropagation();let o=this.rows();switch(t.key){case"ArrowDown":t.preventDefault(),this.setActive(this.move(this.activeIndex(),1));break;case"ArrowUp":t.preventDefault(),this.setActive(this.move(this.activeIndex(),-1));break;case"Home":t.preventDefault(),this.setActive(this.move(o.length-1,1));break;case"End":t.preventDefault(),this.setActive(this.move(0,-1));break;case"Escape":t.preventDefault(),this.closeAndRestoreFocus();break;case"Tab":this.closeAndRestoreFocus();break;case"Enter":case" ":{t.preventDefault();let n=o[this.activeIndex()];n&&this.activate(n);break}}}},De.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:De,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),De.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:De,isStandalone:!0,selector:"[eg-grid-menu]",inputs:{items:"items",ariaLabel:"ariaLabel",anchor:"anchor",scrollBehavior:"scrollBehavior",classPrefix:"classPrefix",itemDataAttr:"itemDataAttr",width:"width",onClose:"onClose",onActivate:"onActivate",restoreFocus:"restoreFocus"},host:{attributes:{role:"menu"},listeners:{keydown:"onKeyDown($event)"},properties:{class:"classPrefix + ' ' + themeClasses","attr.aria-label":"ariaLabel",style:"boxStyle()"}},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),De);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:at,decorators:[{type:U,args:[{selector:"[eg-grid-menu]",standalone:!0,imports:[ee],changeDetection:K.OnPush,host:{"[class]":"classPrefix + ' ' + themeClasses",role:"menu","[attr.aria-label]":"ariaLabel","[style]":"boxStyle()","(keydown)":"onKeyDown($event)"},template:`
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
  `}]}],propDecorators:{items:[{type:S,args:[{required:!0}]}],ariaLabel:[{type:S,args:[{required:!0}]}],anchor:[{type:S,args:[{required:!0}]}],scrollBehavior:[{type:S}],classPrefix:[{type:S,args:[{required:!0}]}],itemDataAttr:[{type:S,args:[{required:!0}]}],width:[{type:S}],onClose:[{type:S,args:[{required:!0}]}],onActivate:[{type:S,args:[{required:!0}]}],restoreFocus:[{type:S}]}});var Re,tr=(Re=class{constructor(){this.anchor=null,this.grid=Q(),this.columns=Ii(this.grid),this.sorted=Vn(this.grid),this.columnIdSig=j("",...ngDevMode?[{debugName:"columnIdSig"}]:[]),this.api=Ft(this.grid),this.items=z(()=>{this.columns(),this.sorted();let t=this.columnIdSig();return t?Wr(this.grid,t,this.api,{close:this.onClose,openFilter:this.onOpenFilter}):[]},...ngDevMode?[{debugName:"items"}]:[]),this.header=z(()=>this.columns().definitions.find(t=>t.id===this.columnIdSig())?.header??"",...ngDevMode?[{debugName:"header"}]:[]),this.restoreToAnchor=()=>this.anchor?.focus(),this.handleActivate=(t,i)=>{let{action:o}=t;!o||!this.columnDef||o({column:this.columnDef,columnId:this.columnId,api:this.api,close:i})}}get menuAnchor(){return this.anchorPoint?{kind:"point",x:this.anchorPoint.x,y:this.anchorPoint.y}:{kind:"element",el:this.anchor}}ngOnChanges(){this.columnDef=je(this.grid.options.columns,this.columnId),this.columnIdSig.set(this.columnId)}},Re.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Re,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Re.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Re,isStandalone:!0,selector:"eg-grid-column-menu",inputs:{columnId:"columnId",anchor:"anchor",anchorPoint:"anchorPoint",onClose:"onClose",onOpenFilter:"onOpenFilter"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:at,selector:"[eg-grid-menu]",inputs:["items","ariaLabel","anchor","scrollBehavior","classPrefix","itemDataAttr","width","onClose","onActivate","restoreFocus"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Re);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:tr,decorators:[{type:U,args:[{selector:"eg-grid-column-menu",standalone:!0,imports:[at],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{columnId:[{type:S,args:[{required:!0}]}],anchor:[{type:S}],anchorPoint:[{type:S}],onClose:[{type:S,args:[{required:!0}]}],onOpenFilter:[{type:S,args:[{required:!0}]}]}});var Te,ir=(Te=class{constructor(){this.grid=Q(),this.handleActivate=(t,i)=>{let{action:o}=t;o&&o({target:this.target,api:Ft(this.grid),close:i})},this.restoreFocus=()=>{let{focusedCell:t}=this.grid.kernel.store.read("focus"),i=this.container;if(!t||!i){i?.focus();return}(i.querySelector(ai(t.rowId,String(t.columnId)))??i).focus()}}get menuItems(){return this.items}get anchor(){return{kind:"point",x:this.x,y:this.y}}},Te.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Te,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Te.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Te,isStandalone:!0,selector:"eg-grid-context-menu",inputs:{items:"items",target:"target",x:"x",y:"y",container:"container",onClose:"onClose"},host:{styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:at,selector:"[eg-grid-menu]",inputs:["items","ariaLabel","anchor","scrollBehavior","classPrefix","itemDataAttr","width","onClose","onActivate","restoreFocus"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Te);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ir,decorators:[{type:U,args:[{selector:"eg-grid-context-menu",standalone:!0,imports:[at],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{items:[{type:S,args:[{required:!0}]}],target:[{type:S,args:[{required:!0}]}],x:[{type:S,args:[{required:!0}]}],y:[{type:S,args:[{required:!0}]}],container:[{type:S,args:[{required:!0}]}],onClose:[{type:S,args:[{required:!0}]}]}});var cd={id:"group-ui",order:0,dependsOn:[ya],ui:{groupRow:Gn,groupPanel:Kn}},hd={id:"edit-ui",order:0,dependsOn:[ka],ui:{cellEditor:Yn}},pd={id:"pagination-ui",order:0,dependsOn:[ba],ui:{pagination:Qn}},gd={id:"filter-ui",order:0,dependsOn:[ma],ui:{filterPopover:Jn,floatingFilter:er}},fd={id:"menu-ui",order:0,ui:{columnMenu:tr,contextMenu:ir}},au={id:"all-modules-angular",order:0,dependsOn:[fa,gd,wa,cd,pd,Ca,hd,Ra,fd]},Bo=new Set;function Di(e,t){Bo.has(e)||(Bo.add(e),console.error(`[EliteGrid] ${e} threw \u2014 the grid carried on without it.`,t))}function Tt(e,t,...i){if(t)try{t(...i)}catch(o){Di(e,o)}}function No(e,t,i){return(...o)=>{try{return t(...o)}catch(n){return Di(e,n),i(...o)}}}function md(){try{if(typeof localStorage>"u")return null;let e="__eg_probe__";return localStorage.setItem(e,e),localStorage.removeItem(e),localStorage}catch{return null}}function wd(){return{storage:md(),schedule:(e,t)=>{let i=setTimeout(e,t);return()=>clearTimeout(i)}}}function vd(e){if(typeof document>"u")return!1;let t=document.getSelection(),i=[];if(t)for(let n=0;n<t.rangeCount;n++)i.push(t.getRangeAt(n));let o=document.createElement("textarea");o.value=e,o.setAttribute("readonly",""),o.setAttribute("aria-hidden","true"),o.style.position="fixed",o.style.left="-9999px",o.style.top="0";try{return document.body.appendChild(o),o.select(),document.execCommand("copy")}catch{return!1}finally{if(o.remove(),t){t.removeAllRanges();for(let n of i)t.addRange(n)}}}function Lo(e){if(!e||typeof window>"u")return!1;let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=t.anchorNode;return!!i&&e.contains(i)}function yd(){return{async write(e){try{if(typeof navigator<"u"&&navigator.clipboard)return await navigator.clipboard.writeText(e),!0}catch{}return vd(e)}}}var bd=["a[href]","area[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","iframe","audio[controls]","video[controls]",'[contenteditable]:not([contenteditable="false"])','[tabindex]:not([tabindex^="-"])'].map(e=>`${e}:not([hidden])`).join(",");function di(e){return e?Array.from(e.querySelectorAll(bd)):[]}function xd(e){if(!e)return!1;let t=e.closest(".yg-cell");return t!==null&&t!==e}function Cd(e){let t=e?.closest(".yg-row");return{own:di(t?.querySelector(Qt)).length>0,prev:di(t?.previousElementSibling?.querySelector(Qt)).length>0}}function Id(e,t){let i=di(e);return{atFirstStop:i.length>0&&i[0]===t,atLastStop:i.length>0&&i[i.length-1]===t}}function ue(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}function Sd(e){if(!e)return"";let t=getComputedStyle(e);return`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`}function kd(e){if(!e)return 0;let t=getComputedStyle(e),i=parseFloat(t.lineHeight);if(Number.isFinite(i)&&i>0)return i;let o=ue(t.fontSize);return o>0?o*1.2:0}function Ed(e){let t=null,i=null,o=!1,n=()=>{if(i||o)return i;try{t=document.createElement("canvas"),i=t.getContext("2d")}catch{i=null}return i||(o=!0),i};return()=>{let r=e();if(!r)return null;let l=r.querySelector(".yg-cell"),s=r.querySelector(".yg-cell__text");if(!l)return null;let a=n();if(!a)return null;let c=Sd(s??l),d=getComputedStyle(l),h=r.querySelector(".yg-row"),p=h?getComputedStyle(h):null,g=ue(d.paddingTop)+ue(d.paddingBottom)+ue(d.borderTopWidth)+ue(d.borderBottomWidth)+(p?ue(p.borderTopWidth)+ue(p.borderBottomWidth):0),y=ue(d.paddingLeft)+ue(d.paddingRight)+ue(d.borderLeftWidth)+ue(d.borderRightWidth);return{lineHeight:kd(s??l),verticalChrome:g,horizontalChrome:y,measure:v=>(a.font=c,a.measureText(v).width),measureRenderedRow:v=>{let b=r.querySelector(`.yg-row[data-rowid="${CSS.escape(v)}"]`);if(!b)return null;let f=0;for(let I of Array.from(b.querySelectorAll(".yg-cell")))for(let u of Array.from(I.children))f=Math.max(f,u.scrollHeight);return f>0?f+g:null}}}}var Pe,lt=(Pe=class{constructor(){this.grabbedId=j(null,...ngDevMode?[{debugName:"grabbedId"}]:[]),this.reasonFor=()=>null,this.onPointerDown=()=>{},this.onKeyDown=()=>{},this.label=()=>""}},Pe.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Pe,deps:[],target:m.\u0275\u0275FactoryTarget.Injectable}),Pe.\u0275prov=m.\u0275\u0275ngDeclareInjectable({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Pe}),Pe);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:lt,decorators:[{type:Xo}]});function Md(){return _(lt,{optional:!0})}function Ri(e){return{rowHeight:e?.rowHeight??40,headerHeight:e?.headerHeight??44}}var Kt=8e6;function Ti(e){let{totalHeight:t,containerHeight:i}=e.kernel.store.read("viewport");if(t<=Kt)return{ratio:1,spacerHeight:t};let{headerHeight:o}=Ri(e.options.appearance),n=Math.max(0,i-o),r=(t-n)/Math.max(1,Kt-n);return{ratio:Math.max(1,r),spacerHeight:Kt}}var or=(e,t)=>t*Ti(e).ratio,ui=(e,t)=>t/Ti(e).ratio;function $t(e){if(!e)return!1;let t=e.closest(".yg-body")??e;return getComputedStyle(t).direction==="rtl"}var Ho="70vh";function Dd(e,t){let i=_(st),o=_(le),n=null,r=null,l=null,s=null,a=e.kernel.eventBus.on(G.SCROLL_REQUESTED,c=>{let d=t.nativeElement;if(!d)return;let{scrollTop:h,scrollLeft:p}=c;d.scrollTop=ui(e,h),d.scrollLeft=$t(d)?-p:p});ne(()=>{let c=t.nativeElement;i.runOutsideAngular(()=>{let d=()=>{let g=c.clientWidth-Ml(e),y=c.clientHeight;g>0&&y>0&&e.kernel.eventBus.emit(G.CONTAINER_RESIZED,{width:g,height:y})},h=!1,p=()=>{if(h)return;let g=typeof window<"u"?window.innerHeight:0;g>0&&c.clientHeight>g&&(h=!0,console.warn(`[EliteGrid] The grid's scroll container is ${c.clientHeight}px tall \u2014 taller than the viewport \u2014 which means its mount parent has no definite height. Every row is being rendered and virtualization is disabled. Applying a fallback max-height of ${Ho}. To control this, give the mount element a definite height (and display:flex), or set appearance.style.height.`),c.style.maxHeight=Ho,d())};n=requestAnimationFrame(()=>{n=null,d(),p()}),l=new ResizeObserver(d),l.observe(c),s=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,e.kernel.eventBus.emit(G.SCROLL_CHANGED,{scrollTop:or(e,c.scrollTop),scrollLeft:Math.abs(c.scrollLeft)})}))},c.addEventListener("scroll",s,{passive:!0})})}),o.onDestroy(()=>{a(),n!==null&&cancelAnimationFrame(n),r!==null&&cancelAnimationFrame(r),l?.disconnect(),s&&t.nativeElement.removeEventListener("scroll",s)})}function Rd(e,t){let i=_(Pt),o=!1,n=e.kernel.eventBus.on(G.FOCUS_CHANGED,P=>{let{cell:N}=P;if(c=!1,!N||o)return;let F=t.nativeElement;if(F){let{rowHeight:B}=e.kernel.store.read("viewport"),{headerHeight:W}=Ri(e.options.appearance),x=N.rowIndex??-1;if(x>=0){let C=x*B,T=F.clientHeight-W,R=or(e,F.scrollTop);C<R?F.scrollTop=ui(e,C):C+B>R+T&&(F.scrollTop=ui(e,C+B-T))}}d()}),r=e.kernel.eventBus.on(G.VIEWPORT_CHANGED,()=>{e.kernel.store.read("focus").focusedCell&&(l!==null||s!==null||(c=!0,d()))}),l=null,s=null,a=0,c=!1,d=()=>{a=0,!(l!==null||s!==null)&&(s=ne(()=>{s=null,h()},{injector:i}))},h=()=>{l=null;let P=c;if(c){c=!1;let T=document.activeElement;if(T&&T!==document.body)return}let N=t.nativeElement,F=e.kernel.store.read("focus").focusedCell;if(!N||!F)return;let B=T=>typeof CSS<"u"&&CSS.escape?CSS.escape(T):T.replace(/["\\[\]]/g,"\\$&"),W=N.querySelector(`[data-rowid="${B(F.rowId)}"][data-columnid="${B(F.columnId)}"]`);if(!W&&!P&&++a<6){l=requestAnimationFrame(h);return}if(!W){let T=document.activeElement;(!T||T===document.body)&&!N.contains(T)&&N.focus({preventScroll:!0});return}W&&g(N,W);let x=document.activeElement,C=!x||x===document.body||N.contains(x);W&&C&&!W.contains(x)&&!e.kernel.store.read("editing").isEditing&&W.focus({preventScroll:!1})},p=()=>{requestAnimationFrame(()=>{let P=document.activeElement;if(P&&P!==document.body)return;let N=e.kernel.store.read("focus").focusedCell,F=t.nativeElement;if(!N||!F)return;let B=W=>typeof CSS<"u"&&CSS.escape?CSS.escape(W):W;F.querySelector(`[data-rowid="${B(N.rowId)}"][data-columnid="${B(N.columnId)}"]`)?.focus({preventScroll:!0})})},g=(P,N)=>{if(N.style.position==="sticky")return;let F=N.closest(".yg-row");if(!F)return;let B=P.getBoundingClientRect(),W=B.left,x=B.left+P.clientWidth,C=$t(P);for(let R of Array.from(F.children)){if(R.style.position!=="sticky")continue;let L=R.getBoundingClientRect(),V=R.style.insetInlineStart!=="",q=!V&&R.style.insetInlineEnd!=="";!V&&!q||(V!==C?W=Math.max(W,L.right):x=Math.min(x,L.left))}let T=N.getBoundingClientRect();T.left<W?P.scrollLeft-=W-T.left:T.right>x&&(P.scrollLeft+=Math.min(T.right-x,T.left-W))},{store:y}=e.kernel,v=P=>{let N=e.plugins.rowModel.getIdForData(P);return N!=null?String(N):void 0},b=y.read("focus").focusedCell,f=y.read("viewport").visibleColumnIds,I=!1,u=!1,w=!1,k=()=>{w=!1;let P=I,N=u;I=!1,u=!1;let F=y.read("focus").focusedCell,B=F??(P?b:null),W=y.read("viewport").visibleColumnIds;if(!B){f=W;return}let x=y.read("paginated").rows;if(x.length===0||W.length===0){F&&e.plugins.focus.clearFocus(),f=W;return}let C=F&&!N?B.rowIndex:x.findIndex(X=>v(X)===B.rowId),T=W.includes(B.columnId);if(F&&C!==-1&&T){f=W;return}let R=C!==-1?C:Math.min(Math.max(B.rowIndex,0),x.length-1),L=C!==-1?B.rowId:v(x[R]),V=f.indexOf(B.columnId),q=T?B.columnId:W[Math.min(Math.max(V,0),W.length-1)];if(f=W,L!==void 0){o=!P;try{e.kernel.eventBus.emit(G.FOCUS_SET_REQUESTED,{cell:{rowId:L,rowIndex:R,columnId:q,columnIndex:W.indexOf(q)}})}finally{o=!1}}},E=P=>{typeof document>"u"||(t.nativeElement?.contains(document.activeElement)&&(I=!0),u||(u=P),w)||(w=!0,queueMicrotask(k))},M=y.subscribe("focus",()=>{let P=y.read("focus").focusedCell;P?b=P:E(!0)}),$=y.subscribe("paginated",()=>E(!0)),A=y.subscribe("viewport",()=>{y.read("viewport").visibleColumnIds!==f&&E(!1)}),O=e.kernel.eventBus.on(G.EDIT_COMMITTED,p),H=e.kernel.eventBus.on(G.EDIT_CANCELLED,p);_(le).onDestroy(()=>{l!==null&&cancelAnimationFrame(l),s?.destroy(),n(),r(),M(),$(),A(),O(),H()})}var Go=600,_o="data-eg-page-step";function Td(e,t,i){let o=e==="first"?1:e==="last"?i:e==="prev"?t-1:e==="next"?t+1:Number(e);return!Number.isInteger(o)||o<1||o>i||o===t?null:o}function Pd(e){let t=null,i=null,o=()=>{i!==null&&clearTimeout(i),i=null,t=null},n=(r,l)=>{let s=e.root();if(s===null)return null;let a=Array.from(s.querySelectorAll(`[${_o}]`));for(let c of a){let d=c.getBoundingClientRect();if(!(d.width===0&&d.height===0)&&!(r<d.left||r>d.right)&&!(l<d.top||l>d.bottom))return c.getAttribute(_o)}return null};return{update(r,l){let s=n(r,l);if(s===null){o();return}if(s===t)return;o(),t=s;let a=()=>{let{currentPage:c,totalPages:d}=e.page(),h=Td(s,c,d);if(h===null){o();return}e.setPage(h),s==="prev"||s==="next"?i=setTimeout(a,Go):o()};i=setTimeout(a,Go)},stop:o}}var Vo=4,mt=40,Wo=14,qo={draggingId:null,target:null,pointer:null};function Ad(e,t,i){let o=_(st),n=j(qo,...ngDevMode?[{debugName:"ui"}]:[]),r=null,l=null,s=null,a=()=>(s??(s=Pd({root:()=>t.nativeElement.closest(".yg-grid"),page:()=>{let g=e.plugins.pagination?.getPaginationState();return{currentPage:g?.currentPage??1,totalPages:g?.totalPages??1}},setPage:g=>e.plugins.pagination?.setPage(g)})),s),c=g=>{let y=Array.from(t.nativeElement.querySelectorAll(".yg-row[data-rowid]"));for(let v of y){if(v.classList.contains("yg-row--pinned"))continue;let b=v.getBoundingClientRect();if(g<b.top||g>b.bottom)continue;let f=v.dataset.rowid;if(f===void 0)continue;let I=g<b.top+b.height/2;return{rowId:f,position:I?"above":"below",lineY:I?b.top:b.bottom,left:b.left,right:b.right}}return null},d=()=>{l!==null&&(cancelAnimationFrame(l.frame),l=null)},h=g=>{let y=t.nativeElement,v=y.getBoundingClientRect(),b=g-v.top,f=v.bottom-g,I=0;if(b<mt?I=-Wo*(1-Math.max(0,b)/mt):f<mt&&(I=Wo*(1-Math.max(0,f)/mt)),I===0){d();return}if(l!==null){l.velocity=I;return}let u=()=>{let w=l;w!==null&&(y.scrollTop+=w.velocity,w.frame=requestAnimationFrame(u))};l={velocity:I,frame:requestAnimationFrame(u)}},p=()=>{let g=r;r=null,d(),s?.stop(),g&&(g.abort.abort(),g.element.hasPointerCapture?.(g.pointerId)&&g.element.releasePointerCapture(g.pointerId)),o.run(()=>n.set(qo))};return i.reasonFor=g=>{let y=e.rowDrag.blockerFor(g);return y==="ok"?null:y==="sorted"?e.locale.rowDragSortedTitle:""},i.label=g=>e.locale.rowDragHandle(g),i.onPointerDown=(g,y)=>{if(y.button!==0)return;let v=y.currentTarget,b=new AbortController,{signal:f}=b;r={rowId:g,startX:y.clientX,startY:y.clientY,started:!1,pointerId:y.pointerId,element:v,abort:b},v.setPointerCapture?.(y.pointerId);let I=k=>{let E=r;if(E===null||k.pointerId!==E.pointerId)return;if(!E.started){if(!(Math.abs(k.clientX-E.startX)>Vo||Math.abs(k.clientY-E.startY)>Vo))return;if(!e.rowDrag.pointerStart(E.rowId)){p();return}E.started=!0}h(k.clientY),a().update(k.clientX,k.clientY);let M=c(k.clientY);o.run(()=>n.set({draggingId:E.rowId,target:M&&M.rowId!==E.rowId?M:null,pointer:{x:k.clientX,y:k.clientY}}))},u=k=>{let E=r;if(!(E===null||k.pointerId!==E.pointerId)){if(E.started){let M=c(k.clientY);o.run(()=>{M&&M.rowId!==E.rowId?e.rowDrag.pointerDrop(M.rowId,M.position):e.rowDrag.pointerCancel()})}p()}},w=()=>{o.run(()=>e.rowDrag.pointerCancel()),p()};document.addEventListener("pointermove",I,{signal:f}),document.addEventListener("pointerup",u,{signal:f}),document.addEventListener("pointercancel",w,{signal:f}),document.addEventListener("keydown",k=>{k.key==="Escape"&&w()},{signal:f})},i.onKeyDown=(g,y)=>{let v=e.rowDrag.grabbedId;if(y.key===" "||y.key==="Enter"){y.preventDefault(),v===g?(e.rowDrag.keyboardDrop(),i.grabbedId.set(null)):e.rowDrag.keyboardGrab(g)&&i.grabbedId.set(g);return}if(v===g){if(y.key==="ArrowUp"||y.key==="ArrowDown"){y.preventDefault(),y.stopPropagation(),e.rowDrag.keyboardMove(y.key==="ArrowUp"?-1:1);return}y.key==="Escape"&&(y.preventDefault(),y.stopPropagation(),e.rowDrag.keyboardCancel(),i.grabbedId.set(null))}},_(le).onDestroy(()=>{let g=r;r=null,g&&g.abort.abort(),d(),s?.stop(),e.rowDrag.reset()}),{ui:n.asReadonly()}}function Od(e){if(typeof e=="function"){let i=e;return o=>{let n=i(o);return n==null?void 0:String(n)}}let t=e??"id";return i=>{let o=i?.[t];return o==null?void 0:String(o)}}function jo(e){if(!e)return"";let t=getComputedStyle(e);return`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`}function wt(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}function Qe(e){if(!e)return 0;let t=getComputedStyle(e);return wt(t.paddingLeft)+wt(t.paddingRight)+wt(t.borderLeftWidth)+wt(t.borderRightWidth)}function Fd(e){if(!e)return 0;let t=0;for(let i of Array.from(e.children)){if(i.classList.contains("yg-header-cell__label"))continue;let o=i.classList.contains("yg-header-cell__controls");!o&&getComputedStyle(i).position==="absolute"||(t+=i.offsetWidth-(o?Qe(i):0))}return t}function $d(e){for(let t of Array.from(e.children))if(t.classList.contains("yg-header-cell__main"))return t;return e}function zd(e){if(!e)return 0;let t=$d(e);return Qe(e)+(t===e?0:Qe(t))+Fd(t)}function Bd(e){let t=null,i=null,o=()=>i||(t=document.createElement("canvas"),i=t.getContext("2d"),i);return()=>{let n=e();if(!n)return null;let r=n.querySelector(".yg-cell"),l=n.querySelector(".yg-cell__text"),s=n.querySelector(".yg-header-cell:not(.yg-header-cell--checkbox)"),a=n.querySelector(".yg-header-cell__label"),c=n.querySelector(".yg-floating-filter");if(!s)return null;let d=o();if(!d)return null;let h=jo(l??r),p=jo(a??s);return{chrome:{cell:Qe(r),header:zd(s),floatingFilter:c?Qe(s)+Qe(c):void 0},measure:(y,v)=>(d.font=v==="header"?p:h,d.measureText(y).width),measureRenderedColumn:y=>{let v=n.querySelectorAll(`.yg-cell[data-columnid="${CSS.escape(y)}"]`);if(v.length===0)return null;let b=0;for(let f of Array.from(v)){let I=0;for(let u of Array.from(f.children))I=Math.max(I,u.scrollWidth);I===0&&(I=f.scrollWidth),b=Math.max(b,I)}return b>0?b:null}}}}function Nd(e){let t=e?.filter?.type;if(t)return t;let i=e?.edit?.type;return i==="date"||i==="number"||i==="boolean"?i:"text"}var Ko=(e,t)=>e.length===t.length&&e.every((i,o)=>i===t[o]),Ae,Pi=(Ae=class{bandCellVm(t,i,o){let{locale:n}=this.grid,r=t.kind==="group"||t.kind==="blank"?Sr(t):null,l={width:`${t.width}px`,minWidth:`${t.width}px`,maxWidth:`${t.width}px`,height:`${i.rowHeight}px`,minHeight:`${i.rowHeight}px`,display:"flex",alignItems:"center",boxSizing:"border-box",flexShrink:0,backgroundColor:"var(--eg-band-bg)",...r?Dt(o.get(r),3):{}},s=t.kind==="group"?this.grid.columnGroups.get(t.groupId):void 0,a=!!s?.headerRenderer;return{cell:t,key:t.key,boxStyle:l,style:{...l,gap:"4px",padding:"var(--eg-band-padding)",fontWeight:600,fontSize:"var(--eg-band-font-size)",color:"var(--eg-band-text)",borderInlineEnd:this.showColumnBorders?"var(--eg-cell-border)":void 0,borderBottom:"var(--eg-band-border)"},className:[ut,t.collapsible?`${ut}--collapsible`:"",t.collapsed?`${ut}--collapsed`:"",t.headerClass??""].filter(Boolean).join(" "),groupLabel:a?s.headerRenderer(s):t.header,customLabel:a,toggleLabel:t.collapsed?n.headerGroupExpand(t.header):n.headerGroupCollapse(t.header),labelSticky:i.stickyLabels&&t.pinned!=="left"}}constructor(){this.grid=Q(),this.zone=_(st),this.host=_(se),this.options=this.grid.options,this.tooltip=Hn(),this.doc=_(At),this.FilterPopover=this.grid.ui.filterPopover,this.FloatingFilter=this.grid.ui.floatingFilter,this.ColumnMenu=this.grid.ui.columnMenu,this.groupClass=Cr,this.bandClass=Ir,this.bandCellClass=ut,this.columns=Ii(this.grid),this.sorted=Vn(this.grid),this.filtered=Wn(this.grid),this.viewport=Ci(this.grid),this.selection=za(this.grid),this.prefix=pn(this.grid),this.colOffset=Ot(this.grid),this.rowNumberHeader=gn(this.options,kt)?.header??this.grid.locale.rowNumber(),this.containerWidth=z(()=>this.viewport().containerWidth,...ngDevMode?[{debugName:"containerWidth"}]:[]),this.totalWidth=z(()=>this.viewport().totalWidth,...ngDevMode?[{debugName:"totalWidth"}]:[]),this.renderedColumnIds=z(()=>this.viewport().renderedColumnIds,...ngDevMode?[{debugName:"renderedColumnIds",equal:Ko}]:[{equal:Ko}]),this.leftPinnedCount=z(()=>this.viewport().leftPinnedCount,...ngDevMode?[{debugName:"leftPinnedCount"}]:[]),this.rightPinnedCount=z(()=>this.viewport().rightPinnedCount,...ngDevMode?[{debugName:"rightPinnedCount"}]:[]),this.offsetLeft=z(()=>this.viewport().offsetLeft,...ngDevMode?[{debugName:"offsetLeft"}]:[]),this.offsetRight=z(()=>this.viewport().offsetRight,...ngDevMode?[{debugName:"offsetRight"}]:[]),this.scrollableWidth=z(()=>this.totalWidth()+this.prefix.width,...ngDevMode?[{debugName:"scrollableWidth"}]:[]),this.showColumnBorders=this.options.appearance?.showColumnBorders??!1,this.headerHeight=this.options.appearance?.headerHeight??44,this.iconPosition=this.options.filtering?.iconPosition??"right",this.popoverPlacement=this.options.filtering?.popoverPlacement??"auto",this.floatingConfig=fi(this.options,this.grid.plugins),this.tooltipConfig=pi(this.options),this.activeFilterColumnId=j(null,...ngDevMode?[{debugName:"activeFilterColumnId"}]:[]),this.activeMenuColumnId=j(null,...ngDevMode?[{debugName:"activeMenuColumnId"}]:[]),this.menuPoint=null,this.hoveredColumnId=j(null,...ngDevMode?[{debugName:"hoveredColumnId"}]:[]),this.resizeState=null,this.resizingColumnId=j(null,...ngDevMode?[{debugName:"resizingColumnId"}]:[]),this.didResize=!1,this.dragAbort=null,this.columnWidths=z(()=>Je(this.columns().definitions,this.containerWidth()),...ngDevMode?[{debugName:"columnWidths"}]:[]),this.visibleColumns=z(()=>{let{definitions:o,order:n}=this.columns(),r=new Map(o.map(s=>[s.id,s])),l=n.map(s=>r.get(s)).filter(s=>s!=null&&s.visible);return[...l.filter(s=>s.pinned==="left"),...l.filter(s=>s.pinned==null),...l.filter(s=>s.pinned==="right")]},...ngDevMode?[{debugName:"visibleColumns"}]:[]),this.hasLeftPinned=z(()=>this.visibleColumns().some(o=>o.pinned==="left"),...ngDevMode?[{debugName:"hasLeftPinned"}]:[]),this.pinnedPlacements=z(()=>{let o=this.visibleColumns(),n=new Map(o.map(r=>[r.id,r.pinned]));return Nn(o.map(r=>r.id),this.columnWidths(),r=>n.get(r)??null,this.prefix.width)},...ngDevMode?[{debugName:"pinnedPlacements"}]:[]),this.bands=z(()=>(this.viewport(),this.columns(),Er(this.grid,this.columnWidths(),this.prefix.width)),...ngDevMode?[{debugName:"bands"}]:[]),this.bandRowHeight=z(()=>this.bands().rowHeight,...ngDevMode?[{debugName:"bandRowHeight"}]:[]),this.bandStickyLeft=z(()=>this.bands().stickyLeft,...ngDevMode?[{debugName:"bandStickyLeft"}]:[]),this.headerRowHeight=z(()=>(this.columns(),wi(this.options,this.grid.plugins)-this.bands().totalHeight),...ngDevMode?[{debugName:"headerRowHeight"}]:[]),this.bandRows=z(()=>{let o=this.bands(),n=this.pinnedPlacements();return o.rows.map(r=>({key:`band-${r.depth}`,ariaRowIndex:r.depth+1,cells:r.cells.map(l=>this.bandCellVm(l,o,n))}))},...ngDevMode?[{debugName:"bandRows"}]:[]),this.headerItems=z(()=>{let o=this.visibleColumns(),n=this.columnWidths(),r=this.pinnedPlacements(),{sortModel:l}=this.sorted(),{filterModel:s}=this.filtered(),a=this.renderedColumnIds(),c=this.leftPinnedCount(),d=this.rightPinnedCount(),{locale:h}=this.grid,p=this.options,g=new Map(o.map(u=>[u.id,u])),y=new Map(o.map((u,w)=>[u.id,w])),v=a.map(u=>g.get(u)).filter(u=>u!=null),b=u=>{let k=l.find(q=>q.columnId===u.id)?.direction??null,E=l.findIndex(q=>q.columnId===u.id),M=l.length<=1||E===-1?null:E+1,$=k!==null,A=!!this.grid.plugins.sort&&u.sortable&&p.sorting?.enabled!==!1,O=!!this.grid.plugins.filter&&u.filterable&&p.filtering?.enabled!==!1,H=u.id in s.columns,P=je(p.columns,u.id),N=P?.display?.headerClass??"",F=n.get(u.id)??150,B=this.FloatingFilter?dl(P,u.id,u.header,this.floatingConfig,s,h,O):null,W=!!this.ColumnMenu&&p.columnMenu?.enabled!==!1&&P?.menu?.enabled!==!1,x=O,C=A||this.iconPosition==="right"&&x||W,T=P?.display?.headerRenderer?P.display.headerRenderer(P)??null:null,R=Tr(P,u.header,this.tooltipConfig,u.id),L=this.tooltipConfig.native&&R&&typeof R.content=="string"?R.content:void 0,V=Dt(r.get(u.id),3);return{kind:"col",key:u.id,col:u,columnDef:P,direction:k,sortIndex:M,isSorted:$,isSortable:A,isFilterable:O,isFiltered:H,isResizable:u.resizable!==!1,colWidth:F,className:["yg-header-cell",$?"yg-header-cell--sorted":"",A?"yg-header-cell--sortable":"",H?"yg-header-cell--filtered":"",N].filter(Boolean).join(" "),style:{width:`${F}px`,minWidth:`${F}px`,maxWidth:`${F}px`,height:"100%",display:"flex",...B?{flexDirection:"column",alignItems:"stretch",padding:"0",gap:"0"}:{alignItems:"center",padding:"var(--eg-header-cell-padding)",gap:"4px"},cursor:A?"pointer":"default",userSelect:"none",fontWeight:600,fontSize:"var(--eg-header-font-size, 0.875rem)",color:"var(--eg-header-text)",borderInlineEnd:this.showColumnBorders?"var(--eg-cell-border)":void 0,boxSizing:"border-box",flexShrink:0,position:"relative",...V},ariaSort:k==="asc"?"ascending":k==="desc"?"descending":"none",sortGlyph:k==="asc"?"\u2191":k==="desc"?"\u2193":"\u2195",ariaColIndex:(y.get(u.id)??0)+1+this.colOffset,menuEnabled:W,hasEndControls:C,showFilterIcon:x,renderer:T,floating:B,floatingInputs:B?{cell:B,columnDef:P,height:this.floatingConfig.enabled?this.floatingConfig.height:0,onOpenPopover:q=>this.openFilterFromFloating(q)}:null,tooltip:R,nativeTitle:L}},f=u=>b(u),I=v.length-d;return[...v.slice(0,c).map(f),{kind:"spacer",key:"__spacer_left",width:this.offsetLeft()},...v.slice(c,I).map(f),{kind:"spacer",key:"__spacer_right",width:this.offsetRight()},...v.slice(I).map(f)]},...ngDevMode?[{debugName:"headerItems"}]:[]),this.popovers=z(()=>{let o=this.activeFilterColumnId();return o?[{id:o,inputs:{columnId:o,filterType:Nd(je(this.options.columns,o)??{}),anchor:this.pendingAnchor??this.anchorFor(o),placement:this.popoverPlacement,onClose:this.closeFilter}}]:[]},...ngDevMode?[{debugName:"popovers"}]:[]),this.menus=z(()=>{let o=this.activeMenuColumnId();return o?[{id:o,inputs:{columnId:o,anchor:this.menuAnchor??this.headerCellEl(o)?.querySelector(".yg-header-cell__menu-button")??this.anchorFor(o),anchorPoint:this.menuPoint??void 0,onClose:this.closeMenuCb,onOpenFilter:this.openFilterFromMenu}}]:[]},...ngDevMode?[{debugName:"menus"}]:[]),this.closeFilter=()=>this.activeFilterColumnId.set(null),this.closeMenuCb=()=>this.closeMenu(),this.openFilterFromMenu=o=>{this.pendingAnchor=null,this.activeFilterColumnId.set(o)},this.pendingAnchor=null,this.menuAnchor=null;let{grid:t}=this;yt(()=>{(this.activeFilterColumnId()||this.activeMenuColumnId())&&Bt(()=>this.tooltip?.hide(!0))}),yt(()=>{let o=this.activeFilterColumnId();if(o===null)return;let n=this.visibleColumns().find(l=>l.id===o);n&&t.plugins.filter&&n.filterable&&this.options.filtering?.enabled!==!1||Bt(()=>this.activeFilterColumnId.set(null))}),yt(()=>{let o=this.activeMenuColumnId();o!==null&&(this.visibleColumns().some(n=>n.id===o)||Bt(()=>this.closeMenu()))});let i=Bd(()=>this.host.nativeElement.closest(".yg-grid"));ne(()=>t.autoSize.register(i)),_(le).onDestroy(()=>{t.autoSize.unregister(),this.dragAbort&&(this.dragAbort.abort(),this.doc.body.style.cursor="",this.doc.body.style.userSelect="")})}headerCellEl(t){return this.findColumn(t)}findColumn(t){let i=this.host.nativeElement.parentElement??this.host.nativeElement;for(let o of Array.from(i.querySelectorAll("[data-eg-column]")))if(o.getAttribute("data-eg-column")===t)return o;return null}anchorFor(t){let i=this.headerCellEl(t);return i?.querySelector(".yg-floating-filter")??i?.querySelector(".yg-header-cell__filter-icon")??i?.querySelector(".yg-header-cell__menu-button")??i??this.host.nativeElement}closeMenu(){this.activeMenuColumnId.set(null),this.menuPoint=null,this.menuAnchor=null}openFilterFromFloating(t){this.closeMenu(),this.pendingAnchor=null,this.activeFilterColumnId.set(t)}bandSlotStyle(t){return rt(t,{sticky:this.hasLeftPinned(),zIndex:3,background:"var(--eg-header-bg)"})}headerSlotStyle(t){return rt(t,{sticky:this.hasLeftPinned(),zIndex:3,background:"var(--eg-header-bg)"})}filterIconContent(t){let i=this.options.filtering;return t?i?.activeFilterIcon??i?.filterIcon??null:i?.filterIcon??null}toggleGroup(t,i){t.stopPropagation(),this.grid.plugins.columnModel.setGroupCollapsed(i.groupId,!i.collapsed)}onToggleGroupKey(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),this.toggleGroup(t,i))}onFilterKeyDown(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),this.closeMenu(),this.toggleFilter(t,i))}toggleFilter(t,i){t.stopPropagation(),this.pendingAnchor=t.currentTarget,this.activeFilterColumnId.set(this.activeFilterColumnId()===i?null:i)}onMenuButton(t,i){t.stopPropagation(),this.openMenu(i,t.currentTarget,null)}onMenuButtonKey(t,i){t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),t.stopPropagation(),this.openMenu(i,t.currentTarget,null))}openMenu(t,i,o){this.activeFilterColumnId.set(null),this.pendingAnchor=null,this.menuPoint=o,this.menuAnchor=i,this.activeMenuColumnId.set(this.activeMenuColumnId()===t&&!o?null:t)}onHeaderContextMenu(t,i){this.options.contextMenu?.openColumnMenuOnHeader!==!1&&(t.target.closest?.("input, textarea, select, [contenteditable]")||i.menuEnabled&&(t.preventDefault(),t.stopPropagation(),this.activeMenuColumnId.set(null),this.openMenu(i.col.id,null,{x:t.clientX,y:t.clientY})))}onHeaderEnter(t,i){if(this.hoveredColumnId.set(i.col.id),this.tooltip&&i.tooltip){let o=t.currentTarget;this.tooltip.show(o,i.tooltip.content,i.tooltip.always,o.querySelector(".yg-header-cell__label"))}}onHeaderLeave(){this.hoveredColumnId.set(null),this.tooltip?.hide()}onHeaderKeyDown(t,i,o){t.target===t.currentTarget&&(t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),t.stopPropagation(),this.handleSortClick(i,o,t)))}onSelectAll(t){this.grid.kernel.eventBus.emit(G.SELECT_ALL_TOGGLED,{checked:t.target.checked})}handleSortClick(t,i,o){i&&this.options.sorting?.enabled!==!1&&(this.didResize||this.grid.plugins.sort?.cycleSort(t,lr(o,this.options)))}onResizeDoubleClick(t,i){t.stopPropagation(),un(this.grid,{columns:[i]})}handleResizeMouseDown(t,i){if(t.stopPropagation(),t.button!==0)return;t.preventDefault();let{grid:o}=this,{definitions:n}=o.kernel.store.read("columns"),{containerWidth:r}=o.kernel.store.read("viewport"),l=Je(n,r),s=n.filter(f=>f.visible!==!1&&f.width==null).map(f=>({columnId:f.id,width:l.get(f.id)??150})),a=()=>{s.length>0&&o.plugins.columnModel.applyColumnState(s),s.length=0},c=l.get(i.id)??i.width??150;this.resizeState={columnId:i.id,startX:t.clientX,startWidth:c,minWidth:i.minWidth??50,maxWidth:i.maxWidth},this.resizingColumnId.set(i.id),document.body.style.cursor="col-resize",document.body.style.userSelect="none";let d=new AbortController;this.dragAbort=d;let{signal:h}=d,p=c,g=$t(t.currentTarget)?-1:1,y=f=>{let I=this.resizeState,u=I.startWidth+g*(f-I.startX);return u=Math.max(I.minWidth,u),I.maxWidth!==void 0&&(u=Math.min(I.maxWidth,u)),Math.floor(u)},v=f=>{let I=this.resizeState;if(!I||f.clientX===I.startX&&!this.didResize)return;this.didResize=!0,a();let u=y(f.clientX);if(u===p)return;p=u;let w=o.kernel.store.read("viewport").containerWidth;o.plugins.columnModel.setWidth(I.columnId,u,w)},b=f=>{let I=this.resizeState;if(I){if(this.didResize&&f.type!=="pointercancel"&&y(f.clientX)!==p){let u=o.kernel.store.read("viewport").containerWidth;o.plugins.columnModel.setWidth(I.columnId,y(f.clientX),u)}if(this.resizeState=null,this.resizingColumnId.set(null),document.body.style.cursor="",document.body.style.userSelect="",d.abort(),this.dragAbort=null,this.didResize){let u=w=>{w.stopPropagation(),w.preventDefault(),document.removeEventListener("click",u,!0)};document.addEventListener("click",u,!0),setTimeout(()=>{this.didResize=!1,document.removeEventListener("click",u,!0)},100)}}};this.zone.runOutsideAngular(()=>{document.addEventListener("pointermove",v,{signal:h}),document.addEventListener("pointerup",b,{signal:h}),document.addEventListener("pointercancel",b,{signal:h})})}},Ae.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ae,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ae.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ae,isStandalone:!0,selector:"eg-grid-header",host:{attributes:{role:"presentation"},styleAttribute:"display: contents"},ngImport:m,template:`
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
            style="display: flex; flex-direction: row; flex-shrink: 0;
                   background-color: var(--eg-header-bg)"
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
        style="display: flex; flex-direction: row; border-bottom: var(--eg-header-border);
               background-color: var(--eg-header-bg); flex-shrink: 0"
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
  `,isInline:!0,dependencies:[{kind:"directive",type:pe,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]},{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ae);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Pi,decorators:[{type:U,args:[{selector:"eg-grid-header",standalone:!0,imports:[pe,Z,ee],changeDetection:K.OnPush,host:{style:"display: contents",role:"presentation"},template:`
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
            style="display: flex; flex-direction: row; flex-shrink: 0;
                   background-color: var(--eg-header-bg)"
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
        style="display: flex; flex-direction: row; border-bottom: var(--eg-header-border);
               background-color: var(--eg-header-bg); flex-shrink: 0"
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
  `}]}],ctorParameters:()=>[]});var Ld=(e,t)=>`position: absolute; top: ${e}px; left: 0; right: 0; bottom: ${t}px; display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: var(--eg-overlay-bg, rgba(255,255,255,0.9)); z-index: 3; gap: 12px;`,Hd="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;",Gd="width: 56px; height: 56px; border-radius: 50%; background-color: var(--eg-empty-icon-bg); display: flex; align-items: center; justify-content: center; font-size: var(--eg-overlay-icon-size);",Oe,Ai=(Oe=class{constructor(){this.grid=Q(),this.appearance=this.grid.options.appearance,this.locale=this.grid.locale,this.iconStyle=Gd,this.contentStyle=Hd,this.raw=qn(this.grid),this.error=z(()=>this.raw().error,...ngDevMode?[{debugName:"error"}]:[]),this.paginated=_n(this.grid),this.viewport=Ci(this.grid)}overlayStyle(){this.viewport();let t=zl(this.grid);return Ld(t.top,t.bottom)}columnCount(){return Math.max(1,this.viewport().visibleColumnIds.length+Ot(this.grid))}isFilteredEmpty(){return this.raw().rows.length>0&&this.paginated().rows.length===0}emptyTitle(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.title??this.locale.filteredEmptyTitle:this.appearance?.emptyState?.title??this.locale.emptyTitle}emptyDescription(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.description??this.locale.filteredEmptyDescription:this.appearance?.emptyState?.description??this.locale.emptyDescription}emptyIcon(){return this.isFilteredEmpty()?this.appearance?.filteredEmptyState?.icon:this.appearance?.emptyState?.icon}},Oe.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Oe,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Oe.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Oe,isStandalone:!0,selector:"eg-grid-overlay",host:{styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Oe);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ai,decorators:[{type:U,args:[{selector:"eg-grid-overlay",standalone:!0,imports:[ee],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}]});var _d=350,Vd=30,Wd=12,qd=700;function jd(e=()=>Date.now()){let t=null,i=null,o=-1/0;return{pointerDown(n){t=n.pointerType==="touch"?{x:n.clientX,y:n.clientY}:null},pointerUp(n){if(n.pointerType!=="touch"||!t)return!1;let r=Math.hypot(n.clientX-t.x,n.clientY-t.y);if(t=null,r>Wd)return i=null,!1;let l=e();return i&&l-i.t<=_d&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=Vd?(i=null,o=l,!0):(i={t:l,x:n.clientX,y:n.clientY},!1)},pointerCancel(){t=null,i=null},isDuplicateDblClick(){return e()-o<qd}}}function nr(e,t,i){e.kernel.eventBus.emit(G.ROW_CLICK_SELECTION,{rowId:t,shiftKey:i.shiftKey,ctrlKey:i.ctrlKey,metaKey:i.metaKey})}var Oi=e=>`yg-detail-${e.replace(/[^A-Za-z0-9_-]/g,"_")}`,Fe,Fi=(Fe=class{constructor(){this.expanded=!1,this.panelId="",this.label="",this.toggled=new It}onClick(t){t.stopPropagation(),this.toggled.emit()}},Fe.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Fe,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Fe.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"14.0.0",version:"20.3.33",type:Fe,isStandalone:!0,selector:"button[eg-row-detail-toggle]",inputs:{expanded:"expanded",panelId:"panelId",label:"label"},outputs:{toggled:"toggled"},host:{attributes:{type:"button"},listeners:{click:"onClick($event)",dblclick:"$event.stopPropagation()"},properties:{"attr.aria-expanded":"expanded","attr.aria-controls":"panelId","attr.aria-label":"label"},styleAttribute:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 20px; height: 20px; margin-inline-end: 4px; padding: var(--eg-row-detail-toggle-padding); border: none; background: none; cursor: pointer; color: var(--eg-muted-text);",classAttribute:"yg-row-detail-toggle"},ngImport:m,template:`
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
  `,isInline:!0,changeDetection:m.ChangeDetectionStrategy.OnPush}),Fe);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Fi,decorators:[{type:U,args:[{selector:"button[eg-row-detail-toggle]",standalone:!0,changeDetection:K.OnPush,host:{type:"button",class:"yg-row-detail-toggle","[attr.aria-expanded]":"expanded","[attr.aria-controls]":"panelId","[attr.aria-label]":"label",style:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 20px; height: 20px; margin-inline-end: 4px; padding: var(--eg-row-detail-toggle-padding); border: none; background: none; cursor: pointer; color: var(--eg-muted-text);","(click)":"onClick($event)","(dblclick)":"$event.stopPropagation()"},template:`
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
  `}]}],propDecorators:{expanded:[{type:S}],panelId:[{type:S}],label:[{type:S}],toggled:[{type:St}]}});var $e,$i=($e=class{constructor(){this.ctx=Md(),this.dots=[0,1,2,3,4,5],this.el=_(se)}grabbed(){return this.ctx.grabbedId()===this.rowId}disabledReason(){return this.ctx.reasonFor(this.row)}ngAfterViewChecked(){this.ctx.grabbedId()===this.rowId&&this.el.nativeElement.focus()}},$e.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:$e,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),$e.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:$e,isStandalone:!0,selector:"button[eg-row-drag-handle]",inputs:{rowId:"rowId",rowIndex:"rowIndex",row:"row"},host:{attributes:{type:"button"},listeners:{pointerdown:"ctx.onPointerDown(rowId, $event)",keydown:"ctx.onKeyDown(rowId, $event)",click:"$event.stopPropagation()",dblclick:"$event.stopPropagation()"},properties:{class:"grabbed() ? 'yg-row-drag-handle yg-row-drag-handle--grabbed' : 'yg-row-drag-handle'","attr.aria-label":"ctx.label(rowIndex + 1)","attr.aria-grabbed":"grabbed() ? true : null","attr.aria-disabled":"disabledReason() !== null ? true : null","attr.title":"disabledReason() || null",disabled:"disabledReason() !== null","style.cursor":"disabledReason() !== null ? 'not-allowed' : grabbed() ? 'grabbing' : 'grab'","style.opacity":"disabledReason() !== null ? 0.35 : 1"},styleAttribute:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 16px; height: 20px; margin-inline-end: 6px; padding: var(--eg-drag-handle-padding); border: none; background: none; color: var(--eg-drag-handle-color); touch-action: none;"},ngImport:m,template:`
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
  `,isInline:!0,changeDetection:m.ChangeDetectionStrategy.OnPush}),$e);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:$i,decorators:[{type:U,args:[{selector:"button[eg-row-drag-handle]",standalone:!0,changeDetection:K.OnPush,host:{type:"button","[class]":"grabbed() ? 'yg-row-drag-handle yg-row-drag-handle--grabbed' : 'yg-row-drag-handle'","[attr.aria-label]":"ctx.label(rowIndex + 1)","[attr.aria-grabbed]":"grabbed() ? true : null","[attr.aria-disabled]":"disabledReason() !== null ? true : null","[attr.title]":"disabledReason() || null","[disabled]":"disabledReason() !== null","[style.cursor]":"disabledReason() !== null ? 'not-allowed' : grabbed() ? 'grabbing' : 'grab'","[style.opacity]":"disabledReason() !== null ? 0.35 : 1",style:"display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 16px; height: 20px; margin-inline-end: 6px; padding: var(--eg-drag-handle-padding); border: none; background: none; color: var(--eg-drag-handle-color); touch-action: none;","(pointerdown)":"ctx.onPointerDown(rowId, $event)","(keydown)":"ctx.onKeyDown(rowId, $event)","(click)":"$event.stopPropagation()","(dblclick)":"$event.stopPropagation()"},template:`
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
  `}]}],propDecorators:{rowId:[{type:S,args:[{required:!0}]}],rowIndex:[{type:S,args:[{required:!0}]}],row:[{type:S,args:[{required:!0}]}]}});var ze,zi=(ze=class{constructor(){this.pinnedRow=!1,this.detailToggle=!1,this.detailExpanded=!1,this.dragHandle=!1,this.rowHeight=0,this.grid=Q(),this.tooltip=Hn(),this.host=_(se),this.textEl=()=>this.host.nativeElement.querySelector(".yg-cell__text"),this.isFocused=j(!1,...ngDevMode?[{debugName:"isFocused"}]:[]),this.isEditing=j(!1,...ngDevMode?[{debugName:"isEditing"}]:[]),this.flashPaint=j(null,...ngDevMode?[{debugName:"flashPaint"}]:[]),this.unwatchFocused=null,this.unwatchEditing=null,this.unwatchFlash=null,this.colWidth=150,this.colOffset=0,this.isEditable=!1,this.wraps=!1,this.hasCustomEditor=!1,this.isBooleanEditor=!1,this.displayValue="",this.nativeTitle=null,this.renderedContent=null,this.renderedText=null,this.renderedTemplate=null,this.renderedComponent=null,this.extraClass="",this.pinnedStyle=null,this.editorConfig=null,this.rowObj={},this.panelId="",this.detailLabel="",this.editorComponent=null,this.editorInputs={},this.tooltipRes=null,this.tap=jd()}hostClass(){return["yg-cell",this.extraClass,$r(this.flashPaint())].filter(Boolean).join(" ")}flashOffsetValue(){let t=zr(this.flashPaint());return t===""?null:t}ngOnChanges(t){(t.rowId||t.columnId||t.pinnedRow)&&(this.unwatch(),this.unwatchFocused=Na(this.grid,this.rowId,this.columnId,this.isFocused),this.unwatchEditing=La(this.grid,this.rowId,this.columnId,this.isEditing),this.unwatchFlash=Ga(this.grid,this.pinnedRow?"":this.rowId,this.columnId,this.flashPaint));let{grid:i,rowId:o,columnId:n,columnIndex:r,rowIndex:l}=this,s=this.row;this.colOffset=Ot(i);let a=this.columnDefMap.get(n),c=this.columnOptionsMap.get(n),d=c?.edit?.enabled;this.isEditable=(a?.editable??!1)&&(typeof d=="function"?d(s):!0),this.isBooleanEditor=c?.edit?.type==="boolean",this.hasCustomEditor=!!c?.edit?.editor,this.wraps=c?.display?.wrap===!0&&!this.pinnedRow,this.colWidth=this.columnWidths.get(n)??a?.width??150;let h=i.plugins.cellValue,p=s??{};this.rowObj=p;let g=h.getRawValue(p,n);this.displayValue=h.getDisplayValue(p,n);let y=c?.display?.cellRenderer;this.renderedContent=y?No(`Column "${n}" display.cellRenderer`,y,()=>"")(g,p):null;let v=this.renderedContent;this.renderedText=typeof v=="string"?v:null,this.renderedTemplate=v instanceof Qo?v:null,this.renderedComponent=typeof v=="function"?v:null;let b=c?.display?.cellClass;this.extraClass=typeof b=="function"?No(`Column "${n}" display.cellClass`,b,()=>"")(g,p):b??"",this.tooltipConfig=pi(i.options),this.tooltipRes=Rr(c,g,p,this.displayValue,this.tooltipConfig,n),this.nativeTitle=this.tooltipConfig.native&&this.tooltipRes&&typeof this.tooltipRes.content=="string"?this.tooltipRes.content:null;let f=Dt(this.pinnedPlacement);this.pinnedStyle=Object.keys(f).length>0?f:null,this.cellPosition={rowId:o,columnId:n,rowIndex:l,columnIndex:r},this.editorConfig=i.plugins.edit?.getColumnEditor(n)??null,this.editorComponent=i.ui.cellEditor??null,this.editorInputs={cell:this.cellPosition,editorConfig:this.editorConfig,colWidth:this.colWidth,rowHeight:this.rowHeight,row:p,customEditor:c?.edit?.editor},this.panelId=Oi(o),this.detailLabel=this.detailExpanded?i.locale.rowCollapse(l+1):i.locale.rowExpand(l+1)}ngOnDestroy(){this.unwatch()}unwatch(){this.unwatchFocused?.(),this.unwatchEditing?.(),this.unwatchFlash?.(),this.unwatchFocused=null,this.unwatchEditing=null,this.unwatchFlash=null}toggleDetail(){this.grid.kernel.eventBus.emit(G.ROW_EXPAND_REQUESTED,{rowId:this.rowId})}showTooltip(t){let i=this.tooltip,o=this.tooltipRes;!i||!o||i.show(t.currentTarget??this.host.nativeElement,o.content,o.always,this.textEl())}hideTooltip(){this.tooltip?.hide()}onFocus(t){if(this.pinnedRow||t.target!==t.currentTarget)return;let{focusedCell:i}=this.grid.kernel.store.read("focus");(i?.rowId!==this.rowId||i?.columnId!==this.columnId)&&this.grid.kernel.eventBus.emit(G.FOCUS_SET_REQUESTED,{cell:this.cellPosition}),this.showTooltip(t)}onPointerDown(t){this.pinnedRow||this.tap.pointerDown(t)}onPointerUp(t){this.pinnedRow||this.tap.pointerUp(t)&&this.activateDoubleClick(t)}onPointerCancel(){this.pinnedRow||this.tap.pointerCancel()}onDoubleClick(t){this.pinnedRow||(t.stopPropagation(),!this.tap.isDuplicateDblClick()&&this.activateDoubleClick(t))}activateDoubleClick(t){Tt("events.onRowDoubleClick",this.grid.options.events?.onRowDoubleClick,this.row,t),!(!this.isEditable||this.isBooleanEditor||(this.grid.options.editing?.trigger??"doubleClick")!=="doubleClick")&&this.grid.kernel.eventBus.emit(G.EDIT_START_REQUESTED,{cell:this.cellPosition})}onClick(t){if(this.pinnedRow)return;let{grid:i,rowId:o}=this,{options:n}=i;if(t.stopPropagation(),this.isEditing()||(Tt("events.onRowClick",n.events?.onRowClick,this.row,t),t.detail>1))return;if(((n.editing?.trigger??"doubleClick")==="click"||this.isBooleanEditor)&&this.isEditable&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey){i.kernel.eventBus.emit(G.EDIT_START_REQUESTED,{cell:this.cellPosition});return}let l=tt(i.plugins,n),s=n.selection?.selectOnRowClick??!0,a=n.selection?.checkboxOnly??!1;if(l==="none"||!s||a)return;let c=n.editing?.enabled??!1,d=t.shiftKey||t.ctrlKey||t.metaKey;c&&!d&&(i.plugins.selection?.isSelected(o)??!1)||nr(i,o,t)}},ze.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:ze,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),ze.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:ze,isStandalone:!0,selector:"[eg-grid-cell]",inputs:{rowId:"rowId",columnId:"columnId",columnIndex:"columnIndex",rowIndex:"rowIndex",row:"row",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacement:"pinnedPlacement",pinnedRow:"pinnedRow",detailToggle:"detailToggle",detailExpanded:"detailExpanded",dragHandle:"dragHandle",rowHeight:"rowHeight"},host:{attributes:{role:"gridcell"},listeners:{mouseenter:"showTooltip($event)",mouseleave:"hideTooltip()",blur:"hideTooltip()",focus:"onFocus($event)",pointerdown:"onPointerDown($event)",pointerup:"onPointerUp($event)",pointercancel:"onPointerCancel()",dblclick:"onDoubleClick($event)",click:"onClick($event)"},properties:{class:"hostClass()","attr.aria-colindex":"columnIndex + 1 + colOffset","attr.aria-readonly":"pinnedRow ? true : !isEditable","attr.data-rowid":"pinnedRow ? null : rowId","attr.data-columnid":"columnId","attr.tabindex":"!pinnedRow && isFocused() ? 0 : -1","style.align-items":"wraps ? 'flex-start' : 'center'","style.white-space":"wraps ? 'normal' : 'nowrap'","style.text-overflow":"wraps ? 'clip' : 'ellipsis'","style.width.px":"colWidth","style.min-width.px":"colWidth","style.max-width.px":"colWidth","style.border-inline-end":"grid.options.appearance?.showColumnBorders ? 'var(--eg-cell-border)' : null","style.outline":"isFocused() && !isEditing() ? '2px solid var(--eg-primary)' : 'none'",style:"pinnedStyle","style.overflow":"isEditing() && hasCustomEditor ? 'visible' : 'hidden'","style.z-index":"isEditing() && hasCustomEditor ? 3 : pinnedStyle?.['zIndex']","style.--yg-flash-offset":"flashOffsetValue()"},styleAttribute:"display: flex; flex-shrink: 0; box-sizing: border-box; position: relative; font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text); padding: var(--eg-cell-padding, 0 12px); height: 100%; outline-offset: -2px;"},usesOnChanges:!0,ngImport:m,template:`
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
    } @else if (renderedContent !== null) {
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
        [attr.title]="nativeTitle"
        >{{ displayValue }}</span
      >
    }
  `,isInline:!0,dependencies:[{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"directive",type:pe,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]},{kind:"component",type:Fi,selector:"button[eg-row-detail-toggle]",inputs:["expanded","panelId","label"],outputs:["toggled"]},{kind:"component",type:$i,selector:"button[eg-row-drag-handle]",inputs:["rowId","rowIndex","row"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),ze);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:zi,decorators:[{type:U,args:[{selector:"[eg-grid-cell]",standalone:!0,imports:[Z,pe,Fi,$i],changeDetection:K.OnPush,host:{role:"gridcell","[class]":"hostClass()","[attr.aria-colindex]":"columnIndex + 1 + colOffset","[attr.aria-readonly]":"pinnedRow ? true : !isEditable","[attr.data-rowid]":"pinnedRow ? null : rowId","[attr.data-columnid]":"columnId","[attr.tabindex]":"!pinnedRow && isFocused() ? 0 : -1",style:"display: flex; flex-shrink: 0; box-sizing: border-box; position: relative; font-size: var(--eg-cell-font-size, 0.875rem); color: var(--eg-cell-text); padding: var(--eg-cell-padding, 0 12px); height: 100%; outline-offset: -2px;","[style.align-items]":"wraps ? 'flex-start' : 'center'","[style.white-space]":"wraps ? 'normal' : 'nowrap'","[style.text-overflow]":"wraps ? 'clip' : 'ellipsis'","[style.width.px]":"colWidth","[style.min-width.px]":"colWidth","[style.max-width.px]":"colWidth","[style.border-inline-end]":"grid.options.appearance?.showColumnBorders ? 'var(--eg-cell-border)' : null","[style.outline]":"isFocused() && !isEditing() ? '2px solid var(--eg-primary)' : 'none'","[style]":"pinnedStyle","[style.overflow]":"isEditing() && hasCustomEditor ? 'visible' : 'hidden'","[style.z-index]":"isEditing() && hasCustomEditor ? 3 : pinnedStyle?.['zIndex']","[style.--yg-flash-offset]":"flashOffsetValue()","(mouseenter)":"showTooltip($event)","(mouseleave)":"hideTooltip()","(blur)":"hideTooltip()","(focus)":"onFocus($event)","(pointerdown)":"onPointerDown($event)","(pointerup)":"onPointerUp($event)","(pointercancel)":"onPointerCancel()","(dblclick)":"onDoubleClick($event)","(click)":"onClick($event)"},template:`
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
    } @else if (renderedContent !== null) {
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
        [attr.title]="nativeTitle"
        >{{ displayValue }}</span
      >
    }
  `}]}],propDecorators:{rowId:[{type:S,args:[{required:!0}]}],columnId:[{type:S,args:[{required:!0}]}],columnIndex:[{type:S,args:[{required:!0}]}],rowIndex:[{type:S,args:[{required:!0}]}],row:[{type:S,args:[{required:!0}]}],columnWidths:[{type:S,args:[{required:!0}]}],columnDefMap:[{type:S,args:[{required:!0}]}],columnOptionsMap:[{type:S,args:[{required:!0}]}],pinnedPlacement:[{type:S}],pinnedRow:[{type:S}],detailToggle:[{type:S}],detailExpanded:[{type:S}],dragHandle:[{type:S}],rowHeight:[{type:S}]}});var Be,dt=(Be=class{constructor(){this.wraps=!1,this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.detailExpanded=!1,this.detailToggle=!1,this.detailContent=null,this.detailParams=null,this.detailContext=null,this.dragHandleColumn=null,this.dragging=!1,this.prefixSlots=[],this.rowNumber=null,this.justExpanded=!1,this.grid=Q(),this.options=this.grid.options,this.selectionMode=tt(this.grid.plugins,this.options),this.selectOnRowClick=this.options.selection?.selectOnRowClick??!0,this.checkboxOnly=this.options.selection?.checkboxOnly??!1,this.isSelected=j(!1,...ngDevMode?[{debugName:"isSelected"}]:[]),this.unwatchSelected=null,this.isPinned=!1,this.hasLeftPinned=!1,this.frozenLeft=0,this.frozenRight=0,this.stripHeight=0,this.panelHeight=0,this.panelId="",this.hostClass="yg-row",this.segments=[]}ngOnChanges(t){if(t.rowId&&(this.unwatchSelected?.(),this.unwatchSelected=Ha(this.grid,this.rowId,this.isSelected),this.panelId=Oi(this.rowId)),this.isPinned=this.pinned!==void 0,t.pinnedPlacements||t.columnWidths){this.hasLeftPinned=!1;for(let i of this.pinnedPlacements.values())if(i.side==="left"){this.hasLeftPinned=!0;break}this.frozenLeft=To(this.pinnedPlacements,this.columnWidths,"left"),this.frozenRight=To(this.pinnedPlacements,this.columnWidths,"right")}this.stripHeight=this.detailExpanded?this.cellStripHeight??this.rowHeight:this.rowHeight,this.panelHeight=this.detailExpanded?Math.max(0,this.rowHeight-this.stripHeight):0,this.hostClass=(this.isPinned?`yg-row yg-row--pinned yg-row--pinned-${this.pinned}`:"yg-row")+(this.dragging?" yg-row--dragging":"")+(this.decoration?` yg-row--section yg-row--group-band-${this.decoration.band}`:"")+(this.justExpanded?" yg-row--group-enter":""),this.segments=this.buildSegments()}buildSegments(){let t=this.renderedColumnIds,i=r=>({kind:"cell",key:r,columnId:r,columnIndex:this.columnIndexMap.get(r)??0}),o=(r,l)=>l>0?[{kind:"spacer",key:r,width:l}]:[],n=t.length-this.rightPinnedCount;return[...t.slice(0,this.leftPinnedCount).map(i),...o("__spacer_left",this.offsetLeft),...t.slice(this.leftPinnedCount,n).map(i),...o("__spacer_right",this.offsetRight),...t.slice(n).map(i)]}ngOnDestroy(){this.unwatchSelected?.()}slotStyle(t){return rt(t,{sticky:this.hasLeftPinned})}hostStyle(){let t=this.isSelected(),i=(this.options.appearance?.rowStriping??!0)&&!this.isPinned&&this.decoration===void 0,o=this.rowIndex%2===0,n=Ln(this.decoration);return{...si(this.decoration),display:"flex",flexDirection:this.detailExpanded?"column":"row",alignItems:this.detailExpanded||this.wraps?"stretch":"center",boxSizing:"border-box",userSelect:"none",height:`${this.rowHeight}px`,minHeight:`${this.rowHeight}px`,maxHeight:`${this.rowHeight}px`,backgroundColor:this.isPinned?"var(--eg-pinned-row-bg, var(--eg-row-bg))":t?"var(--eg-row-selected-bg)":i&&o?"var(--eg-row-striped-bg)":n??"var(--eg-row-bg)",borderBottom:this.isPinned?"var(--eg-row-border)":t?"var(--eg-row-selected-border)":"var(--eg-row-border)",fontWeight:this.isPinned?"600":void 0,opacity:this.dragging?"0.4":void 0,cursor:!this.isPinned&&(this.selectionMode!=="none"||this.options.events?.onRowClick)?"pointer":"default",outline:!this.isPinned&&t?"1px solid var(--eg-row-selected-outline, transparent)":void 0}}handleRowClick(t){this.isPinned||(this.selectionMode!=="none"&&this.selectOnRowClick&&!this.checkboxOnly&&nr(this.grid,this.rowId,t),Tt("events.onRowClick",this.options.events?.onRowClick,this.row,t))}handleRowDoubleClick(t){this.isPinned||Tt("events.onRowDoubleClick",this.options.events?.onRowDoubleClick,this.row,t)}onCheckboxChange(t){this.grid.kernel.eventBus.emit(G.CHECKBOX_ROW_CHANGED,{rowId:this.rowId,checked:t.target.checked})}},Be.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Be,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Be.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Be,isStandalone:!0,selector:"[eg-grid-row]",inputs:{rowId:"rowId",row:"row",rowIndex:"rowIndex",ariaRowIndex:"ariaRowIndex",rowHeight:"rowHeight",wraps:"wraps",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacements:"pinnedPlacements",pinned:"pinned",detailExpanded:"detailExpanded",cellStripHeight:"cellStripHeight",detailToggle:"detailToggle",detailContent:"detailContent",detailParams:"detailParams",detailContext:"detailContext",dragHandleColumn:"dragHandleColumn",dragging:"dragging",prefixSlots:"prefixSlots",rowNumber:"rowNumber",decoration:"decoration",justExpanded:"justExpanded"},host:{attributes:{role:"row"},listeners:{click:"handleRowClick($event)",dblclick:"handleRowDoubleClick($event)"},properties:{class:"hostClass","attr.data-rowid":"rowId","attr.aria-rowindex":"ariaRowIndex ?? rowIndex + 1","attr.aria-selected":"!isPinned && selectionMode !== 'none' ? isSelected() : null",style:"hostStyle()"}},usesOnChanges:!0,ngImport:m,template:`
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
            [pinnedPlacement]="pinnedPlacements.get(seg.columnId)"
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
  `,isInline:!0,dependencies:[{kind:"component",type:zi,selector:"[eg-grid-cell]",inputs:["rowId","columnId","columnIndex","rowIndex","row","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacement","pinnedRow","detailToggle","detailExpanded","dragHandle","rowHeight"]},{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]},{kind:"directive",type:pe,selector:"[ngTemplateOutlet]",inputs:["ngTemplateOutletContext","ngTemplateOutlet","ngTemplateOutletInjector"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Be);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:dt,decorators:[{type:U,args:[{selector:"[eg-grid-row]",standalone:!0,imports:[zi,ee,pe],changeDetection:K.OnPush,host:{"[class]":"hostClass",role:"row","[attr.data-rowid]":"rowId","[attr.aria-rowindex]":"ariaRowIndex ?? rowIndex + 1","[attr.aria-selected]":"!isPinned && selectionMode !== 'none' ? isSelected() : null","[style]":"hostStyle()","(click)":"handleRowClick($event)","(dblclick)":"handleRowDoubleClick($event)"},template:`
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
            [pinnedPlacement]="pinnedPlacements.get(seg.columnId)"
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
  `}]}],propDecorators:{rowId:[{type:S,args:[{required:!0}]}],row:[{type:S,args:[{required:!0}]}],rowIndex:[{type:S,args:[{required:!0}]}],ariaRowIndex:[{type:S}],rowHeight:[{type:S,args:[{required:!0}]}],wraps:[{type:S}],renderedColumnIds:[{type:S,args:[{required:!0}]}],columnIndexMap:[{type:S,args:[{required:!0}]}],leftPinnedCount:[{type:S}],rightPinnedCount:[{type:S}],offsetLeft:[{type:S}],offsetRight:[{type:S}],columnWidths:[{type:S,args:[{required:!0}]}],columnDefMap:[{type:S,args:[{required:!0}]}],columnOptionsMap:[{type:S,args:[{required:!0}]}],pinnedPlacements:[{type:S,args:[{required:!0}]}],pinned:[{type:S}],detailExpanded:[{type:S}],cellStripHeight:[{type:S}],detailToggle:[{type:S}],detailContent:[{type:S}],detailParams:[{type:S}],detailContext:[{type:S}],dragHandleColumn:[{type:S}],dragging:[{type:S}],prefixSlots:[{type:S}],rowNumber:[{type:S}],decoration:[{type:S}],justExpanded:[{type:S}]}});var Ne,Bi=(Ne=class{constructor(){this.leftPinnedCount=0,this.rightPinnedCount=0,this.offsetLeft=0,this.offsetRight=0,this.prefixSlots=[],this.hasLeftPinned=!1,this.GroupRow=Q().ui.groupRow,this.zIndex=Pl,this.edgeBorder="var(--eg-pinned-row-border, var(--eg-header-border))"}get bandClass(){return`${Et} ${Et}--${this.position}`}asRecord(t){return t}groupInputs(t){return{group:t.row,rowIndex:-1,ariaRowIndex:t.ariaRowIndex,rowHeight:this.rowHeight,renderedColumnIds:this.renderedColumnIds,columnIndexMap:this.columnIndexMap,leftPinnedCount:this.leftPinnedCount,rightPinnedCount:this.rightPinnedCount,offsetLeft:this.offsetLeft,offsetRight:this.offsetRight,columnWidths:this.columnWidths,pinnedPlacements:this.pinnedPlacements,prefixSlots:this.prefixSlots,hasLeftPinned:this.hasLeftPinned}}},Ne.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ne,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ne.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ne,isStandalone:!0,selector:"eg-grid-pinned-rows",inputs:{rows:"rows",position:"position",label:"label",stickyTop:"stickyTop",rowHeight:"rowHeight",scrollableWidth:"scrollableWidth",renderedColumnIds:"renderedColumnIds",columnIndexMap:"columnIndexMap",leftPinnedCount:"leftPinnedCount",rightPinnedCount:"rightPinnedCount",offsetLeft:"offsetLeft",offsetRight:"offsetRight",columnWidths:"columnWidths",columnDefMap:"columnDefMap",columnOptionsMap:"columnOptionsMap",pinnedPlacements:"pinnedPlacements",prefixSlots:"prefixSlots",hasLeftPinned:"hasLeftPinned"},host:{attributes:{role:"presentation"},styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:dt,selector:"[eg-grid-row]",inputs:["rowId","row","rowIndex","ariaRowIndex","rowHeight","wraps","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","pinned","detailExpanded","cellStripHeight","detailToggle","detailContent","detailParams","detailContext","dragHandleColumn","dragging","prefixSlots","rowNumber","decoration","justExpanded"]},{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ne);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Bi,decorators:[{type:U,args:[{selector:"eg-grid-pinned-rows",standalone:!0,imports:[dt,Z],changeDetection:K.OnPush,host:{style:"display: contents",role:"presentation"},template:`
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
  `}]}],propDecorators:{rows:[{type:S,args:[{required:!0}]}],position:[{type:S,args:[{required:!0}]}],label:[{type:S,args:[{required:!0}]}],stickyTop:[{type:S,args:[{required:!0}]}],rowHeight:[{type:S,args:[{required:!0}]}],scrollableWidth:[{type:S,args:[{required:!0}]}],renderedColumnIds:[{type:S,args:[{required:!0}]}],columnIndexMap:[{type:S,args:[{required:!0}]}],leftPinnedCount:[{type:S}],rightPinnedCount:[{type:S}],offsetLeft:[{type:S}],offsetRight:[{type:S}],columnWidths:[{type:S,args:[{required:!0}]}],columnDefMap:[{type:S,args:[{required:!0}]}],columnOptionsMap:[{type:S,args:[{required:!0}]}],pinnedPlacements:[{type:S,args:[{required:!0}]}],prefixSlots:[{type:S}],hasLeftPinned:[{type:S}]}});var Kd=250,vt=(e,t)=>e.length===t.length&&e.every((i,o)=>i===t[o]),Le,Ni=(Le=class{constructor(){this.grid=Q(),this.host=_(se),this.GroupRow=this.grid.ui.groupRow,this.ContextMenu=this.grid.ui.contextMenu,this.stickyClass=dr,this.viewport=Ci(this.grid),this.filtered=Wn(this.grid),this.raw=qn(this.grid),this.grouped=jn(this.grid),this.columns=Ii(this.grid),this.drag=Ad(this.grid,this.host,_(lt)),this.prefix=pn(this.grid),this.scrollableWidth=z(()=>this.viewport().totalWidth+this.prefix.width,...ngDevMode?[{debugName:"scrollableWidth"}]:[]),this.detailWidth=z(()=>{let{expandedRows:l,containerWidth:s}=this.viewport();return l===null?null:`${s+this.prefix.width}px`},...ngDevMode?[{debugName:"detailWidth"}]:[]),this.geometry=z(()=>(this.viewport(),Ti(this.grid)),...ngDevMode?[{debugName:"geometry"}]:[]),this.rowsOffset=z(()=>{let{offsetTop:l,scrollTop:s}=this.viewport(),{ratio:a}=this.geometry();return a===1?l:l-s+s/a},...ngDevMode?[{debugName:"rowsOffset"}]:[]),this.visibleColumnIds=z(()=>this.viewport().visibleColumnIds,...ngDevMode?[{debugName:"visibleColumnIds",equal:vt}]:[{equal:vt}]),this.renderedColumnIds=z(()=>this.viewport().renderedColumnIds,...ngDevMode?[{debugName:"renderedColumnIds",equal:vt}]:[{equal:vt}]),this.containerWidth=z(()=>this.viewport().containerWidth,...ngDevMode?[{debugName:"containerWidth"}]:[]),this.definitions=z(()=>this.columns().definitions,...ngDevMode?[{debugName:"definitions"}]:[]),this.columnWidths=z(()=>Je(this.definitions(),this.containerWidth()),...ngDevMode?[{debugName:"columnWidths"}]:[]),this.columnDefMap=z(()=>new Map(this.definitions().map(l=>[l.id,l])),...ngDevMode?[{debugName:"columnDefMap"}]:[]),this.columnOptionsMap=Si(this.grid.options.columns),this.gridWraps=this.grid.options.columns.some(l=>l.display?.wrap===!0),this.columnIndexMap=z(()=>new Map(this.visibleColumnIds().map((l,s)=>[l,s])),...ngDevMode?[{debugName:"columnIndexMap"}]:[]),this.pinnedPlacements=z(()=>{let l=this.columnDefMap();return Nn(this.visibleColumnIds(),this.columnWidths(),s=>l.get(s)?.pinned??null,this.prefix.width)},...ngDevMode?[{debugName:"pinnedPlacements"}]:[]),this.hasLeftPinnedColumn=z(()=>{for(let l of this.pinnedPlacements().values())if(l.side==="left")return!0;return!1},...ngDevMode?[{debugName:"hasLeftPinnedColumn"}]:[]),this.getRowId=Od(this.grid.options.rowId),this.numbering=z(()=>(this.viewport(),Dl(this.grid,kt)),...ngDevMode?[{debugName:"numbering"}]:[]),this.dragHandleColumn=z(()=>{this.viewport();let l=this.grid.rowDrag.blocker,a=l==="ok"||l==="sorted"?this.grid.rowDrag.config:null;if(a===null||a.handle==="row")return null;let c=this.visibleColumnIds();if(a.handle==="first-column")return c[0]??null;let d=a.handle.column;return c.includes(d)?d:null},...ngDevMode?[{debugName:"dragHandleColumn"}]:[]),this.dragPreviewContent=z(()=>{let l=this.drag.ui().draggingId;if(l===null)return"";let a=this.grid.kernel.store.read("raw").rows.find(h=>this.getRowId(h)===l);if(a===void 0)return"";let c=this.grid.options.rowDrag;if(typeof c=="object"&&c.dragPreview)return c.dragPreview({row:a,rowId:l,rowIndex:this.grid.kernel.store.read("paginated").rows.findIndex(h=>this.getRowId(h)===l)});let d=this.visibleColumnIds()[0];return d===void 0?"":String(this.grid.plugins.cellValue.getDisplayValue(a,d)??"")},...ngDevMode?[{debugName:"dragPreviewContent"}]:[]),this.pinnedBands=z(()=>(this.viewport(),this.filtered(),Fl(this.grid)),...ngDevMode?[{debugName:"pinnedBands"}]:[]),this.stickyHeaderHeight=wi(this.grid.options,this.grid.plugins),this.pinnedTopHeight=z(()=>this.pinnedBands().top.length*this.viewport().rowHeight,...ngDevMode?[{debugName:"pinnedTopHeight"}]:[]),this.isGrouped=z(()=>this.grouped().model.length>0,...ngDevMode?[{debugName:"isGrouped"}]:[]),this.stickyGroups=z(()=>(this.viewport(),this.grouped(),hr(this.grid)),...ngDevMode?[{debugName:"stickyGroups"}]:[]),this.stickyHeight=z(()=>{let l=this.stickyGroups(),s=l[l.length-1];return s===void 0?0:Math.max(0,s.top+s.height)},...ngDevMode?[{debugName:"stickyHeight"}]:[]),this.stickyEntries=z(()=>{let l=this.pinnedBands(),s=this.groupLayoutInputs();return this.stickyGroups().map(a=>({key:`__sticky_${a.row.id}`,top:a.top,inputs:{...s,group:a.row,rowIndex:a.rowIndex,ariaRowIndex:_t(a.rowIndex,l.bodyOffset),rowHeight:a.height,decoration:this.grid.plugins.group?.decorationFor(a.row)}}))},...ngDevMode?[{debugName:"stickyEntries"}]:[]),this.groupLayoutInputs=z(()=>{let l=this.viewport();return{renderedColumnIds:this.renderedColumnIds(),columnIndexMap:this.columnIndexMap(),leftPinnedCount:l.leftPinnedCount,rightPinnedCount:l.rightPinnedCount,offsetLeft:l.offsetLeft,offsetRight:l.offsetRight,columnWidths:this.columnWidths(),pinnedPlacements:this.pinnedPlacements(),prefixSlots:this.prefix.slots,hasLeftPinned:this.hasLeftPinnedColumn()}},...ngDevMode?[{debugName:"groupLayoutInputs"}]:[]),this.entries=z(()=>{let l=this.viewport();this.grouped();let s=this.pinnedBands(),a=this.numbering(),c=this.groupLayoutInputs(),{grid:d}=this,h=d.plugins.group,p=h?.getRecentExpansion()??null,g=d.rowDetail.enabled?d.rowDetail.config:null,y=Date.now();return l.visibleRows.map((v,b)=>{let f=l.startRowIndex+b,I=h?.decorationFor(v),u=p!==null&&I!==void 0&&I.groupId===p.id&&y-p.at<Kd;if(Y(v)){let H=v;return{kind:"group",key:`__group_${H.id}`,inputs:{...c,group:H,rowIndex:f,ariaRowIndex:_t(f,s.bodyOffset),rowHeight:l.rowHeights?.[b]??l.rowHeight,decoration:I,justExpanded:u}}}let w=v,k=this.rowKey(w,f),E=l.expandedRows?.has(k)??!1,M=g!==null&&(g.isExpandable?.(w)??!0),$=l.rowHeights?.[b]??l.rowHeight,A=E?$-d.rowDetail.panelHeightFor(k):$,O=E?{row:w,rowId:k,rowIndex:f}:null;return{kind:"row",key:k,row:w,rowIndex:f,ariaRowIndex:_t(f,s.bodyOffset),rowNumber:a?.textFor(f,w,k)??null,rowHeight:$,stripHeight:A,expanded:E,toggle:M&&g?.toggle==="first-column",detailContent:O?d.options.rowDetail?.renderer?.(O)??null:null,detailParams:O,detailContext:O?{$implicit:O,...O}:null,decoration:I,justExpanded:u}})},...ngDevMode?[{debugName:"entries"}]:[]),this.isLoading=j(this.grid.kernel.store.read("raw").loading,...ngDevMode?[{debugName:"isLoading"}]:[]),this.mounted=j(!1,...ngDevMode?[{debugName:"mounted"}]:[]),this.menu=j(null,...ngDevMode?[{debugName:"menu"}]:[]),this.menus=z(()=>{let l=this.menu();return l===null?[]:[l]},...ngDevMode?[{debugName:"menus"}]:[]),this.verifiedViewport=null,this.verifyQueued=!1;let{grid:t}=this,{eventBus:i}=t.kernel,o=_(le);Dd(t,this.host),Rd(t,this.host),ne(()=>{if(this.mounted.set(!0),t.rowHeight.register(Ed(()=>this.host.nativeElement)),t.plugins.viewport.setRowHeightSource(t.rowHeight.source),t.rowDetail.enabled){let l=this.host.nativeElement;t.rowDetail.register(s=>{let a=l.querySelector(`.yg-row-detail[id="${CSS.escape(Oi(s))}"]`);return a?(a.querySelector(".yg-row-detail__content")??a).scrollHeight:null})}}),this.ContextMenu&&(t.contextMenu={open:(l,s)=>this.showContextMenuAt(l,s)});let n=ii(t.plugins.sort?.getSortModel()),r=[i.on(G.VIEWPORT_CHANGED,()=>{let{visibleRows:l}=t.kernel.store.read("viewport");l.length>0&&this.isLoading.set(!1)}),i.on(G.DATA_LOADING,()=>this.isLoading.set(!0)),i.on(G.DATA_SET,()=>this.isLoading.set(!1)),i.on(G.DATA_LOAD_ERROR,()=>this.isLoading.set(!1)),i.on(G.SORT_COMPLETED,l=>{let s=ii(l?.sortModel);s!==n&&(n=s,this.resetScroll())}),i.on(G.PAGE_CHANGED,()=>this.resetScroll()),i.on(G.FILTER_COMPLETED,l=>{l?.filterModelChanged&&this.resetScroll()})];o.onDestroy(()=>{r.forEach(l=>l()),t.rowHeight.unregister(),t.rowDetail.enabled&&t.rowDetail.unregister(),this.ContextMenu&&(t.contextMenu=null)})}ngAfterViewChecked(){let t=this.viewport();if(!(t===this.verifiedViewport||this.verifyQueued)){if(t.rowHeights===null&&!(t.expandedRows?.size??0)){this.verifiedViewport=t;return}this.verifyQueued=!0,queueMicrotask(()=>{this.verifyQueued=!1,this.verifiedViewport=this.viewport(),this.verifyRendered()})}}verifyRendered(){let{grid:t}=this,{visibleRows:i,rowHeights:o,expandedRows:n}=t.kernel.store.read("viewport"),r=!1;if(o!==null){let l=[];for(let s of i){if(Y(s))continue;let a=this.getRowId(s);a!==void 0&&l.push(a)}l.length>0&&t.rowHeight.verifyRendered(l)&&(r=!0)}if(n!==null&&n.size>0){let l=[];for(let s of i){if(Y(s))continue;let a=this.getRowId(s);a!==void 0&&n.has(a)&&l.push(a)}l.length>0&&t.rowDetail.verifyRendered(l)&&(r=!0)}r&&t.plugins.viewport.setRowHeightSource(t.rowHeight.source)}resetScroll(){this.host.nativeElement.scrollTop=0}slotStyle(t){return rt(t,{sticky:!1})}skeletonRows(){let t=this.mounted()?this.host.nativeElement.clientHeight:400;return Array.from({length:Math.ceil(t/this.viewport().rowHeight)})}rowKey(t,i){let o=this.grid.plugins.rowModel.getIdForData(t);return(o!=null?String(o):void 0)??this.getRowId(t)??`__row_${i}`}targetFromElement(t){if(t?.closest?.(`.${Et}`))return{target:{kind:"blank"},rowIndex:null};let i=t?.closest?.("[aria-rowindex]"),o=t?.closest?.("[data-columnid]"),n=i?.getAttribute("aria-rowindex"),r=o?.getAttribute("data-columnid")??null,l=n==null?null:$l(Number(n),this.pinnedBands().bodyOffset),s=l!==null&&l<0?null:l;return{target:Xr(this.grid,s,r),rowIndex:s}}openContextMenu(t,i,o){let n=Zr(this.grid,o,Ft(this.grid));return n.length===0?!1:(this.menu.set({key:`${t},${i}`,x:t,y:i,target:o,items:n}),!0)}focusContextTarget(t,i){if(t.kind!=="cell"||i===null)return;let o=this.columnIndexMap().get(t.columnId);o!==void 0&&this.grid.kernel.eventBus.emit(G.FOCUS_SET_REQUESTED,{cell:{rowId:t.rowId,columnId:t.columnId,rowIndex:i,columnIndex:o}})}onContextMenu(t){let{grid:i}=this;if(!this.ContextMenu||!oo(i).enabled)return;let o=t.target;if(o.closest?.(Ki)||Lo(this.host.nativeElement))return;let{target:n,rowIndex:r}=this.targetFromElement(o);Yr(i,n)||(this.focusContextTarget(n,r),this.openContextMenu(t.clientX,t.clientY,n)&&t.preventDefault())}showContextMenuAt(t,i){let o=this.host.nativeElement,n=document.elementFromPoint?.(t,i),r=n&&o.contains(n)?n:null,{target:l,rowIndex:s}=this.targetFromElement(r);return this.focusContextTarget(l,s),this.openContextMenu(t,i,l)}menuInputs(t){return{items:t.items,target:t.target,x:t.x,y:t.y,container:this.host.nativeElement,onClose:()=>this.menu.set(null)}}onKeyDown(t){let{grid:i}=this,o=this.host.nativeElement;if(t.target.closest?.(Ki))return;let n=t.target.closest?.(Qt);if(n){let{focusedCell:d}=i.kernel.store.read("focus"),h=Sl({key:t.key,shift:t.shiftKey,...Id(n,t.target),hasFocusedCell:d!==null});if(h==="release")return;t.preventDefault(),h==="toChevron"?n.closest(".yg-row")?.querySelector(kl)?.focus():h==="exitBackward"&&d?o.querySelector(ai(d.rowId,String(d.columnId)))?.focus():h==="exitForward"&&i.kernel.eventBus.emit(G.FOCUS_MOVE_REQUESTED,{direction:"next",editableOnly:!1});return}let{isEditing:r,editingCell:l}=i.kernel.store.read("editing"),s=!!l&&i.plugins.edit?.getColumnEditor(l.columnId)?.type==="boolean";if(r&&!s)return;if(t.shiftKey&&(t.key==="ArrowUp"||t.key==="ArrowDown")&&i.options.selection?.mode==="multiple"){let d=t.target;if(d!==t.currentTarget&&!d.classList.contains("yg-cell"))return;let{focusedCell:h}=i.kernel.store.read("focus");if(!h)return;t.preventDefault();let p={ctrlKey:!1,metaKey:!1};i.kernel.store.read("selection").anchorId==null&&i.kernel.eventBus.emit(G.ROW_CLICK_SELECTION,{rowId:h.rowId,shiftKey:!1,...p}),i.kernel.eventBus.emit(G.FOCUS_MOVE_REQUESTED,{direction:t.key==="ArrowUp"?"up":"down",editableOnly:!1});let g=i.kernel.store.read("focus").focusedCell;g&&g.rowId!==h.rowId&&i.kernel.eventBus.emit(G.ROW_CLICK_SELECTION,{rowId:g.rowId,shiftKey:!0,...p});return}if(t.key===" "){let d=t.target;if(d!==t.currentTarget&&!d.classList.contains("yg-cell"))return;let{focusedCell:h}=i.kernel.store.read("focus");if(!h)return;t.preventDefault(),tt(i.plugins,i.options)!=="none"&&i.kernel.eventBus.emit(G.CHECKBOX_ROW_CHANGED,{rowId:h.rowId,checked:!i.plugins.selection?.isSelected(h.rowId)});return}if(t.key==="PageDown"||t.key==="PageUp"){let d=t.target;if(d!==t.currentTarget&&!d.classList.contains("yg-cell"))return;let{focusedCell:h}=i.kernel.store.read("focus");if(!h)return;t.preventDefault();let p=i.kernel.store.read("paginated").rows,{rowHeight:g}=i.kernel.store.read("viewport"),{headerHeight:y}=Ri(i.options.appearance),v=Math.max(1,Math.floor((o.clientHeight-y)/g)),b=Math.min(p.length-1,Math.max(0,h.rowIndex+(t.key==="PageDown"?v:-v)));if(b===h.rowIndex)return;let f=this.rowKey(p[b],b);i.kernel.eventBus.emit(G.FOCUS_SET_REQUESTED,{cell:{...h,rowId:f,rowIndex:b}});return}if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&t.key.toLowerCase()==="c"){if(!vs(i)||Lo(o))return;t.preventDefault(),Mn(i);return}if(t.key==="ContextMenu"||t.shiftKey&&t.key==="F10"){if(!this.ContextMenu||!oo(i).enabled)return;let{focusedCell:d}=i.kernel.store.read("focus");if(!d)return;let h=o.querySelector(ai(d.rowId,String(d.columnId)));if(!h)return;let p=h.getBoundingClientRect(),{target:g}=this.targetFromElement(h);this.openContextMenu(p.left,p.bottom,g)&&t.preventDefault();return}if(Cl(t.key)&&xd(t.target))return;let a={ArrowUp:{direction:"up"},ArrowDown:{direction:"down"},ArrowLeft:{direction:"left"},ArrowRight:{direction:"right"},Tab:{direction:t.shiftKey?"prev":"next"},Home:{direction:t.ctrlKey?"first":"rowStart"},End:{direction:t.ctrlKey?"last":"rowEnd"},Enter:{direction:"none"}};(t.key==="ArrowLeft"||t.key==="ArrowRight")&&$t(t.currentTarget)&&(a.ArrowLeft={direction:"right"},a.ArrowRight={direction:"left"});let c=a[t.key];if(c){if(t.key==="Tab"){let{focusedCell:d}=i.kernel.store.read("focus");if(!d)return;let h=Cd(t.target);if(Il({shift:t.shiftKey,rowIndex:d.rowIndex,columnIndex:d.columnIndex,rowCount:i.kernel.store.read("paginated").rows.length,columnCount:this.visibleColumnIds().length,ownPanelTabbable:h.own,prevPanelTabbable:h.prev}))return}if(t.preventDefault(),t.key==="Enter"){let{focusedCell:d}=i.kernel.store.read("focus");d&&!Ya(i,d.rowId,d.columnId)&&i.kernel.eventBus.emit(G.EDIT_START_REQUESTED,{cell:d});return}i.kernel.eventBus.emit(G.FOCUS_MOVE_REQUESTED,{direction:c.direction,editableOnly:!1})}}},Le.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Le,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Le.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Le,isStandalone:!0,selector:"[eg-grid-body]",host:{attributes:{tabindex:"0"},listeners:{keydown:"onKeyDown($event)",contextmenu:"onContextMenu($event)"},properties:{"attr.role":"isGrouped() ? 'treegrid' : 'grid'","attr.aria-label":"grid.options.accessibility?.gridLabel ?? grid.locale.gridLabel","attr.aria-rowcount":"pinnedBands().ariaRowCount","attr.aria-multiselectable":"grid.options.selection?.mode === 'multiple' ? true : null","attr.aria-busy":"raw().loading || null","style.--eg-detail-width":"detailWidth()"},styleAttribute:"flex: 1; overflow-y: scroll; overflow-x: auto; position: relative; -webkit-overflow-scrolling: touch;",classAttribute:"yg-body"},providers:[lt],ngImport:m,template:`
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
      [columnOptionsMap]="columnOptionsMap"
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
      style="position: relative; pointer-events: none; contain: strict"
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
              [wraps]="gridWraps"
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
              [columnOptionsMap]="columnOptionsMap"
              [decoration]="entry.decoration"
              [justExpanded]="entry.justExpanded"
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
      [columnOptionsMap]="columnOptionsMap"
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
  `],dependencies:[{kind:"component",type:Pi,selector:"eg-grid-header"},{kind:"component",type:dt,selector:"[eg-grid-row]",inputs:["rowId","row","rowIndex","ariaRowIndex","rowHeight","wraps","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","pinned","detailExpanded","cellStripHeight","detailToggle","detailContent","detailParams","detailContext","dragHandleColumn","dragging","prefixSlots","rowNumber","decoration","justExpanded"]},{kind:"component",type:Ai,selector:"eg-grid-overlay"},{kind:"component",type:Bi,selector:"eg-grid-pinned-rows",inputs:["rows","position","label","stickyTop","rowHeight","scrollableWidth","renderedColumnIds","columnIndexMap","leftPinnedCount","rightPinnedCount","offsetLeft","offsetRight","columnWidths","columnDefMap","columnOptionsMap","pinnedPlacements","prefixSlots","hasLeftPinned"]},{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]},{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:m.ChangeDetectionStrategy.OnPush,encapsulation:m.ViewEncapsulation.None}),Le);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ni,decorators:[{type:U,args:[{selector:"[eg-grid-body]",standalone:!0,imports:[Pi,dt,Ai,Bi,Z,ee],changeDetection:K.OnPush,providers:[lt],encapsulation:rr.None,host:{class:"yg-body","[attr.role]":"isGrouped() ? 'treegrid' : 'grid'",tabindex:"0","[attr.aria-label]":"grid.options.accessibility?.gridLabel ?? grid.locale.gridLabel","[attr.aria-rowcount]":"pinnedBands().ariaRowCount","[attr.aria-multiselectable]":"grid.options.selection?.mode === 'multiple' ? true : null","[attr.aria-busy]":"raw().loading || null","[style.--eg-detail-width]":"detailWidth()",style:"flex: 1; overflow-y: scroll; overflow-x: auto; position: relative; -webkit-overflow-scrolling: touch;","(keydown)":"onKeyDown($event)","(contextmenu)":"onContextMenu($event)"},template:`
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
      [columnOptionsMap]="columnOptionsMap"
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
      style="position: relative; pointer-events: none; contain: strict"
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
              [wraps]="gridWraps"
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
              [columnOptionsMap]="columnOptionsMap"
              [decoration]="entry.decoration"
              [justExpanded]="entry.justExpanded"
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
      [columnOptionsMap]="columnOptionsMap"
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
  `]}]}],ctorParameters:()=>[]});function Ud(e){return{triggerExport:i=>{let o=e.options.export??{};e.plugins.export?.export({scope:i?.scope??o.scope??"filtered",filename:i?.filename??o.filename??"export"})}}}var Xd=28,He,Li=(He=class{constructor(){if(this.grid=Q(),this.host=_(se),this.locale=this.grid.locale,this.inputHeight=Xd,this.search=this.grid.plugins.search,this.visible=this.grid.options.filtering?.searchBar===!0&&this.search!=null,this.placeholder=this.grid.options.filtering?.searchPlaceholder??this.locale.searchPlaceholder,this.value=j(this.search?.getSearch()??"",...ngDevMode?[{debugName:"value"}]:[]),this.timer=null,this.search){let i=this.grid.kernel.store.subscribe("searched",()=>{this.timer===null&&this.value.set(this.grid.kernel.store.read("searched").search)});_(le).onDestroy(()=>{i(),this.cancelPending()})}}cancelPending(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}commitNow(t){this.cancelPending(),this.value.set(t),this.search?.setSearch(t)}onInput(t){let i=t.target.value;this.value.set(i),this.cancelPending();let o=this.grid.options.filtering?.debounceMs??300;if(o<=0){this.search?.setSearch(i);return}this.timer=setTimeout(()=>{this.timer=null,this.search?.setSearch(i)},o)}onKeyDown(t){if(t.key==="Enter"){t.preventDefault(),this.commitNow(t.currentTarget.value);return}t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.commitNow(""))}clear(){this.commitNow(""),this.host.nativeElement.querySelector(".yg-search-input")?.focus()}},He.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:He,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),He.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:He,isStandalone:!0,selector:"eg-grid-search-bar",host:{styleAttribute:"display: contents"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"directive",type:qe,selector:"input[egValue]",inputs:["egValue"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),He);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Li,decorators:[{type:U,args:[{selector:"eg-grid-search-bar",standalone:!0,imports:[qe],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],ctorParameters:()=>[]});var Ge,Hi=(Ge=class{constructor(){this.grid=Q(),this.locale=this.grid.locale,this.exporter=Ud(this.grid),this.showSearch=this.grid.options.filtering?.searchBar===!0&&this.grid.plugins.search!=null}triggerExport(){this.exporter.triggerExport()}},Ge.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ge,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ge.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ge,isStandalone:!0,selector:"[eg-grid-toolbar]",host:{styleAttribute:"display: flex; justify-content: space-between; align-items: center; padding: var(--eg-toolbar-padding); gap: 6px; border-bottom: 1px solid var(--eg-toolbar-border); background-color: var(--eg-toolbar-bg); flex-shrink: 0;",classAttribute:"yg-toolbar"},ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:Li,selector:"eg-grid-search-bar"}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ge);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Hi,decorators:[{type:U,args:[{selector:"[eg-grid-toolbar]",standalone:!0,imports:[Li],changeDetection:K.OnPush,host:{class:"yg-toolbar",style:"display: flex; justify-content: space-between; align-items: center; padding: var(--eg-toolbar-padding); gap: 6px; border-bottom: 1px solid var(--eg-toolbar-border); background-color: var(--eg-toolbar-bg); flex-shrink: 0;"},template:`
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
  `}]}]});var Yd=0;function Qd(e){let t=`eg-tooltip-${++Yd}`,i=null,o=new Set,n,r,l=null,s=!1,a=()=>{for(let f of o)f()},c=()=>{n&&(clearTimeout(n),n=void 0),r&&(clearTimeout(r),r=void 0)},d=()=>b(),h=f=>{f.key==="Escape"&&b()},p=()=>{s||(s=!0,document.addEventListener("scroll",d,!0),document.addEventListener("keydown",h,!0))},g=()=>{s&&(s=!1,document.removeEventListener("scroll",d,!0),document.removeEventListener("keydown",h,!0))};function y(f){l&&l!==f&&l.removeAttribute("aria-describedby"),l=f,f&&f.setAttribute("aria-describedby",t)}function v(f,I){n=void 0,i={anchor:f,content:I},y(f),p(),a()}function b(){c(),i&&(i=null,y(null),g(),a())}return{id:t,show(f,I,u,w){if(!u&&e.mode==="whenTruncated"){let k=w??f;if(k.scrollWidth<=k.clientWidth)return}if(c(),i||e.showDelay<=0){v(f,I);return}n=setTimeout(()=>v(f,I),e.showDelay)},hide(f=!1){if(n&&(clearTimeout(n),n=void 0),!!i){if(f||e.hideDelay<=0){b();return}r||(r=setTimeout(b,e.hideDelay))}},subscribe(f){return o.add(f),()=>o.delete(f)},getState:()=>i,destroy(){c(),y(null),g(),o.clear(),i=null}}}var Uo=6,_e,Gi=(_e=class{constructor(){this.state=j(null,...ngDevMode?[{debugName:"state"}]:[]),this.pos=j(null,...ngDevMode?[{debugName:"pos"}]:[]),this.host=_(se),this.injector=_(Pt),this.unsubscribe=null}ngOnChanges(){this.unsubscribe?.(),this.state.set(this.controller.getState()),this.unsubscribe=this.controller.subscribe(()=>{let t=this.controller.getState();if(this.state.set(t),!t){this.pos.set(null);return}ne(()=>{let i=this.host.nativeElement.querySelector(".yg-tooltip"),o=this.controller.getState();if(!i||!o)return;let n=o.anchor.getBoundingClientRect(),r=i.getBoundingClientRect(),l=n.bottom+Uo,a=l+r.height>window.innerHeight&&n.top>r.height?n.top-r.height-Uo:l,c=Math.max(8,Math.min(n.left,window.innerWidth-r.width-8));this.pos.set({top:a,left:c})},{injector:this.injector})})}ngOnDestroy(){this.unsubscribe?.()}},_e.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:_e,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),_e.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:_e,isStandalone:!0,selector:"eg-grid-tooltip-host",inputs:{controller:"controller"},host:{styleAttribute:"display: contents"},usesOnChanges:!0,ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:ee,selector:"eg-content-outlet",inputs:["content","inputs","context"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),_e);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Gi,decorators:[{type:U,args:[{selector:"eg-grid-tooltip-host",standalone:!0,imports:[ee],changeDetection:K.OnPush,host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{controller:[{type:S,args:[{required:!0}]}]}});var Zd="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;",Ve,Jd=(Ve=class{constructor(){this.context=_(et),this.host=_(se),this.injector=_(Pt),this.zone=_(st),this.srOnly=Zd,this.instances=[],this.className="",this.theme="light",this.density="normal",this.style={},this.showToolbar=!1,this.showPagination=!1,this.tooltip=null,this.politeMsg=j("",...ngDevMode?[{debugName:"politeMsg"}]:[]),this.assertiveMsg=j("",...ngDevMode?[{debugName:"assertiveMsg"}]:[]),this.teardown=[]}ngOnChanges(){if(this.instances[0]===this.grid)return;this.disconnect();let t=this.grid,{options:i}=t;this.context.grid=t;let o=pi(i);this.tooltip=o.enabled&&!o.native?Qd(o):null,this.context.tooltip=this.tooltip,this.showToolbar=i.export!=null||i.filtering?.searchBar===!0&&t.plugins.search!=null,this.showPagination=i.pagination?.enabled===!0&&t.plugins.pagination!=null,this.instances=[t],t.setZone(this.zone);let n=i.appearance?.theme??"light",r=i.appearance?.density??"normal";this.theme=n,this.density=r,this.className=["yg-grid",`yg-theme-${n}`,`yg-density-${r}`,i.appearance?.className].filter(Boolean).join(" "),this.style={flex:"1",width:"100%",height:"100%",position:"relative",display:"flex",flexDirection:"column",overflow:"hidden","--yg-flash-duration":`${on(i).duration}ms`,...i.appearance?.style};let l=Ft(t),s=this.tooltip;this.teardown=[()=>s?.destroy(),t.kernel.eventBus.on(G.ANNOUNCE,p=>{p.priority==="assertive"?this.assertiveMsg.set(p.message):this.politeMsg.set(p.message)}),t.kernel.eventBus.on(G.EXPORT_COMPLETED,p=>{let g=new Blob([p.content],{type:"text/csv;charset=utf-8;"}),y=URL.createObjectURL(g),v=document.createElement("a");v.href=y,v.download=p.filename,document.body.appendChild(v),v.click(),document.body.removeChild(v),setTimeout(()=>URL.revokeObjectURL(y),1e3)})];let a=null,c=ne(()=>{a=us(t,wd())},{injector:this.injector});this.teardown.push(()=>{c.destroy(),a?.()}),t.clipboard=yd(),this.teardown.push(()=>{t.clipboard=null}),t.transactions.schedule=(p,g)=>{let y=setTimeout(p,g);return()=>clearTimeout(y)},t.flash.schedule=(p,g)=>{let y=setTimeout(p,g);return()=>clearTimeout(y)},this.teardown.push(()=>{t.transactions.dispose(),t.flash.dispose()});let d=!1,h=ne(()=>queueMicrotask(()=>{if(!d)try{t.runInZone(()=>t.ready.arm(l))}catch(p){Di("events.onReady",p)}}),{injector:this.injector});this.teardown.push(()=>{d=!0,h.destroy()})}ngOnDestroy(){this.disconnect()}disconnect(){this.teardown.forEach(t=>t()),this.teardown=[]}},Ve.\u0275fac=m.\u0275\u0275ngDeclareFactory({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Ve,deps:[],target:m.\u0275\u0275FactoryTarget.Component}),Ve.\u0275cmp=m.\u0275\u0275ngDeclareComponent({minVersion:"17.0.0",version:"20.3.33",type:Ve,isStandalone:!0,selector:"eg-grid",inputs:{grid:"grid"},host:{styleAttribute:"display: contents"},providers:[et],usesOnChanges:!0,ngImport:m,template:`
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
  `,isInline:!0,dependencies:[{kind:"component",type:Ni,selector:"[eg-grid-body]"},{kind:"component",type:Hi,selector:"[eg-grid-toolbar]"},{kind:"component",type:Gi,selector:"eg-grid-tooltip-host",inputs:["controller"]},{kind:"directive",type:Z,selector:"[ngComponentOutlet]",inputs:["ngComponentOutlet","ngComponentOutletInputs","ngComponentOutletInjector","ngComponentOutletEnvironmentInjector","ngComponentOutletContent","ngComponentOutletNgModule","ngComponentOutletNgModuleFactory"],exportAs:["ngComponentOutlet"]}],changeDetection:m.ChangeDetectionStrategy.OnPush}),Ve);m.\u0275\u0275ngDeclareClassMetadata({minVersion:"12.0.0",version:"20.3.33",ngImport:m,type:Jd,decorators:[{type:U,args:[{selector:"eg-grid",standalone:!0,imports:[Ni,Hi,Gi,Z],changeDetection:K.OnPush,providers:[et],host:{style:"display: contents"},template:`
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
  `}]}],propDecorators:{grid:[{type:S,args:[{required:!0}]}]}});export{au as AllModules,hd as EditModule,Ra as ExportModule,gd as FilterModule,Jd as Grid,et as GridContext,G as GridEvent,cd as GroupModule,nu as InfiniteScrollModule,fd as MenuModule,pd as PaginationModule,wa as SearchModule,Ca as SelectionModule,fa as SortModule,$a as createGrid,ou as defineBundle,iu as defineModule,Ii as injectColumnsState,lu as injectCreateGrid,Ba as injectEditState,Wn as injectFilteredState,su as injectFocusState,Q as injectGridContext,jn as injectGroupedState,_n as injectPaginationState,qn as injectRawState,za as injectSelectionState,Vn as injectSortedState,Ci as injectViewportState,ru as withUI};
