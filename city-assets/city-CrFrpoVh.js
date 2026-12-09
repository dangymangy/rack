(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={};function t(t,n){return(e[t]=e[t]||[]).push(n),()=>{e[t]=(e[t]||[]).filter(e=>e!==n)}}function n(t,n){(e[t]||[]).slice().forEach(e=>{try{e(n)}catch(e){console.error(t,e)}})}var r={rack:null,tasks:null,meta:{},fl:null,vc:null,ahead:null,online:!0,lastSync:0,demo:!1,tool:`hand`,quality:`medium`,debug:!1,weatherMode:`auto`,heart:62,heartSrc:`none`,selected:null,following:null};function i(e){Object.assign(r,e),n(`state`,e)}function a(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function o(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,JSON.stringify(t))}catch{}}function s(e){try{return localStorage.getItem(e)}catch{return null}}function c(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}var l=JSON.parse(JSON.stringify({boot:{ok:!0,rack:{ok:!0,items:[{partNum:`4SBCYM-N355-00`,bin:`W2`,rackQty:8,originalQty:8,status:`📦 HOLD ON RACK`,dateAdded:`2026-12-02 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:6,deadQty:0},{partNum:`4SBCYM-N356-00`,bin:`W2`,rackQty:8,originalQty:8,status:`📦 HOLD ON RACK`,dateAdded:`2026-12-02 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:6,deadQty:0},{partNum:`4SJIGM-N222-01`,bin:`W1`,rackQty:3,originalQty:3,status:`📦 HOLD ON RACK`,dateAdded:`2026-12-05 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:3,deadQty:0},{partNum:`2110-0023`,bin:`W1`,rackQty:3,originalQty:3,status:`📦 HOLD ON RACK`,dateAdded:`2026-11-26 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:12,deadQty:0},{partNum:`2110-0051`,bin:`W1`,rackQty:2,originalQty:2,status:`📦 HOLD ON RACK`,dateAdded:`2026-11-29 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:9,deadQty:0},{partNum:`4SJGTY-A054`,bin:`W3`,rackQty:5,originalQty:5,status:`📦 HOLD ON RACK`,dateAdded:`2026-11-18 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:20,deadQty:0},{partNum:`2350-0188`,bin:`W3`,rackQty:6,originalQty:6,status:`📦 HOLD ON RACK`,dateAdded:`2026-12-04 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:4,deadQty:0},{partNum:`2110-0099`,bin:`W3`,rackQty:2,originalQty:2,status:`📦 HOLD ON RACK`,dateAdded:`2026-12-07 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:1,deadQty:0},{partNum:`9999-0000`,bin:`UNASSIGNED`,rackQty:4,originalQty:4,status:`📦 HOLD ON RACK`,dateAdded:`2026-10-21 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:48,deadQty:4},{partNum:`2820-0161`,bin:`W2`,rackQty:5,originalQty:5,status:`📦 HOLD ON RACK`,dateAdded:`2026-10-31 08:00:00`,lastUpdated:`x`,drawingUrl:``,drawingFileName:``,daysOnRack:38,deadQty:4}],bins:[{code:`W1`,note:``,created:``},{code:`W2`,note:``,created:``},{code:`W3`,note:``,created:``}],issueCheck:{checkedAt:`08 Dec 2026 13:34`,parts:{"2820-0161":{jobs:[{job:`037505DST`,req:`xp`,mc:``,asm:``,mtl:``,qty:1,reqQty:1,start:`28 Dec`,days:20,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:1,total:5,bins:`W2 (5)`,unusualHeld:0,leftover:4},"4SBCYM-N355-00":{jobs:[{job:`038183OPXXL`,req:`xiang-ping.lee`,mc:``,asm:`11`,mtl:`200`,qty:2,reqQty:2,start:`07 Dec`,days:-1,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:2,total:8,bins:`W2 (8)`,unusualHeld:0,leftover:6},"4SBCYM-N356-00":{jobs:[{job:`038183OPXXL`,req:`xiang-ping.lee`,mc:``,asm:`11`,mtl:`200`,qty:2,reqQty:2,start:`07 Dec`,days:-1,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:2,total:8,bins:`W2 (8)`,unusualHeld:0,leftover:6},"4SJIGM-N222-01":{jobs:[{job:`038477SE`,req:`chong-soon.hun`,mc:``,asm:`11`,mtl:`200`,qty:1,reqQty:1,start:`10 Dec`,days:2,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``},{job:`038191OPXXL`,req:`chong-soon.hun`,mc:``,asm:`11`,mtl:`200`,qty:1,reqQty:1,start:`11 Dec`,days:3,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:2,total:3,bins:`W1 (3)`,unusualHeld:0,leftover:1},"2110-0023":{jobs:[{job:`038600STD`,req:`xiang-ping.lee`,mc:``,asm:`11`,mtl:`200`,qty:3,reqQty:3,start:`06 Dec`,days:-2,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:3,total:3,bins:`W1 (3)`,unusualHeld:0,leftover:0},"2110-0051":{jobs:[{job:`038601STD`,req:`muhamad-safwan.ahmad`,mc:``,asm:`11`,mtl:`200`,qty:2,reqQty:2,start:`13 Dec`,days:5,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:2,total:2,bins:`W1 (2)`,unusualHeld:0,leftover:0},"4SJGTY-A054":{jobs:[{job:`038640SWIR`,req:`afif.rahman`,mc:``,asm:`11`,mtl:`200`,qty:1,reqQty:1,start:`09 Dec`,days:1,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:1,total:5,bins:`W3 (5)`,unusualHeld:0,leftover:4},"2350-0188":{jobs:[{job:`038702DST`,req:`afif.rahman`,mc:``,asm:`11`,mtl:`200`,qty:4,reqQty:4,start:`17 Dec`,days:9,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:4,total:6,bins:`W3 (6)`,unusualHeld:0,leftover:2},"2110-0099":{jobs:[{job:`038710STD`,req:`chun-yee.tan`,mc:``,asm:`11`,mtl:`200`,qty:1,reqQty:1,start:`14 Dec`,days:6,status:`Full Issue`,snoozed:!1,snoozeUntil:``,note:``}],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!1,allocated:1,total:2,bins:`W3 (2)`,unusualHeld:0,leftover:1},"9999-0000":{jobs:[],marked:[],issued:[],unusual:0,unusualJobs:[],unusualQty:0,reference:0,notFound:!0,allocated:0,total:4,bins:`Unassigned (4)`,unusualHeld:0,leftover:4}},rulesChanged:!1},staleParts:[],recentTakers:[`Afif`,`Xiang Ping`,`Chong Soon`],imrHoldDays:18,deadStockDays:30,webAppUrl:``,sheetName:`Memory_Rack`,syncTime:`13:34:05`,driveFolderUrl:`u`,canEdit:!0,viewer:`me@vitrox.com`,pending:null},tasks:{ok:!0,tasks:[],reminder:{enabled:!1,email:``,lastSent:``,window:`Mon-Fri, 7:00 AM - 6:00 PM (Malaysia time)`},tabUrl:`https://docs/x#gid=106`,nowText:`EEE 08 Dec, 13:34`},track:{unexplained:0,aoiOpen:0,aoiAt:``,verifyDays:1},version:`49`,deploy:{me:49,head:0,headSince:``,live:0,liveAt:``,appBehind:!1,sheetBehind:!1},lookahead:null,phoneUrl:``,sheetUrl:`https://docs.google.com/spreadsheets/d/1yjhGbbSffOEhrf3-QkP21SF--8P-V8aYE9LdUoVW4rE/edit`,now:`EEE d Dec 2026, 13:34`},fl:{ok:!0,inBay:12,yet:5,lastSync:`08 Dec 08:30`,headers:[`Job`,`Machine`,`Bay`,`Part`,`PO`,`ETA`,`Status`],rows:[[`038183OPXXL`,`V510i OPXXL`,`Bay 3`,`4SBCYM-N355-00`,`PO-88121`,`05 Dec`,`In bay`],[`038477SE`,`V310i SE`,`Bay 1`,`4SJIGM-N222-01`,`PO-88140`,`09 Dec`,`Yet in bay`],[`038600STD`,`V510i STD`,`Bay 2`,`2110-0023`,`PO-88102`,`04 Dec`,`In bay`]]},vc:{ok:!0,tiles:[[`PENDING DMR`,`4`],[`PENDING IQA`,`2`],[`CRITICAL`,`1`],[`CLOSED THIS WEEK`,`9`]],lastSync:`2026-12-08 08:10`},lore:{ok:!0,rows:[{row:2,type:`term`,key:`PO-NPI`,value:`the NPI stock bin in OPS`,note:``,by:`you`,at:`02 Dec`},{row:3,type:`alias`,key:`XP`,value:`Xiang Ping`,note:``,by:`you`,at:`03 Dec`}]},ahead:{ok:!0,days:14,at:`08 Dec 07:40`,counts:{SHORT:1,PREP:2,RACK:6},lines:[{plan:`SHORT`,part:`2350-0201`,qty:2,job:`038770DST`,start:`16 Dec`,days:8,rackQty:0,poNpi:0,note:`nothing covers it`},{plan:`PREP`,part:`2110-0102`,qty:1,job:`038744STD`,start:`12 Dec`,days:4,rackQty:0,poNpi:3,note:``},{plan:`PREP`,part:`4SJGTY-A060`,qty:2,job:`038751SWIR`,start:`14 Dec`,days:6,rackQty:0,poNpi:2,note:``}]},hist:{"4SBCYM-N355-00":{ok:!0,part:`4SBCYM-N355-00`,lines:[{bin:`W2`,qty:8,added:`2026-12-02 08:00:00`,status:`📦 HOLD ON RACK`}],summary:{cameIn:0,issued:0,issuedNoJob:0,returned:0,handPlus:0,handMinusExplained:0,unexplained:0,other:0,byJob:{},current:8,before:8},entries:[],logStart:``},"2110-0023":{ok:!0,part:`2110-0023`,lines:[{bin:`W1`,qty:3,added:`2026-11-26 08:00:00`,status:`📦 HOLD ON RACK`}],summary:{cameIn:0,issued:0,issuedNoJob:0,returned:0,handPlus:0,handMinusExplained:0,unexplained:0,other:0,byJob:{},current:3,before:3},entries:[],logStart:``},"4SJIGM-N222-01":{ok:!0,part:`4SJIGM-N222-01`,lines:[{bin:`W1`,qty:3,added:`2026-12-05 08:00:00`,status:`📦 HOLD ON RACK`}],summary:{cameIn:0,issued:0,issuedNoJob:0,returned:0,handPlus:0,handMinusExplained:0,unexplained:0,other:0,byJob:{},current:3,before:3},entries:[],logStart:``}},trace:{"038183OPXXL":{ok:!0,headers:[`Requestor`,`JobNumber`,`MRFDescription`,`FindNumber`,`CollectFromOF`,`Qty`,`AsmSeq`,`MtlSeq`,`PartNumber`,`FromWarehouse`,`FromBin`,`UrgentJIT`,`Start Date`,`Days Until Start`,`Req Due Date`,`Original Req Qty`,`Issue Status`],rows:[[`xiang-ping.lee`,`038183OPXXL`,`Ai 3D | 038183OPXXL`,`3 M`,``,`2`,`11`,`200`,`4SBCYM-N355-00`,`OPS`,`PO-NPI`,``,`2026-12-07`,`-1 days overdue`,`2026-12-17`,`2`,`Full Issue`],[`xiang-ping.lee`,`038183OPXXL`,`Ai 3D | 038183OPXXL`,`3 M`,``,`2`,`11`,`200`,`4SBCYM-N356-00`,`OPS`,`PO-NPI`,``,`2026-12-07`,`-1 days overdue`,`2026-12-17`,`2`,`Full Issue`]],bg:[`#ffffff`,`#ffffff`],missing:[]},"2110-0023":{ok:!0,headers:[`Requestor`,`JobNumber`,`MRFDescription`,`FindNumber`,`CollectFromOF`,`Qty`,`AsmSeq`,`MtlSeq`,`PartNumber`,`FromWarehouse`,`FromBin`,`UrgentJIT`,`Start Date`,`Days Until Start`,`Req Due Date`,`Original Req Qty`,`Issue Status`],rows:[[`xiang-ping.lee`,`038600STD`,`Ai 3D | 038600STD`,`3 M`,``,`3`,`11`,`200`,`2110-0023`,`OPS`,`PO-NPI`,``,`2026-12-06`,`-2 days overdue`,`2026-12-16`,`3`,`Full Issue`]],bg:[`#ffffff`],missing:[]}}})),u=e=>new Promise(t=>setTimeout(t,e)),d=()=>l;async function f(e,t){await u(e===`boot`?300:160);let n=l.boot.rack;switch(e){case`boot`:return JSON.parse(JSON.stringify(l.boot));case`rack`:return JSON.parse(JSON.stringify(n));case`tasks`:return l.boot.tasks;case`fastlane`:return l.fl;case`vcommit`:return l.vc;case`lookahead`:return l.ahead;case`lore`:return l.lore;case`loreAdd`:{let e=l.lore.rows,n=String(t[1]),r=e.filter(e=>e.type===t[0]&&e.key.toUpperCase()===n.toUpperCase())[0];return r?r.value=t[2]:e.push({row:e.length+2,type:t[0],key:n,value:String(t[2]),note:t[3]||``,by:`you`,at:`now`}),{ok:!0,rows:e}}case`loreDel`:return l.lore.rows=l.lore.rows.filter(e=>e.row!==t[0]||e.key!==t[1]),{ok:!0,rows:l.lore.rows};case`check`:return{ok:!0,parts:t[0]||[]};case`history`:return l.hist[String(t[0]).toUpperCase()]||{ok:!0,part:t[0],entries:[],summary:{current:0}};case`trace`:return l.trace[String(t[0]).toUpperCase()]||{ok:!1,error:`Not found in AOI (demo has a few jobs only).`};case`issueHelpers`:return null;case`rackAction`:{if(t[0]!==`ISSUE`)return{ok:!1,error:`Demo: only Issue works here.`};let e=[];return(t[1]||[]).forEach(t=>{let r=n.items.filter(e=>e.partNum===t.partNum&&e.bin===t.bin)[0];if(!r)return;r.rackQty-=t.qty,r.deadQty=Math.min(r.deadQty||0,r.rackQty);let i=n.issueCheck.parts[t.partNum];i&&(t.split||[{job:t.job,qty:t.qty}]).forEach(e=>{i.jobs=(i.jobs||[]).map(t=>t.job===e.job?{...t,qty:t.qty-e.qty}:t).filter(e=>e.qty>0),(i.issued=i.issued||[]).push({job:e.job,text:`×`+e.qty+` `+t.takenBy,start:``,reqQty:e.qty})}),e.push(`✓ Issued `+t.partNum+` ×`+t.qty+` from `+t.bin+` → `+t.job+` (taken by `+t.takenBy+`) · demo only`);let a=l.hist[t.partNum]=l.hist[t.partNum]||{ok:!0,part:t.partNum,entries:[],summary:{current:0}},o=new Date,s=String(o.getDate()).padStart(2,`0`)+` `+[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`][o.getMonth()]+` `+String(o.getHours()).padStart(2,`0`)+`:`+String(o.getMinutes()).padStart(2,`0`);(t.split||[{job:t.job,qty:t.qty}]).forEach(e=>a.entries.unshift({time:s,action:`BULK_ISSUE`,kind:`issue`,bin:t.bin,before:null,after:null,change:-e.qty,job:e.job,taker:t.takenBy,reason:``,verified:``}))}),n.items=n.items.filter(e=>e.rackQty>0),{ok:!0,message:e.join(`
`)}}default:return{ok:!0}}}var p=``;function m(){let e=s(`opsTok`),t=+(s(`opsTokExp`)||0);return e&&t>Date.now()?e:``}async function h(){if(r.demo)return`demo`;let e=s(`opsApi`);if(e&&/^https?:[/][/][^ ]+$/.test(e))return p=e,p;try{let e=(await(await fetch(`ops.html`,{cache:`no-store`})).text()).match(/var API = "(https?:[/][/][^"]+)"/);if(e)return p=e[1],c(`opsApi`,p),p}catch{}return``}async function g(e){let t;try{t=await fetch(p,{method:`POST`,credentials:`omit`,redirect:`follow`,body:JSON.stringify(e)})}catch{throw i({online:!1}),n(`offline`),Error(`No connection to the ISSUE SHEET script. Check the internet and try again.`)}let a=await t.text(),o=null;try{o=JSON.parse(a)}catch{}if(!o)throw Error(`The script did not answer (busy or updating). Try again in a moment.`);return r.online||(i({online:!0}),n(`online`)),o}var _=0;function v(e,t){_=Math.max(0,_+e),n(`busy`,{on:_>0,text:_>0&&t||``})}var y=class extends Error{constructor(){super(`Locked`)}};async function b(e,t=[],i){if(r.demo){v(1,i);try{return await f(e,t)}finally{v(-1)}}v(1,i);try{let r=await g({a:`opsrun`,token:m(),fn:e,args:t});if(r.locked)throw c(`opsTok`,null),c(`opsTokExp`,null),n(`locked`),new y;if(r.error_)throw Error(r.error_);r.until&&c(`opsTokExp`,String(r.until)),r.rack&&typeof r.rack==`object`&&n(`freshRack`,r.rack);let i=r.result;return i&&typeof i==`object`&&r.msgs&&r.msgs.length&&(i._msgs=r.msgs),i}finally{v(-1)}}function x(){let e=s(`opsDev`)||``;if(!/^[A-Za-z0-9-]{8,64}$/.test(e)){e=``;for(let t=0;t<24;t++)e+=`0123456789abcdef`.charAt(Math.floor(Math.random()*16));c(`opsDev`,e)}return e}async function S(e){let t=await g({a:`opsunlock`,pin:e,dev:x()}),n=t.result||{};return n.ok?(c(`opsTok`,n.token),c(`opsTokExp`,String(n.until)),{ok:!0}):{ok:!1,error:n.error||t.error_||`Wrong PIN.`}}function C(e,t){return e&&(e.message||e._msgs&&e._msgs.join(`
`))||t||`Done.`}var w=`UNASSIGNED`,T=e=>String(e||``).trim().toUpperCase(),E=e=>e===`UNASSIGNED`?`Unassigned`:e,D=(e,t)=>e+` `+t+(e===1?``:`s`),O=e=>e===0?`today`:e>0?`in `+e+`d`:-e+`d late`,k=e=>e==null?`no date`:O(e);function A(){return r.rack&&r.rack.items||[]}function j(){let e=[];return(r.rack&&r.rack.bins||[]).forEach(t=>{t&&t.code&&e.push(t.code)}),A().some(e=>e.bin===`UNASSIGNED`)&&e.indexOf(`UNASSIGNED`)===-1&&e.push(w),e.sort((e,t)=>e===`UNASSIGNED`?1:t===`UNASSIGNED`||e<t?-1:+(e>t))}function M(e){let t=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts;return t&&t[T(e)]||null}function N(e){if(!e||!e.jobs)return null;for(let t of e.jobs)if(!t.snoozed&&!t.aoiClosed)return t;return null}function ee(e){let t=r.rack&&r.rack.staleParts||[],n=M(e);return t.indexOf(T(e))!==-1||!!(n&&n.replan)}function te(e){let t=T(e);return A().filter(e=>T(e.partNum)===t)}function ne(e){return A().filter(t=>t.bin===e)}function re(e){return te(e).reduce((e,t)=>e+t.rackQty,0)}function ie(){let e={},t=[];return A().forEach(n=>{let r=T(n.partNum);e[r]||(e[r]=1,t.push(r))}),t}function ae(e){let t=[];return ie().forEach(n=>{let r=N(M(n));r&&r.days!==null&&r.days!==void 0&&r.days<=e&&t.push({part:n,job:r})}),t.sort((e,t)=>e.job.days-t.job.days)}function oe(){return A().reduce((e,t)=>e+(t.deadQty||0),0)}function se(e){let t=(r.vc&&r.vc.tiles||[]).filter(t=>String(t[0]).indexOf(e)!==-1)[0];return t?t[1]:`–`}function ce(){return r.rack&&r.rack.issueCheck&&r.rack.issueCheck.checkedAt||`never`}function le(){let e={};return j().forEach(t=>e[t]={pcs:0,parts:[],dead:0,late:0,soon:0,week:0,notIn:0}),A().forEach(t=>{let n=e[t.bin]||(e[t.bin]={pcs:0,parts:[],dead:0,late:0,soon:0,week:0,notIn:0});n.pcs+=t.rackQty,n.dead+=t.deadQty||0,n.parts.indexOf(T(t.partNum))===-1&&n.parts.push(T(t.partNum));let r=M(t.partNum);r&&r.notFound&&n.notIn++}),ae(7).forEach(t=>te(t.part).forEach(n=>{let r=e[n.bin];r&&(t.job.days<0?r.late++:t.job.days<=3?r.soon++:r.week++)})),e}function ue(){let e=0,t=0,n=0,r=0;return A().forEach(n=>{let r=+n.rackQty||0,i=M(n.partNum);e+=r,t+=i&&i.notFound?r:Math.min(r,+(n.deadQty||0))}),ae(3).forEach(e=>e.job.days<0?n++:r++),{spo2:e?Math.round(100*(e-t)/e):100,late:n,soon:r,pcs:e,week:ae(7).length}}var de={ADD:`📥 Added`,BULK_ISSUE:`✓ Issued`,ISSUE:`✓ Issued`,BULK_IMR_RETURN:`↩ IMR to store`,IMR_RETURN:`↩ IMR to store`,BULK_MOVE:`🔀 Moved`,MOVE:`🔀 Moved`,BIN_EDIT:`🔀 Bin renamed`,BIN_DELETE:`🔀 Bin deleted`,BULK_HOLD:`⏸ Hold`,MANUAL_EDIT:`✏️ Qty changed in the sheet`,ROW_DELETED:`✏️ Line deleted in the sheet`,ADDED_IN_SHEET:`✏️ Line typed in the sheet`,REMOVED_0_QTY:`✏️ Qty set to 0 in the sheet`,COUNT_DIFF:`🔢 Stock count`,COUNT_FOUND:`🔢 Found in count`,COUNT_OK:`🔢 Counted OK`,MERGE_DUPLICATE:`🔗 Duplicate lines merged`,JOB_MARK:`🏷 Job mark`};function fe(e){return de[e]||e}var pe={ritual:()=>null,command:e=>``},me=[],he=e=>{e.length&&(me=e.slice(0,8))},ge={lore:[],loaded:!1,history:[]},_e=[[`MRF`,`In AOI, Alert = MRF marks a job line that needs the part. The rack plans its pieces to those jobs (a line also counts when Bay = InBay).`],[`InBay`,`AOI's Bay column says the machine is in the bay. A line is a job to issue when Alert is MRF or Bay is InBay.`],[`PO-NPI`,`The bin in the OPS warehouse the look-ahead counts (OnhandQty from 'OPS Stk AOI'). Rack pieces are counted inside OPS on-hand.`],[`OPS`,`The warehouse code for the rack and PO-NPI stock.`],[`IMR`,`Sending pieces back to store. The description is 'IMR back to store due to demand changes (Part returned from job#… - PIC:…)'.`],[`Dead stock`,`Pieces of a part with no MRF need (per the last check) on rack lines older than DEAD_STOCK_DAYS. Oldest lines count first.`],[`Gantry`,`Jobs numbered 0xxxxxG (3D / SE / SE XXL / DST gantry). Planned after the machine jobs of the same part.`],[`KIT`,`Number-only jobs such as 37870: ignored completely (not shown, not planned, pieces not held).`],[`MC OPT`,`AOI FindNumber with MC OPT: issued only once the machine is in bay, from its readiness date minus MC_OPT_DAYS.`],[`Look-ahead`,`Jobs in the next LOOKAHEAD_DAYS (14) for rack and PO-NPI parts: RACK, PREP (prepare from PO-NPI), SHORT (nothing covers it). Built 7:40 every working morning.`],[`Rack_Log`,`Every rack movement: issue (job + who took it), IMR, move, count, hand edits in the sheet.`],[`Fastlane`,`Fastlane_InBay_Trace: jobs in bay vs yet in bay, with parts and POs.`],[`V-Commit`,`The V-Commit DMR / IQA dashboard: pending DMR and IQA counts.`],[`Unusual`,`A job line that is neither a machine job nor gantry (e.g. SRV…): shown and its pieces held, not planned.`],[`Spare`,`Rack pieces no open job needs after the plan: candidates for IMR.`],[`Issue`,`Taking pieces off the rack for jobs: the form asks the job(s) and who took it; every job gets its own Rack_Log row.`]];async function ve(){try{let e=await b(`lore`);e&&e.ok!==!1&&(ge.lore=e.rows||[],ge.loaded=!0)}catch{}return ge.lore}async function ye(e,t,n,r){let i=await b(`loreAdd`,[e,t,n,r||``],`Writing it in the lore…`);return i&&i.ok!==!1&&(ge.lore=i.rows||ge.lore),i}async function be(e,t){let n=await b(`loreDel`,[e,t],`Crossing it out…`);return n&&n.ok!==!1&&(ge.lore=n.rows||ge.lore),n}var xe=()=>ge.lore,Se=e=>ge.lore.filter(t=>t.type===e),Ce=e=>String(e||``).toLowerCase(),we=e=>T(e).split(``).filter(e=>e>=`A`&&e<=`Z`||e>=`0`&&e<=`9`).join(``);function P(e){return Ce(e).split(`'`).join(``).split(`’`).join(``).split(/[^a-z0-9#-]+/).filter(Boolean).join(` `)}function Te(e,t){for(let n of t)if((` `+e+` `).indexOf(` `+n+` `)!==-1||n.indexOf(` `)!==-1&&e.indexOf(n)!==-1)return!0;return!1}function Ee(e,t,n){if(!t)return e;let r=``,i=0,a,o=Ce(e),s=Ce(t);for(;(a=o.indexOf(s,i))!==-1;)r+=e.slice(i,a)+n,i=a+t.length;return r+e.slice(i)}function De(e){return Se(`alias`).forEach(t=>e=Ee(e,t.key,t.value)),e}function F(e,t){return{intent:e,key:t||``,lines:[],proof:[],acts:[],self:[],taught:[],did:[],ts:Date.now()}}var Oe=(e,t,n)=>({title:e,head:t,rows:n});function I(){let e={};ie().forEach(t=>e[t]=1);let t=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts;return t&&Object.keys(t).forEach(t=>e[T(t)]=1),e}function L(){let e={},t=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts||{};return Object.keys(t).forEach(n=>{let r=t[n]||{};[r.jobs||[],r.issued||[],r.unusualJobs||[]].forEach(t=>t.forEach(t=>{if(t&&t.job){let r=T(t.job);(e[r]=e[r]||[]).push(n)}}))}),e}var ke=e=>/^[0-9]{5,6}[A-Z]{1,6}[0-9]?$/.test(e)||/^SRV[0-9]+$/.test(e),Ae=e=>e.length>=6&&e.indexOf(`-`)>0&&/[0-9]/.test(e)&&!ke(e);async function je(){let e=await b(`rack`);return e&&e.ok!==!1&&(r.rack=e,n(`data`)),e}var Me=()=>{let e={};return A().forEach(t=>e[t.bin]=1),Object.keys(e).sort()},Ne=(e,t=[])=>()=>n(`ui:app`,{a:e,args:t});function Pe(e){let t=F(`part`,e),r=te(e),i=M(e),a=re(e),o=N(i);o&&he([{part:T(e),job:T(o.job)}]),t.lines.push(e+`: `+(a?a+` pcs on the rack (`+r.map(e=>E(e.bin)+` ×`+e.rackQty).join(`, `)+`).`:`not on the rack.`));let s=r.reduce((e,t)=>e+(t.deadQty||0),0);if(!i)t.lines.push(`Not checked against AOI yet.`);else if(i.notFound)t.lines.push(`Not found in AOI: no job needs it. Check the part number, or IMR it.`);else{let e=i.jobs||[];e.length?e.forEach(e=>t.lines.push(`→ `+e.job+` · start `+e.start+` (`+k(e.days)+`) · needs ×`+e.qty+(e.snoozed?` · snoozed`:``)+(e.mc?` · MC OPT`:``))):t.lines.push(`No MRF / InBay job needs it right now.`),i.issued&&i.issued.length&&t.lines.push(`Already issued from the rack: `+i.issued.map(e=>e.job+` (`+e.text+`)`).join(`; `)+`.`),i.unusualJobs&&i.unusualJobs.length&&t.lines.push(`Unusual MRF, pieces held (not planned): `+i.unusualJobs.map(e=>e.job+` ×`+e.qty).join(`, `)+`.`),a&&t.lines.push(`Plan: `+(i.allocated||0)+` to jobs, `+(i.leftover||0)+` spare`+(i.unusualHeld?`, `+i.unusualHeld+` held for unusual jobs`:``)+(s?` · `+s+` counted as dead stock`:``)+`.`);let n=(i.allocated||0)+(i.leftover||0)+(i.unusualHeld||0);a&&t.self.push({ok:n===a,text:`rack pieces = to jobs + spare + held: `+a+(n===a?` = `:` ≠ `)+n})}return t.self.push({ok:!ee(e),text:ee(e)?`changed since the last check (`+ce()+`)`:`plan is from the last check (`+ce()+`)`}),t.proof.push(Oe(`Rack lines`,[`Bin`,`Pcs`,`Days on rack`,`Dead`],r.map(e=>[E(e.bin),e.rackQty,e.daysOnRack===null||e.daysOnRack===void 0?`–`:e.daysOnRack,e.deadQty||0]))),i&&!i.notFound&&(i.jobs||[]).length&&t.proof.push(Oe(`Plan (last check)`,[`Job`,`Start`,`When`,`Needs`,`Status`],i.jobs.map(e=>[e.job,e.start,k(e.days),e.qty,e.status||``]))),t.acts.push({label:`📜 Part history`,kind:`safe`,ask:`who took `+e}),a&&t.acts.push({label:`🏭 Show its warehouse`,kind:`safe`,run:()=>n(`ui:fly`,{bin:r[0].bin})}),a&&t.acts.push({label:`📍 Open in the Ops app`,kind:`safe`,run:Ne(`openPart`,[e])}),i&&(i.jobs||[]).some(e=>!e.snoozed&&e.days!==null&&e.days<=7)&&a&&t.acts.push({label:`✓ Issue (opens the form)`,kind:`prep`,run:()=>n(`ui:issue`,[e])}),t}function Fe(e,t){let i=ae(e).filter(e=>!t||e.job.days<0),a=F(t?`late`:`due`,String(e));if(!r.rack||!r.rack.issueCheck||!r.rack.issueCheck.checkedAt)return a.lines.push(`The rack was never checked against AOI, so I can't tell. Run ⏱ Check all in the Ops app first.`),a;if(a.lines.push(i.length?D(i.length,`part`)+(t?` late:`:` due within `+e+` days (late ones first):`):t?`Nothing is late.`:`Nothing due within `+e+` days.`),i.forEach(e=>a.lines.push(`• `+e.part+` → `+e.job.job+` · `+k(e.job.days)+` · ×`+e.job.qty+` · on rack: `+te(e.part).map(e=>E(e.bin)+` ×`+e.rackQty).join(`, `))),a.proof.push(Oe(`From the last check (`+ce()+`)`,[`Part`,`Job`,`Start`,`When`,`Needs`,`On rack`],i.map(e=>[e.part,e.job.job,e.job.start,k(e.job.days),e.job.qty,re(e.part)]))),he(i.map(e=>({part:T(e.part),job:T(e.job.job)}))),a.self.push({ok:i.every(n=>n.job.days!==null&&n.job.days<=e&&(!t||n.job.days<0)),text:`every row is a planned job `+(t?`already late`:`within `+e+` days`)}),a.self.push({ok:i.every(e=>re(e.part)>0),text:`every part is on the rack now`}),i.length){let t=i.map(e=>e.part);a.acts.push({label:`✓ Issue these (opens the form)`,kind:`prep`,run:()=>n(`ui:issue`,t)}),a.acts.push({label:`📋 AOI rows to issue (Ops app)`,kind:`safe`,run:Ne(`issueRows`,[t,`Asked the city`,e])})}return a}function Ie(){let e=A().filter(e=>(e.deadQty||0)>0).sort((e,t)=>(t.daysOnRack||0)-(e.daysOnRack||0)),t=F(`dead`),n=e.reduce((e,t)=>e+(t.deadQty||0),0);return t.lines.push(e.length?n+` pcs of dead stock on `+D(e.length,`line`)+`:`:`No dead stock.`),e.slice(0,12).forEach(e=>{let n=M(e.partNum);t.lines.push(`• `+e.partNum+` · `+E(e.bin)+` · `+e.deadQty+` pcs · `+e.daysOnRack+` days`+(n&&n.notFound?` · not in AOI`:` · no MRF need`))}),t.proof.push(Oe(`Rack lines with dead stock`,[`Part`,`Bin`,`On rack`,`Dead`,`Days`,`Why`],e.map(e=>{let t=M(e.partNum);return[e.partNum,E(e.bin),e.rackQty,e.deadQty,e.daysOnRack,t&&t.notFound?`not in AOI`:`no MRF need`]}))),t.self.push({ok:n===oe(),text:`same total as Today's Dead stock tile (`+oe()+` pcs)`}),e.length&&t.acts.push({label:`📦 Dead stock list (Ops app)`,kind:`safe`,run:Ne(`dead`)}),t}function Le(){let e=ie().filter(e=>{let t=M(e);return t&&t.notFound}),t=F(`notin`);return t.lines.push(e.length?D(e.length,`part`)+` on the rack not found in AOI: `+e.join(`, `)+`.`:`Every checked rack part is in AOI.`),t.proof.push(Oe(`Not in AOI (last check `+ce()+`)`,[`Part`,`On rack`,`Bins`],e.map(e=>[e,re(e),te(e).map(e=>E(e.bin)).join(`, `)]))),t}function Re(e){let t=ne(e),r=F(`bin`,e),i=t.reduce((e,t)=>e+t.rackQty,0);return r.lines.push(`Bin `+E(e)+`: `+(t.length?D(t.length,`line`)+`, `+i+` pcs.`:`empty.`)),t.forEach(e=>{let t=M(e.partNum),n=N(t);r.lines.push(`• `+e.partNum+` ×`+e.rackQty+` · `+(t&&t.notFound?`not in AOI`:n?n.job+` `+k(n.days):`no job`)+(e.deadQty?` · `+e.deadQty+` dead`:``))}),r.proof.push(Oe(`Lines in `+E(e),[`Part`,`Pcs`,`Next job`,`When`,`Days on rack`],t.map(e=>{let t=N(M(e.partNum));return[e.partNum,e.rackQty,t?t.job:`–`,t?k(t.days):`–`,e.daysOnRack]}))),r.self.push({ok:i===t.reduce((e,t)=>e+(+t.rackQty||0),0),text:`pieces add up per line (`+i+`)`}),t.length&&(r.acts.push({label:`🏭 Open the warehouse`,kind:`safe`,run:()=>n(`ui:warehouse`,e)}),r.acts.push({label:`📍 Open the bin (Ops app)`,kind:`safe`,run:Ne(`bin`,[e])})),r}function ze(e){let t=F(`job`,e),n=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts||{},i=[];return Object.keys(n).forEach(t=>{let r=n[t]||{};(r.jobs||[]).forEach(n=>{T(n.job)===e&&(i.push([t,`planned`,n.start,k(n.days),n.qty,re(t)]),he([{part:T(t),job:T(e)}].concat(me.filter(n=>n.job===T(e)&&n.part!==T(t)))))}),(r.issued||[]).forEach(n=>{T(n.job)===e&&i.push([t,`issued from rack`,n.start,``,n.reqQty,re(t)])}),(r.unusualJobs||[]).forEach(n=>{T(n.job)===e&&i.push([t,`unusual (held)`,n.start,k(n.days),n.qty,re(t)])})}),t.lines.push(i.length?`Job `+e+` on the rack: `+D(i.length,`part`)+`.`:`No rack part is planned to job `+e+` (last check `+ce()+`).`),i.forEach(e=>t.lines.push(`• `+e[0]+` · `+e[1]+` · start `+e[2]+(e[3]?` (`+e[3]+`)`:``)+` · ×`+e[4])),t.proof.push(Oe(`Rack parts for `+e,[`Part`,`State`,`Start`,`When`,`Qty`,`On rack`],i)),t.acts.push({label:`🔎 Look the job up in AOI`,kind:`safe`,aoi:e}),t}async function Be(e){let t=F(`history`,e),n=await b(`history`,[e],`Reading the rack log…`);if(!n||n.ok===!1)return t.lines.push(n&&n.error||`Could not read the log.`),t;let r=(n.entries||[]).filter(e=>e.kind===`issue`||/ISSUE/.test(e.action||``));return t.lines.push(e+`: `+(n.summary?n.summary.current:re(e))+` pcs on the rack now. `+(r.length?D(r.length,`issue`)+` in the log:`:`No issues in the log.`)),r.slice(0,8).forEach(e=>t.lines.push(`• `+e.time+` · ×`+Math.abs(e.change||0)+` → `+(e.job||`?`)+` · taken by `+(e.taker||`?`)+(e.bin?` · `+E(e.bin):``))),t.proof.push(Oe(`Rack_Log rows (newest first)`,[`Time`,`Action`,`Bin`,`Before → after`,`Job`,`Taken by`,`Reason`],(n.entries||[]).slice(0,15).map(e=>[e.time,fe(e.action),E(e.bin||``),(e.before===null?`?`:e.before)+` → `+(e.after===null?`?`:e.after),e.job||``,e.taker||``,e.reason||``]))),n.summary&&t.self.push({ok:n.summary.current===re(e),text:`log ends at the rack's live qty (`+n.summary.current+`)`}),t.did.push(`read Rack_Log (read-only)`),t}var Ve=[`already issued`,`already issue`,`issued already`,`issue already`,`already took`,`already taken`,`taken already`,`already done`,`done already`,`already given`,`already gave`,`already sent`,`please ignore`,`ignore this`,`ignore it`,`ignore`,`sudah issue`,`dah issue`,`sudah ambil`,`dah ambil`,`no longer needed`,`not needed anymore`];async function He(e,t){let n=F(`already`,(e||``)+`|`+(t||``)),r=[];if(e&&t)r=[{part:T(e),job:T(t)}];else if(e){let t=N(M(e));t?r=[{part:T(e),job:T(t.job)}]:n.lines.push(T(e)+` has no job waiting for it now.`)}else t?(L()[T(t)]||[]).forEach(e=>r.push({part:T(e),job:T(t)})):r=me.slice();if(!r.length)return n.lines.length||n.lines.push(`Which part and job? Say it like: 4SJIGM-N650-P00-00 038171STD already issued.`),n;let i=[],a=[],o=[],s=e=>T(e).split(` `).join(``);for(let e of r){let t=await b(`history`,[e.part],`Reading the rack log for `+e.part+`…`),r=(t&&t.entries||[]).filter(t=>(t.kind===`issue`||/ISSUE/.test(t.action||``)||/^Issued/.test(t.reason||``))&&s(t.job)===s(e.job));if(r.length){let t=r[0],o=/AOI closed/i.test(t.verified||``);n.lines.push(`✓ `+e.part+` → `+e.job+`: Rack_Log has it, ×`+Math.abs(t.change||0)+` on `+t.time+(t.taker?` (taken by `+t.taker+`)`:``)+`.`+(o?` AOI has closed `+e.job+` since (`+String(t.verified).replace(/^✓\s*AOI closed\s*·?\s*/i,``)+`), so the line you saw was from an older check.`:``)),i.push([e.part,e.job,t.time,`×`+Math.abs(t.change||0),t.taker||``,t.verified||``]),a.push(e)}else o.push(e),i.push([e.part,e.job,``,``,``,`not in Rack_Log`])}o.length&&a.length&&r.length>1?n.lines.push(`No issue in Rack_Log for `+o.map(e=>e.part+` → `+e.job).join(`, `)+`. If you meant one of those, name it (e.g. `+o[0].part+` `+o[0].job+` already issued).`):o.forEach(e=>{n.lines.push(`✗ `+e.part+` → `+e.job+`: I can't find an issue to `+e.job+` in Rack_Log. If it went another way (Epicor, PO-NPI, another store), mark the job as covered in the Ops app and I'll stop asking.`),n.acts.push({label:`🏷 Mark `+e.job+` (opens `+e.part+` in the Ops app)`,kind:`prep`,run:Ne(`openPart`,[e.part])})}),n.proof.push(Oe(`Rack_Log issues to these jobs (newest)`,[`Part`,`Job`,`Time`,`Qty`,`Taken by`,`Epicor check`],i)),n.did.push(`read Rack_Log (read-only)`);let c=a.map(e=>e.part).filter((e,t,n)=>n.indexOf(e)===t);if(c.length){try{await b(`check`,[c],`Re-checking `+c.join(`, `)+` against AOI…`),await je(),n.did.push(`re-checked `+c.join(`, `)+` against AOI (Rack_Issue_Check)`)}catch{n.lines.push(`I couldn't re-check just now: press ⏱ Check this part in the Ops app.`)}a.forEach(e=>{let t=M(e.part),r=t&&(t.jobs||[]).filter(t=>s(t.job)===s(e.job)&&!t.aoiClosed)[0];r?n.lines.push(`AOI still lists `+e.job+` for `+e.part+`: it needs ×`+r.qty+` more (`+k(r.days)+`)`+(r.issuedQty?`; your ×`+r.issuedQty+` already counts`:``)+`.`):n.lines.push(`Done: `+e.part+` no longer shows `+e.job+` as needed.`),n.self.push({ok:!r||!!r.issuedQty,text:e.job+`: the issue in Rack_Log is counted (or AOI closed the job)`})})}return n}async function Ue(e){let t=F(`aoi`,e),n=await b(`trace`,[e,!1],`Reading AOI…`);if(!n||n.ok===!1)return t.lines.push(n&&n.error||`Not found in AOI.`),t;let r=n.rows||[];return t.lines.push(e+` in AOI: `+D(r.length,`line`)+`.`),r.slice(0,10).forEach(e=>t.lines.push(`• `+e[1]+` · `+e[8]+` ×`+e[5]+` · start `+e[12]+(e[13]?` (`+e[13]+` d)`:``)+` · `+e[16])),t.proof.push(Oe(`AOI rows (read-only)`,[`Job`,`Part`,`Qty`,`From`,`Bin`,`Start`,`Status`],r.map(e=>[e[1],e[8],e[5],e[9],e[10],e[12],e[16]]))),t.did.push(`read AOI (read-only)`),t}async function We(e){let t=F(`ahead`),i=await b(`lookahead`,[],`Asking the KL Tower guide…`);if(!i||i.ok===!1||i.none)return t.lines.push(`The look-ahead hasn't been built yet. It builds 7:40 every working morning.`),t.acts.push({label:`🔭 Build it now`,kind:`safe`,run:()=>{b(`lookaheadRun`,[],`Building the look-ahead…`).then(e=>{e&&(r.ahead=e,n(`data`),n(`toast`,`Look-ahead rebuilt.`))},()=>{})}}),t;r.ahead=i;let a=i.counts||{},o=(i.lines||[]).filter(t=>e?t.plan===`SHORT`:t.plan===`SHORT`||t.plan===`PREP`);return t.lines.push(`Next `+(i.days||14)+` days (built `+i.at+`): `+(a.SHORT||0)+` short, `+(a.PREP||0)+` to prepare from PO-NPI, `+(a.RACK||0)+` covered by the rack.`),o.slice(0,12).forEach(e=>t.lines.push(`• `+e.plan+` · `+e.part+` ×`+e.qty+` → `+e.job+` · `+k(e.days)+(e.note?` · `+e.note:``))),t.proof.push(Oe(`Look-ahead lines`,[`Plan`,`Part`,`Qty`,`Job`,`Start`,`When`,`Rack`,`PO-NPI`],(i.lines||[]).map(e=>[e.plan,e.part,e.qty,e.job,e.start,k(e.days),e.rackQty,e.poNpi]))),t.self.push({ok:(i.lines||[]).filter(e=>e.plan===`SHORT`).length===(a.SHORT||0),text:`SHORT lines match the count (`+(a.SHORT||0)+`)`}),t.acts.push({label:`🔭 Open the look-ahead (Ops app)`,kind:`safe`,run:Ne(`go`,[`ahead`])}),t.did.push(`read Rack_Lookahead (read-only)`),t}function Ge(){let e=F(`fastlane`),t=r.fl;return!t||t.empty?(e.lines.push(`No Fastlane data yet.`),e):(e.lines.push(`Fastlane: `+t.inBay+` in bay, `+t.yet+` yet in bay`+(t.lastSync?` (synced `+t.lastSync+`)`:``)+`.`),t.headers&&t.rows&&e.proof.push(Oe(`Fastlane_InBay_Trace (first rows)`,t.headers.slice(0,7),(t.rows||[]).slice(0,15).map(e=>e.slice(0,7)))),e.acts.push({label:`⟳ Refresh Fastlane`,kind:`safe`,run:()=>{b(`fastlaneRefresh`,[],`Syncing Fastlane…`).then(e=>{e&&(r.fl=e,n(`data`),n(`toast`,`Fastlane refreshed.`))},()=>{})}}),e.acts.push({label:`📊 Open the dashboard (Ops app)`,kind:`safe`,run:Ne(`dash`,[`fl`])}),e)}function Ke(){let e=F(`vcommit`),t=r.vc;return!t||t.empty?(e.lines.push(`No V-Commit data yet.`),e):(e.lines.push(`V-Commit: `+se(`PENDING DMR`)+` DMR and `+se(`PENDING IQA`)+` IQA pending`+(t.lastSync?` (synced `+t.lastSync+`)`:``)+`.`),e.proof.push(Oe(`V-Commit tiles`,[`Tile`,`Value`],(t.tiles||[]).map(e=>[e[0],e[1]]))),e.acts.push({label:`⟳ Refresh V-Commit`,kind:`safe`,run:()=>{b(`vcommitRefresh`,[],`Refreshing V-Commit…`).then(e=>{e&&(r.vc=e,n(`data`),n(`toast`,`V-Commit refreshed.`))},()=>{})}}),e.acts.push({label:`📊 Open the dashboard (Ops app)`,kind:`safe`,run:Ne(`dash`,[`vc`])}),e)}function qe(){let e=F(`summary`),t=A(),n=t.reduce((e,t)=>e+t.rackQty,0),i=ae(0).filter(e=>e.job.days<0);e.lines.push(`The rack: `+D(t.length,`line`)+`, `+n+` pcs, `+D(ie().length,`part`)+` in `+D(Me().length,`bin`)+`.`),e.lines.push(i.length+` late · `+ae(3).length+` due within 3 days · `+ae(7).length+` within 7 · `+oe()+` pcs dead stock. Last check `+ce()+`.`);let a=r.meta&&r.meta.track;return a&&e.lines.push(`Tracking: `+(a.unexplained===void 0?`–`:a.unexplained)+` went down with no reason · `+(a.aoiOpen===void 0?`–`:a.aoiOpen)+` issued but AOI still open.`),e.proof.push(Oe(`Bins`,[`Bin`,`Lines`,`Pcs`],Me().map(e=>{let t=ne(e);return[E(e),t.length,t.reduce((e,t)=>e+t.rackQty,0)]}))),e.self.push({ok:Me().reduce((e,t)=>e+ne(t).reduce((e,t)=>e+t.rackQty,0),0)===n,text:`bins add up to the total (`+n+` pcs)`}),e}function Je(){let e=F(`tasks`),t=(r.tasks&&r.tasks.tasks||[]).filter(e=>e.today&&!e.done);return e.lines.push(t.length?D(t.length,`task`)+` open today:`:`No open tasks today.`),t.forEach(t=>e.lines.push(`• `+(t.text||t.title||``))),e.acts.push({label:`✓ Open tasks (Ops app)`,kind:`safe`,run:Ne(`go`,[`tasks`])}),e}function Ye(e){let t=F(`meaning`,T(e)),n=we(e),r=!1;return Se(`term`).forEach(e=>{we(e.key)===n&&(t.lines.push(`You taught me: `+e.key+` = `+e.value+(e.note?` (`+e.note+`)`:``)+`.`),r=!0)}),Se(`alias`).forEach(e=>{we(e.key)===n&&(t.lines.push(`You taught me: `+e.key+` is another name for `+e.value+`.`),r=!0)}),_e.forEach(e=>{we(e[0])===n&&(t.lines.push(e[0]+` (how this app uses it): `+e[1]),r=!0)}),r||(t.lines.push(`I don't know '`+e+`' yet.`),t.lines.push(`Teach me: remember `+e+` means …`)),t}function Xe(){let e=F(`help`);return e.lines.push(`I only say what I can check. Ask me:`),[`what's late? · due in 3 days · due this week`,`2110-0023 (any part) · who took 2110-0023`,`already issued (after I tell you a part is due: I look it up in Rack_Log and re-check)`,`job 038600STD · what's in bin W1`,`dead stock · not in AOI · how is the rack`,`look-ahead · what's short · fastlane · v-commit · my tasks`,`what is PO-NPI · remember X means Y · forget X`,`city: gather · dance · sleep · come · rebuild · rain · sun · fireworks · concert · stop`].forEach(t=>e.lines.push(`• `+t)),e}function Ze(){let e=F(`lore`);return e.lines.push(`The lore has `+D(Se(`term`).length,`word`)+`, `+D(Se(`alias`).length,`other name`)+` and `+D(Se(`check`).length,`check`)+` (ISSUE SHEET tab Ops_Lore).`),e.proof.push(Oe(`Ops_Lore`,[`Type`,`Key`,`Value`,`Added`],ge.lore.map(e=>[e.type,e.key,e.value,e.at]))),e.acts.push({label:`📜 Open the lore`,kind:`safe`,run:()=>n(`ui:lore`)}),e}function Qe(e){let t=F(`ritual`);return e?(e.news.forEach(e=>{if(e.kind===`due`){let r=e.keys.map(e=>{let t=e.split(`|`)[0],n=N(M(t));return[t,n?n.job:e.split(`|`)[1],n?n.start:``,n?k(n.days):``,n?n.qty:``,re(t)]});t.lines.push(`🔥 `+D(r.length,`part`)+` became due within 3 days (or late):`),r.forEach(e=>t.lines.push(`• `+e[0]+` → `+e[1]+` · `+e[3]+` · ×`+e[4])),t.proof.push(Oe(`New in Issue soon (3 days)`,[`Part`,`Job`,`Start`,`When`,`Needs`,`On rack`],r)),he(r.map(e=>({part:T(e[0]),job:T(e[1])})));let i=r.map(e=>e[0]);t.acts.push({label:`✓ Issue these (opens the form)`,kind:`prep`,run:()=>n(`ui:issue`,i)})}if(e.kind===`fl`){let n=e.from.split(`/`),r=e.to.split(`/`);t.lines.push(`🚉 Fastlane changed: in bay `+n[0]+` → `+r[0]+`, yet in bay `+n[1]+` → `+r[1]+`.`),t.acts.push({label:`📊 Fastlane`,kind:`safe`,ask:`fastlane`})}if(e.kind===`vc`){let n=e.from.split(`/`),r=e.to.split(`/`);t.lines.push(`🏥 V-Commit changed: DMR pending `+n[0]+` → `+r[0]+`, IQA pending `+n[1]+` → `+r[1]+`.`),t.acts.push({label:`📊 V-Commit`,kind:`safe`,ask:`v-commit`})}}),t.self.push({ok:!0,text:`compared with what you saw last time on this device`}),t):(t.lines.push(`Nothing new since you last listened.`),t)}var $e=[`gather`,`dance`,`sleep`,`come`,`rebuild`,`rain`,`sun`,`fireworks`,`concert`,`stop`];function et(e){let t=De(String(e||``).trim()),n=P(t),i=T(t).split(/[^A-Z0-9_#-]+/).filter(Boolean),a=I(),o=L(),s={};(r.rack&&r.rack.bins||[]).forEach(e=>s[T(e.code)]=e.code),A().some(e=>e.bin===`UNASSIGNED`)&&(s.UNASSIGNED=`UNASSIGNED`);let c=null,l=null,u=null,d=null,f=null;for(let e of i)!c&&a[e]?c=e:!l&&o[e]?l=e:!u&&s[e]&&(Te(n,[`bin`,`in`,`warehouse`])||i.length<=2)?u=s[e]:!f&&ke(e)?f=e:!d&&Ae(e)&&(d=e);let p;if((p=t.match(/^(?:please )?(?:remember|teach(?: you)?|note)[: ]+(.+?) (?:means|is|=) (.+)$/i))||(p=t.match(/^(.+?) means (.+)$/i)))return{kind:`teach`,type:`term`,key:p[1].trim(),value:p[2].trim()};if((p=t.match(/^(?:remember |alias )?(.+?) ?= ?(.+)$/))&&p[1].length<=30&&p[2].length<=40)return{kind:`teach`,type:`alias`,key:p[1].trim(),value:p[2].trim()};if(p=t.match(/^forget (.+)$/i))return{kind:`forget`,key:p[1].trim()};if(Te(n,[`help`,`what can you do`,`what can i ask`]))return{kind:`help`};for(let e of $e)if(!c&&!l&&(n===e||n.indexOf(`everyone `+e)===0||n.indexOf(e+` everyone`)===0||n===`make it `+e||n===`go to `+e||n===`start `+e))return{kind:`cmd`,cmd:e};if(Te(n,[`ritual`,`summon`,`what's new`,`whats new`,`news`,`what changed`]))return{kind:`ritual`};if(Te(n,[`lore`,`what did i teach`,`what have i taught`]))return{kind:`lore`};if(Te(n,Ve))return{kind:`already`,part:c||d,job:l||f};if(c||d){let e=c||d;return Te(n,[`who`,`took`,`taken`,`history`,`log`,`where did`,`went`,`issued to`,`who has`])?{kind:`history`,part:e}:c?Te(n,[`aoi`,`trace`])?{kind:`aoi`,term:e}:{kind:`part`,part:e}:{kind:`aoi`,term:e,note:e+` is not on the rack.`}}if(l||f)return l?{kind:`job`,job:l}:{kind:`aoi`,term:f,note:`No rack part is planned to `+f+`.`};if(u)return{kind:`bin`,bin:u};let m=n.match(/(?:what is|whats|meaning of|what does|define|explain) (.+?)(?: mean| means| stand for)?$/),h=m?m[1].replace(/^(a|an|the) /,``):``;if(h&&(_e.some(e=>we(e[0])===we(h))||Se(`term`).concat(Se(`alias`)).some(e=>we(e.key)===we(h))))return{kind:`meaning`,term:h};if(Te(n,[`dead`,`dusty`,`no demand`,`idle stock`,`scrap`]))return{kind:`dead`};if(Te(n,[`not in aoi`,`not found`,`unknown parts`,`notfound`]))return{kind:`notin`};if(Te(n,[`short`,`shortage`,`look-ahead`,`lookahead`,`look ahead`,`prepare`,`prep`,`coming weeks`,`next 14`]))return{kind:`ahead`,shortOnly:Te(n,[`short`,`shortage`])};if(Te(n,[`fastlane`,`fast lane`,`in bay`,`yet in bay`,`sentral`,`station`]))return{kind:`fastlane`};if(Te(n,[`v-commit`,`vcommit`,`dmr`,`iqa`,`hospital`,`clinic`]))return{kind:`vcommit`};if(Te(n,[`task`,`tasks`,`todo`,`to do`]))return{kind:`tasks`};if(Te(n,[`late`,`overdue`,`behind`]))return{kind:`due`,n:0,late:!0};let g=n.match(/([0-9]+) ?(?:day|days|d)/);if(Te(n,[`due`,`soon`,`issue`,`need`,`needed`,`today`,`tomorrow`,`this week`,`week`,`mrf status`,`in mrf`]))return{kind:`due`,n:g?Math.min(60,+g[1]):Te(n,[`today`])?0:Te(n,[`tomorrow`])?1:Te(n,[`week`,`this week`])?7:3};if(Te(n,[`how many`,`total`,`count`,`rack`,`stock`,`summary`,`how is`,`status`,`overview`]))return{kind:`summary`};if(h)return{kind:`meaning`,term:h};for(let e of _e)if(we(t)===we(e[0]))return{kind:`meaning`,term:e[0]};return Se(`term`).some(e=>we(e.key)===we(t))?{kind:`meaning`,term:t}:{kind:`unknown`}}async function tt(e){switch(e.kind){case`part`:return Pe(e.part);case`history`:return Be(e.part);case`already`:return He(e.part,e.job);case`aoi`:{let t=await Ue(e.term);return e.note&&t.lines.unshift(e.note),t}case`job`:return ze(e.job);case`bin`:return Re(e.bin);case`due`:return Fe(e.n,e.late);case`dead`:return Ie();case`notin`:return Le();case`ahead`:return We(!!e.shortOnly);case`fastlane`:return Ge();case`vcommit`:return Ke();case`tasks`:return Je();case`summary`:return qe();case`meaning`:return Ye(e.term);case`help`:return Xe();case`lore`:return Ze();case`ritual`:return Qe(pe.ritual());case`cmd`:{let t=F(`cmd`,e.cmd);return t.lines.push(pe.command(e.cmd)||`…`),t.self.push({ok:!0,text:`only the city changed (nothing in your data)`}),t}case`teach`:{let t=F(`teach`,e.key);if(e.key.length<2||e.value.length<1)return t.lines.push(`Say it like: remember PO-NPI means the NPI bin in OPS.`),t;let n=await ye(e.type,e.key,e.value,``);return n&&n.ok!==!1?(t.lines.push(e.type===`alias`?`Noted: when you say '`+e.key+`' I'll read '`+e.value+`'.`:`Noted: `+e.key+` = `+e.value+`.`),t.did.push(`wrote it in Ops_Lore`)):t.lines.push(n&&n.error||`Could not write it.`),t}case`forget`:{let t=F(`forget`,e.key),n=ge.lore.filter(t=>we(t.key)===we(e.key)&&t.type!==`check`);if(!n.length)return t.lines.push(`I have nothing called '`+e.key+`' in the lore.`),t;for(let e of n)await be(e.row,e.key);return t.lines.push(`Forgotten: `+e.key+`.`),t.did.push(`crossed it out of Ops_Lore`),t}default:{let e=F(`unknown`);return e.lines.push(`I can't check that, so I won't guess.`),e.lines.push(`Try: what's late · 2110-0023 · who took 2110-0023 · job 038600STD · bin W1 · dead stock · look-ahead · fastlane · v-commit · help.`),e.lines.push(`If it's a word I should know: remember <word> means <meaning>.`),e}}}function nt(e){let t=e.lines.join(` `);return e.proof.forEach(e=>e.rows.forEach(e=>t+=` `+e.join(` `))),T(t)}function rt(e,t){return Se(`check`).filter(n=>{let r=Ce(n.key);return r===`q:`+t||e.key&&r===e.intent+`:`+Ce(e.key)||r===`intent:`+e.intent})}function it(e,t){let n=nt(e);return e.taught=rt(e,t).map(e=>{let t=String(e.value||``),r=Ce(t);if(r.indexOf(`must not say:`)===0){let r=t.slice(13).trim();return{ok:n.indexOf(T(r))===-1,text:`must not say '`+r+`'`,row:e.row,key:e.key}}let i=r.indexOf(`must say:`)===0?t.slice(9).trim():t.trim();return{ok:n.indexOf(T(i))!==-1,text:`must say '`+i+`'`,row:e.row,key:e.key}}),e}async function at(e,t){let n=et(e),r=P(De(e)),i=``;if(n.kind===`part`&&(ee(n.part)||!M(n.part)))try{await b(`check`,[[n.part]],`Re-checking `+n.part+`…`),await je(),i=`re-checked `+n.part+` against AOI first (it had changed)`}catch{i=``}let a=await tt(n);if(a.q=e,a.by=t||null,a.route=n,i&&a.did.unshift(i),n.kind===`part`&&a.self.some(e=>!e.ok)&&!i&&!n.retried){n.retried=!0;try{await b(`check`,[[n.part]],`Numbers don't add up: re-checking `+n.part+`…`),await je();let r=Pe(n.part);r.q=e,r.by=t||null,r.route=n,r.did.unshift(`re-checked `+n.part+` because a self-check failed`),a=r}catch{}}return it(a,r),ge.history.push(a),ge.history.length>60&&ge.history.shift(),a}var ot={due:`due in 3 days`,late:`what's late`,dead:`dead stock`,notin:`not in aoi`,ahead:`look-ahead`,fastlane:`fastlane`,vcommit:`v-commit`,summary:`how is the rack`,tasks:`my tasks`,help:`help`,lore:`lore`,ritual:`what's new`};function st(e){let t=String(e||``),n=t.indexOf(`:`),r=Ce(t.slice(0,n)),i=t.slice(n+1);return n<0?t:r===`q`?i:r===`intent`?ot[Ce(i)]||i:{part:i,history:`who took `+i,bin:`bin `+i,job:`job `+i,due:`due in `+i+` days`,late:`what's late`,meaning:`what is `+i,aoi:`trace `+i}[r]||i}async function ct(){let e=[];for(let t of Se(`check`)){let n=st(t.key),r=(await at(n,null)).taught.filter(e=>e.row===t.row)[0];e.push({check:t,q:n,ok:r?r.ok:!1,text:r?r.text:`this check did not apply to the answer`})}return e}var lt=e=>Ue(T(e)),ut=`opsCitySeen`;function dt(){return ae(3).map(e=>e.part+`|`+e.job.job)}function ft(){return r.fl&&!r.fl.empty&&r.fl.inBay!==null&&r.fl.inBay!==void 0?r.fl.inBay+`/`+r.fl.yet:``}function pt(){return r.vc&&!r.vc.empty?se(`PENDING DMR`)+`/`+se(`PENDING IQA`):``}var mt=null;function ht(){return mt&&!mt.done?mt:null}function gt(){if(!r.rack||!r.rack.issueCheck)return ht();let e={due:dt(),fl:ft(),vc:pt()},t=a(ut,null);if(!t)try{let e=JSON.parse(s(`opsVillage1`)||`null`);e&&e.seen&&(t=e.seen)}catch{}if(!t)return o(ut,e),null;t.due=t.due||[];let n=[],i=e.due.filter(e=>t.due.indexOf(e)===-1);if(i.length&&n.push({kind:`due`,keys:i}),e.fl&&t.fl&&e.fl!==t.fl?n.push({kind:`fl`,from:t.fl,to:e.fl}):e.fl&&!t.fl&&(t.fl=e.fl,o(ut,t)),e.vc&&t.vc&&e.vc!==t.vc?n.push({kind:`vc`,from:t.vc,to:e.vc}):e.vc&&!t.vc&&(t.vc=e.vc,o(ut,t)),t.due.filter(t=>e.due.indexOf(t)===-1).length&&!i.length&&(t.due=e.due,o(ut,t)),!n.length)return mt=null,null;let c=JSON.stringify(n);return mt&&mt.key===c?mt.done?null:mt:(mt={key:c,news:n,cur:e},mt)}function _t(){mt&&(o(ut,mt.cur),mt.done=!0)}function vt(e){return e.news.map(e=>e.kind===`due`?e.keys.length+(e.keys.length===1?` part`:` parts`)+` became due`:e.kind===`fl`?`Fastlane changed`:`V-Commit changed`).join(` · `)}var yt=`opsCityWatch`;function bt(){return a(yt,[])}function xt(e){o(yt,e)}function St(e,t){if(e===`bin`){let e=ne(t),n=e.reduce((e,t)=>e+t.rackQty,0),r=0,i=0;return e.forEach(e=>{let t=N(M(e.partNum));t&&t.days!==null&&(t.days<0?r++:t.days<=3&&i++)}),{sig:n+`/`+r+`/`+i,text:`bin `+t+`: `+n+` pcs · `+r+` late · `+i+` due in 3 days`,level:r?2:+!!i}}if(e===`part`){let e=N(M(t)),n=re(t);return{sig:n+`/`+(e?e.job+`:`+e.days:`-`),text:t+`: `+n+` pcs`+(e?` · next `+e.job+` `+k(e.days):` · no job`),level:e&&e.days!==null?e.days<0?2:+(e.days<=3):0}}let n=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts||{},i=[],a=0;return Object.keys(n).forEach(e=>(n[e].jobs||[]).forEach(n=>{T(n.job)===t&&(i.push(e+`:`+n.qty+`:`+n.days),n.days!==null&&n.days<0?a=2:n.days!==null&&n.days<=3&&(a=Math.max(a,1)))})),{sig:i.sort().join(`,`),text:`job `+t+`: `+(i.length?i.length+` rack part(s) planned`:`nothing planned from the rack now`),level:a}}function Ct(e,t,n,r){let i=St(n,r),a=bt().filter(t=>t.pid!==e);return a.push({pid:e,name:t,kind:n,key:r,sig:i.sig,text:i.text,at:Date.now()}),xt(a),i}function wt(e){xt(bt().filter(t=>t.pid!==e))}function Tt(){let e=[],t=bt(),n=!1;return t.forEach(t=>{let r=St(t.kind,t.key);r.sig!==t.sig&&(e.push({w:t,now:r}),t.sig=r.sig,t.text=r.text,n=!0)}),n&&xt(t),e}var Et={rest:60,max:182,desk:12,deskLevel:.15,exK:.45,fastUp:10,fastDown:50,slowUp1:16,slowUp2:16,slowDown1:30,slowDown2:250,hrUp:2.5,hrDown:5},R={hr:62,avg:0,speed:0,fast:0,slow1:0,slow:0,acc:0,lx:-1,ly:-1,appHr:0,appAt:0,appVis:!1};function Dt(){let e=(e,t,n=1)=>{R.lx>=0&&(R.acc+=Math.hypot(e-R.lx,t-R.ly)/Math.max(400,Math.hypot(innerWidth,innerHeight))*n),R.lx=e,R.ly=t};window.addEventListener(`pointermove`,t=>e(t.clientX,t.clientY,t.pointerType===`touch`?.5:1),{passive:!0}),window.addEventListener(`wheel`,()=>R.acc+=.02,{passive:!0});let t=performance.now();setInterval(()=>{let e=performance.now(),n=Math.min(1,(e-t)/1e3);t=e;let a=R.acc/Math.max(n,.05);R.acc=0,R.avg+=(a-R.avg)*(1-Math.exp(-n/3)),R.speed+=(Math.min(2.5,R.avg)-R.speed)*(1-Math.exp(-n/(R.avg>R.speed?3:1)));let o=1-Math.exp(-Math.max(0,R.speed-.15)/Et.exK),s=R.avg/(R.avg+Et.deskLevel);R.fast+=(o-R.fast)*(1-Math.exp(-n/(o>R.fast?Et.fastUp:Et.fastDown))),R.slow1+=(R.fast-R.slow1)*(1-Math.exp(-n/(R.fast>R.slow1?Et.slowUp1:Et.slowDown1))),R.slow+=(R.slow1-R.slow)*(1-Math.exp(-n/(R.slow1>R.slow?Et.slowUp2:Et.slowDown2)));let c=.15*R.fast+.85*R.slow,l=Et.rest+Et.desk*s+(Et.max-Et.rest-Et.desk)*c**1.1;R.hr+=(l-R.hr)*(1-Math.exp(-n/(l>R.hr?Et.hrUp:Et.hrDown)));let u=Date.now()-R.appAt<3500&&R.appVis,d=u?R.appHr:R.hr,f=u?`app`:`own`;(Math.abs(d-r.heart)>.4||f!==r.heartSrc)&&i({heart:d,heartSrc:f})},250)}function Ot(e,t){isFinite(e)&&e>30&&(R.appHr=e,R.appAt=Date.now(),R.appVis=t)}function kt(e){R.hr=e,R.slow=R.slow1=R.fast=Math.max(0,Math.min(1,(e-72)/110))}var At={rackIssueJobChoices_(e){let t=[],n={},r=e&&e.jobs||[];for(let e of r){let r=e||{},i=String(r.job||``).replace(/ /g,``).toUpperCase();i&&(n[i]===void 0?(n[i]=t.length,t.push({job:i,start:r.start||`-`,days:r.days===void 0?null:r.days,qty:+r.qty||0,snoozed:!!r.snoozed,req:String(r.req||``),held:r.mc===`bay`||r.mc===`need`})):t[n[i]].qty+=+r.qty||0)}return t},rackPersonName_(e){let t=String(e||``).trim();return t?(t.indexOf(`@`)!==-1&&(t=t.split(`@`)[0]),t.split(`.`).join(` `).split(`-`).join(` `).split(`_`).join(` `).split(` `).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()).join(` `)):``},rackIssueSplit_(e,t){let n=[],r=[],i=Math.max(0,parseInt(String(t),10)||0);(e||[]).forEach(e=>{!e.snoozed&&!e.held&&n.push(e)}),(e||[]).forEach(e=>{(e.snoozed||e.held)&&n.push(e)});for(let e=0;e<n.length&&i>0;e++){let t=Math.min(i,Math.max(0,+n[e].qty||0));t>0&&(r.push({job:n[e].job,qty:t}),i-=t)}return r},rackIssuePlanQty_(e){let t=0;return(e||[]).forEach(e=>{!e.snoozed&&!e.held&&(t+=Math.max(0,+e.qty||0))}),t}},jt=`built-in copy`;async function Mt(){if(!r.demo)try{let e=await b(`issueHelpers`);e&&e.js&&(At=Function(e.js+`; return { rackIssueJobChoices_: rackIssueJobChoices_, rackPersonName_: rackPersonName_, rackIssueSplit_: rackIssueSplit_, rackIssuePlanQty_: rackIssuePlanQty_ };`)(),jt=`the script's own rules`)}catch{}}var Nt=e=>e.rows.reduce((e,t)=>e+Math.max(0,parseInt(String(t.qty),10)||0),0);function Pt(e){if(!e.binsAuto)return;let t=Nt(e);e.bins.forEach(e=>{e.qty=Math.max(0,Math.min(e.have,t)),t-=e.qty})}function Ft(e){let t=[];return e.choices.forEach(e=>{if(e.req){let n=At.rackPersonName_(e.req);n&&t.indexOf(n)===-1&&t.push(n)}}),(r.rack&&r.rack.recentTakers||[]).forEach(e=>{t.indexOf(e)===-1&&t.push(e)}),t}function It(e){let t=[],n=[];return e.forEach(e=>{let r=M(e),i=At.rackIssueJobChoices_(r),a=te(e).slice().sort((e,t)=>(t.daysOnRack||0)-(e.daysOnRack||0)),o=a.reduce((e,t)=>e+t.rackQty,0);if(!o)return;let s=(r&&r.jobs||[]).filter(e=>!e.snoozed&&e.days!==null&&e.days!==void 0&&e.days<=7).reduce((e,t)=>e+(+t.qty||0),0);if(!s){n.push(T(e)+`: no planned job in the next 7 days, not issued.`);return}let c=Math.min(o,s),l={partNum:T(e),choices:i,max:o,who:``,binsAuto:!0,bins:a.map(e=>({bin:e.bin,have:e.rackQty,days:e.daysOnRack,qty:0})),rows:At.rackIssueSplit_(i,c).map(e=>({sel:e.job,qty:e.qty,other:``,why:``}))};l.rows.length?(Pt(l),t.push(l)):n.push(T(e)+`: no planned job needs it, not issued.`)}),{lines:t,notes:n}}function Lt(e){let t=[];for(let n of e){let e=``,r=t=>{e||(e=t)},i=[],a=Nt(n),o=String(n.who||``).trim();n.rows.forEach(e=>{let t=parseInt(String(e.qty),10)||0;if(t<=0)return;let n=T(e.sel===`__other`?e.other:e.sel===`__none`?`NO JOB`:e.sel).split(` `).join(``);n||r(`type the job / system no.`),e.sel===`__none`&&String(e.why||``).trim().length<3&&r(`say why there is no job.`),i.push({job:n,qty:t,noJobReason:e.sel===`__none`?e.why:``})}),i.length||r(`type the qty, or press ✕ Not this one.`),a>n.max&&r(`only `+n.max+` on the rack, the jobs add up to `+a+`.`);let s=n.bins.reduce((e,t)=>e+(t.qty||0),0);if(n.bins.forEach(e=>{e.qty>e.have&&r(`only `+e.have+` in `+e.bin+`.`)}),s!==a&&r(`the bins add up to `+s+` pcs, the jobs to `+a+`.`),o.length<2&&r(`who took it? Tap a name or type one.`),e)return{error:n.partNum+`: `+e,part:n.partNum};let c=i.map(e=>({...e})),l=0;n.bins.forEach(e=>{let r=e.qty,i=[];for(;r>0&&l<c.length;){let e=Math.min(r,c[l].qty);i.push({job:c[l].job,qty:e,noJobReason:c[l].noJobReason}),c[l].qty-=e,r-=e,c[l].qty||l++}if(!i.length)return;let a={partNum:n.partNum,bin:e.bin,qty:e.qty,job:i[0].job,takenBy:o,noJobReason:i[0].noJobReason};i.length>1&&(a.split=i),t.push(a)})}return{out:t}}function Rt(e){return At.rackIssuePlanQty_(At.rackIssueJobChoices_(M(e)))}var zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt=1e3,Yt=1001,Xt=1002,Zt=1003,Qt=1004,$t=1005,en=1006,tn=1007,nn=1008,rn=1009,an=1010,on=1011,sn=1012,cn=1013,ln=1014,un=1015,dn=1016,fn=1017,pn=1018,mn=1020,hn=35902,gn=35899,_n=1021,vn=1022,yn=1023,bn=1026,xn=1027,Sn=1028,Cn=1029,wn=1030,Tn=1031,En=1033,Dn=33776,On=33777,kn=33778,An=33779,jn=35840,Mn=35841,Nn=35842,Pn=35843,Fn=36196,In=37492,Ln=37496,Rn=37488,zn=37489,Bn=37490,Vn=37491,Hn=37808,Un=37809,Wn=37810,Gn=37811,Kn=37812,qn=37813,Jn=37814,Yn=37815,Xn=37816,Zn=37817,Qn=37818,$n=37819,er=37820,tr=37821,nr=36492,rr=36494,ir=36495,ar=36283,or=36284,sr=36285,cr=36286,lr=2300,ur=2301,dr=2302,fr=2303,pr=2400,mr=2401,hr=2402,gr=3200,_r=`srgb`,vr=`srgb-linear`,yr=`linear`,br=`srgb`,xr=7680,Sr=35044,Cr=35048,wr=2e3;function Tr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Er(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Dr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Or(){let e=Dr(`canvas`);return e.style.display=`block`,e}var kr={};function Ar(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function jr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=jr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=jr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Mr(...e){let t=e.join(` `);t in kr||(kr[t]=!0,z(...e))}function Nr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Pr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ir=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Lr=Math.PI/180,Rr=180/Math.PI;function zr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ir[e&255]+Ir[e>>8&255]+Ir[e>>16&255]+Ir[e>>24&255]+`-`+Ir[t&255]+Ir[t>>8&255]+`-`+Ir[t>>16&15|64]+Ir[t>>24&255]+`-`+Ir[n&63|128]+Ir[n>>8&255]+`-`+Ir[n>>16&255]+Ir[n>>24&255]+Ir[r&255]+Ir[r>>8&255]+Ir[r>>16&255]+Ir[r>>24&255]).toLowerCase()}function Br(e,t,n){return Math.max(t,Math.min(n,e))}function Vr(e,t){return(e%t+t)%t}function Hr(e,t,n){return(1-n)*e+n*t}function Ur(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Wr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gr(e,t){if(t.constructor===Float32Array)return e;let n=Wr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Kr(e,t){if(t.constructor===Float32Array)return e;let n=Wr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}Gt=Symbol.iterator;var qr=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Br(this.x,e.x,t.x),this.y=Br(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Br(this.x,e,t),this.y=Br(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Br(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Gt](){yield this.x,yield this.y}};zt=qr,zt.prototype.isVector2=!0;var Jr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Br(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};Kt=Symbol.iterator;var V=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Br(this.x,e.x,t.x),this.y=Br(this.y,e.y,t.y),this.z=Br(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Br(this.x,e,t),this.y=Br(this.y,e,t),this.z=Br(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yr.copy(this).projectOnVector(e),this.sub(Yr)}reflect(e){return this.sub(Yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Br(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Kt](){yield this.x,yield this.y,yield this.z}};Bt=V,Bt.prototype.isVector3=!0;var Yr=new V,Xr=new Jr,H=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Mr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Zr.makeScale(e,t)),this}rotate(e){return Mr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Zr.makeRotation(-e)),this}translate(e,t){return Mr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vt=H,Vt.prototype.isMatrix3=!0;var Zr=new H,Qr=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$r=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ei(){let e={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vr]:{primaries:t,whitePoint:r,transfer:yr,toXYZ:Qr,fromXYZ:$r,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_r},outputColorSpaceConfig:{drawingBufferColorSpace:_r}},[_r]:{primaries:t,whitePoint:r,transfer:br,toXYZ:Qr,fromXYZ:$r,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_r}}}),e}var ti=ei();function ni(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ri(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ii,ai=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ii===void 0&&(ii=Dr(`canvas`)),ii.width=e.width,ii.height=e.height;let t=ii.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Dr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ni(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ni(t[e]/255)*255):t[e]=ni(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oi=0,si=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ci(r[t].image)):e.push(ci(r[t]))}else e=ci(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ci(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ai.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var li=0,ui=new V,di=class e extends Fr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Yt,i=Yt,a=en,o=nn,s=yn,c=rn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=zr(),this.name=``,this.source=new si(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new qr(0,0),this.repeat=new qr(1,1),this.center=new qr(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ui).x}get height(){return this.source.getSize(ui).y}get depth(){return this.source.getSize(ui).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x-=Math.floor(e.x);break;case Yt:e.x=e.x<0?0:1;break;case Xt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y-=Math.floor(e.y);break;case Yt:e.y=e.y<0?0:1;break;case Xt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null,di.DEFAULT_MAPPING=300,di.DEFAULT_ANISOTROPY=1,qt=Symbol.iterator;var fi=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Br(this.x,e.x,t.x),this.y=Br(this.y,e.y,t.y),this.z=Br(this.z,e.z,t.z),this.w=Br(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Br(this.x,e,t),this.y=Br(this.y,e,t),this.z=Br(this.z,e,t),this.w=Br(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[qt](){yield this.x,yield this.y,yield this.z,yield this.w}};Ht=fi,Ht.prototype.isVector4=!0;var pi=class extends Fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fi(0,0,e,t),this.scissorTest=!1,this.viewport=new fi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new di({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new si(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mi=class extends pi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hi=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gi=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_i=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),i=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bi,e,xi)}lookAt(e,t,n){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Si.crossVectors(n,wi),Si.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Si.crossVectors(n,wi)),Si.normalize(),Ci.crossVectors(wi,Si),r[0]=Si.x,r[4]=Ci.x,r[8]=wi.x,r[1]=Si.y,r[5]=Ci.y,r[9]=wi.y,r[2]=Si.z,r[6]=Ci.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(r[0],r[1],r[2]).length(),o=vi.set(r[4],r[5],r[6]).length(),s=vi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yi.copy(this);let c=1/a,l=1/o,u=1/s;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ut=_i,Ut.prototype.isMatrix4=!0;var vi=new V,yi=new _i,bi=new V(0,0,0),xi=new V(1,1,1),Si=new V,Ci=new V,wi=new V,Ti=new _i,Ei=new Jr,Di=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Br(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Br(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Br(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Br(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Br(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Br(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ei.setFromEuler(this),this.setFromQuaternion(Ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER=`XYZ`;var Oi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ki=0,Ai=new V,ji=new Jr,Mi=new _i,Ni=new V,Pi=new V,Fi=new V,Ii=new Jr,Li=new V(1,0,0),Ri=new V(0,1,0),zi=new V(0,0,1),Bi={type:`added`},Vi={type:`removed`},Hi={type:`childadded`,child:null},Ui={type:`childremoved`,child:null},Wi=class e extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ki++}),this.uuid=zr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Di,r=new Jr,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _i},normalMatrix:{value:new H}}),this.matrix=new _i,this.matrixWorld=new _i,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Li,e)}rotateY(e){return this.rotateOnAxis(Ri,e)}rotateZ(e){return this.rotateOnAxis(zi,e)}translateOnAxis(e,t){return Ai.copy(e).applyQuaternion(this.quaternion),this.position.add(Ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Li,e)}translateY(e){return this.translateOnAxis(Ri,e)}translateZ(e){return this.translateOnAxis(zi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ni.copy(e):Ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Pi,Ni,this.up):Mi.lookAt(Ni,Pi,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),ji.setFromRotationMatrix(Mi),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bi),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vi),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bi),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,e,Fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,Ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Wi.DEFAULT_UP=new V(0,1,0),Wi.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=class extends Wi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ki={type:`move`},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ki)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ji={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Yi={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Zi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_r){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ti.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,ti.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ti.workingColorSpace){if(e=Vr(e,1),t=Br(t,0,1),n=Br(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Zi(i,r,e+1/3),this.g=Zi(i,r,e),this.b=Zi(i,r,e-1/3)}return ti.colorSpaceToWorking(this,r),this}setStyle(e,t=_r){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_r){let n=Ji[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_r){return ti.workingToColorSpace(Qi.copy(this),e),Math.round(Br(Qi.r*255,0,255))*65536+Math.round(Br(Qi.g*255,0,255))*256+Math.round(Br(Qi.b*255,0,255))}getHexString(e=_r){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ti.workingColorSpace){ti.workingToColorSpace(Qi.copy(this),t);let n=Qi.r,r=Qi.g,i=Qi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ti.workingColorSpace){return ti.workingToColorSpace(Qi.copy(this),t),e.r=Qi.r,e.g=Qi.g,e.b=Qi.b,e}getStyle(e=_r){ti.workingToColorSpace(Qi.copy(this),e);let t=Qi.r,n=Qi.g,r=Qi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Xi);let n=Hr(Yi.h,Xi.h,t),r=Hr(Yi.s,Xi.s,t),i=Hr(Yi.l,Xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new U;U.NAMES=Ji;var $i=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends Wi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new V,ca=new V,la=new V,ua=new V,da=new fi,fa=new fi,pa=new fi,ma=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return!ka(t,ya,ba,xa,Ea)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,ya,ba,xa,Ea))?!1:(Da.crossVectors(Sa,Ca),t=[Da.x,Da.y,Da.z],ka(t,ya,ba,xa,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new V,new V,new V,new V,new V,new V,new V,new V],_a=new V,va=new ha,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=new V,Ea=new V,Da=new V,Oa=new V;function ka(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Oa.fromArray(e,a);let o=i.x*Math.abs(Oa.x)+i.y*Math.abs(Oa.y)+i.z*Math.abs(Oa.z),s=t.dot(Oa),c=n.dot(Oa),l=r.dot(Oa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Aa=new V,ja=new qr,Ma=0,Na=class extends Fr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ma++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Sr,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e===void 0?void 0:Wr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXYZ(t,Aa.x,Aa.y,Aa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix4(e),this.setXYZ(t,Aa.x,Aa.y,Aa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyNormalMatrix(e),this.setXYZ(t,Aa.x,Aa.y,Aa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.transformDirection(e),this.setXYZ(t,Aa.x,Aa.y,Aa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kr(e,this.array):Math.round(e*t)}},Pa=class extends Na{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Fa=class extends Na{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ia=class extends Na{constructor(e,t,n){super(new Float32Array(e),t,n)}},La=new ha,Ra=new V,za=new V,Ba=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?La.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ra,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(za)),this.expandByPoint(Ra.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Va=0,Ha=new _i,Ua=new Wi,Wa=new V,Ga=new ha,Ka=new ha,qa=new V,Ja=class e extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=zr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tr(e)?Fa:Pa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ha.makeRotationFromQuaternion(e),this.applyMatrix4(Ha),this}rotateX(e){return Ha.makeRotationX(e),this.applyMatrix4(Ha),this}rotateY(e){return Ha.makeRotationY(e),this.applyMatrix4(Ha),this}rotateZ(e){return Ha.makeRotationZ(e),this.applyMatrix4(Ha),this}translate(e,t,n){return Ha.makeTranslation(e,t,n),this.applyMatrix4(Ha),this}scale(e,t,n){return Ha.makeScale(e,t,n),this.applyMatrix4(Ha),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ia(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ga.setFromBufferAttribute(n),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Ga.min),this.boundingBox.expandByPoint(qa),qa.addVectors(this.boundingBox.max,Ga.max),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Ga.min),this.boundingBox.expandByPoint(Ga.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ga.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ka.setFromBufferAttribute(n),this.morphTargetsRelative?(qa.addVectors(Ga.min,Ka.min),Ga.expandByPoint(qa),qa.addVectors(Ga.max,Ka.max),Ga.expandByPoint(qa)):(Ga.expandByPoint(Ka.min),Ga.expandByPoint(Ka.max))}Ga.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)qa.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(qa));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)qa.fromBufferAttribute(a,t),o&&(Wa.fromBufferAttribute(e,t),qa.add(Wa)),r=Math.max(r,n.distanceToSquared(qa))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Na(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new qr,p=new qr,m=new qr,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Na(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qa.fromBufferAttribute(e,t),qa.normalize(),e.setXYZ(t,qa.x,qa.y,qa.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Na(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ya=new V,Xa=new V,Za=new H,Qa=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ya.subVectors(n,t).cross(Xa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ya),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Za.getNormalMatrix(e),r=this.coplanarPoint(Ya).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$a=0,eo=class extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$a++}),this.uuid=zr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Qa().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new qr().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qr().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},to=new V,no=new V,ro=new V,io=new V,ao=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,to)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=to.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(to.copy(this.origin).addScaledVector(this.direction,t),to.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){no.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),io.copy(this.origin).sub(no);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=io.dot(this.direction),s=-io.dot(ro),c=io.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(no).addScaledVector(ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;to.subVectors(e.center,this.origin);let n=to.dot(this.direction),r=to.dot(to)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,to)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},so=new _i,co=new ao,lo=new Ba,uo=new V,fo=new V,po=new V,mo=new V,ho=new V,go=new V,_o=new V,vo=new V,yo=class extends Wi{constructor(e=new Ja,t=new oo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){go.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ho.fromBufferAttribute(s,e),a?go.addScaledVector(ho,r):go.addScaledVector(ho.sub(t),r))}t.add(go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),co.copy(e.ray).recast(e.near),lo.containsPoint(co.origin)===!1&&(co.intersectSphere(lo,uo)===null||co.origin.distanceToSquared(uo)>(e.far-e.near)**2)||(so.copy(i).invert(),co.copy(e.ray).applyMatrix4(so),(n.boundingBox===null||co.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=xo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=xo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=xo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=xo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vo.copy(s),vo.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vo);return l<n.near||l>n.far?null:{distance:l,point:vo.clone(),object:e}}function xo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fo),e.getVertexPosition(c,po),e.getVertexPosition(l,mo);let u=bo(e,t,n,r,fo,po,mo,_o);if(u){let e=new V;ma.getBarycoord(_o,fo,po,mo,e),i&&(u.uv=ma.getInterpolatedAttribute(i,s,c,l,e,new qr)),a&&(u.uv1=ma.getInterpolatedAttribute(a,s,c,l,e,new qr)),o&&(u.normal=ma.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};ma.getNormal(fo,po,mo,t.normal),u.face=t,u.barycoord=e}return u}var So=class extends di{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Zt,l=Zt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Co=class extends Na{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wo=new _i,To=new _i,Eo=[],Do=new ha,Oo=new _i,ko=new yo,Ao=new Ba,jo=class extends yo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Oo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wo),Do.copy(e.boundingBox).applyMatrix4(wo),this.boundingBox.union(Do)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wo),Ao.copy(e.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wo),To.multiplyMatrices(n,wo),ko.matrixWorld=To,ko.raycast(e,Eo);for(let e=0,n=Eo.length;e<n;e++){let n=Eo[e];n.instanceId=i,n.object=this,t.push(n)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(r*this.count),r,this.count,Sn,un));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mo=new Ba,No=new qr(.5,.5),Po=new V,Fo=class{constructor(e=new Qa,t=new Qa,n=new Qa,r=new Qa,i=new Qa,a=new Qa){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(e){return Mo.center.set(0,0,0),Mo.radius=.7071067811865476+No.distanceTo(e.center),Mo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Po.x=r.normal.x>0?e.max.x:e.min.x,Po.y=r.normal.y>0?e.max.y:e.min.y,Po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Io=new _i,Lo=class e{constructor(){this.coordinateSystem=wr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Io.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Fo),n[e].setFromProjectionMatrix(Io,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ro=class extends eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zo=new V,Bo=new V,Vo=new _i,Ho=new ao,Uo=new Ba,Wo=new V,Go=new V,Ko=class extends Wi{constructor(e=new Ja,t=new Ro){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)zo.fromBufferAttribute(t,e-1),Bo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=zo.distanceTo(Bo);e.setAttribute(`lineDistance`,new Ia(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Uo.radius+=i,e.ray.intersectsSphere(Uo)===!1)return;Vo.copy(r).invert(),Ho.copy(e.ray).applyMatrix4(Vo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=qo(this,e,Ho,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=qo(this,e,Ho,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=qo(this,e,Ho,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=qo(this,e,Ho,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qo(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(zo.fromBufferAttribute(s,i),Bo.fromBufferAttribute(s,a),n.distanceSqToSegment(zo,Bo,Wo,Go)>r)return;Wo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Wo);if(!(c<t.near||c>t.far))return{distance:c,point:Go.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Jo=new V,Yo=new V,Xo=class extends Ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Jo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Jo.distanceTo(Yo);e.setAttribute(`lineDistance`,new Ia(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Zo=class extends eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo=new _i,$o=new ao,es=new Ba,ts=new V,ns=class extends Wi{constructor(e=new Ja,t=new Zo){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(r),es.radius+=i,e.ray.intersectsSphere(es)===!1)return;Qo.copy(r).invert(),$o.copy(e.ray).applyMatrix4(Qo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ts.fromBufferAttribute(l,n),rs(ts,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ts.fromBufferAttribute(l,a),rs(ts,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rs(e,t,n,r,i,a,o){let s=$o.distanceSqToPoint(e);if(s<n){let n=new V;$o.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var is=class extends di{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends di{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends di{constructor(e,t,n=ln,r,i,a,o=Zt,s=Zt,c,l=bn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ss=class extends os{constructor(e,t=ln,n=301,r,i,a=Zt,o=Zt,s,c=bn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cs=class extends di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class e extends Ja{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ia(c,3)),this.setAttribute(`normal`,new Ia(l,3)),this.setAttribute(`uv`,new Ia(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},us=class e extends Ja{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ia(u,3)),this.setAttribute(`normal`,new Ia(d,3)),this.setAttribute(`uv`,new Ia(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new qr,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class e extends us{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class e extends Ja{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Ia(i,3)),this.setAttribute(`normal`,new Ia(i.slice(),3)),this.setAttribute(`uv`,new Ia(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new qr,s=new qr,c=new qr;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ps=new V,ms=new V,hs=new V,gs=new ma,_s=class extends Ja{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Lr*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=gs;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),gs.getNormal(hs),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=gs[c[e]],o=gs[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(hs.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:hs.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ps.fromBufferAttribute(a,t),ms.fromBufferAttribute(a,n),d.push(ps.x,ps.y,ps.z),d.push(ms.x,ms.y,ms.z)}this.setAttribute(`position`,new Ia(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vs=class e extends fs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ys=class e extends Ja{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ia(p,3)),this.setAttribute(`normal`,new Ia(m,3)),this.setAttribute(`uv`,new Ia(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bs=class e extends Ja{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new qr;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Ia(s,3)),this.setAttribute(`normal`,new Ia(c,3)),this.setAttribute(`uv`,new Ia(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xs=class e extends Ja{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ia(p,3)),this.setAttribute(`normal`,new Ia(m,3)),this.setAttribute(`uv`,new Ia(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ss(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ws(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ws(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cs(e){let t={};for(let n=0;n<e.length;n++){let r=Ss(e[n]);for(let e in r)t[e]=r[e]}return t}function ws(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ts(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Es(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ti.workingColorSpace}var Ds={clone:Ss,merge:Cs},Os=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ks=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,As=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Os,this.fragmentShader=ks,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Ts(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new qr().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _i().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},js=class extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ms=class extends eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new qr(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ps=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Is(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ls=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Rs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pr,endingEnd:pr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mr:i=e,o=2*t-n;break;case hr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mr:a=e,s=2*n-t;break;case hr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vs=class extends Ls{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ws(n,t,g,y,r);i[p]=Hs(x,o,_,b,m)}return i}};function Hs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Us(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ws(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Hs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Us(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Gs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Is(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case dr:t=this.InterpolantFactoryMethodSmooth;break;case fr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return fr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Is(this.settings)&&(Ks(this.settings.inTangents,e),Ks(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Is(this.settings)&&(qs(this.settings.inTangents,e),qs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Er(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Is(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ks(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function qs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Gs.prototype.ValueTypeName=``,Gs.prototype.TimeBufferType=Float32Array,Gs.prototype.ValueBufferType=Float32Array,Gs.prototype.DefaultInterpolation=ur;var Js=class extends Gs{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName=`bool`,Js.prototype.ValueBufferType=Array,Js.prototype.DefaultInterpolation=lr,Js.prototype.InterpolantFactoryMethodLinear=void 0,Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};Ys.prototype.ValueTypeName=`color`;var Xs=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};Xs.prototype.ValueTypeName=`number`;var Zs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Jr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qs=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zs(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName=`quaternion`,Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Gs{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName=`string`,$s.prototype.ValueBufferType=Array,$s.prototype.DefaultInterpolation=lr,$s.prototype.InterpolantFactoryMethodLinear=void 0,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`vector`;var tc=class extends Wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nc=class extends tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rc=new _i,ic=new V,ac=new V,oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qr(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new _i,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new qr(1,1),this._viewportCount=1,this._viewports=[new fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(ic),ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ac),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=new V,cc=new Jr,lc=new V,uc=class extends Wi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _i,this.projectionMatrix=new _i,this.projectionMatrixInverse=new _i,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,cc,lc),lc.x===1&&lc.y===1&&lc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,cc,lc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sc,cc,lc),lc.x===1&&lc.y===1&&lc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,cc,lc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dc=new V,fc=new qr,pc=new qr,mc=class extends uc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dc.x,dc.y).multiplyScalar(-e/dc.z),dc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dc.x,dc.y).multiplyScalar(-e/dc.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hc=class extends uc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends oc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_c=class extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.target=new Wi,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vc=class extends tc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},yc=-90,bc=1,xc=class extends Wi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mc(yc,bc,e,t);r.layers=this.layers,this.add(r);let i=new mc(yc,bc,e,t);i.layers=this.layers,this.add(i);let a=new mc(yc,bc,e,t);a.layers=this.layers,this.add(a);let o=new mc(yc,bc,e,t);o.layers=this.layers,this.add(o);let s=new mc(yc,bc,e,t);s.layers=this.layers,this.add(s);let c=new mc(yc,bc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sc=class extends mc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cc=`\\[\\]\\.:\\/`,wc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tc=`[^\\[\\]\\.:\\/]`,Ec=`[^`+Cc.replace(`\\.`,``)+`]`,Dc=`((?:WC+[\\/:])*)`.replace(`WC`,Tc),Oc=`(WCOD+)?`.replace(`WCOD`,Ec),kc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tc),Ac=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tc),jc=RegExp(`^`+Dc+Oc+kc+Ac+`$`),Mc=[`material`,`materials`,`bones`,`map`],Nc=class{constructor(e,t,n){let r=n||Pc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wc,``)}static parseTrackName(e){let t=jc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Mc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pc.Composite=Nc,Pc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pc.prototype.GetterByBindingType=[Pc.prototype._getValue_direct,Pc.prototype._getValue_array,Pc.prototype._getValue_arrayElement,Pc.prototype._getValue_toArray],Pc.prototype.SetterByBindingTypeAndVersioning=[[Pc.prototype._setValue_direct,Pc.prototype._setValue_direct_setNeedsUpdate,Pc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pc.prototype._setValue_array,Pc.prototype._setValue_array_setNeedsUpdate,Pc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pc.prototype._setValue_arrayElement,Pc.prototype._setValue_arrayElement_setNeedsUpdate,Pc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pc.prototype._setValue_fromArray,Pc.prototype._setValue_fromArray_setNeedsUpdate,Pc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fc=new _i,Ic=class{constructor(e,t,n=0,r=1/0){this.ray=new ao(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fc),this}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort(Lc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Rc(e[r],this,n,t);return n.sort(Lc),n}};function Lc(e,t){return e.distance-t.distance}function Rc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Rc(r[e],t,n,!0)}}Wt=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},Wt.prototype.isMatrix2=!0;function zc(e,t,n,r){let i=Bc(r);switch(n){case _n:return e*t;case Sn:case Cn:return e*t/i.components*i.byteLength;case wn:case Tn:return e*t*2/i.components*i.byteLength;case vn:return e*t*3/i.components*i.byteLength;case yn:case En:return e*t*4/i.components*i.byteLength;case Dn:case On:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case kn:case An:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mn:case Pn:return Math.max(e,16)*Math.max(t,8)/4;case jn:case Nn:return Math.max(e,8)*Math.max(t,8)/2;case Fn:case In:case Rn:case zn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ln:case Bn:case Vn:case Hn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Un:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Wn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Gn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Kn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case qn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Jn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Yn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Xn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Qn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case $n:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case er:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nr:case rr:case ir:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*8;case sr:case cr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Bc(e){switch(e){case rn:case an:return{byteLength:1,components:1};case sn:case on:case dn:return{byteLength:2,components:1};case fn:case pn:return{byteLength:2,components:4};case ln:case cn:case un:return{byteLength:4,components:1};case hn:case gn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Vc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Hc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Uc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new qr(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new qr(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Wc={basic:{uniforms:Cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Uc.meshbasic_vert,fragmentShader:Uc.meshbasic_frag},lambert:{uniforms:Cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Uc.meshlambert_vert,fragmentShader:Uc.meshlambert_frag},phong:{uniforms:Cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Uc.meshphong_vert,fragmentShader:Uc.meshphong_frag},standard:{uniforms:Cs([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Uc.meshphysical_vert,fragmentShader:Uc.meshphysical_frag},toon:{uniforms:Cs([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:Uc.meshtoon_vert,fragmentShader:Uc.meshtoon_frag},matcap:{uniforms:Cs([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Uc.meshmatcap_vert,fragmentShader:Uc.meshmatcap_frag},points:{uniforms:Cs([W.points,W.fog]),vertexShader:Uc.points_vert,fragmentShader:Uc.points_frag},dashed:{uniforms:Cs([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Uc.linedashed_vert,fragmentShader:Uc.linedashed_frag},depth:{uniforms:Cs([W.common,W.displacementmap]),vertexShader:Uc.depth_vert,fragmentShader:Uc.depth_frag},normal:{uniforms:Cs([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Uc.meshnormal_vert,fragmentShader:Uc.meshnormal_frag},sprite:{uniforms:Cs([W.sprite,W.fog]),vertexShader:Uc.sprite_vert,fragmentShader:Uc.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Uc.background_vert,fragmentShader:Uc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Uc.backgroundCube_vert,fragmentShader:Uc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Uc.cube_vert,fragmentShader:Uc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Uc.equirect_vert,fragmentShader:Uc.equirect_frag},distance:{uniforms:Cs([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Uc.distance_vert,fragmentShader:Uc.distance_frag},shadow:{uniforms:Cs([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Uc.shadow_vert,fragmentShader:Uc.shadow_frag}};Wc.physical={uniforms:Cs([Wc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new qr(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new qr},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new qr},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Uc.meshphysical_vert,fragmentShader:Uc.meshphysical_frag};var Gc={r:0,b:0,g:0},Kc=new _i,qc=new H;qc.set(-1,0,0,0,1,0,0,0,1);function Jc(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new yo(new ls(1,1,1),new As({name:`BackgroundCubeMaterial`,uniforms:Ss(Wc.backgroundCube.uniforms),vertexShader:Wc.backgroundCube.vertexShader,fragmentShader:Wc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qc),l.material.toneMapped=ti.getTransfer(i.colorSpace)!==br,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yo(new ys(2,2),new As({name:`BackgroundMaterial`,uniforms:Ss(Wc.background.uniforms),vertexShader:Wc.background.vertexShader,fragmentShader:Wc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ti.getTransfer(i.colorSpace)!==br,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Gc,Es(e)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Yc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Xc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Zc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Qc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Qa,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var $c=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new is(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ls(5,5,5),i=new As({name:`CubemapFromEquirect`,uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yo(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=en),new xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},el=256,tl=3,nl=20,rl=256,il=16,al=3,ol=new V,sl=new U,cl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xc(1,10,null),this._boxMesh=new yo(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ol}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sl));let h=new xc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(el,Ur(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?el:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-tl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ml()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dl(),this._integrationMaterial=fl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/il);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-al)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ll(e,t,n){return new $c(e,{minFilter:nn,generateMipmaps:t,type:dn,colorSpace:vr,depthBuffer:n})}function ul(e,t,n){return new As({name:e,uniforms:t,vertexShader:Uc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dl(){return ul(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fl(){return ul(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:il}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pl(){return ul(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ml(){return ul(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hl(){return ul(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new $c(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new cl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new cl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function _l(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Mr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Fa:Pa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function yl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function xl(e,t,n){let r=new WeakMap,i=new fi;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hi(h,p,m,u);g.type=un,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new qr(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Sl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Cl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wl(e,t,n,r,i,a){let o=new mi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ja;u.setAttribute(`position`,new Ia([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ia([0,2,0,0,2,0],2));let d=new js({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yo(u,d),p=new hc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mi(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new mi(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new os(t,n),a===!0&&(l.format=xn,l.type=mn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ti.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Tl=new di,El=new os(1,1),Dl=new ss(1),Ol=new hi,kl=new gi,Al=new is,jl=[],Ml=[],Nl=new Float32Array(16),Pl=new Float32Array(9),Fl=new Float32Array(4);function Il(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jl[i];if(a===void 0&&(a=new Float32Array(i),jl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ll(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zl(e,t){let n=Ml[t];n===void 0&&(n=new Int32Array(t),Ml[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ll(n,t))return;e.uniform2fv(this.addr,t),Rl(n,t)}}function Hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ll(n,t))return;e.uniform3fv(this.addr,t),Rl(n,t)}}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ll(n,t))return;e.uniform4fv(this.addr,t),Rl(n,t)}}function Wl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ll(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rl(n,t)}else{if(Ll(n,r))return;Fl.set(r),e.uniformMatrix2fv(this.addr,!1,Fl),Rl(n,r)}}function Gl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ll(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rl(n,t)}else{if(Ll(n,r))return;Pl.set(r),e.uniformMatrix3fv(this.addr,!1,Pl),Rl(n,r)}}function Kl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ll(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rl(n,t)}else{if(Ll(n,r))return;Nl.set(r),e.uniformMatrix4fv(this.addr,!1,Nl),Rl(n,r)}}function ql(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ll(n,t))return;e.uniform2iv(this.addr,t),Rl(n,t)}}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ll(n,t))return;e.uniform3iv(this.addr,t),Rl(n,t)}}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ll(n,t))return;e.uniform4iv(this.addr,t),Rl(n,t)}}function Zl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ll(n,t))return;e.uniform2uiv(this.addr,t),Rl(n,t)}}function $l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ll(n,t))return;e.uniform3uiv(this.addr,t),Rl(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ll(n,t))return;e.uniform4uiv(this.addr,t),Rl(n,t)}}function tu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?tu(El):Tl,n.setTexture2D(t||a,i)}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kl,i)}function iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?tu(Dl):Al,n.setTextureCube(t||a,i)}function au(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ol,i)}function ou(e){switch(e){case 5126:return Bl;case 35664:return Vl;case 35665:return Hl;case 35666:return Ul;case 35674:return Wl;case 35675:return Gl;case 35676:return Kl;case 5124:case 35670:return ql;case 35667:case 35671:return Jl;case 35668:case 35672:return Yl;case 35669:case 35673:return Xl;case 5125:return Zl;case 36294:return Ql;case 36295:return $l;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return nu;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return au}}function su(e,t){e.uniform1fv(this.addr,t)}function cu(e,t){let n=Il(t,this.size,2);e.uniform2fv(this.addr,n)}function lu(e,t){let n=Il(t,this.size,3);e.uniform3fv(this.addr,n)}function uu(e,t){let n=Il(t,this.size,4);e.uniform4fv(this.addr,n)}function du(e,t){let n=Il(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fu(e,t){let n=Il(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pu(e,t){let n=Il(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mu(e,t){e.uniform1iv(this.addr,t)}function hu(e,t){e.uniform2iv(this.addr,t)}function gu(e,t){e.uniform3iv(this.addr,t)}function _u(e,t){e.uniform4iv(this.addr,t)}function vu(e,t){e.uniform1uiv(this.addr,t)}function yu(e,t){e.uniform2uiv(this.addr,t)}function bu(e,t){e.uniform3uiv(this.addr,t)}function xu(e,t){e.uniform4uiv(this.addr,t)}function Su(e,t,n){let r=this.cache,i=t.length,a=zl(n,i);Ll(r,a)||(e.uniform1iv(this.addr,a),Rl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?tu(El):Tl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Cu(e,t,n){let r=this.cache,i=t.length,a=zl(n,i);Ll(r,a)||(e.uniform1iv(this.addr,a),Rl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kl,a[e])}function wu(e,t,n){let r=this.cache,i=t.length,a=zl(n,i);Ll(r,a)||(e.uniform1iv(this.addr,a),Rl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?tu(Dl):Al;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Tu(e,t,n){let r=this.cache,i=t.length,a=zl(n,i);Ll(r,a)||(e.uniform1iv(this.addr,a),Rl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ol,a[e])}function Eu(e){switch(e){case 5126:return su;case 35664:return cu;case 35665:return lu;case 35666:return uu;case 35674:return du;case 35675:return fu;case 35676:return pu;case 5124:case 35670:return mu;case 35667:case 35671:return hu;case 35668:case 35672:return gu;case 35669:case 35673:return _u;case 5125:return vu;case 36294:return yu;case 36295:return bu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Su;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Tu}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ou(t.type)}},Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eu(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function ju(e,t){e.seq.push(t),e.map[t.id]=t}function Mu(e,t,n){let r=e.name,i=r.length;for(Au.lastIndex=0;;){let a=Au.exec(r),o=Au.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ju(n,l===void 0?new Du(s,e,t):new Ou(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ku(s),ju(n,e)),n=e}}}var Nu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Mu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Pu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Fu=37297,Iu=0;function Lu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ru=new H;function zu(e){ti._getMatrix(Ru,ti.workingColorSpace,e);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(ti.getTransfer(e)){case yr:return[t,`LinearTransferOETF`];case br:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Bu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Lu(e.getShaderSource(t),r)}return i}function Vu(e,t){let n=zu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Hu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Uu(e,t){let n=Hu[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Wu=new V;function Gu(){return ti.getLuminanceCoefficients(Wu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Wu.x.toFixed(4)}, ${Wu.y.toFixed(4)}, ${Wu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ku(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Yu).join(`
`)}function qu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ju(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Yu(e){return e!==``}function Xu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qu=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(e){return e.replace(Qu,ed)}function ed(e,t){let n=Uc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return $u(n)}var td=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(e){return e.replace(td,rd)}function rd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function id(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ad={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function od(e){return ad[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var sd={302:`ENVMAP_MODE_REFRACTION`};function cd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:sd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ld={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ud(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ld[e.combine]||`ENVMAP_BLENDING_NONE`}function dd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=od(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=cd(n),d=ud(n),f=Ku(n),p=qu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Yu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Yu).join(`
`),g.length>0&&(g+=`
`)):(h=[id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Yu).join(`
`),g=[id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Uc.tonemapping_pars_fragment,n.toneMapping===0?``:Uu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Uc.colorspace_pars_fragment,Vu(`linearToOutputTexel`,n.outputColorSpace),Gu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Yu).join(`
`)),o=$u(o),o=Xu(o,n),o=Zu(o,n),s=$u(s),s=Xu(s,n),s=Zu(s,n),o=nd(o),s=nd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Pu(i,i.VERTEX_SHADER,v),x=Pu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Bu(i,b,`vertex`),n=Bu(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Nu(i,m),w=Ju(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Fu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Iu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fd=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new md(e),t.set(e,n)),n}},md=class{constructor(e){this.id=fd++,this.code=e,this.usedTimes=0}};function hd(e){return e===1030||e===37490||e===36285}function gd(e,t,n,r,i,a){let o=new Oi,s=new pd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Wc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ti.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Ie.length-1:null,envMapSize:re?Ie[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&hd(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&ti.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&ti.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Wc[t];n=Ds.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new dd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function _d(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function vd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||vd),r.length>1&&r.sort(t||yd),i.length>1&&i.sort(t||yd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function xd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new bd,e.set(t,[i])):n>=r.length?(i=new bd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Cd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qr};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qr,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wd=0;function Td(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ed(e){let t=new Sd,n=Cd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new _i,o=new _i;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Td);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=wd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Dd(e){let t=new Ed(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Od(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Dd(e),t.set(n,[a])):r>=i.length?(a=new Dd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var kd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ad=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jd=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Md=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Nd=new _i,Pd=new V,Fd=new V;function Id(e,t,n){let r=new Fo,i=new qr,a=new qr,o=new fi,s=new Ns,c=new Ps,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qr},radius:{value:4}},vertexShader:kd,fragmentShader:Ad}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ja;m.setAttribute(`position`,new Na(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yo(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mi(i.x,i.y,{format:wn,type:dn,minFilter:en,magFilter:en,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new os(i.x,i.y,un),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=bn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Zt,d.map.depthTexture.magFilter=Zt}else l.isPointLight?(d.map=new $c(i.x),d.map.depthTexture=new ss(i.x,ln)):(d.map=new mi(i.x,i.y),d.map.depthTexture=new os(i.x,i.y,ln)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=bn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=en,d.map.depthTexture.magFilter=en):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Zt,d.map.depthTexture.magFilter=Zt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Pd.setFromMatrixPosition(l.matrixWorld),e.position.copy(Pd),Fd.copy(e.position),Fd.add(jd[t]),e.up.copy(Md[t]),e.lookAt(Fd),e.updateMatrixWorld(),n.makeTranslation(-Pd.x,-Pd.y,-Pd.z),Nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Nd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mi(i.x,i.y,{format:wn,type:dn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ld(e,t){function n(){let t=!1,n=new fi,r=null,i=new fi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Pr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new fi().fromArray(ie),se=new fi().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Fe,viewport:Ie,reset:ze}}function Rd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qr,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Dr(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yr:ti.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Jt]:e.REPEAT,[Yt]:e.CLAMP_TO_EDGE,[Xt]:e.MIRRORED_REPEAT},ae={[Zt]:e.NEAREST,[Qt]:e.NEAREST_MIPMAP_NEAREST,[$t]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[tn]:e.LINEAR_MIPMAP_NEAREST,[nn]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ti.getPrimaries(ti.workingColorSpace),r=o.colorSpace===``?null:ti.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===xn,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=zc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=zc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ti.getPrimaries(ti.workingColorSpace),r=o.colorSpace===``?null:ti.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===xn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ti.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function zd(e,t){function n(n,r=``){let i,a=ti.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Bd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new As({vertexShader:Bd,fragmentShader:Vd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yo(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Fr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Hd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new qr,C=null,w=null,T=new mc;T.viewport=new fi;let E=new mc;E.viewport=new fi;let D=[T,E],O=new Sc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new qi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new qi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new qi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xn:bn,a=_.stencil?mn:ln);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:yn,type:rn,depthTexture:new os(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Rr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mc,o.layers.enable(n),o.viewport=new fi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cs,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Vc;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Wd=new _i,Gd=new H;Gd.set(-1,0,0,0,1,0,0,0,1);function Kd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Es(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Wd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Gd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function qd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Jd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yd=null;function Xd(){return Yd===null&&(Yd=new So(Jd,16,16,wn,dn),Yd.name=`DFG_LUT`,Yd.minFilter=en,Yd.magFilter=en,Yd.wrapS=Yt,Yd.wrapT=Yt,Yd.generateMipmaps=!1,Yd.needsUpdate=!0),Yd}var Zd=class{constructor(e={}){let{canvas:t=Or(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([En,Tn,Cn]),g=new Set([rn,ln,sn,mn,fn,pn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=_r;let j=0,M=0,N=null,ee=-1,te=null,ne=new fi,re=new fi,ie=null,ae=new U(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new fi(0,0,se,ce),pe=new fi(0,0,se,ce),me=!1,he=new Fo,ge=new Lo,_e=!1,ve=!1,ye=new _i,be=new V,xe=new fi,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return N===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Je,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Xe,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ke()}catch(e){throw t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),B(`WebGLRenderer: `+e.message),e}function Ke(){Ee=new _l(P),Ee.init(),Ue=new zd(P,Ee),De=new Zc(P,Ee,e,Ue),F=new Ld(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new bl(P),I=new _d,L=new Rd(P,Ee,F,I,De,Ue,Oe),ke=new gl(T),Ae=new Hc(P),We=new Yc(P,Ae),je=new vl(P,Ae,Oe,We),Me=new Sl(P,je,Ae,We,Oe),Be=new xl(P,De,L),Le=new Qc(I),Ne=new gd(T,ke,Ee,De,We,Le),Pe=new Kd(T,I),Fe=new xd,Ie=new Od(Ee),ze=new Jc(T,ke,F,Me,p,s),Re=new Id(T,Me,De),Ge=new qd(P,Oe,De,F),Ve=new Xc(P,Ee,Oe),He=new yl(P,Ee,Oe),Oe.programs=Ne.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Fe,T.shadowMap=Re,T.state=F,T.info=Oe}m!==1009&&(w=new wl(m,t.width,t.height,o,r,i));let qe=new Ud(T,P);this.xr=qe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){qe.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),ze.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),I.dispose(),ke.dispose(),Me.dispose(),je.dispose(),We.dispose(),Ge.dispose(),Ne.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,rt),qe.removeEventListener(`sessionend`,it),at.stop()};function Je(e){e.preventDefault(),Ar(`WebGLRenderer: Context Lost.`),E=!0}function Ye(){Ar(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Ke(),Oe.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function Xe(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ze(e){let t=e.target;t.removeEventListener(`dispose`,Ze),Qe(t)}function Qe(e){$e(e),I.remove(e)}function $e(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Ae.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ft(e,t,r),e.side=0,e.needsUpdate=!0,ft(e,t,r),e.side=2):ft(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ie.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),_e===!0&&Le.setGlobalState(this.clippingPlanes,t),D!==null&&Re.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];et(o,n,t,e),r.add(o)}else et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new Vc;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,qe.setAnimationLoop(e),e===null?at.stop():at.start()},qe.addEventListener(`sessionstart`,rt),qe.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=qe.enabled===!0&&qe.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ie.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,wr,t.reversedDepth),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),b=Fe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ot(e,t,-1/0,T.sortObjects)}ot(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Ce&&ze.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Le.beginShadows();let i=x.state.shadowsArray;if(Re.render(i,e,t),_e===!0&&Le.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ct(n,r,e,i[t]);Ce&&ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];st(b,e,n,n.viewport)}}else r.length>0&&ct(n,r,e,t),Ce&&ze.render(e),st(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),We.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Le.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ot(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Me.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ot(i[e],t,n,r)}function st(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Le.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&lt(i,t,n),a.length>0&&lt(a,t,n),o.length>0&&lt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new mi(1,1,{generateMipmaps:!0,type:e?dn:rn,minFilter:nn,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ti.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ze.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Le.setGlobalState(T.clippingPlanes,r),lt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ut(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ut(o,t,n,s,l,c)}}function ut(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ft(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ze),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ht(e,s),d}else s.uniforms=Ne.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),ht(e,s),r.needsLights=vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ft(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Nu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ti.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;Le.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?pt(r,t,i,s,h):ft(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Be.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Xd()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&_t(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Nu.upload(P,mt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Nu.upload(P,mt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,w),Ge.bind(n,w)}}return w}function _t(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function yt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=yt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=yt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Nr(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=ti._getUnpackColorSpace()}},Qd=[2,17,32,47,62,77,92,107,122],G={GRASS:0,ART:1,LOC:2,WATER:3,WALK:4,PARK:5,FOREST:6,LOT:7,BRIDGE:8,BRIDGEL:9,YARD:10,PITCH:11,RAILG:12,PARKING:13,KAMPUNG:14,PLAZA:15,PROM:16,EDGE:17,HILL:18},$d=[`grass`,`arterial`,`local road`,`water`,`sidewalk`,`park`,`forest`,`lot`,`bridge`,`local bridge`,`yard`,`pitch`,`rail ground`,`parking`,`kampung`,`plaza`,`riverside walk`,`edge hills`,`hill`],ef={NONE:0,ROUND:1,PALM:2,FLOWER:3,FOREST:4};function tf(e){let t=e>>>0||7;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}function nf(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var K=(e,t)=>t[Math.floor(e()*t.length)%t.length],q={terraceW:[`f3ead8`,`e9dfc8`,`f5f0e6`,`efe3cf`,`e6efe9`,`f2e6d0`],terraceR:[`b5523b`,`a4472f`,`c0643f`,`8e3b2c`,`9c5a3c`,`6f4a3a`],shop:[`e7c873`,`8fc1b5`,`e89f8a`,`b9d3e8`,`f2d0a9`,`c7a2d6`,`a8d8a0`,`f0b9c8`,`f6e7b4`],china:[`d9534f`,`e8a33d`,`f2d16b`,`6fb3a6`,`e9e2d0`,`c0392b`,`f0c27b`],india:[`f39c12`,`e84393`,`00b894`,`6c5ce7`,`fdcb6e`,`e17055`,`0984e3`],condo:[`e8e4dc`,`d6dde3`,`efe7da`,`cfd8d6`,`f4efe6`,`dfe3ea`],accent:[`5f7f99`,`8a6f5a`,`4f7d74`,`9b6b6b`,`6b6f9b`,`b08850`],glass:[`3d6f8e`,`2f5a73`,`4b7f8f`,`5d7f9e`,`3f6b6b`,`6b8aa6`,`2d4a63`,`51708a`,`7a96ad`],flats:[`e9e2c8`,`d9e3e8`,`f1dcc4`,`dfe8d2`,`ece3f0`,`f3e9d2`],wood:[`8b5a2b`,`9c6b3b`,`7a4a22`,`a0703f`],bung:[`f7f3ea`,`efe6d8`,`e8eef0`,`f3ece0`],bungR:[`7b4b3a`,`5b4b6b`,`3f5f6f`,`8c5a3a`,`2f4f4f`],wh:[`cfd6dc`,`bcc6cd`,`d9d4c7`,`c4cbd2`],ind:[`c9c2b4`,`b7bfc6`,`d3cbbd`],mall:[`eef1f4`,`e6e9ee`,`f1ece4`,`e9e4f0`]},rf=[[`Kepong|g4|terrace,terrace,flats,terrace`,`Kepong|g4|flats,terrace,terrace,shop`,`Sentul|g4|shop,flats,mixed,flats`,`Titiwangsa|w|lakepark`,`Kampung Baru|g4|kampung,kampung,kampung,kampung`,`Kampung Baru|g4|kampung,kampung,wedding,kampung`,`Setapak|g4|terrace,flats,terrace,shop`,`Titiwangsa Hills|w|forest`],[`Mont Kiara|g4|condo,condo,condo,mall`,`Segambut|g4|terrace,terrace,shop,terrace`,`Merdeka Square|w|merdeka`,`Masjid Jamek|g4|heritage,masjid,heritage,cmarket`,`Kampung Baru|g4|kampung,kampung,riverwalk,riverwalk`,`Jalan Ampang|g4|kampung,kampung,office,office`,`Setapak|g4|terrace,flats,condo,terrace`,`Wangsa Maju|g4|flats,flats,terrace,terrace`],[`Mont Kiara|g4|condo,condo,condo,condo`,`Bukit Tunku|g4|bungalow,bungalow,bungalow,bungalow`,`Lake Gardens|w|park`,`City Hall|g4|cityhall,office,library,hospital`,`Bukit Nanas|w|kltower`,`KLCC|w|klcc`,`Jalan Ampang|g4|office,office,office,condo`,`Ampang|g4|terrace,terrace,condo,shop`],[`Damansara Heights|g4|bungalow,bungalow,bungalow,office`,`Lake Gardens|w|lake`,`Lake Gardens|w|monument`,`Chinatown|g4|chinatown,petaling,temples,chinatown`,`Jalan Alor|g4|shop,alor,hotel,shop`,`Bukit Bintang|g4|mall,bbmall,mall,office`,`Golden Triangle|g4|office,office,office,hotel`,`Maluri|g4|terrace,mall,terrace,flats`],[`Bangsar|g4|shop,condo,condo,shop`,`Brickfields|g4|littleindia,littleindia,shop,flats`,`KL Sentral|w|sentral`,`Merdeka 118|w|m118`,`TRX|w|trx`,`Pudu|g4|market,shop,busterm,flats`,`Cheras|g4|terrace,terrace,flats,terrace`,`Cheras|g4|flats,terrace,terrace,shop`],[`Bangsar|g4|terrace,bungalow,condo,terrace`,`Abdullah Hukum|g4|office,condo,office,condo`,`Old Klang Road|g4|shop,flats,terrace,condo`,`Seputeh|g4|bungalow,condo,terrace,terrace`,`Salak South|g4|terrace,flats,terrace,terrace`,`Chan Sow Lin|g4|industrial,industrial,industrial,industrial`,`Cheras|g4|terrace,terrace,terrace,flats`,`Taman Connaught|g4|shop,terrace,terrace,terrace`],[`Pantai|g4|condo,forest,terrace,condo`,`Kuchai Lama|g4|shop,terrace,flats,terrace`,`OUG|g4|terrace,terrace,shop,terrace`,`Sri Petaling|g4|shop,condo,terrace,terrace`,`Bukit Jalil|w|stadium`,`Your rack|g4|wh,wh,wh,wh`,`Your rack|g4|wh,wh,wh,wh`,`Cheras|g4|terrace,flats,terrace,terrace`],[`Bukit Kiara|w|forest`,`Puchong|g4|terrace,terrace,terrace,shop`,`Bukit Jalil Park|w|park`,`Bukit Jalil|g4|condo,condo,terrace,condo`,`Sports City|g4|arena,aquatic,carpark,park`,`Your rack|g4|whoffice,wh,wh,scrap`,`Sungai Besi|g4|industrial,industrial,wh,wh`,`Bukit Hijau|w|forest`]],af={terrace:1,flats:1,shop:1,mixed:1,kampung:1,wedding:1,condo:1,mall:1,bbmall:1,office:1,hotel:1,bungalow:1,heritage:1,masjid:1,cmarket:1,cityhall:1,library:1,hospital:1,chinatown:1,petaling:1,temples:1,alor:1,littleindia:1,market:1,busterm:1,industrial:1,wh:1,whoffice:1,scrap:1,arena:1,aquatic:1,carpark:1},of=[[55,0,55,25],[55,25,127,25],[55,25,55,55],[25,55,55,55],[25,55,25,127]];function sf(e,t){for(let n of of)if(e>=Math.min(n[0],n[2])&&e<=Math.max(n[0],n[2])&&t>=Math.min(n[1],n[3])&&t<=Math.max(n[1],n[3]))return!0;return!1}var cf=[{id:`lrt`,name:`LRT Kelana Jaya line`,col:`2f6fd6`,z:12,pts:[[123,18],[93,18],[93,48],[78,48],[48,48],[48,63],[33,63],[33,93],[3,93]],under:[0,0,0,1,1,0,0,0],cars:3},{id:`mrt`,name:`MRT Kajang line`,col:`15a35a`,z:13,pts:[[3,48],[33,48],[63,48],[63,78],[93,78],[93,108],[123,108]],under:[0,1,1,0,0,0],cars:4},{id:`mono`,name:`KL Monorail`,col:`d6336c`,z:15,pts:[[48,70.5],[48,63],[78,63],[78,33],[63,33],[63,3]],under:[0,0,0,0,0],cars:2,mono:1},{id:`lrt2`,name:`LRT Sri Petaling line`,col:`e8590c`,z:12,pts:[[108,93],[63,93],[63,108],[18,108]],under:[0,0,0],cars:3}];function lf(){let e=new Uint8Array(16384),t=new Uint8Array(16384),n=new Uint8Array(16384),r=new Int16Array(16384).fill(-1),i={g:e,trees:n,lotAt:r,lots:[],blds:[],roads:[],rails:cf.map(e=>JSON.parse(JSON.stringify(e))),places:[],districts:[],zones:[],props:[],whSlots:[],boats:[],square:{x:0,y:0},klcc:{x:0,y:0},stadium:{x:0,y:0},bb:{x:0,y:0},hq:{x:0,y:0}},a=(t,n)=>t<0||n<0||t>=128||n>=128?G.EDGE:e[n*128+t],o=(n,r,i)=>{if(n<0||r<0||n>=128||r>=128)return;let a=r*128+n;t[a]&&i!==G.WATER&&i!==G.BRIDGE&&i!==G.BRIDGEL||(e[a]=i)},s=(e,t,n,r,i)=>{for(let a=t;a<t+r;a++)for(let t=e;t<e+n;t++)o(t,a,i)},c=(e,r,i)=>{let a=Math.floor(e),o=Math.floor(r);a>=0&&o>=0&&a<128&&o<128&&!t[o*128+a]&&(n[o*128+a]=i)},l=0,u=(e,t,n,r,a,o,s)=>{let c={id:s&&s.id||`b`+ ++l,st:e,x:t,y:n,w:r,d:a,m:o,...s||{}};return i.blds.push(c),c},d=(e,t,n,r)=>(e.pick={name:t,q:n,who:r},e),f=e=>{for(let t=e.x;t<e.x+e.w;t++)o(t,e.y,G.WALK),o(t,e.y+e.h-1,G.WALK);for(let t=e.y;t<e.y+e.h;t++)o(e.x,t,G.WALK),o(e.x+e.w-1,t,G.WALK)},p=(e,t,n=3)=>{for(let r=e.x+1;r<e.x+e.w-1;r+=n)t()<.8&&c(r+.5,e.y+e.h-.5,t()<.15?ef.FLOWER:ef.ROUND),t()<.5&&c(r+.5,e.y+.5,ef.ROUND);for(let r=e.y+1+ +(n>2);r<e.y+e.h-1;r+=n)t()<.8&&c(e.x+e.w-.5,r+.5,ef.ROUND),t()<.4&&c(e.x+.5,r+.5,ef.ROUND)},m=(e,t,r,i,o,s,c)=>{for(let l=t;l<t+i;l++)for(let t=e;t<e+r;t++){let e=a(t,l);e!==G.WATER&&e!==G.ART&&e!==G.LOC&&e!==G.WALK&&e!==G.PLAZA&&e!==G.BRIDGE&&o()<s&&(n[l*128+t]=s>.6?ef.FOREST:c&&o()<c?ef.PALM:o()<.12?ef.FLOWER:ef.ROUND)}},h=(e,t,n,r,a,o=`park`)=>i.zones.push({lot:e.i,x:t,y:n,w:r,h:a,kind:o}),g={terrace(e,t,n,r){let i=K(t,q.terraceR);t()<.5?(u(`terrace`,n,r,4,2,8,{c:K(t,q.terraceW),r:i,units:4}),u(`terrace`,n,r+2,4,2,8,{c:K(t,q.terraceW),r:i,units:4})):(u(`terrace`,n,r,2,4,8,{c:K(t,q.terraceW),r:i,units:4,alongY:1}),u(`terrace`,n+2,r,2,4,8,{c:K(t,q.terraceW),r:i,units:4,alongY:1})),p(e,t,3)},flats(e,t,n,r){let i=18+Math.floor(t()*5)*7;t()<.5?(u(`flats`,n,r+1,4,2,i,{c:K(t,q.flats),a:K(t,q.accent)}),s(n,r,4,1,G.PARKING),s(n,r+3,4,1,G.PARKING)):(u(`flats`,n,r,2,4,i,{c:K(t,q.flats),a:K(t,q.accent)}),u(`flats`,n+2,r+1,2,3,i-7,{c:K(t,q.flats),a:K(t,q.accent)}),o(n+2,r,G.PARKING),o(n+3,r,G.PARKING)),p(e,t,4)},condo(e,t,n,r){u(`podium`,n,r,4,4,10,{c:K(t,q.condo),pool:+(t()<.7)});let i=70+Math.floor(t()*9)*12;t()<.55?u(`condo`,n+1,r+1,2,2,i,{zm:10,c:K(t,q.condo),a:K(t,q.accent),crown:Math.floor(t()*3)}):(u(`condo`,n,r+1,2,2,i,{zm:10,c:K(t,q.condo),a:K(t,q.accent),crown:Math.floor(t()*3)}),u(`condo`,n+2,r+1,2,2,i-24,{zm:10,c:K(t,q.condo),a:K(t,q.accent),crown:Math.floor(t()*3)})),p(e,t,2)},bungalow(e,t,n,r){s(n,r,4,4,G.GRASS),u(`bungalow`,n,r,2,2,8,{c:K(t,q.bung),r:K(t,q.bungR)}),u(`bungalow`,n+2,r+2,2,2,8,{c:K(t,q.bung),r:K(t,q.bungR)}),c(n+2.6,r+.7,ef.ROUND),c(n+.7,r+2.8,t()<.5?ef.PALM:ef.FLOWER),p(e,t,3)},kampung(e,t,n,r){s(n-1,r-1,6,6,G.KAMPUNG),o(n-1,r+4,G.WALK),o(n+4,r+4,G.WALK),u(`kampung`,n,r,2,2,7,{c:K(t,q.wood),r:t()<.5?`9aa3ab`:`8a6a3a`}),t()<.7&&u(`kampung`,n+2.4,r+2.2,1.4,1.6,6,{c:K(t,q.wood),r:t()<.5?`9aa3ab`:`b5523b`}),c(n+3.4,r+.6,ef.PALM),c(n+.6,r+3.4,ef.PALM),t()<.6&&c(n+3.5,r+1.5,ef.PALM),h(e,n-1,r-1,6,6,`kampung`)},wedding(e,t,n,r){g.kampung(e,t,n,r),i.props.push({kind:`kenduri`,x:n+.2,y:r+2.4,w:2,h:1.4})},shop(e,t,n,r,i){i=i||q.shop,u(`shop`,n,r,4,2,13,{cols:[0,1,2,3].map(()=>K(t,i)),r:`b5523b`}),u(`shop`,n,r+2,4,2,12,{cols:[0,1,2,3].map(()=>K(t,i)),r:`a4472f`}),p(e,t,5)},mixed(e,t,n,r){u(`shop`,n,r+2,4,2,12,{cols:[0,1,2,3].map(()=>K(t,q.shop)),r:`b5523b`}),u(`office`,n,r,3,2,60+t()*40,{g:K(t,q.glass)}),p(e,t,4)},office(e,t,n,r){u(`podium`,n,r,4,4,14,{c:K(t,q.mall)}),t()<.5?u(`office`,n+.5,r+.5,3,3,130+t()*110,{zm:14,g:K(t,q.glass),tiers:1+Math.floor(t()*3),crown:Math.floor(t()*4)}):(u(`office`,n,r,2,4,100+t()*80,{zm:14,g:K(t,q.glass),crown:Math.floor(t()*4)}),u(`office`,n+2,r+1,2,3,70+t()*70,{zm:14,g:K(t,q.glass),crown:Math.floor(t()*4)})),p(e,t,2)},hotel(e,t,n,r){u(`podium`,n,r,4,4,12,{c:K(t,q.mall)}),u(`office`,n+.5,r+.5,3,3,110+t()*60,{zm:12,g:K(t,[`8a6f5a`,`6b5a7a`,`5a7a6b`]),hotel:1,crown:3}),p(e,t,2)},mall(e,t,n,r){u(`mall`,n,r,4,4,30,{c:K(t,q.mall),g:`6fa8c9`}),p(e,t,2)},bbmall(e,t,n,r){let a=u(`mall`,n,r,4,4,34,{c:`eef1f4`,g:`6fa8c9`,screen:`bb`});d(a,`Bukit Bintang`,`how is the rack`,{n:`Jason`,role:`busker`}),i.bb={x:e.x+e.w-.6,y:e.y+e.h-.6},i.props.push({kind:`xmas`,x:e.x+e.w-.7,y:e.y+e.h-.7,month:11}),i.props.push({kind:`busker`,x:e.x+.6,y:e.y+e.h-.5}),i.places.push({name:`Bukit Bintang`,x:e.x+3,y:e.y+3}),p(e,t,3)},heritage(e,t,n,r){u(`colonial`,n,r,4,3,14,{c:`e9e0cc`,r:`7a8a5a`}),u(`office`,n,r+3,2,1,70,{g:`e6e6e0`,arches:1}),p(e,t,3)},masjid(e,t,n,r){s(n-1,r-1,6,6,G.PLAZA),d(u(`masjid`,n,r,3,3,12,{c:`efe3cf`}),`Masjid Jamek`,``,{n:`Pak Long`,role:`caretaker`}),c(n+3.5,r+3.5,ef.PALM),c(n+3.5,r+.5,ef.PALM),i.places.push({name:`Masjid Jamek · River of Life`,x:e.x+3,y:e.y+3})},cmarket(e,t,n,r){d(u(`colonial`,n,r,4,3,13,{c:`8fb8d8`,r:`5f7f9e`,deco:1}),`Central Market`,`not in aoi`,{n:`Auntie Lim`,role:`trader`}),p(e,t,3)},riverwalk(e,t){s(e.x,e.y,e.w,e.h,G.PLAZA);for(let t=0;t<5;t++)c(e.x+.6+t*1.2,e.y+4.6,ef.ROUND);u(`kiosk`,e.x+2,e.y+1,1,1,4,{c:`f2d0a9`}),h(e,e.x,e.y,e.w,e.h,`plaza`)},cityhall(e,t,n,r){u(`podium`,n,r,4,4,10,{c:`eeeae0`}),d(u(`office`,n+1,r+1,2,2,120,{zm:10,g:`d9dfe3`,civic:1,crown:2}),`City Hall`,`my tasks`,{n:`Aina`,role:`city clerk`}),p(e,t,2)},library(e,t,n,r){d(u(`library`,n,r,4,4,16,{c:`e8e1cf`,r:`3f8f8a`}),`National Library`,`lore`,{n:`Mei`,role:`librarian`}),p(e,t,2)},hospital(e,t,n,r){d(u(`hospital`,n,r,4,4,36,{c:`f4f6f7`}),`City Hospital`,`v-commit pending`,{n:`Dr Dewi`,role:`doctor`}),p(e,t,2)},chinatown(e,t,n,r){g.shop(e,t,n,r,q.china),i.props.push({kind:`lanterns`,x:e.x+.5,y:e.y+e.h-.5,len:e.w-1})},petaling(e,t,n,r){u(`shop`,n,r,4,1,12,{cols:[0,1,2,3].map(()=>K(t,q.china)),r:`b5523b`}),u(`shop`,n,r+3,4,1,12,{cols:[0,1,2,3].map(()=>K(t,q.china)),r:`a4472f`}),s(n,r+1,4,2,G.PLAZA),d(u(`canopy`,n,r+1,4,2,9,{c:`3f8f5f`}),`Petaling Street`,`what's late`,{n:`Ah Kow`,role:`hawker`}),i.props.push({kind:`pasar`,x:n,y:r+1,w:4,h:2}),h(e,n,r+1,4,2,`market`),i.places.push({name:`Chinatown · Petaling Street`,x:e.x+3,y:e.y+3})},temples(e,t,n,r){s(n-1,r-1,6,6,G.PLAZA),u(`ctemple`,n,r,2,2,9,{c:`c0392b`,r:`2e8b57`}),u(`gopuram`,n+2.5,r+2,1.5,2,24,{}),h(e,n-1,r-1,6,6,`plaza`)},alor(e,t,n,r){u(`shop`,n,r,1,4,12,{cols:[0,1,2,3].map(()=>K(t,q.shop)),r:`b5523b`,alongY:1}),u(`shop`,n+3,r,1,4,12,{cols:[0,1,2,3].map(()=>K(t,q.shop)),r:`a4472f`,alongY:1}),s(n+1,r,2,4,G.PLAZA),i.props.push({kind:`alor`,x:n+1,y:r,w:2,h:4}),h(e,n+1,r,2,4,`market`),i.places.push({name:`Jalan Alor food street`,x:n+2,y:r+2})},littleindia(e,t,n,r){g.shop(e,t,n,r,q.india),i.props.push({kind:`garland`,x:e.x+.5,y:e.y+e.h-.5,len:e.w-1})},market(e,t,n,r){u(`shed`,n,r,4,3,9,{c:`6f8f6f`,r:`4f6f8f`}),s(n,r+3,4,1,G.PLAZA),p(e,t,4)},busterm(e,t,n,r){s(n,r,4,4,G.PARKING),u(`shed`,n,r+2,4,2,10,{c:`d9d9d9`,r:`c0392b`}),i.props.push({kind:`buses`,x:n+.3,y:r+.6})},industrial(e,t,n,r){s(n,r,4,4,G.YARD),u(`factory`,n,r,4,3,14,{c:K(t,q.ind),r:`8f9aa3`,chim:+(t()<.6)})},wh(e,t,n,r){s(n,r,4,4,G.YARD),i.whSlots.push({lot:e.i,x:n,y:r})},whoffice(e,t,n,r){s(n,r,4,4,G.PARKING),d(u(`hq`,n,r,2,2,18,{id:`hq`,g:`6fa8c9`}),`Rack Office · your HQ`,`how is the rack`,{n:`Ah Seng`,role:`storekeeper`}),i.hq={x:n+1,y:r+1},i.props.push({kind:`lorrypark`,x:n+2.4,y:r+.4}),i.places.push({name:`Your HQ · Rack Office`,x:n+1,y:r+1})},scrap(e,t,n,r){s(n,r,4,4,G.YARD),d(u(`scrap`,n+.3,r+.3,3.4,3.4,6,{}),`Scrapyard · dead stock`,`dead stock`,{n:`Uncle Wong`,role:`scrap dealer`})},arena(e,t,n,r){u(`arena`,n,r,4,4,26,{c:`dfe6ee`}),p(e,t,2)},aquatic(e,t,n,r){u(`aquatic`,n,r,4,3,18,{c:`cfe8f0`}),p(e,t,2)},carpark(e){s(e.x,e.y,e.w,e.h,G.PARKING),i.props.push({kind:`parked`,x:e.x+.5,y:e.y+.5,w:e.w-1,h:e.h-1})},park(e,t){s(e.x,e.y,e.w,e.h,G.PARK),m(e.x,e.y,e.w,e.h,t,.28,.1),h(e,e.x,e.y,e.w,e.h,`park`),e.w>8&&u(`pavilion`,e.x+6,e.y+6,1,1,6,{c:`c9a66b`})},forest(e,t){s(e.x,e.y,e.w,e.h,G.FOREST),m(e.x,e.y,e.w,e.h,t,.75,.05)}},_={lakepark(e,t){s(e.x,e.y,e.w,e.h,G.PARK),s(e.x+1,e.y+2,4,8,G.WATER),m(e.x,e.y,e.w,e.h,t,.22,.15),h(e,e.x+6,e.y,6,e.h,`park`),i.places.push({name:`Titiwangsa Lake`,x:e.x+4,y:e.y+6})},lake(e,t){s(e.x,e.y,e.w,e.h,G.PARK),s(e.x+1,e.y+1,5,4,G.WATER),s(e.x+2,e.y+4,3,3,G.WATER),m(e.x,e.y,e.w,e.h,t,.3,.08),h(e,e.x,e.y+7,e.w,5,`park`),i.places.push({name:`Lake Gardens`,x:e.x+5,y:e.y+5})},park:(e,t)=>g.park(e,t,0,0),forest:(e,t)=>g.forest(e,t,0,0),monument(e,t){s(e.x,e.y,e.w,e.h,G.PARK),m(e.x,e.y,e.w,e.h,t,.22,.08),s(e.x+2,e.y+2,4,3,G.PLAZA),u(`monument`,e.x+3,e.y+2.5,1.5,1.5,26,{}),s(e.x+2,e.y+4,4,1,G.WATER),d(u(`aviary`,e.x+7,e.y+7,4,4,30,{}),`Bird Park`,``,{n:`Burung`,role:`hornbill`,sp:`bird`}),h(e,e.x,e.y,6,6,`park`)},merdeka(e){f(e),s(e.x+1,e.y+1,e.w-2,e.h-2,G.PLAZA),s(e.x+5,e.y+2,7,9,G.PITCH),d(u(`sasb`,e.x+1,e.y+2,3,9,15,{}),`Sultan Abdul Samad Building`,`what's due in 3 days`,{n:`Tok Tan`,role:`city elder`}),d(u(`flagpole`,e.x+10.6,e.y+2.6,.3,.3,95,{}),`Merdeka Square flagpole`,`what changed`,{n:`Tok Tan`,role:`city elder`}),u(`fountain`,e.x+10,e.y+10,1,1,5,{}),c(e.x+5,e.y+11.5,ef.PALM),c(e.x+8,e.y+11.5,ef.PALM),c(e.x+11.5,e.y+6,ef.PALM),h(e,e.x+5,e.y+2,7,9,`square`),i.places.push({name:`Merdeka Square`,x:e.x+8,y:e.y+6}),i.square={x:e.x+8.5,y:e.y+6.5}},kltower(e,t){s(e.x,e.y,e.w,e.h,G.HILL),m(e.x,e.y,e.w,e.h,t,.7,.03),s(e.x+5,e.y+5,3,3,G.PLAZA);for(let t=e.y+4;t<e.y+9;t++)for(let r=e.x+4;r<e.x+9;r++)n[t*128+r]=0;d(u(`kltower`,e.x+5.6,e.y+5.6,1.8,1.8,421,{}),`KL Tower`,`look-ahead`,{n:`Kumar`,role:`tower guide`}),h(e,e.x+1,e.y+1,11,11,`forest`),i.places.push({name:`KL Tower`,x:e.x+6,y:e.y+6})},klcc(e,t){f(e),s(e.x+1,e.y+1,e.w-2,5,G.PLAZA),s(e.x+1,e.y+6,e.w-2,e.h-7,G.PARK),s(e.x+3,e.y+7,7,3,G.WATER),s(e.x+5,e.y+10,3,1,G.WATER),m(e.x+1,e.y+7,e.w-2,e.h-8,t,.3,.1),u(`podium`,e.x+1,e.y+1,11,4,22,{c:`e9edf1`});let n=u(`twin`,e.x+1.6,e.y+1.4,3,3,452,{zm:22}),r=u(`twin`,e.x+8.4,e.y+1.4,3,3,452,{zm:22});d(n,`Twin Towers`,`how is the rack`,{n:`Siti`,role:`office worker`}),d(r,`Twin Towers`,`how is the rack`,{n:`Siti`,role:`office worker`}),u(`skybridge`,e.x+4.6,e.y+2.6,3.8,.6,6,{zm:172}),i.props.push({kind:`fountain`,x:e.x+6.5,y:e.y+8.5}),h(e,e.x+1,e.y+10,e.w-2,2,`park`),h(e,e.x+1,e.y+5,e.w-2,1,`plaza`),i.places.push({name:`KLCC · Twin Towers`,x:e.x+6,y:e.y+4}),i.klcc={x:e.x+6.5,y:e.y+8.5}},sentral(e){f(e),s(e.x+1,e.y+1,e.w-2,e.h-2,G.PLAZA),s(e.x+1,e.y+5,e.w-2,3,G.RAILG),d(u(`sentral`,e.x+2,e.y+1,9,3,24,{}),`KL Sentral`,`fastlane`,{n:`Pak Hamid`,role:`station master`}),u(`office`,e.x+1,e.y+8,3,3,170,{g:`4b7f8f`,crown:1}),u(`office`,e.x+5,e.y+8,3,3,140,{g:`6b8aa6`,hotel:1,crown:3}),u(`office`,e.x+9,e.y+9,2,2,110,{g:`3d6f8e`,crown:0}),i.props.push({kind:`ktm`,x:e.x+1.5,y:e.y+6.5}),h(e,e.x+1,e.y+4,e.w-2,1,`plaza`),i.places.push({name:`KL Sentral`,x:e.x+6,y:e.y+6})},m118(e){f(e),s(e.x+1,e.y+1,e.w-2,e.h-2,G.PLAZA),u(`podium`,e.x+4,e.y+1,6,6,20,{c:`dfe5ea`}),d(u(`m118`,e.x+5,e.y+2,4,4,679,{zm:20}),`Merdeka 118`,`what's short`,{n:`Kavitha`,role:`tower guide`}),u(`smerdeka`,e.x+1,e.y+7,6,5,14,{}),u(`office`,e.x+9,e.y+8,3,3,90,{g:`51708a`}),h(e,e.x+1,e.y+7,6,5,`plaza`),i.places.push({name:`Merdeka 118`,x:e.x+7,y:e.y+4})},trx(e){f(e),s(e.x+1,e.y+1,e.w-2,e.h-2,G.PLAZA),u(`podium`,e.x+1,e.y+6,11,6,22,{c:`e3e8ed`,garden:1}),d(u(`x106`,e.x+1,e.y+1,4,4,445,{}),`Exchange 106`,`due this week`,{n:`Daniel`,role:`trader`}),u(`office`,e.x+6,e.y+1,3,4,210,{g:`2d4a63`,crown:2}),u(`office`,e.x+10,e.y+1,2,3,160,{g:`6b8aa6`,crown:1}),u(`office`,e.x+3,e.y+7,2,2,120,{zm:22,g:`3f6b6b`,hotel:1,crown:3}),u(`office`,e.x+8,e.y+8,3,3,150,{zm:22,g:`5d7f9e`,crown:0}),i.places.push({name:`TRX · Exchange 106`,x:e.x+3,y:e.y+3})},stadium(e){s(e.x,e.y,e.w,e.h,G.PARKING),f(e),s(e.x+2,e.y+2,9,9,G.PLAZA),s(e.x+4,e.y+4,5,5,G.PITCH),d(u(`stadium`,e.x+2,e.y+2,9,9,42,{id:`stadium`}),`Bukit Jalil National Stadium`,`what's late`,{n:`Boon`,role:`stadium announcer`}),i.props.push({kind:`parked`,x:e.x+.6,y:e.y+11.2,w:11.8,h:.8}),i.places.push({name:`Bukit Jalil Stadium`,x:e.x+6,y:e.y+6}),i.stadium={x:e.x+6.5,y:e.y+6.5}}};for(let e=0;e<128;e++)for(let t=0;t<128;t++)(t<2||e<2||t>123||e>123)&&o(t,e,G.EDGE);Qd.forEach(e=>{for(let t=2;t<=123;t++)o(e,t,G.ART),o(e+1,t,G.ART),o(t,e,G.ART),o(t,e+1,G.ART)});for(let e=0;e<128;e++)for(let n=0;n<128;n++)sf(n,e)&&(t[e*128+n]=1,o(n,e,a(n,e)===G.ART?G.BRIDGE:G.WATER));let v={},y=[];for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=rf[e][t].split(`|`),r=n[0],s=n[1],c=n[2].split(`,`),l=4+15*t,u=4+15*e;(v[r]=v[r]||[]).push([l+6.5,u+6.5]),s===`g4`?([[`y`,l+6],[`x`,u+6]].forEach(e=>{let t=[],n=0;for(let r=0;r<13;r++){let i=e[0]===`y`?e[1]:l+r,a=e[0]===`y`?u+r:e[1];t.push([i,a]),sf(i,a)&&n++}n>=2?t.forEach(e=>{sf(e[0],e[1])||o(e[0],e[1],G.PROM)}):(t.forEach(e=>o(e[0],e[1],sf(e[0],e[1])?G.BRIDGEL:a(e[0],e[1])===G.PROM?G.PROM:G.LOC)),y.push(e[0]===`y`?{ax:`y`,c:l+6.5,lo:u-1,hi:u+14,w:1}:{ax:`x`,c:u+6.5,lo:l-1,hi:l+14,w:1}))}),[[l,u],[l+7,u],[l,u+7],[l+7,u+7]].forEach((e,t)=>i.lots.push({i:0,x:e[0],y:e[1],w:6,h:6,kind:c[t]||c[0],dist:r}))):i.lots.push({i:0,x:l,y:u,w:13,h:13,kind:c[0],dist:r,big:!0})}let b=y.filter(e=>{for(let t=e.lo+1;t<e.hi-1;t++){let n=e.ax===`y`?Math.floor(e.c):t,r=e.ax===`y`?t:Math.floor(e.c);if(a(n,r)===G.PROM)return!1}return!0});i.lots.forEach((e,t)=>{e.i=t;for(let n=e.y;n<e.y+e.h;n++)for(let i=e.x;i<e.x+e.w;i++)r[n*128+i]=t,a(i,n)===G.GRASS&&o(i,n,G.LOT);let n=tf(nf(e.dist+`:`+e.x+`:`+e.y));if(e.big){(_[e.kind]||_.park)(e,n);return}let i=af[e.kind]&&e.kind!==`riverwalk`;i&&f(e),(g[e.kind]||g.park)(e,n,e.x+1,e.y+1),i&&(e.walk={x0:e.x+.3,y0:e.y+.3,x1:e.x+e.w-.3,y1:e.y+e.h-.3})});for(let e=0;e<128;e++)for(let t=0;t<128;t++)a(t,e)===G.EDGE&&(t*7+e*13)%5<3&&(n[e*128+t]=ef.FOREST);return Object.keys(v).forEach(e=>{let t=v[e],n=0,r=0;t.forEach(e=>{n+=e[0],r+=e[1]}),i.districts.push({name:e,x:n/t.length,y:r/t.length})}),Qd.forEach(e=>{i.roads.push({ax:`x`,c:e+1,lo:3,hi:123,w:2,art:1}),i.roads.push({ax:`y`,c:e+1,lo:3,hi:123,w:2,art:1})}),b.forEach(e=>i.roads.push(e)),i.boats=[{ax:`x`,c:25.5,lo:64.6,hi:76.4},{ax:`y`,c:55.5,lo:34.6,hi:46.4},{ax:`x`,c:25.5,lo:94.6,hi:106.4}],i.places.push({name:`Your rack · warehouses`,x:92,y:106}),i.places.sort((e,t)=>e.name<t.name?-1:1),i}var uf=16;function df(e){let t={};return(e.properties||[]).forEach(e=>{let n=e.value;if(e.type===`string`&&typeof n==`string`&&(n.charAt(0)===`{`||n.charAt(0)===`[`))try{n=JSON.parse(n)}catch{}t[e.name]=n}),t}function ff(e){let t=t=>(e.layers||[]).filter(e=>e.name===t)[0]||{data:[],objects:[]},n=(e.tilesets||[]).filter(e=>e.name===`kl-trees`)[0]?.firstgid||$d.length+1,r=new Uint8Array(16384),i=new Uint8Array(16384),a=new Int16Array(16384).fill(-1);(t(`ground`).data||[]).forEach((e,t)=>{t<16384&&(r[t]=e?Math.min($d.length-1,e-1):G.GRASS)}),(t(`trees`).data||[]).forEach((e,t)=>{t<16384&&e&&(i[t]=Math.max(1,Math.min(4,e-n+1)))});let o=e=>e/uf,s=(t(`lots`).objects||[]).map((e,t)=>{let n=df(e),r={i:t,x:o(e.x),y:o(e.y),w:o(e.width),h:o(e.height),kind:e.type||e.class,dist:n.dist||e.name,big:!!n.big};return n.walk&&(r.walk={x0:r.x+.3,y0:r.y+.3,x1:r.x+r.w-.3,y1:r.y+r.h-.3}),r});s.forEach(e=>{for(let t=e.y;t<e.y+e.h;t++)for(let n=e.x;n<e.x+e.w;n++)a[t*128+n]=e.i});let c=(t(`buildings`).objects||[]).map(e=>({...df(e),st:e.type||e.class,x:o(e.x),y:o(e.y),w:o(e.width),d:o(e.height)})),l=(t(`roads`).objects||[]).map(e=>{let t=df(e),n=e.polyline[0],r=e.polyline[1],i=n.y===r.y?`x`:`y`;return{ax:i,c:o(i===`x`?n.y:n.x)+o(e.y||0),lo:o(Math.min(i===`x`?n.x:n.y,i===`x`?r.x:r.y)),hi:o(Math.max(i===`x`?n.x:n.y,i===`x`?r.x:r.y)),w:t.w||1,art:+((e.type||e.class)===`arterial`)}}),u=(t(`rails`).objects||[]).map(e=>{let t=df(e);return{id:t.rid,name:e.name,col:t.col,z:t.z,under:String(t.under||``).split(`,`).map(e=>+e||0),cars:t.cars||3,mono:t.mono||0,pts:e.polyline.map(t=>[o(t.x+(e.x||0)),o(t.y+(e.y||0))])}}),d={};return(t(`markers`).objects||[]).forEach(e=>d[e.name]={x:o(e.x),y:o(e.y)}),{g:r,trees:i,lotAt:a,lots:s,blds:c,roads:l,rails:u,places:(t(`places`).objects||[]).map(e=>({name:e.name,x:o(e.x),y:o(e.y)})),districts:(t(`districts`).objects||[]).map(e=>({name:e.name,x:o(e.x),y:o(e.y)})),zones:(t(`zones`).objects||[]).map(e=>({lot:a[Math.floor(o(e.y))*128+Math.floor(o(e.x))],x:o(e.x),y:o(e.y),w:o(e.width),h:o(e.height),kind:e.name})),props:(t(`props`).objects||[]).map(e=>({...df(e),kind:e.type||e.class,x:o(e.x),y:o(e.y),w:o(e.width),h:o(e.height)})),whSlots:(t(`warehouse slots`).objects||[]).map(e=>({lot:a[Math.floor(o(e.y))*128+Math.floor(o(e.x))],x:o(e.x),y:o(e.y)})),boats:(t(`boats`).objects||[]).map(e=>{let t=e.polyline[0],n=e.polyline[1],r=t.y===n.y?`x`:`y`;return{ax:r,c:o(r===`x`?t.y:t.x),lo:o(Math.min(r===`x`?t.x:t.y,r===`x`?n.x:n.y)),hi:o(Math.max(r===`x`?t.x:t.y,r===`x`?n.x:n.y))}}),square:d.square||{x:42,y:25},klcc:d.klcc||{x:85,y:42},stadium:d.stadium||{x:70,y:100},bb:d.bb||{x:90,y:60},hq:d.hq||{x:80,y:110}}}var pf=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get n(){return this.pos.length/3}v(e,t,n,r,i,a,o,s,c){this.pos.push(e,t,n),this.nor.push(r,i,a),this.uv.push(o,s),this.col.push(c.r,c.g,c.b)}quad(e,t,n,r,i,a=0,o=0,s=1,c=1){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],u=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],d=l[1]*u[2]-l[2]*u[1],f=l[2]*u[0]-l[0]*u[2],p=l[0]*u[1]-l[1]*u[0],m=Math.hypot(d,f,p)||1;d/=m,f/=m,p/=m,this.v(e[0],e[1],e[2],d,f,p,a,o,i),this.v(t[0],t[1],t[2],d,f,p,s,o,i),this.v(n[0],n[1],n[2],d,f,p,s,c,i),this.v(e[0],e[1],e[2],d,f,p,a,o,i),this.v(n[0],n[1],n[2],d,f,p,s,c,i),this.v(r[0],r[1],r[2],d,f,p,a,c,i)}tri(e,t,n,r){let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],o=i[1]*a[2]-i[2]*a[1],s=i[2]*a[0]-i[0]*a[2],c=i[0]*a[1]-i[1]*a[0],l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,this.v(e[0],e[1],e[2],o,s,c,0,0,r),this.v(t[0],t[1],t[2],o,s,c,0,0,r),this.v(n[0],n[1],n[2],o,s,c,0,0,r)}walls(e,t,n,r,i,a,o,s=1,c=1,l=0,u=0){let d=e+n,f=t+r,p=u+c;this.quad([e,i,f],[d,i,f],[d,a,f],[e,a,f],o,l,u,l+n*s,p),this.quad([d,i,f],[d,i,t],[d,a,t],[d,a,f],o,l,u,l+r*s,p),this.quad([d,i,t],[e,i,t],[e,a,t],[d,a,t],o,l,u,l+n*s,p),this.quad([e,i,t],[e,i,f],[e,a,f],[e,a,t],o,l,u,l+r*s,p)}top(e,t,n,r,i,a){this.quad([e,i,mf(t,r)],[e+n,i,mf(t,r)],[e+n,i,t],[e,i,t],a)}box(e,t,n,r,i,a,o,s){this.walls(e,t,n,r,i,a,o),this.top(e,t,n,r,a,s||o)}cyl(e,t,n,r,i,a,o=12,s=1,c=1,l,u=0,d=0){let f=2*Math.PI*n;for(let l=0;l<o;l++){let p=l/o*Math.PI*2,m=(l+1)/o*Math.PI*2,h=[e+Math.cos(p)*n,t+Math.sin(p)*n],g=[e+Math.cos(m)*n,t+Math.sin(m)*n];this.quad([g[0],r,g[1]],[h[0],r,h[1]],[h[0],i,h[1]],[g[0],i,g[1]],a,u+f*s*l/o,d,u+f*s*(l+1)/o,d+c)}if(l)for(let r=0;r<o;r++){let a=r/o*Math.PI*2,s=(r+1)/o*Math.PI*2;this.tri([e,i,t],[e+Math.cos(s)*n,i,t+Math.sin(s)*n],[e+Math.cos(a)*n,i,t+Math.sin(a)*n],l)}}cone(e,t,n,r,i,a,o,s=10){for(let c=0;c<s;c++){let l=c/s*Math.PI*2,u=(c+1)/s*Math.PI*2;r>1e-4?this.quad([e+Math.cos(u)*n,i,t+Math.sin(u)*n],[e+Math.cos(l)*n,i,t+Math.sin(l)*n],[e+Math.cos(l)*r,a,t+Math.sin(l)*r],[e+Math.cos(u)*r,a,t+Math.sin(u)*r],o):this.tri([e+Math.cos(u)*n,i,t+Math.sin(u)*n],[e+Math.cos(l)*n,i,t+Math.sin(l)*n],[e,a,t],o)}}dome(e,t,n,r,i,a=n,o=10,s=4){for(let c=0;c<s;c++){let l=c/s*Math.PI/2,u=(c+1)/s*Math.PI/2,d=Math.cos(l)*n,f=Math.cos(u)*n,p=r+Math.sin(l)*a,m=r+Math.sin(u)*a;this.cone(e,t,d,f,p,m,i,o)}}gable(e,t,n,r,i,a,o,s=!1){if(s){let s=e+n/2;this.quad([e+n,i,t+r],[e+n,i,t],[s,i+a,t],[s,i+a,t+r],o),this.quad([e,i,t],[e,i,t+r],[s,i+a,t+r],[s,i+a,t],o),this.tri([e,i,t+r],[e+n,i,t+r],[s,i+a,t+r],o),this.tri([e+n,i,t],[e,i,t],[s,i+a,t],o)}else{let s=t+r/2;this.quad([e,i,t+r],[e+n,i,t+r],[e+n,i+a,s],[e,i+a,s],o),this.quad([e+n,i,t],[e,i,t],[e,i+a,s],[e+n,i+a,s],o),this.tri([e+n,i,t+r],[e+n,i,t],[e+n,i+a,s],o),this.tri([e,i,t],[e,i,t+r],[e,i+a,s],o)}}hip(e,t,n,r,i,a,o){let s=Math.min(n,r)*.3,c=e+n/2,l=t+r/2,u=i+a;if(n>=r){let a=[c-(n/2-s),l],d=[c+(n/2-s),l];this.quad([e,i,t+r],[e+n,i,t+r],[d[0],u,d[1]],[a[0],u,a[1]],o),this.quad([e+n,i,t],[e,i,t],[a[0],u,a[1]],[d[0],u,d[1]],o),this.tri([e+n,i,t+r],[e+n,i,t],[d[0],u,d[1]],o),this.tri([e,i,t],[e,i,t+r],[a[0],u,a[1]],o)}else{let a=[c,l-(r/2-s)],d=[c,l+(r/2-s)];this.quad([e+n,i,t+r],[e+n,i,t],[a[0],u,a[1]],[d[0],u,d[1]],o),this.quad([e,i,t],[e,i,t+r],[d[0],u,d[1]],[a[0],u,a[1]],o),this.tri([e,i,t+r],[e+n,i,t+r],[d[0],u,d[1]],o),this.tri([e+n,i,t],[e,i,t],[a[0],u,a[1]],o)}}geometry(){let e=new Ja;return e.setAttribute(`position`,new Ia(this.pos,3)),e.setAttribute(`normal`,new Ia(this.nor,3)),e.setAttribute(`uv`,new Ia(this.uv,2)),e.setAttribute(`color`,new Ia(this.col,3)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function mf(e,t){return e+t}function hf(e){return(e<=150?e:150+(e-150)*.62)/16}var gf=new V(1,1,1).normalize();function J(e){return new U(typeof e==`number`?e:`#`+e)}var Y=(e,t,n)=>e<t?t:e>n?n:e,_f=(e,t,n)=>e+(t-e)*n,vf=(e,t)=>1-Math.exp(-e/Math.max(1e-4,t));function yf(e){let t=e>>>0||9;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}var bf={glass:4,grid:3,strip:2,small:2,arch:3,corr:4},xf=32;function Sf(){let e=document.createElement(`canvas`);return e.width=128,e.height=128,e}function Cf(e,t,n,r,i){let a=!!i,o=t=>e.fillStyle=t;if(t===`glass`){if(a){o(i),e.fillRect(n+1,r+4,30,26);return}o(`rgba(205,222,235,0.28)`),e.fillRect(n,r,xf,xf);let t=e.createLinearGradient(n,r,n+xf,r+xf);t.addColorStop(0,`rgba(255,255,255,0.18)`),t.addColorStop(1,`rgba(255,255,255,0)`),o(t),e.fillRect(n,r,xf,xf),o(`rgba(228,236,244,0.9)`),e.fillRect(n,r,2,xf),o(`rgba(18,28,38,0.6)`),e.fillRect(n,r+xf-4,xf,4)}else if(t===`grid`)o(a?i:`rgba(34,48,66,1)`),e.fillRect(n+6,r+7,20,19),a||(o(`rgba(170,200,222,0.55)`),e.fillRect(n+6,r+7,20,4),o(`rgba(245,245,240,0.9)`),e.fillRect(n+4,r+xf-6,24,2));else if(t===`strip`)o(a?i:`rgba(40,56,72,1)`),e.fillRect(n+3,r+6,29,17),a||(o(`rgba(255,255,255,0.85)`),e.fillRect(n,r+xf-8,xf,2),o(`rgba(160,190,210,0.4)`),e.fillRect(n+3,r+6,29,3));else if(t===`small`)o(a?i:`rgba(44,52,62,1)`),e.fillRect(n+10,r+9,12,13),a||(o(`rgba(250,250,245,0.95)`),e.fillRect(n+8,r+7,16,2),e.fillRect(n+8,r+22,16,2));else if(t===`arch`)o(a?i:`rgba(56,48,40,1)`),e.fillRect(n+9,r+12,14,14),e.beginPath(),e.arc(n+16,r+12,7,Math.PI,0),e.fill(),a||(o(`rgba(255,255,255,0.9)`),e.fillRect(n+6,r+27,20,2),e.fillRect(n+6,r+3,20,1.5));else if(t===`corr`){if(a)return;o(`rgba(0,0,0,0.16)`);for(let t=0;t<xf;t+=4)e.fillRect(n+t,r,1.5,xf);o(`rgba(255,255,255,0.18)`);for(let t=2;t<xf;t+=4)e.fillRect(n+t,r,1,xf)}}var wf={};function Tf(e,t){if(wf[e])return wf[e];let n=Sf(),r=Sf(),i=n.getContext(`2d`),a=r.getContext(`2d`),o=yf(e.length*977+13);a.fillStyle=`#000`,a.fillRect(0,0,128,128);let s=[`#ffd58a`,`#ffe6b8`,`#ffca70`,`#d9ecff`,`#fff0d0`,`#ffd9a0`];for(let t=0;t<4;t++)for(let n=0;n<4;n++)Cf(i,e,n*xf,t*xf,null),o()<(e===`glass`?.62:.5)&&Cf(a,e,n*xf,t*xf,s[Math.floor(o()*s.length)]);let c=e=>{let n=new as(e);return n.wrapS=n.wrapT=Jt,n.colorSpace=_r,n.anisotropy=t,n.generateMipmaps=!0,n.minFilter=nn,n};return wf[e]={map:c(n),lit:c(r)},wf[e]}function Ef(e,t){let n=Tf(e,t),r=new Ms({map:n.map,emissiveMap:n.lit,emissive:new U(1,1,1),emissiveIntensity:0,vertexColors:!0});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#ifdef USE_MAP
 vec4 texelColor = texture2D( map, vMapUv );
 diffuseColor.rgb = mix( vColor.rgb, texelColor.rgb, texelColor.a );
#endif`).replace(`#include <color_fragment>`,``)},r.customProgramCacheKey=()=>`facade-mix`,r}var Df=[`glass`,`grid`,`strip`,`small`,`arch`,`corr`,`plain`,`neon`],Of=class{constructor(e){this.root=new Gi,this.recs=[],this.byId={},this.meshes={city:{},wh:{}},this.orig={city:{},wh:{}},this.dyn=new Gi,this.tops=[],this.boards={},this.flags=[],this.towerRing=null,this.beacons=new Gi,this.gbs={city:{},wh:{}},this.cur=null,this.group=`city`,this.ray0=new ao,this.v0=new V;let t={};[`glass`,`grid`,`strip`,`small`,`arch`,`corr`].forEach(n=>t[n]=Ef(n,e)),t.plain=new Ms({vertexColors:!0}),t.neon=new oo({vertexColors:!0,toneMapped:!1}),this.mats=t,this.root.add(this.dyn),this.root.add(this.beacons)}gb(e,t){let n=this.gbs[e];return n[t]||(n[t]=new pf)}mark(e,t){let n=this.gb(this.group,e),r=n.n;if(t(n),this.cur){let t=this.cur.ranges.filter(t=>t.bk===e&&t.start+t.count===r)[0];t?t.count+=n.n-r:this.cur.ranges.push({bk:e,start:r,count:n.n-r})}}walls(e,t,n,r,i,a,o,s,c,l){let u=yf(nf(t.id+`:`+n+`:`+o)),d=l||Math.max(1,Math.round((s-o)*16/3.6));this.mark(e,t=>t.walls(n,r,i,a,o,s,c,bf[e]/4,d/4,Math.floor(u()*4)/4,Math.floor(u()*4)/4))}plain(e){this.mark(`plain`,e)}neon(e){this.mark(`neon`,e)}add(e,t=`city`){let n={id:e.id,b:e,ranges:[],box:new ha,top:0,dyn:[],group:t};this.cur=n,this.group=t;let r=e.zm?hf(e.zm):0,i=hf(e.m),a=r+i,o=e.x,s=e.y,c=e.w,l=e.d,u=(e,t=1)=>J(e).multiplyScalar(t),d=(e=1)=>this.plain(t=>t.top(o,s,c,l,a,u(`b9c0c6`,e))),f=a;switch(e.st){case`terrace`:this.walls(`small`,e,o,s,c,l,0,a,u(e.c),2),this.plain(t=>t.gable(o-.05,s-.05,c+.1,l+.1,a,.35,u(e.r),!!e.alongY)),f=a+.35;break;case`bungalow`:this.walls(`small`,e,o+.15,s+.15,c-.3,l-.3,0,a,u(e.c),2),this.plain(t=>t.hip(o,s,c,l,a,.45,u(e.r))),f=a+.45;break;case`kampung`:{let t=.28;this.plain(e=>[[.05,.05],[c-.13,.05],[.05,l-.13],[c-.13,l-.13]].forEach(n=>e.box(o+n[0],s+n[1],.08,.08,0,t,u(`4a3020`)))),this.walls(`small`,e,o,s,c,l,t,a,u(e.c),1),this.plain(n=>{n.top(o,s,c,l,t,u(e.c,.8)),n.gable(o-.12,s-.12,c+.24,l+.24,a,.45,u(e.r),c<l),n.quad([o+.3,0,s+l+.45],[o+.7,0,s+l+.45],[o+.7,t,s+l],[o+.3,t,s+l],u(`6b4a2f`))}),f=a+.45;break}case`shop`:{let t=e.cols.length,n=.28;for(let r=0;r<t;r++){let i=e.alongY?o:o+c*r/t,d=e.alongY?s+l*r/t:s,f=e.alongY?c:c/t,p=e.alongY?l/t:l;this.walls(`arch`,e,i,d,f,p,n,a,u(e.cols[r]),Math.max(2,Math.round(e.m/4))),this.plain(t=>{t.walls(i+.04,d+.04,f-.08,p-.08,0,n,u(`3a332c`)),t.top(i,d,f,p,a,u(e.cols[r],.9))});let m=[`c0392b`,`f1c40f`,`1f6f8b`,`ffffff`,`2e8b57`][(nf(e.id)+r)%5];this.neon(t=>{e.alongY?t.quad([o+c+.02,.31000000000000005,d+p*.85],[o+c+.02,.31000000000000005,d+p*.15],[o+c+.02,.41000000000000003,d+p*.15],[o+c+.02,.41000000000000003,d+p*.85],u(m,.85)):t.quad([i+f*.15,.31000000000000005,s+l+.02],[i+f*.85,.31000000000000005,s+l+.02],[i+f*.85,.41000000000000003,s+l+.02],[i+f*.15,.41000000000000003,s+l+.02],u(m,.85))})}this.plain(t=>t.gable(o,s,c,l,a,.22,u(e.r),!!e.alongY)),f=a+.22;break}case`flats`:{this.walls(`strip`,e,o,s,c,l,0,a,u(e.c));let t=Math.min(.5,c*.18);this.plain(n=>{n.box(o+c/2-t/2,s-.02,t,l+.04,0,a+.15,u(e.a)),d(),n.cyl(o+c*.25,s+l*.5,.18,a,a+.3,u(`8f9aa3`),8,1,1,u(`a8b2bb`))}),f=a+.3;break}case`podium`:this.walls(`glass`,e,o,s,c,l,r,a,u(e.c,.95),2),this.plain(t=>{t.top(o,s,c,l,a,u(e.c,.92)),e.pool&&t.top(o+.3,s+.3,1.3,.7,a+.01,u(`3fb5d6`)),e.garden&&t.top(o+.3,s+.3,c-.6,l-.6,a+.01,u(`5f9f4f`))});break;case`condo`:this.walls(`strip`,e,o,s,c,l,r,a,u(e.c)),this.plain(t=>{t.box(o+c-.32,s+.2,.34,l-.4,r,a+.2,u(e.a)),d()}),e.crown===1?this.plain(t=>t.gable(o,s,c,l,a,.9,u(e.a,.9))):e.crown===2?this.neon(e=>e.walls(o+.15,s+.15,c-.3,l-.3,a,a+.3,u(`7fd6ff`,.9))):this.plain(e=>e.cyl(o+c/2,s+l/2,.22,a,a+.35,u(`8f9aa3`),8,1,1,u(`a8b2bb`))),f=a+.9;break;case`office`:case`hq`:{let t=e.tiers||1,n=r,d=e.civic||e.arches?e.arches?`arch`:`grid`:`glass`,p=e.st===`hq`?u(e.hqCol||`1f6f8b`):u(e.g||`3d6f8e`);for(let r=0;r<t;r++){let a=i/t,f=r*Math.min(.3,Math.min(c,l)*.12);this.walls(d,e,o+f,s+f,c-f*2,l-f*2,n,n+a,p),this.plain(e=>e.top(o+f,s+f,c-f*2,l-f*2,n+a,u(`aeb7bf`))),e.civic&&this.plain(e=>{for(let t=1;t<4;t++)e.box(o+f+(c-f*2)*t/4-.03,s+l-f-.02,.06,.06,n,n+a,u(`ffffff`))}),n+=a}let m=(t-1)*Math.min(.3,Math.min(c,l)*.12),h=o+m,g=s+m,_=c-m*2,v=l-m*2;e.crown===1?(this.plain(e=>e.cone(h+_/2,g+v/2,.08,.01,n,n+2.6,u(`d6dde3`),6)),f=n+2.6):e.crown===2?(this.plain(t=>{t.quad([h,n,g+v],[h+_,n,g+v],[h+_,n+1.2,g],[h,n+1.2,g],u(e.g||`3d6f8e`,1.25)),t.tri([h+_,n,g+v],[h+_,n,g],[h+_,n+1.2,g],u(e.g||`3d6f8e`,.9)),t.tri([h,n,g],[h,n,g+v],[h,n+1.2,g],u(e.g||`3d6f8e`,.9))}),f=n+1.2):e.crown===3?(this.neon(t=>t.walls(h+.12,g+.12,_-.24,v-.24,n,n+.45,u(e.hotel?`ffb86b`:`9fe7ff`,.9))),this.plain(e=>e.top(h+.12,g+.12,_-.24,v-.24,n+.45,u(`c7cfd6`))),f=n+.45):this.plain(e=>{_>1.5&&e.cyl(h+_/2,g+v/2,.45,n,n+.02,u(`e8edf0`),12,1,1,u(`d0d6da`));for(let t=0;t<3;t++)e.box(h+.2+t*(_-.6)/3,g+.25,.28,.28,n,n+.18,u(`aeb6bd`))}),e.st===`hq`&&(this.neon(t=>t.walls(o-.02,s-.02,c+.04,l+.04,a-.25,a-.1,u(e.hqFlag||`22d3ee`))),this.plain(e=>e.cyl(o+.25,s+.25,.03,f,f+1.4,u(`e8edf0`),6)),this.flag(o+.25,s+.25,f+1.4,`hq`,e.hqFlag),f+=1.4),i>9&&this.tops.push(new V(h+_/2,f+.1,g+v/2));break}case`mall`:this.walls(`glass`,e,o,s,c,l,0,i*.35,u(e.c,.9),2),this.walls(`grid`,e,o,s,c,l,i*.35,a,u(e.c),3),this.plain(t=>{t.top(o,s,c,l,a,u(`c7ced4`)),t.box(o+c*.35,s+l-.05,c*.3,.12,0,i*.8,u(e.g||`6fa8c9`));for(let e=0;e<4;e++)t.box(o+.3+e*.9,s+.4,.4,.4,a,a+.2,u(`aeb6bd`))}),this.neon(t=>t.walls(o-.01,s-.01,c+.02,l+.02,a-.12,a,u([`ff4fd8`,`4fd8ff`,`ffd24f`][nf(e.id)%3]))),e.screen&&this.board(e.screen,o+c+.03,s+.4,l-.8,hf(12),hf(16),`x`);break;case`warehouse`:{let t=(e.state||{}).dead>0,n=t?`b0aa9c`:e.c;this.walls(`corr`,e,o,s,c,l,0,a,u(n),1),this.plain(e=>{e.top(o,s,c,l,a,u(t?`9a958a`:`8f9aa3`));let n=Math.max(1,Math.round(c/1.4));for(let t=0;t<n;t++)e.quad([o+(t+.2)/n*c,0,s+l+.01],[o+(t+.8)/n*c,0,s+l+.01],[o+(t+.8)/n*c,Math.min(.85,i*.6),s+l+.01],[o+(t+.2)/n*c,Math.min(.85,i*.6),s+l+.01],u(`5d6870`));for(let t=0;t<3;t++)e.top(o+.4+t*(c-.8)/3,s+.3,.3,l-.6,a+.01,u(`cfe8f5`));e.box(o+c+.02,s+.3,.6,l-.6,0,.12,u(`9aa1a8`))});break}case`factory`:this.walls(`corr`,e,o,s,c,l,0,a,u(e.c),1),this.plain(t=>{for(let n=0;n<4;n++){let r=o+n*c/4,i=r+c/4;t.quad([r,a,s+l],[i,a,s+l],[i,a+.45,s],[r,a+.45,s],u(e.r)),t.tri([i,a,s+l],[i,a,s],[i,a+.45,s],u(`cfe8f5`,.9)),t.tri([r,a,s],[r,a,s+l],[r,a+.45,s],u(e.r,.8))}e.chim&&t.cyl(o+.5,s+.5,.15,0,a+1.8,u(`a8553b`),8,1,1,u(`6a3a2a`))}),f=a+(e.chim?1.8:.45);break;case`shed`:this.plain(t=>{[[.1,.1],[c-.18,.1],[.1,l-.18],[c-.18,l-.18],[c/2,l-.18]].forEach(e=>t.box(o+e[0],s+e[1],.08,.08,0,a,u(`5a5a5a`)));for(let e=0;e<5;e++)t.box(o+.3+e*(c-.6)/5,s+l*.45,.4,.3,0,.2,u([`e74c3c`,`f1c40f`,`3498db`,`2ecc71`,`e67e22`][e]));t.gable(o-.2,s-.2,c+.4,l+.4,a,.4,u(e.r))}),f=a+.4;break;case`colonial`:this.walls(`arch`,e,o,s,c,l,0,a,u(e.c)),e.deco?this.plain(t=>{t.top(o,s,c,l,a,u(e.c,.95));for(let e=1;e<6;e++)t.box(o+c*e/6-.04,s+l-.03,.08,.08,0,a+.25,u(`ffffff`));t.box(o+c*.35,s+l-.3,c*.3,.32,0,a+.5,u(`ffffff`))}):this.plain(t=>t.hip(o-.05,s-.05,c+.1,l+.1,a,.5,u(e.r))),f=a+.5;break;case`masjid`:this.walls(`arch`,e,o,s,c,l,0,a,u(e.c),2),this.plain(e=>{e.top(o,s,c,l,a,u(`e6dccb`));let t=(t,n,r)=>{e.cyl(t,n,r*.8,a,a+.2,u(`f1f1f1`),12),e.dome(t,n,r,a+.2,u(`f6f6f4`),r*1.25,12,5),e.cone(t,n,.04,0,a+.2+r*1.25,a+.5+r*1.25,u(`d4af37`),6)};t(o+c*.5,s+l*.5,.75),t(o+c*.2,s+l*.8,.4),t(o+c*.8,s+l*.2,.4),[[o+.2,s+l-.2],[o+c-.2,s+.2]].forEach(t=>{e.cyl(t[0],t[1],.15,0,a+2.1,u(`e9dcc4`),10,1,1),e.dome(t[0],t[1],.2,a+2.1,u(`f4f4f4`),.3,8,3)})}),f=a+2.4;break;case`sasb`:{let t=`b5583a`;this.walls(`arch`,e,o,s,c,l,0,a,u(t),3),this.plain(e=>{e.top(o,s,c,l,a,u(`8c4a33`)),e.box(o-.02,s-.02,c+.04,l+.04,a-.08,a,u(`f2efe6`));let n=(n,r,i)=>{let a=o+c*.55;e.walls(a-i,n-i,i*2,i*2,0,r,u(t)),e.top(a-i,n-i,i*2,i*2,r,u(`8c4a33`)),e.dome(a,n,i*1.15,r,u(`3f9f86`),i*1.4,12,4),e.cone(a,n,.04,0,r+i*1.4,r+i*1.4+.6,u(`d4af37`),6)};n(s+l*.5,hf(40),.55),n(s+.9,hf(24),.4),n(s+l-.9,hf(24),.4)}),this.neon(e=>e.cyl(o+c*.55+.56,s+l*.5,.22,hf(40)-.75,hf(40)-.74,u(`fff3c4`),12,1,1,u(`fff3c4`))),f=hf(40)+1.4;break}case`flagpole`:this.plain(e=>e.cyl(o+.15,s+.15,.04,0,a,u(`e8edf0`),6)),this.flag(o+.15,s+.15,a,`my`);break;case`fountain`:this.plain(e=>{e.cyl(o+.5,s+.5,.5,0,.1,u(`cfd6dc`),14,1,1,u(`4aa3c8`)),e.cyl(o+.5,s+.5,.08,0,.6,u(`e6e1d3`),8,1,1)});break;case`kltower`:{let t=o+c/2,r=s+l/2,d=i*.66;this.walls(`grid`,e,o,s,c,l,0,.7,u(`e8e4da`),2),this.plain(e=>{e.top(o,s,c,l,.7,u(`cfc8b8`)),e.cyl(t,r,.34,.7,d-.5,u(`dcd6ca`),14),e.cone(t,r,.55,.85,d-.6,d,u(`cfd8dc`),16)}),this.mark(`glass`,e=>e.cyl(t,r,.85,d,d+1.3,u(`8fb3c9`),16,1,3)),this.plain(e=>{e.cone(t,r,.85,.5,d+1.3,d+1.9,u(`dfe6ea`),16),e.cyl(t,r,.18,d+1.9,d+3.2,u(`e6e1d3`),10),e.cone(t,r,.05,.01,d+3.2,a,u(`e8edf0`),6)});let f=new yo(new us(.9,.9,.18,24,1,!0),new oo({color:5232895,toneMapped:!1,side:2}));f.position.set(t,d+.7,r),this.towerRing=f,n.dyn.push(f),this.dyn.add(f),this.tops.push(new V(t,a,r));break}case`twin`:{let e=o+c/2,t=s+l/2,n=u(`c9d3dc`);[[0,.62,1.45],[.62,.78,1.25],[.78,.86,1.05],[.86,.91,.82],[.91,.94,.55]].forEach(a=>{let o=r+i*.82*a[0],s=r+i*.82*a[1];this.mark(`glass`,r=>r.cyl(e,t,a[2],o,s,n,16,1,Math.max(1,Math.round((s-o)*4.4))/4)),this.plain(r=>r.cyl(e,t,a[2],s-.02,s,n,16,1,1,u(`b8c2cb`)))}),this.plain(n=>n.cone(e,t,.18,.02,r+i*.82*.94,a,u(`e8edf0`),8)),this.tops.push(new V(e,a,t));break}case`skybridge`:this.walls(`glass`,e,o,s,c,l,r,r+.4,u(`b8c4cf`),2),this.plain(e=>{e.top(o,s,c,l,r+.4,u(`9aa6b2`)),e.box(o+.2,s+.25,.1,.1,r-2.4,r,u(`9aa6b2`)),e.box(o+c-.3,s+.25,.1,.1,r-2.4,r,u(`9aa6b2`))});break;case`m118`:{let t=i*.86;for(let n=0;n<9;n++){let i=n/9,a=i*i*Math.min(c,l)*.42,d=t/9;this.walls(`glass`,e,o+a,s+a,c-a*2,l-a*2,r+d*n,r+d*(n+1),u(`6f8fa8`)),this.plain(e=>e.top(o+a,s+a,c-a*2,l-a*2,r+d*(n+1),u(`8faabd`)))}this.plain(e=>e.cone(o+c/2,s+l/2,.22,.02,r+t,a,u(`e8edf0`),8)),this.tops.push(new V(o+c/2,a,s+l/2));break}case`x106`:{let t=i*.94;this.walls(`glass`,e,o,s,c,l,0,t,u(`2f4a62`)),this.plain(e=>{e.quad([o,t,s+l],[o+c,t,s+l],[o+c,t+i*.06,s],[o,t+i*.06,s],u(`3f6b8a`)),e.tri([o+c,t,s+l],[o+c,t,s],[o+c,t+i*.06,s],u(`2f4a62`)),e.tri([o,t,s],[o,t,s+l],[o,t+i*.06,s],u(`2f4a62`))}),this.tops.push(new V(o+c/2,a,s+l/2));break}case`sentral`:{let t=i*.6;this.walls(`glass`,e,o,s,c,l,0,t,u(`e9edf0`),2),this.plain(e=>{let n=s,r=t;for(let a=1;a<=8;a++){let d=a/8*Math.PI,f=s+l/2-Math.cos(d)*l/2,p=t+Math.sin(d)*i/2;e.quad([o,r,n],[o,p,f],[o+c,p,f],[o+c,r,n],u(`b8c8d6`,.85+.2*Math.sin(d))),n=f,r=p}}),this.board(`sentral`,o+c+.03,s+.3,l-.6,hf(4),hf(7),`x`),f=t+i/2;break}case`stadium`:{let e=o+c/2,t=s+l/2,n=c/2,r=n*.62;this.plain(a=>{for(let o=0;o<32;o++){let s=o/32*Math.PI*2,c=(o+1)/32*Math.PI*2,l=(n,r,i)=>[e+Math.cos(n)*r,i,t+Math.sin(n)*r];a.quad(l(c,r,.3),l(s,r,.3),l(s,n,i),l(c,n,i),u(Math.sin(s*3)>0?`c0392b`:`e74c3c`,.95)),a.quad(l(s,n,0),l(c,n,0),l(c,n,i),l(s,n,i),u(`dfe6ee`)),a.quad(l(s,n*1.02,i),l(c,n*1.02,i),l(c,n*.74,i+.35),l(s,n*.74,i+.35),u(`f4f6f8`)),a.quad(l(c,n*1.02,i-.02),l(s,n*1.02,i-.02),l(s,n*.74,i+.33),l(c,n*.74,i+.33),u(`d0d6dc`))}[.785,2.356,3.927,5.498].forEach(r=>a.box(e+Math.cos(r)*n*.9-.06,t+Math.sin(r)*n*.9-.06,.12,.12,i,i+1.6,u(`9aa1a8`)))}),this.board(`stadium`,e+n*.7,t-.9,1.8,i-1.3,1,`x`),f=i+1.6;break}case`smerdeka`:this.plain(e=>{let t=o+c/2,n=s+l/2,r=Math.min(c,l)/2;e.cyl(t,n,r*.6,0,.02,u(`4f9a45`),24,1,1,u(`4f9a45`));for(let a=0;a<24;a++){let o=a/24*Math.PI*2,s=(a+1)/24*Math.PI*2;e.quad([t+Math.cos(s)*r*.62,.1,n+Math.sin(s)*r*.62],[t+Math.cos(o)*r*.62,.1,n+Math.sin(o)*r*.62],[t+Math.cos(o)*r,i,n+Math.sin(o)*r],[t+Math.cos(s)*r,i,n+Math.sin(s)*r],u(`c9c2b0`))}});break;case`arena`:this.walls(`glass`,e,o,s,c,l,0,i*.5,u(e.c),2),this.plain(e=>e.dome(o+c/2,s+l/2,c*.55,i*.5,u(`eef3f7`),i*.6,16,5)),f=i*1.1;break;case`aquatic`:this.walls(`glass`,e,o,s,c,l,0,a,u(e.c),2),this.plain(e=>{for(let t=0;t<4;t++)e.quad([o+t*c/4,a,s+l],[o+(t+1)*c/4,a,s+l],[o+(t+1)*c/4,a+.5,s],[o+t*c/4,a+.5,s],u(`dff3fa`))});break;case`library`:this.walls(`grid`,e,o,s,c,l,0,a,u(e.c),3),this.plain(t=>{for(let e=0;e<7;e++)t.box(o+.15+e*(c-.4)/6,s+l-.06,.1,.1,0,a,u(`ffffff`));let n=o+c/2,r=s+l/2;t.quad([o,a,s+l],[o+c,a,s+l],[n,a+2.1,r],[n,a+2.1,r],u(e.r)),t.tri([o+c,a,s+l],[o+c,a,s],[n,a+2.1,r],u(e.r,.8)),t.tri([o+c,a,s],[o,a,s],[n,a+2.1,r],u(e.r,.7)),t.tri([o,a,s],[o,a,s+l],[n,a+2.1,r],u(e.r,.75))}),f=a+2.1;break;case`hospital`:this.walls(`grid`,e,o,s,c,l,0,a,u(e.c)),this.plain(e=>e.top(o,s,c,l,a,u(`c9d0d6`))),this.neon(e=>{let t=o+c/2,n=s+l/2;e.top(t-.12,n-.5,.24,1,a+.02,u(`16a34a`)),e.top(t-.5,n-.12,1,.24,a+.02,u(`16a34a`))}),this.board(`vc`,o+c+.03,s+.5,l-1,a-hf(12),hf(8),`x`);break;case`canopy`:this.plain(t=>{for(let e=0;e<=4;e++)t.box(o+e*c/4-.03,s+.02,.06,.06,0,a,u(`3a3a3a`)),t.box(o+e*c/4-.03,s+l-.08,.06,.06,0,a,u(`3a3a3a`));t.gable(o,s,c,l,a,.25,u(e.c),!1)}),f=a+.25;break;case`ctemple`:this.walls(`arch`,e,o+.1,s+.1,c-.2,l-.2,0,a,u(e.c),1),this.plain(t=>{t.gable(o-.25,s-.25,c+.5,l+.5,a,.55,u(e.r)),t.box(o,s+l/2-.04,c,.08,a+.5,a+.6,u(`d4af37`))}),f=a+.6;break;case`gopuram`:this.plain(e=>{let t=[`e84393`,`fdcb6e`,`00b894`,`0984e3`,`e17055`,`6c5ce7`];for(let n=0;n<6;n++){let r=n*.1,a=i/6;e.box(o+r,s+r,c-r*2,l-r*2,a*n,a*(n+1),u(t[n]))}e.dome(o+c/2,s+l/2,.25,i,u(`d4af37`),.3,8,3)});break;case`monument`:this.plain(e=>{e.box(o-.2,s-.2,c+.4,l+.4,0,.35,u(`cfc8b8`)),e.box(o+.4,s+.4,c-.8,l-.8,.35,a,u(`8c7b5a`))});break;case`aviary`:this.plain(e=>e.dome(o+c/2,s+l/2,c*.55,0,u(`dfe8e0`),i,16,6));break;case`pavilion`:this.plain(e=>{[[.05,.05],[.87,.05],[.05,.87],[.87,.87]].forEach(t=>e.box(o+t[0],s+t[1],.08,.08,0,a,u(`5a4a3a`))),e.hip(o-.1,s-.1,c+.2,l+.2,a,.4,u(`8c4a2f`))}),f=a+.4;break;case`kiosk`:this.plain(t=>{t.box(o+.2,s+.2,c-.4,l-.4,0,a,u(e.c)),t.gable(o,s,c,l,a,.15,u(`2e8b57`))});break;case`scrap`:this.plain(t=>{let n=yf(nf(e.id));for(let e=0;e<7;e++){let r=o+.4+n()*(c-.8),i=s+.4+n()*(l-.8);t.cone(r,i,.3+n()*.3,.02,0,.4+n()*.4,u([`6b6b6b`,`8a5a3a`,`4f5a64`,`9a8a6a`][e%4]),6)}t.box(o+c-.5,s+.3,.12,.12,0,1.8,u(`e0a020`)),t.box(o+.6,s+.3,c-1,.1,1.7,1.8,u(`e0a020`))}),f=1.8;break;default:this.walls(`grid`,e,o,s,c,l,r,a,u(e.c||`cccccc`)),this.plain(e=>e.top(o,s,c,l,a,u(`b9c0c6`)))}return n.top=f,n.box.set(new V(o-.05,0,s-.05),new V(o+c+.05,Math.max(f,.3),s+l+.05)),this.cur=null,this.recs.push(n),this.byId[n.id]=n,n}board(e,t,n,r,i,a,o){let s=document.createElement(`canvas`);s.width=256,s.height=128;let c=new as(s);c.colorSpace=_r;let l=new yo(new ys(r,a),new oo({map:c,toneMapped:!1}));o===`x`?(l.rotation.y=Math.PI/2,l.position.set(t,i+a/2,n+r/2)):l.position.set(t+r/2,i+a/2,n),this.dyn.add(l),this.cur&&this.cur.dyn.push(l),this.boards[e]={tex:c,cv:s,mesh:l}}paintBoard(e,t,n=`#06080d`){let r=this.boards[e];if(!r)return;let i=r.cv.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,256,128),i.textAlign=`center`,i.textBaseline=`middle`,t.forEach((e,n)=>{i.fillStyle=e[1],i.font=(n===0?`700 30px`:`600 24px`)+` IBM Plex Mono, Consolas, monospace`,i.fillText(e[0],128,128/(t.length+1)*(n+1))}),r.tex.needsUpdate=!0}flag(e,t,n,r,i){let a=new ys(1.1,.55,8,1);a.translate(.55,-.28,0);let o=document.createElement(`canvas`);o.width=128,o.height=64;let s=o.getContext(`2d`);if(r===`my`){for(let e=0;e<14;e++)s.fillStyle=e%2?`#ffffff`:`#cc0001`,s.fillRect(0,e*64/14,128,64/14+.5);s.fillStyle=`#010066`,s.fillRect(0,0,64,37),s.fillStyle=`#ffcc00`,s.beginPath(),s.arc(26,18,11,0,Math.PI*2),s.fill(),s.fillStyle=`#010066`,s.beginPath(),s.arc(30,18,9,0,Math.PI*2),s.fill(),s.fillStyle=`#ffcc00`,s.beginPath(),s.arc(46,18,5,0,Math.PI*2),s.fill()}else s.fillStyle=`#`+(i||`22d3ee`),s.fillRect(0,0,128,64),s.fillStyle=`rgba(4,34,42,0.9)`,s.font=`700 26px IBM Plex Sans, Arial`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(`OPS`,64,33);let c=new as(o);c.colorSpace=_r;let l=new yo(a,new Ms({map:c,side:2}));return l.position.set(e,n-.05,t),l.rotation.y=-Math.PI/4,l.userData.base=a.attributes.position.array.slice(0),this.dyn.add(l),this.flags.push(l),this.cur&&this.cur.dyn.push(l),l}finish(e){let t=this.meshes[e];Object.keys(t).forEach(e=>{let n=t[e];this.root.remove(n),n.geometry.dispose()}),this.meshes[e]={},this.orig[e]={},Df.forEach(t=>{let n=this.gbs[e][t];if(!n||!n.n)return;let r=n.geometry(),i=new yo(r,this.mats[t]);i.castShadow=t!==`neon`,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.name=e+`:`+t,this.root.add(i),this.meshes[e][t]=i,this.orig[e][t]=r.attributes.position.array.slice(0)}),this.gbs[e]={}}dropGroup(e){this.recs.filter(t=>t.group===e).forEach(e=>{e.dyn.forEach(e=>this.dyn.remove(e)),delete this.byId[e.id],Object.keys(this.boards).forEach(t=>{e.dyn.indexOf(this.boards[t].mesh)!==-1&&delete this.boards[t]})}),this.recs=this.recs.filter(t=>t.group!==e)}shape(e,t,n=0,r=0){let i=Math.max(.004,t);e.ranges.forEach(t=>{let a=this.meshes[e.group][t.bk],o=this.orig[e.group][t.bk];if(!a||!o)return;let s=a.geometry.attributes.position,c=s.array;for(let e=t.start*3;e<(t.start+t.count)*3;e+=3)c[e]=o[e]+n,c[e+1]=o[e+1]*i,c[e+2]=o[e+2]+r;s.addUpdateRange(t.start*3,t.count*3),s.needsUpdate=!0}),e.dyn.forEach(e=>{e.visible=t>.6,e.userData.p0||(e.userData.p0=e.position.clone()),e.position.set(e.userData.p0.x+n,e.userData.p0.y,e.userData.p0.z+r)});let a=e.b;e.box.set(new V(a.x+n-.05,0,a.y+r-.05),new V(a.x+a.w+n+.05,Math.max(.3,e.top*i),a.y+a.d+r+.05))}pick(e){let t=null,n=1e9,r=new V;for(let i of this.recs){if(i.b.st===`deck`||i.b.st===`pillar`)continue;let a=e.intersectBox(i.box,r);if(a){let r=a.distanceTo(e.origin);r<n&&(n=r,t=i)}}return t}rayDist(e,t,n,r=!1){let i=this.ray0.set(e,t),a=this.v0,o=1/0;for(let t of this.recs){if(t.ruined||t.b.st===`pillar`||t.b.st===`flagpole`||t.box.distanceToPoint(e)>n||r&&t.box.containsPoint(e))continue;let s=i.intersectBox(t.box,a);if(s){let t=s.distanceTo(e);t<o&&t<=n&&(o=t)}}return o}setNight(e){[`glass`,`grid`,`strip`,`small`,`arch`,`corr`].forEach(t=>this.mats[t].emissiveIntensity=e*(t===`glass`?.85:1.05)),this.mats.neon.color.setScalar(.55+.75*e)}};function kf(e,t){t.blds.forEach(t=>e.add(t,`city`)),e.finish(`city`)}var Af=Math.PI/4,jf=Math.asin(1/Math.sqrt(3)),Mf=1.5,Nf=30,Pf=Math.PI/180,Ff=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,If=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n},Lf=(e,t)=>new V(Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e)),Rf=class{constructor(){this.target=new V(64,0,64),this.want=new V(64,0,64),this.zoom=.3,this.wantZoom=.3,this.follow=null,this.w=1,this.h=1,this.minZoom=.18,this.maxZoom=3.2,this.ray=new Ic,this.plane=new Qa(new V(0,1,0),0),this.mode=`off`,this.leaving=!1,this.subject=null,this.onLeave=null,this.orbit=0,this.tilt=.36,this.dist=3.4,this.fovMul=1,this.lookYaw=0,this.lookPitch=0,this.lookIdle=99,this.walkYaw=0,this.eyesK=0,this.closeK=0,this.viewFar=1e4,this.occl=null,this.ceil=null,this.autoP=0,this.autoY=0,this.autoSide=0,this.pullR=3.4,this.pose={T:new V,yaw:Af,pitch:jf,lr:6,F:Mf},this.from=null,this.tr=1,this.trDur=1,this.eFrom=0,this.eTo=0,this.cFrom=0,this.cTo=0,this.ortho=new hc(-1,1,1,-1,1,2e3),this.persp=new mc(Mf,1,1,3e3);let e=a(`opsCityCam`,null);e&&isFinite(e.x)&&isFinite(e.z)&&(this.target.set(e.x,0,e.z),this.want.copy(this.target),this.zoom=this.wantZoom=Y(e.zoom||.8,this.minZoom,this.maxZoom)),this.apply()}get cam(){return this.mode===`off`?this.ortho:this.persp}get isPersp(){return this.mode!==`off`}get look(){return this.mode===`off`?this.target:new V(this.pose.T.x,0,this.pose.T.z)}get zoomEq(){if(this.mode===`off`)return this.zoom;let e=Math.exp(this.pose.lr);return this.h/2/45/Math.max(1e-4,e*Math.tan(this.pose.F*Pf/2))}get dist3(){return Math.exp(this.pose.lr)}get fov(){return this.pose.F}resize(e,t){this.w=e,this.h=t;let n=e/2/45,r=t/2/45;Object.assign(this.ortho,{left:-n,right:n,top:r,bottom:-r}),this.ortho.updateProjectionMatrix(),this.persp.aspect=e/Math.max(1,t),this.persp.updateProjectionMatrix()}apply(){let e=this.ortho;e.position.copy(this.target).addScaledVector(gf,600),e.lookAt(this.target),e.zoom=this.zoom,e.updateProjectionMatrix(),e.updateMatrixWorld()}ground(e,t){let n=new qr(e/this.w*2-1,-(t/this.h)*2+1);this.ray.setFromCamera(n,this.cam);let r=new V;return!this.ray.ray.intersectPlane(this.plane,r)||this.isPersp&&r.distanceTo(this.persp.position)>this.viewFar?null:r}rayAt(e,t){return this.ray.setFromCamera(new qr(e/this.w*2-1,-(t/this.h)*2+1),this.cam),this.ray.ray.clone()}toScreen(e){let t=e.clone().project(this.cam);return{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h,on:t.x>-1.15&&t.x<1.15&&t.y>-1.15&&t.y<1.25&&t.z<1&&t.z>-1}}panBy(e,t){this.isPersp||(this.want.x=Y(this.want.x+e,-4,132),this.want.z=Y(this.want.z+t,-4,132),this.follow=null)}zoomAt(e,t,n){if(this.isPersp){if(this.leaving)return;this.mode===`focus`?this.dist=Y(this.dist/e,1.1,16):this.fovMul=Y(this.fovMul/e,.55,1.3);return}let r=Y(this.wantZoom*e,this.minZoom,this.maxZoom);if(t!==void 0&&n!==void 0&&!this.follow){let e=this.ground(t,n);if(e){let t=1-this.wantZoom/r,n=this.target;this.want.x=Y(this.want.x+(e.x-n.x)*t,-4,132),this.want.z=Y(this.want.z+(e.z-n.z)*t,-4,132)}}this.wantZoom=r}flyTo(e,t,n){this.follow=null,this.want.set(Y(e,-4,132),0,Y(t,-4,132)),n&&(this.wantZoom=Y(n,this.minZoom,this.maxZoom)),this.isPersp&&this.leave()}snapshot(){return{T:this.pose.T.clone(),yaw:this.pose.yaw,pitch:this.pose.pitch,lr:this.pose.lr,F:this.pose.F}}isoPose(e,t){let n=this.h/2/45/t/Math.tan(Mf*Pf/2);return{T:new V(e.x,0,e.z),yaw:Af,pitch:jf,lr:Math.log(n),F:Mf}}start(e,t){this.from=this.snapshot(),this.tr=+!!t,this.trDur=e,this.eFrom=this.eyesK,this.cFrom=this.closeK,this.eTo=+(this.mode===`eyes`&&!this.leaving),this.cTo=+!this.leaving,t&&(this.eyesK=this.eTo,this.closeK=this.cTo)}enter(e,t=!1,n=!1){let r=this.mode===`off`||this.leaving;this.mode===`off`&&(this.pose=this.isoPose(this.target,this.zoom),this.want.copy(this.target),this.wantZoom=this.zoom,this.follow=null,this.orbit=0,this.tilt=.36,this.lookYaw=0,this.lookPitch=0,this.fovMul=1,this.autoP=0,this.autoY=0,this.autoSide=0,this.pullR=this.dist),n&&(this.autoSide=0,this.pullR=this.dist);let i=this.subject&&this.subject();i&&(r||n)&&(this.walkYaw=i.dir),e===`eyes`&&this.mode!==`eyes`&&(this.lookYaw=0,this.lookPitch=0),this.mode=e,this.leaving=!1,this.start(r?1.25:n?.85:e===`eyes`?1.05:.9,t)}leave(e=!1){if(this.mode===`off`||this.leaving)return;this.leaving=!0,this.start(1.15,e);let t=this.onLeave;t&&t()}lookBy(e,t){if(!this.isPersp||this.leaving)return;if(this.mode===`focus`){this.orbit-=e*.008,this.tilt=Y(this.tilt+t*.004,.08,1.25),this.autoSide=0;return}let n=this.pose.F*Pf/Math.max(200,this.h);this.lookYaw=Y(this.lookYaw-e*n,-2.8,2.8),this.lookPitch=Y(this.lookPitch+t*n,-1,1),this.lookIdle=0}desired(e){if(this.leaving)return this.isoPose(this.want,this.wantZoom);let t=this.subject&&this.subject();if(!t)return this.leave(),this.isoPose(this.want,this.wantZoom);if(this.walkYaw+=If(this.walkYaw,t.dir)*vf(e,.45),this.mode===`focus`){let n=new V(t.x,t.mid,t.z),r=Af+this.orbit,i=this.tilt,a=this.dist,o=this.occl;if(o){let t=this.ceil?this.ceil(n):1/0,s=e=>Math.sin(e)>.02?(t-.04-n.y)/Math.sin(e):1/0,c=e=>Y(i+e,.06,1.45),l=(e,t)=>s(t)>a&&o(n,Lf(e,t),a+.3)>a+.25,u=-1,d=this.autoSide,f=[d].concat([0,Math.PI/2,-Math.PI/2,Math.PI].filter(e=>e!==d));for(let e of[[0,.3],[.6],[.95]]){for(let t of f){for(let n of e)if(l(r+t,c(n))){u=n,d=t;break}if(u>=0)break}if(u>=0)break}if(u<0){let e=(e,t)=>Math.min(a,o(n,Lf(r+e,t),a),s(t)),t=e(this.autoSide,c(this.autoP))*1.2;u=this.autoP,d=this.autoSide;for(let n of f)for(let r of[.1,.22,i,i+.3,i+.6,i+.95]){let a=Y(r,.06,1.45),o=e(n,a);o>t+.05&&(t=o,u=a-i,d=n)}}this.autoSide=d,this.autoP+=(u-this.autoP)*vf(e,u>this.autoP?.1:.9),this.autoY+=If(this.autoY,d)*vf(e,.45),r+=this.autoY,i=c(this.autoP);let p=o(n,Lf(r,i),a+.3),m=p<a+.25?Math.max(.42,p-.2):a;this.pullR+=(m-this.pullR)*vf(e,.35),isFinite(this.pullR)||(this.pullR=a),a=Math.min(a,this.pullR,m),t<1/0&&(a=Math.min(a,Math.max(.2,s(i))))}return{T:n,yaw:r,pitch:i,lr:Math.log(a),F:Nf}}if(this.lookIdle+=e,this.lookIdle>2.2){let t=vf(e,.9);this.lookYaw*=1-t,this.lookPitch*=1-t}let n=this.walkYaw+this.lookYaw,r=-.05+this.lookPitch,i=Lf(n,r),a=this.w/Math.max(1,this.h),o=Y(2*Math.atan(Math.tan(31*Pf)/a)/Pf,62,86)*this.fovMul;return{T:new V(t.x,t.eye,t.z).add(i),yaw:n+Math.PI,pitch:-r,lr:0,F:o}}mix(e,t,n){return{T:e.T.clone().lerp(t.T,n),yaw:e.yaw+If(e.yaw,t.yaw)*n,pitch:_f(e.pitch,t.pitch,n),lr:_f(e.lr,t.lr,n),F:_f(e.F,t.F,n)}}applyPersp(){let e=this.pose,t=Math.exp(e.lr),n=this.persp;n.position.copy(e.T).addScaledVector(Lf(e.yaw,e.pitch),t),n.up.set(0,1,0),n.lookAt(e.T),n.fov=e.F,n.near=Y(t*.02,.012,60),n.far=t+320,n.updateProjectionMatrix(),n.updateMatrixWorld()}update(e,t){if(this.mode!==`off`){let n=this.desired(e);if(this.tr<1&&this.from){this.tr=Math.min(1,this.tr+e/this.trDur);let t=Ff(this.tr);this.pose=this.mix(this.from,n,t),this.eyesK=_f(this.eFrom,this.eTo,t),this.closeK=_f(this.cFrom,this.cTo,t)}else this.pose=this.mix(this.pose,n,t?1:vf(e,this.mode===`eyes`?.05:.16)),this.eyesK=this.eTo,this.closeK=this.cTo;if(this.leaving&&this.tr>=1){this.mode=`off`,this.leaving=!1,this.subject=null,this.eyesK=0,this.closeK=0,this.target.copy(this.want),this.zoom=this.wantZoom,this.apply();return}this.applyPersp();return}if(this.follow){let e=this.follow();e?this.want.set(e.x,0,e.z):this.follow=null}let n=t?1:vf(e,.16);this.target.lerp(this.want,n),this.zoom+=(this.wantZoom-this.zoom)*n,this.apply()}remember(){this.isPersp||o(`opsCityCam`,{x:+this.want.x.toFixed(2),z:+this.want.z.toFixed(2),zoom:+this.wantZoom.toFixed(3)})}viewRect(e=4){if(this.isPersp){let t=this.persp.position,n=Math.max(8,this.viewFar),r=[[t.x,t.z]];for(let e of[[0,0],[this.w,0],[0,this.h],[this.w,this.h],[this.w/2,this.h/2],[this.w/2,0]]){let i=this.rayAt(e[0],e[1]),a=new V;if(i.intersectPlane(this.plane,a)&&a.distanceTo(t)<=n)r.push([a.x,a.z]);else{let e=i.direction,a=Math.hypot(e.x,e.z);a>.001&&r.push([t.x+e.x/a*n,t.z+e.z/a*n])}}let i=1e9,a=-1e9,o=1e9,s=-1e9;return r.forEach(e=>{i=Math.min(i,e[0]),a=Math.max(a,e[0]),o=Math.min(o,e[1]),s=Math.max(s,e[1])}),{x0:i-e,x1:a+e,z0:o-e,z1:s+e}}let t=[[0,0],[this.w,0],[0,this.h],[this.w,this.h]].map(e=>this.ground(e[0],e[1])).filter(Boolean),n=1e9,r=-1e9,i=1e9,a=-1e9;return t.forEach(e=>{n=Math.min(n,e.x),r=Math.max(r,e.x),i=Math.min(i,e.z),a=Math.max(a,e.z)}),{x0:n-e,x1:r+e,z0:i-e-6,z1:a+e}}},zf=5e3;function Bf(e){let t=new Ja,n=new Float32Array(zf*3),r=new Float32Array(zf*4),i=new Float32Array(zf);t.setAttribute(`position`,new Na(n,3).setUsage(Cr)),t.setAttribute(`c`,new Na(r,4).setUsage(Cr)),t.setAttribute(`sz`,new Na(i,1).setUsage(Cr));let a=new ns(t,new As({transparent:!0,depthWrite:!1,blending:e?2:1,uniforms:{uZoom:{value:1},uR:{value:0}},vertexShader:`attribute vec4 c; attribute float sz; uniform float uZoom; uniform float uR; varying vec4 vC; void main(){ vC = c; vec4 mv = modelViewMatrix * vec4(position,1.0); float k = uR > 0.0 ? uR / max(-mv.z, 0.02) : 1.0; gl_PointSize = min(sz * uZoom * 30.0 * k, 400.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec4 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(d)); gl_FragColor = vec4(vC.rgb, vC.a * a); }`}));return a.frustumCulled=!1,a.renderOrder=4,{pts:a,pos:n,colr:r,size:i}}var Vf=class{constructor(e){this.list=[],this.A=Bf(!0),this.B=Bf(!1),e.add(this.A.pts,this.B.pts)}add(e){this.list.length>=zf*1.6||this.list.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:1,max:1,r:1,g:1,b:1,s:.2,grav:0,drag:0,add:!0,...e})}firework(e,t,n){let r=n||7+Math.random()*6,i=[[1,.3,.3],[1,.85,.2],[.3,.8,1],[.6,1,.4],[1,.4,.9],[1,1,1]];i[Math.floor(Math.random()*i.length)],this.add({x:e,y:.2,z:t,vy:r*1.25,life:.8,max:.8,r:1,g:.9,b:.6,s:.12,grav:r*1.4,burst:r,add:!0})}burst(e){let t=[[1,.3,.3],[1,.85,.2],[.3,.8,1],[.6,1,.4],[1,.4,.9],[1,1,1]],n=t[Math.floor(Math.random()*t.length)],r=t[Math.floor(Math.random()*t.length)];for(let t=0;t<90;t++){let i=Math.random()*2-1,a=Math.random()*Math.PI*2,o=Math.sqrt(1-i*i),s=3+Math.random()*1.2,c=t%3?n:r;this.add({x:e.x,y:e.y,z:e.z,vx:o*Math.cos(a)*s,vy:i*s,vz:o*Math.sin(a)*s,life:1.6+Math.random()*.6,max:2.2,r:c[0],g:c[1],b:c[2],s:.2,grav:2.2,drag:1.4,add:!0})}}sparkle(e,t,n,r=60){for(let i=0;i<r;i++){let r=Math.random()*Math.PI*2,i=Math.random()*1.4;this.add({x:e+Math.cos(r)*.3,y:t,z:n+Math.sin(r)*.3,vx:Math.cos(r)*i,vy:1.5+Math.random()*2.5,vz:Math.sin(r)*i,life:1+Math.random(),max:2,r:.6,g:.95,b:1,s:.16,grav:1.5,drag:.8})}}dust(e,t,n=50,r=1,i=.2){for(let a=0;a<n;a++){let n=Math.random()*Math.PI*2,a=Math.random()*1.8;this.add({x:e+(Math.random()-.5)*r,y:i+Math.random()*.4,z:t+(Math.random()-.5)*r,vx:Math.cos(n)*a,vy:.6+Math.random()*1.4,vz:Math.sin(n)*a,life:1.4+Math.random(),max:2.4,r:.62,g:.58,b:.52,s:.55,grav:-.1,drag:1.2,add:!1})}}smoke(e,t,n){this.add({x:e,y:t,z:n,vx:.25,vy:.5,vz:0,life:3,max:3,r:.8,g:.8,b:.8,s:.5,grav:-.05,drag:.2,add:!1})}jet(e,t,n,r){let i=Math.random()*Math.PI*2,a=Math.random()*.3;this.add({x:e+Math.cos(i)*.5,y:.05,z:t+Math.sin(i)*.5,vx:Math.cos(i)*a,vy:n,vz:Math.sin(i)*a,life:1.2,max:1.2,r:r[0],g:r[1],b:r[2],s:.14,grav:n*1.6,drag:0})}confetti(e,t,n){for(let r=0;r<40;r++){let r=Math.random()*Math.PI*2;this.add({x:e,y:t,z:n,vx:Math.cos(r)*1.2,vy:1+Math.random()*2,vz:Math.sin(r)*1.2,life:1.5,max:1.5,r:Math.random()<.5?.2:1,g:.9,b:Math.random(),s:.14,grav:2,drag:.5})}}update(e,t,n=0){let r=[];for(let t of this.list){if(t.life-=e,t.life<=0){t.burst&&this.burst(t);continue}t.vy-=t.grav*e;let n=Math.exp(-t.drag*e);t.vx*=n,t.vy*=t.drag?n:1,t.vz*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.burst&&t.vy<=.3?this.burst(t):r.push(t)}this.list=r;let i=0,a=0;for(let e of this.list){let t=e.add?this.A:this.B,n=e.add?i++:a++;if(n>=zf)continue;let r=Math.min(1,e.life/Math.min(.6,e.max))*(e.add?1:.55);t.pos[n*3]=e.x,t.pos[n*3+1]=e.y,t.pos[n*3+2]=e.z,t.colr[n*4]=e.r,t.colr[n*4+1]=e.g,t.colr[n*4+2]=e.b,t.colr[n*4+3]=r,t.size[n]=e.s*(e.add?1:1+(1-e.life/e.max)*1.5)}[[this.A,i],[this.B,a]].forEach(e=>{let r=e[0],i=r.pts.geometry;i.setDrawRange(0,Math.min(e[1],zf)),[`position`,`c`,`sz`].forEach(e=>i.attributes[e].needsUpdate=!0);let a=r.pts.material.uniforms;a.uZoom.value=t,a.uR.value=n})}},Hf={0:[`5d8f45`,`649a4b`],1:[`4a4e55`,`4d5158`],2:[`5a5e66`,`5d6169`],3:[`2f7aa8`,`2f7aa8`],4:[`b9b4a8`,`c1bcb0`],5:[`5fa04a`,`68a852`],6:[`2f6a35`,`36723a`],7:[`cfc9bc`,`d4cec2`],8:[`4a4e55`,`4a4e55`],9:[`5a5e66`,`5a5e66`],10:[`c2b8a3`,`c8bea9`],11:[`4caa4a`,`5cbc58`],12:[`8a7a68`,`8a7a68`],13:[`5a5e66`,`60646c`],14:[`8fb05a`,`97b862`],15:[`c9a78a`,`d1af92`],16:[`bcc6c8`,`c4ced0`],17:[`3f7a3f`,`467f44`],18:[`3f7f3a`,`46873f`]},Uf=e=>e===G.ART||e===G.LOC||e===G.BRIDGE||e===G.BRIDGEL,Wf=class{constructor(e){this.M=e,this.root=new Gi,this.wet=0;let t=(t,n)=>t<0||n<0||t>=128||n>=128?G.EDGE:e.g[n*128+t],n=new pf,r=new pf;for(let e=0;e<128;e++)for(let i=0;i<128;i++){let a=t(i,e),o=nf(i+`,`+e);if(a===G.WATER){r.top(i,e,1,1,-.07,J(`2f7aa8`));continue}let s=(Hf[a]||Hf[0])[+(o%4==0)];a===G.PITCH&&(s=i%2?`4caa4a`:`5cbc58`),a===G.PLAZA&&(i+e)%2==0&&(s=`c29f83`);let c=a===G.BRIDGE||a===G.BRIDGEL?.05:a===G.WALK||a===G.PROM?.025:0;if((a===G.BRIDGE||a===G.BRIDGEL)&&r.top(i,e,1,1,-.07,J(`2f7aa8`)),n.top(i,e,1,1,c,J(s)),[[1,0],[-1,0],[0,1],[0,-1]].forEach(r=>{let o=t(i+r[0],e+r[1]),s=o===G.WATER?c+.07:(a===G.WALK||a===G.PROM)&&Uf(o)?.025:0;if(s<=0)return;let l=o===G.WATER?J(`7a6a52`):J(`8a8578`);r[0]===1&&n.quad([i+1,c-s,e+1],[i+1,c-s,e],[i+1,c,e],[i+1,c,e+1],l),r[0]===-1&&n.quad([i,c-s,e],[i,c-s,e+1],[i,c,e+1],[i,c,e],l),r[1]===1&&n.quad([i,c-s,e+1],[i+1,c-s,e+1],[i+1,c,e+1],[i,c,e+1],l),r[1]===-1&&n.quad([i+1,c-s,e],[i,c-s,e],[i,c,e],[i+1,c,e],l)}),a===G.BRIDGE||a===G.BRIDGEL){let r=Uf(t(i-1,e))&&Uf(t(i+1,e))?1:0,a=J(`d8dde2`);r?(t(i,e-1)===G.WATER&&n.box(i,e+.02,1,.06,.05,.22,a),t(i,e+1)===G.WATER&&n.box(i,e+.92,1,.06,.05,.22,a)):(t(i-1,e)===G.WATER&&n.box(i+.02,e,.06,1,.05,.22,a),t(i+1,e)===G.WATER&&n.box(i+.92,e,.06,1,.05,.22,a))}}let i=new yo(n.geometry(),new Ms({vertexColors:!0}));i.receiveShadow=!0,i.matrixAutoUpdate=!1,this.root.add(i);let a=new yo(new ys(900,900),new Ms({color:J(`3f7a3f`)}));a.rotation.x=-Math.PI/2,a.position.set(64,-.12,64),a.receiveShadow=!0,this.root.add(a),this.waterMat=new As({fog:!0,uniforms:Ds.merge([W.fog,{uTime:{value:0},uDeep:{value:J(`1f5f8a`)},uLight:{value:J(`3f93c0`)},uNight:{value:0},uMurk:{value:0},uRain:{value:0}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uTime, uNight, uMurk, uRain; uniform vec3 uDeep, uLight; varying vec3 vW;
#include <fog_pars_fragment>
void main(){
 float w = sin(vW.x*3.1+uTime*1.3)*0.5 + sin(vW.z*2.3-uTime*1.1+vW.x)*0.5;
 vec3 c = mix(uDeep, uLight, 0.5+0.22*w);
 c = mix(c, vec3(0.36,0.30,0.18), uMurk);
 float sp = pow(max(0.0, sin(vW.x*7.0+uTime*2.0)*sin(vW.z*6.0-uTime*1.7)), 12.0)*(1.0-uNight)*(1.0-uMurk);
 c += sp*0.35;
 float rr = uRain*pow(max(0.0, sin(vW.x*19.0+uTime*9.0)*sin(vW.z*17.0+uTime*7.0)), 20.0);
 c += rr*0.4;
 c *= (1.0-0.62*uNight);
 gl_FragColor = vec4(c,1.0);
#include <colorspace_fragment>
#include <fog_fragment>
}`}),this.water=new yo(r.geometry(),this.waterMat),this.water.matrixAutoUpdate=!1,this.water.receiveShadow=!1,this.root.add(this.water),this.buildMarks(t)}buildMarks(e){let t=[],n=e=>Qd.indexOf(e)!==-1||Qd.indexOf(e-1)!==-1;for(let r=0;r<128;r++)for(let i=0;i<128;i++){let a=e(i,r);if(a===G.ART||a===G.BRIDGE){let e=n(r),a=n(i);if(e&&!a&&Qd.indexOf(r)!==-1&&i%2==0&&t.push([i+.35,r+1,.5,.06,1]),a&&!e&&Qd.indexOf(i)!==-1&&r%2==0&&t.push([i+1,r+.35,.06,.5,1]),e&&!a&&(Qd.indexOf(i-1)!==-1||Qd.indexOf(i+2)!==-1)){let e=Qd.indexOf(i-1)!==-1;for(let n=0;n<4;n++)t.push([i+(e?.25:.75),r+.125+n*.25,.32,.1,0])}if(a&&!e&&(Qd.indexOf(r-1)!==-1||Qd.indexOf(r+2)!==-1)){let e=Qd.indexOf(r-1)!==-1;for(let n=0;n<4;n++)t.push([i+.125+n*.25,r+(e?.25:.75),.1,.32,0])}}else if(a===G.LOC||a===G.BRIDGEL){let n=Uf(e(i-1,r))&&Uf(e(i+1,r))&&!Uf(e(i,r-1)),a=Uf(e(i,r-1))&&Uf(e(i,r+1))&&!Uf(e(i-1,r));n&&i%2==0&&t.push([i+.5,r+.5,.45,.05,0]),a&&r%2==0&&t.push([i+.5,r+.5,.05,.45,0])}else if(a===G.PARKING)for(let e=0;e<3;e++)t.push([i+.17+e*.33,r+.3,.03,.42,0]);else a===G.RAILG&&[.22,.4,.62,.8].forEach(e=>t.push([i+.5,r+e,1,.04,2]))}let r=new ys(1,1);r.rotateX(-Math.PI/2);let i=new jo(r,new Ms({color:0xffffff}),t.length),a=new _i,o=[J(`ececec`),J(`f2d24b`),J(`5a4a3a`)];t.forEach((t,n)=>{let r=e(Math.floor(t[0]),Math.floor(t[1])),s=r===G.BRIDGE||r===G.BRIDGEL?.057:.008;a.makeScale(t[2],1,t[3]).setPosition(t[0],s,t[1]),i.setMatrixAt(n,a),i.setColorAt(n,o[t[4]])}),i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.frustumCulled=!1,this.marks=i,this.root.add(i)}update(e,t,n,r){let i=this.waterMat.uniforms;i.uTime.value=e,i.uNight.value=t,i.uMurk.value=n,i.uRain.value=r}},Gf=class{constructor(e,t=12e3,n=4e3,r=4e3){this.nb=0,this.nl=0,this.nc=0,this.np=0,this.ng=0,this.gp=new Float32Array(4500),this.gc=new Float32Array(4500),this.M=new _i,this.Q=new Jr,this.E=new Di(0,0,0,`YXZ`),this.P=new V,this.S=new V,this.C=new U;let i=new Ms({color:0xffffff});this.boxes=new jo(new ls(1,1,1),i,t),this.balls=new jo(new xs(.5,8,6),i,n);let a=new ds(.5,.25,8,1,!0);a.translate(0,-.125,0),this.cones=new jo(a,new Ms({color:0xffffff,side:2}),1500),[this.boxes,this.balls,this.cones].forEach(t=>{t.instanceMatrix.setUsage(Cr),t.frustumCulled=!1,t.castShadow=!0,t.count=0,t.setColorAt(0,new U(1,1,1)),t.instanceColor.setUsage(Cr),e.add(t)}),this.lp=new Float32Array(r*3),this.lc=new Float32Array(r*3);let o=new Ja;o.setAttribute(`position`,new Na(this.lp,3).setUsage(Cr)),o.setAttribute(`color`,new Na(this.lc,3).setUsage(Cr)),this.lights=new ns(o,new Zo({size:4,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.lights.frustumCulled=!1,this.lights.renderOrder=3,e.add(this.lights);let s=document.createElement(`canvas`);s.width=s.height=64;let c=s.getContext(`2d`),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,`rgba(255,255,255,1)`),l.addColorStop(.25,`rgba(255,255,255,0.75)`),l.addColorStop(1,`rgba(255,255,255,0)`),c.fillStyle=l,c.fillRect(0,0,64,64);let u=new Ja;u.setAttribute(`position`,new Na(this.gp,3).setUsage(Cr)),u.setAttribute(`color`,new Na(this.gc,3).setUsage(Cr)),this.glows=new ns(u,new Zo({size:26,sizeAttenuation:!0,map:new as(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.glows.frustumCulled=!1,this.glows.renderOrder=4,e.add(this.glows)}setPersp(e){e||this.pointSizes(4,26)}pointSizes(e,t){this.lights.material.size=e,this.glows.material.size=t}glow(e,t,n,r,i,a){if(this.ng>=1500)return;let o=this.ng*3;this.gp[o]=e,this.gp[o+1]=t,this.gp[o+2]=n,this.gc[o]=r,this.gc[o+1]=i,this.gc[o+2]=a,this.ng++}begin(){this.nb=0,this.nl=0,this.nc=0,this.np=0,this.ng=0}box(e,t,n,r,i,a,o,s){this.boxC(e,t+i/2,n,r,i,a,o,0,0,s)}boxC(e,t,n,r,i,a,o,s,c,l){this.nb>=this.boxes.instanceMatrix.count||(this.E.set(c,o,s),this.Q.setFromEuler(this.E),this.P.set(e,t,n),this.S.set(r,i,a),this.M.compose(this.P,this.Q,this.S),this.boxes.setMatrixAt(this.nb,this.M),this.boxes.setColorAt(this.nb,l),this.nb++)}ball(e,t,n,r,i,a=1){this.nl>=this.balls.instanceMatrix.count||(this.M.makeScale(r*2,r*2*a,r*2).setPosition(e,t,n),this.balls.setMatrixAt(this.nl,this.M),this.balls.setColorAt(this.nl,i),this.nl++)}cone(e,t,n,r,i,a=0){this.nc>=this.cones.instanceMatrix.count||(this.E.set(a,0,a*.6),this.Q.setFromEuler(this.E),this.P.set(e,t,n),this.S.set(r*2,r*2,r*2),this.M.compose(this.P,this.Q,this.S),this.cones.setMatrixAt(this.nc,this.M),this.cones.setColorAt(this.nc,i),this.nc++)}light(e,t,n,r,i,a){if(this.np*3>=this.lp.length)return;let o=this.np*3;this.lp[o]=e,this.lp[o+1]=t,this.lp[o+2]=n,this.lc[o]=r,this.lc[o+1]=i,this.lc[o+2]=a,this.np++}end(){[[this.boxes,this.nb],[this.balls,this.nl],[this.cones,this.nc]].forEach(e=>{let t=e[0];t.count=e[1],t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)});let e=this.glows.geometry;e.setDrawRange(0,this.ng),e.attributes.position.needsUpdate=!0,e.attributes.color.needsUpdate=!0;let t=this.lights.geometry;t.setDrawRange(0,this.np),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}tmp(){return this.C}},Kf=class{constructor(e){this.pool={},this.used={},this.frame=0,this.host=document.createElement(`div`),this.host.className=`kl-labels`,e.appendChild(this.host)}begin(){this.frame++}put(e,t,n){let r=this.pool[e.key];r||(r=document.createElement(`div`),this.pool[e.key]=r,this.host.appendChild(r),e.onClick&&(r.style.pointerEvents=`auto`,r.addEventListener(`pointerdown`,e=>e.stopPropagation()),r.addEventListener(`click`,e=>{e.stopPropagation(),r._fn&&r._fn()}))),r._fn=e.onClick,r.className!==`kl-lab `+e.cls&&(r.className=`kl-lab `+e.cls),e.html===void 0?r.textContent!==e.text&&(r.textContent=e.text):r._h!==e.html&&(r.innerHTML=e.html,r._h=e.html),r.style.transform=`translate(`+Math.round(t)+`px,`+Math.round(n)+`px) translate(-50%,-100%)`,r.style.display=``,this.used[e.key]=this.frame}end(){for(let e in this.pool)if(this.used[e]!==this.frame){let t=this.pool[e];t.style.display!==`none`&&(t.style.display=`none`),this.frame-(this.used[e]||0)>600&&(t.remove(),delete this.pool[e],delete this.used[e])}}};function qf(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uWind=t.uWind,e.vertexShader=`uniform float uTime; uniform float uWind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 1.3;
#else
 float ph = 0.0;
#endif
 float k = max(0.0, position.y + 0.5);
 transformed.x += sin(uTime * (1.3 + uWind) + ph) * 0.06 * k * (0.3 + uWind);
 transformed.z += cos(uTime * (1.1 + uWind) + ph) * 0.04 * k * (0.3 + uWind);`)},e.customProgramCacheKey=()=>`sway`}var Jf=class{constructor(e){this.root=new Gi,this.U={uTime:{value:0},uWind:{value:.2}},this.lamps=[];let t=[];for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=e.trees[n*128+r];if(!i)continue;let a=yf(nf(`t`+r+`,`+n));if(i===ef.FOREST){let e=1+ +(a()<.6);for(let i=0;i<e;i++)t.push({x:r+.2+a()*.6,z:n+.2+a()*.6,k:a()<.08?ef.PALM:ef.ROUND,s:.9+a()*.6})}else t.push({x:r+.5+(a()-.5)*.2,z:n+.5+(a()-.5)*.2,k:i,s:.75+a()*.4})}let n=new _i,r=new Jr,i=new V,a=new V,o=new Di,s=t.filter(e=>e.k!==ef.PALM),c=t.filter(e=>e.k===ef.PALM),l=new us(.035,.05,1,5);l.translate(0,.5,0);let u=new jo(l,new Ms({color:J(`6b4a2f`)}),s.length+c.length),d=new vs(.32,0);d.scale(1.25,.9,1.25);let f=new Ms({flatShading:!0});qf(f,this.U);let p=new jo(d,f,s.length),m=[J(`3f7a3a`),J(`4f8a3f`),J(`2f6a35`),J(`5a8f3a`),J(`467f3c`)],h=J(`e85a9a`);s.forEach((e,t)=>{let s=yf(nf(`c`+e.x)),c=.26*e.s;n.makeScale(1,c,1).setPosition(e.x,0,e.z),u.setMatrixAt(t,n),o.set(0,s()*6,0),r.setFromEuler(o),i.set(e.x,c+.2*e.s,e.z),a.setScalar(e.s*(.85+s()*.3)),n.compose(i,r,a),p.setMatrixAt(t,n),p.setColorAt(t,e.k===ef.FLOWER?h:m[Math.floor(s()*m.length)])});let g=new ds(.55,.22,7,1,!0);g.translate(0,-.06,0);let _=new Ms({color:J(`3f8a3a`),side:2,flatShading:!0});qf(_,this.U);let v=new jo(g,_,c.length);c.forEach((e,t)=>{let c=.75*e.s;n.makeScale(.8,c,.8).setPosition(e.x,0,e.z),u.setMatrixAt(s.length+t,n),r.setFromEuler(o.set(0,e.x*3,0)),i.set(e.x,c,e.z),a.set(e.s,e.s,e.s),n.compose(i,r,a),v.setMatrixAt(t,n)}),[u,p,v].forEach(e=>{e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,this.root.add(e)}),e.lots.forEach(e=>{e.walk&&[[e.x+.15,e.y+.15],[e.x+e.w-.15,e.y+.15],[e.x+.15,e.y+e.h-.15],[e.x+e.w-.15,e.y+e.h-.15],[e.x+e.w/2,e.y+e.h-.15],[e.x+e.w-.15,e.y+e.h/2]].forEach(e=>this.lamps.push(new V(e[0],0,e[1])))}),e.lots.filter(t=>t.big&&e.g[t.y*128+t.x]===G.WALK).forEach(e=>{for(let t=1;t<e.w;t+=3)this.lamps.push(new V(e.x+t,0,e.y+e.h-.15)),this.lamps.push(new V(e.x+e.w-.15,0,e.y+t))});let y=new us(.02,.025,.62,4);y.translate(0,.31,0);let b=new jo(y,new Ms({color:J(`4a4f55`)}),this.lamps.length),x=new ls(.12,.04,.06);this.lampHeads=new jo(x,new oo({color:J(`cfd6dc`),toneMapped:!1}),this.lamps.length);let S=document.createElement(`canvas`);S.width=S.height=64;let C=S.getContext(`2d`),w=C.createRadialGradient(32,32,2,32,32,32);w.addColorStop(0,`rgba(255,214,150,0.9)`),w.addColorStop(1,`rgba(255,214,150,0)`),C.fillStyle=w,C.fillRect(0,0,64,64);let T=new ys(1.4,1.4);T.rotateX(-Math.PI/2);let E=new oo({map:new as(S),transparent:!0,blending:2,depthWrite:!1,opacity:0,toneMapped:!1});this.lampGlow=new jo(T,E,this.lamps.length),this.lamps.forEach((e,t)=>{n.makeTranslation(e.x,0,e.z),b.setMatrixAt(t,n),n.makeTranslation(e.x+.04,.62,e.z),this.lampHeads.setMatrixAt(t,n),n.makeTranslation(e.x,.03,e.z),this.lampGlow.setMatrixAt(t,n)}),[b,this.lampHeads,this.lampGlow].forEach(e=>{e.frustumCulled=!1,this.root.add(e)}),this.lampGlow.renderOrder=2}update(e,t,n){this.U.uTime.value=e,this.U.uWind.value=t,this.lampGlow.material.opacity=n*.45,this.lampHeads.material.color.set(n>.3?`#ffe2a8`:`#cfd6dc`)}},Yf=`Ahmad.Nurul.Mei Ling.Kavitha.Wei Jie.Priya.Daniel.Farah.Ali.Siew Ling.Arjun.Aisyah.Kelvin.Zul.Jessica.Vijay.Hana.Hakim.Yi Xuan.Ravi.Sofia.Faiz.Chloe.Imran.Divya.Hui Min.Amir.Lakshmi.Ken.Balqis`.split(`.`),Xf={office:[`office worker`,`engineer`,`manager`],shop:[`shopper`,`shopkeeper`,`auntie`,`uncle`],market:[`hawker`,`food lover`,`tourist`],park:[`jogger`,`student`,`auntie`],kampung:[`pakcik`,`makcik`,`kid`],plaza:[`tourist`,`photographer`,`student`],square:[`tourist`,`guide`,`student`],default:[`commuter`,`student`,`shopper`,`delivery rider`,`office worker`]},Zf=[`e74c3c`,`3498db`,`2ecc71`,`f1c40f`,`9b59b6`,`1abc9c`,`e67e22`,`ecf0f1`,`34495e`,`ff6b81`,`70a1ff`,`2f3542`,`ffffff`,`d35400`],Qf=[`2f3542`,`34495e`,`1e272e`,`57606f`,`3d3d3d`,`6c5a48`,`1f3a5f`],$f=[`e8c39e`,`c99a73`,`a8744f`,`f1d2b3`,`8d5a3b`],ep=[`1c1a1a`,`2a211b`,`3b2a20`,`111111`,`5a4636`],tp=class{constructor(e){this.list=[],this.pets=[],this.r=yf(11),this.target=240,this.rainy=0,this.seq=0,this.vs=1,this.petVs=1,this.phK=1,this.hide=null,this.M=e,this.walkLots=e.lots.filter(e=>e.walk),this.zones=e.zones.filter(e=>e.w>=2&&e.h>=2)}look(e,t){let n=yf(t),r=n()<.5;e.shirt=J(Zf[Math.floor(n()*Zf.length)]),e.pants=J(Qf[Math.floor(n()*Qf.length)]),e.skin=J($f[Math.floor(n()*$f.length)]),e.hair=J(ep[Math.floor(n()*ep.length)]),e.hat=r&&n()<.45?1:n()<.15?2:0,e.hc=J(e.hat===1?[`f8c8dc`,`b8e0d2`,`f6e58d`,`dfe6e9`,`a29bfe`,`fab1a0`][Math.floor(n()*6)]:Zf[Math.floor(n()*Zf.length)]),e.umb=J([`e74c3c`,`3498db`,`f1c40f`,`2ecc71`,`9b59b6`,`1f1f1f`][Math.floor(n()*6)]),e.sz=.9+n()*.2}make(e,t,n={}){let r=nf(`p`+ ++this.seq+`:`+e),i={id:`p`+this.seq,n:Yf[r%Yf.length],role:`commuter`,sp:`human`,x:e,z:t,y:0,vy:0,dir:0,speed:.32+this.r()*.12,ph:this.r()*6,mv:!1,mode:`stand`,...n};return this.look(i,r),n.shirt&&(i.shirt=n.shirt),i.sp===`human`?this.list.push(i):this.pets.push(i),i}ringPos(e,t){let n=e.walk,r=n.x1-n.x0,i=n.y1-n.y0,a=2*(r+i);return t=(t%a+a)%a,t<r?[n.x0+t,n.y0]:t<r+i?[n.x1,n.y0+(t-r)]:t<2*r+i?[n.x1-(t-r-i),n.y1]:[n.x0,n.y1-(t-2*r-i)]}perim(e){let t=e.walk;return 2*(t.x1-t.x0+(t.y1-t.y0))}spawnWalker(e){for(let t=0;t<30;t++)if(this.r()<.72){let t=this.walkLots[Math.floor(this.r()*this.walkLots.length)];if(t.x+t.w<e.x0||t.x>e.x1||t.y+t.h<e.z0||t.y>e.z1)continue;let n=this.r()*this.perim(t),r=this.ringPos(t,n),i=Xf[t.kind===`office`||t.kind===`condo`||t.kind===`hotel`?`office`:t.kind===`shop`||t.kind===`chinatown`||t.kind===`littleindia`||t.kind===`mall`?`shop`:`default`],a=this.make(r[0],r[1],{mode:`ring`,lot:t,p:n,pdir:this.r()<.5?1:-1,role:i[Math.floor(this.r()*i.length)]});return this.r()<.06&&this.makePet(`dog`,a.x+.15,a.z,{owner:a,mode:`follow`}),a}else{let t=this.zones[Math.floor(this.r()*this.zones.length)];if(!t||t.x+t.w<e.x0||t.x>e.x1||t.y+t.h<e.z0||t.y>e.z1)continue;let n=this.zonePoint(t);if(!n)continue;let r=Xf[t.kind]||Xf.default;return this.make(n[0],n[1],{mode:`wander`,zone:t,wait:this.r()*2,role:r[Math.floor(this.r()*r.length)]})}return null}zonePoint(e){for(let t=0;t<8;t++){let t=e.x+.3+this.r()*(e.w-.6),n=e.y+.3+this.r()*(e.h-.6),r=this.M.g[Math.floor(n)*128+Math.floor(t)];if(r!==G.WATER&&r!==G.ART&&r!==G.LOC)return[t,n]}return null}makePet(e,t,n,r={}){let i={cat:`f39c12`,dog:`a16207`,monkey:`8a6a4a`,bird:`9aa3ad`,chicken:`f4f1ea`,goat:`eeeae0`,hornbill:`222222`},a=this.make(t,n,{sp:e,role:e,speed:e===`cat`?.25:.4,...r});return a.shirt=J(r.shirt?r.shirt:i[e]||`999999`),a.sz=e===`goat`?1.3:1,r.n||(a.n={cat:`Oyen`,dog:`Tompok`,monkey:`Jojo`,bird:`Merpati`,chicken:`Ayam`,goat:`Bao`,hornbill:`Burung`}[e]||e),a}remove(e){this.list=this.list.filter(t=>t!==e),this.pets=this.pets.filter(t=>t!==e&&t.owner!==e)}stream(e,t){let n=Math.round(this.target*(1-.55*this.rainy));for(let t of this.list.slice())t.keep||t.named||t.held||t.crowd||(t.x<e.x0-4||t.x>e.x1+4||t.z<e.z0-4||t.z>e.z1+4||this.list.length>n+40)&&this.remove(t);let r=0;for(;this.list.filter(e=>!e.named&&!e.crowd).length<n&&r++<50;){let n=this.spawnWalker(e);n&&r<40&&n.x>t.x0+2&&n.x<t.x1-2&&n.z>t.z0+2&&n.z<t.z1-2&&this.list.length>30&&this.remove(n)}}crowd(e,t,n,r,i,a=`cheer`,o=!0){if(!this.list.some(t=>t.crowd===e))for(let s=0;s<r;s++){let c=s/r*Math.PI*2+this.r()*.3,l=o?i*(.7+this.r()*.45):i*Math.sqrt(this.r()),u=this.make(t+Math.cos(c)*l,n+Math.sin(c)*l,{mode:`crowd`,crowd:e,act:a,keep:!0});u.dir=Math.atan2(n-u.z,t-u.x)}}endCrowd(e){this.list=this.list.filter(t=>t.crowd!==e)}hasCrowd(e){return this.list.some(t=>t.crowd===e)}update(e,t,n){let r=this.list.concat(this.pets);for(let i of r){if(i.mv=!1,i.held){i.ph+=e*10;continue}if(i.mode===`fall`){i.y+=i.vy*e,i.vy-=9*e,i.y<=0&&(i.y=0,i.vy=0,i.mode=i.lot?`ring`:i.zone||i.home?`wander`:`stand`,i.to=void 0,i.dizzy=t+2.5);continue}if(i.fly){i.fly-=e,i.y=Math.min(3,i.y+e*2.5),i.x=Math.min(127,Math.max(1,i.x+Math.cos(i.dir)*e*1.2)),i.z=Math.min(127,Math.max(1,i.z+Math.sin(i.dir)*e*1.2)),i.mv=!0,i.ph+=e*14,i.fly<=0&&(i.fly=0,i.sp===`bird`||i.sp===`hornbill`?i.glide=1:(i.mode=`fall`,i.vy=0));continue}if(i.glide){i.y=Math.max(0,i.y-e*.9),i.x=Math.min(127,Math.max(1,i.x+Math.cos(i.dir)*e*.9)),i.z=Math.min(127,Math.max(1,i.z+Math.sin(i.dir)*e*.9)),i.mv=!0,i.y<=0&&(i.glide=0,i.mode=i.zone||i.home?`wander`:`stand`,i.to=void 0,i.wait=1);continue}if(i.dizzy&&t<i.dizzy){i.dir+=e*4;continue}let r=i.speed*(n>.15?1.5:1)*(i.flee&&t<i.flee?2.5:1);if(i.mode===`ring`&&i.lot&&i.lot.walk){let t=this.perim(i.lot),n=i.p;i.p=(n+i.pdir*r*e+t)%t;let a=i.lot.walk,o=a.x1-a.x0,s=a.y1-a.y0,c=[0,o,o+s,2*o+s].filter(e=>i.pdir>0?n<e&&i.p>=e||n>i.p&&e===0:n>e&&i.p<=e)[0],l=this.ringPos(i.lot,i.p);i.dir=Math.atan2(l[1]-i.z,l[0]-i.x),i.x=l[0],i.z=l[1],i.mv=!0,c!==void 0&&this.r()<.3&&!i.named&&this.cross(i)}else if(i.mode===`cross`&&i.to){let t=i.to[0]-i.x,n=i.to[1]-i.z,a=Math.hypot(t,n);if(a<.05){let e=this.M.lotAt[Math.floor(i.to[1])*128+Math.floor(i.to[0])],t=this.M.lots[e];t&&t.walk?(i.lot=t,i.mode=`ring`,i.p=this.nearestP(t,i.x,i.z)):i.mode=`stand`}else i.x+=t/a*r*1.2*e,i.z+=n/a*r*1.2*e,i.dir=Math.atan2(n,t),i.mv=!0}else if(i.mode===`wander`||i.mode===`goto`||i.mode===`follow`&&i.owner){if(i.mode===`follow`&&i.owner&&(i.to=[i.owner.x+Math.cos(i.owner.dir+2.4)*.18,i.owner.z+Math.sin(i.owner.dir+2.4)*.18]),i.wait&&i.wait>0){i.wait-=e;continue}if(!i.to){let e=i.zone;if(e){let t=this.zonePoint(e);t&&(i.to=t)}else if(i.home)i.to=[i.home.x+(this.r()-.5)*i.home.r*2,i.home.z+(this.r()-.5)*i.home.r*2];else{i.mode=`stand`;continue}}let t=i.to,n=t[0]-i.x,a=t[1]-i.z,o=Math.hypot(n,a);if(o<.05){i.mode!==`follow`&&(i.to=void 0,i.wait=1+this.r()*4,i.mode===`goto`&&(i.mode=i.zone||i.home?`wander`:`stand`));continue}let s=Math.min(o,r*(i.mode===`follow`?1.4:1)*e);i.x+=n/o*s,i.z+=a/o*s,i.dir=Math.atan2(a,n),i.mv=!0}i.ph+=i.mv?e*9*(i.sp===`human`?1:1.6)*this.phK:0,i.say&&i.sayUntil&&t>i.sayUntil&&(i.say=void 0)}}nearestP(e,t,n){let r=0,i=1e9,a=this.perim(e);for(let o=0;o<a;o+=.25){let a=this.ringPos(e,o),s=Math.hypot(a[0]-t,a[1]-n);s<i&&(i=s,r=o)}return r}cross(e){let t=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(this.r()*4)],n=1;for(;n<5;){let r=Math.floor(e.x+t[0]*n),i=Math.floor(e.z+t[1]*n),a=this.M.g[i*128+r];if(a!==G.ART&&a!==G.LOC&&a!==G.BRIDGE&&a!==G.BRIDGEL)break;n++}if(n<2||n>=5)return;let r=[e.x+t[0]*(n+.1),e.z+t[1]*(n+.1)],i=this.M.lotAt[Math.floor(r[1])*128+Math.floor(r[0])];i<0||!this.M.lots[i].walk||(e.mode=`cross`,e.to=r)}draw(e,t,n,r,i){let a=n<.5,o=J(`222222`),s=this.vs,c=this.petVs;for(let n of this.list){if(n===this.hide||n.x<t.x0||n.x>t.x1||n.z<t.z0||n.z>t.z1)continue;let c=(n.sz||1)*s,l=-n.dir,u=n.y+(n.dance&&r<n.dance?Math.abs(Math.sin(r*8+n.ph))*.04*s:0);if(a){e.box(n.x,u,n.z,.06*c,.2*c,.06*c,l,n.shirt);continue}let d=n.held?Math.sin(r*12)*.8:n.mv?Math.sin(n.ph)*.55:0,f=u+.1*c,p=Math.cos(n.dir),m=Math.sin(n.dir),h=-m,g=p;for(let t of[-1,1]){let r=n.x+h*.02*t*c,i=n.z+g*.02*t*c,a=d*t;e.boxC(r+p*Math.sin(a)*.05*c,f-.05*c*Math.cos(a),i+m*Math.sin(a)*.05*c,.03*c,.1*c,.035*c,l,a,0,n.pants)}e.box(n.x,f,n.z,.05*c,.09*c,.075*c,l,n.shirt);let _=n.held||n.cheer&&r<n.cheer||n.dance&&r<n.dance||n.act===`cheer`&&n.mode===`crowd`||n.act===`dance`;for(let t of[-1,1]){let i=n.x+h*.048*t*c,a=n.z+g*.048*t*c;if(_)e.boxC(i,f+.12*c+Math.sin(r*9+n.ph+t)*.01,a,.022*c,.08*c,.022*c,l,0,0,n.shirt);else{let r=-d*t*.8;e.boxC(i+p*Math.sin(r)*.04*c,f+.045*c,a+m*Math.sin(r)*.04*c,.022*c,.08*c,.022*c,l,r,0,n.shirt)}}let v=f+.09*c+.035*c;if(e.ball(n.x,v,n.z,.032*c,n.skin),n.hat===1?e.ball(n.x,v+.004,n.z,.037*c,n.hc,1.05):n.hat===2?e.box(n.x,v+.02*c,n.z,.07*c,.018*c,.07*c,l,n.hc):e.ball(n.x,v+.012*c,n.z,.033*c,n.hair,.7),i>.15&&!n.held&&n.mode!==`crowd`&&(e.box(n.x+h*.04*s,f+.02*s,n.z+g*.04*s,.008*s,.22*s,.008*s,0,o),e.cone(n.x+h*.04*s,f+.26*s,n.z+g*.04*s,.14*s,n.umb,Math.sin(r*3+n.ph)*.15*i)),n.dizzy&&r<n.dizzy)for(let t=0;t<3;t++){let i=r*6+t*2.1;e.light(n.x+Math.cos(i)*.07*s,v+.08*s,n.z+Math.sin(i)*.07*s,1,.85,.2)}}for(let i of this.pets){if(i===this.hide||i.x<t.x0||i.x>t.x1||i.z<t.z0||i.z>t.z1)continue;let a=-i.dir,o=(i.sz||1)*c,s=i.y+(i.mv&&!i.fly&&!i.glide?Math.abs(Math.sin(i.ph))*.015*c:0),l=i.shirt,u=Math.cos(i.dir),d=Math.sin(i.dir);if(i.sp===`bird`||i.sp===`hornbill`){let t=i.fly?Math.sin(r*20)*.5:.08;e.ball(i.x,s+.04*c,i.z,.035*o,l,.8),e.ball(i.x+u*.035*c,s+.065*c,i.z+d*.035*c,.02*o,i.sp===`hornbill`?J(`f1c40f`):l),(i.fly||i.glide)&&e.boxC(i.x,s+.05*c,i.z,.02*c,.005*c,.14*c,a,0,t,l);continue}let f={cat:[.11,.05,.045,.04],dog:[.15,.07,.06,.06],monkey:[.09,.08,.06,.05],chicken:[.07,.06,.05,.03],goat:[.17,.09,.07,.08],cow:[.24,.12,.1,.1]},p=f[i.sp]||f.cat,m=p[3]*o;if(n>.8)for(let t of[-1,1])for(let n of[-1,1])e.box(i.x+u*n*p[0]*.35*o-d*t*p[2]*.3*o,s,i.z+d*n*p[0]*.35*o+u*t*p[2]*.3*o,.015*c,m,.015*c,a,l);e.box(i.x,s+m,i.z,p[0]*o,p[1]*o,p[2]*o,a,l),e.ball(i.x+u*p[0]*.6*o,s+m+p[1]*o,i.z+d*p[0]*.6*o,p[1]*.55*o,l),(i.sp===`cat`||i.sp===`dog`||i.sp===`monkey`)&&e.boxC(i.x-u*p[0]*.6*o,s+m+p[1]*o*.9,i.z-d*p[0]*.6*o,.012*c,.07*o,.012*c,a,.6+Math.sin(r*4+i.ph)*.3,0,l),i.sp===`chicken`&&e.ball(i.x+u*.05*c,s+m+.085*c,i.z+d*.05*c,.012*c,J(`e03b3b`))}}nearest(e,t,n,r){let i=null,a=r;for(let r of this.list.concat(this.pets)){if(r===this.hide)continue;let o=e(r.x,r.y+.14*(r.sp===`human`?this.vs:this.petVs),r.z);if(!o.on)continue;let s=Math.hypot(o.x-t,o.y-n)-(r.named?4:0);s<a&&(a=s,i=r)}return i}pickRay(e,t,n,r){let i=null,a=1/0,o=new V,s=new V,c=new V,l=new V;for(let u of this.list.concat(this.pets)){if(u===this.hide)continue;let d=u.sp===`human`,f=(d?this.vs:this.petVs)*(u.sz||1),p=(d?.26:.12)*f;o.set(u.x,u.y,u.z),s.set(u.x,u.y+p,u.z);let m=e.distanceSqToSegment(o,s,c,l),h=c.distanceTo(e.origin);if(h>n||h>=a)continue;let g=.045*f+12*h/Math.max(1,t);m<g*g&&!(r&&r(h))&&(a=h,i=u)}return i}scare(e,t,n,r,i){for(let a of this.list.concat(this.pets)){let o=Math.hypot(a.x-e,a.z-t);if(!(o>n||a.held)){if(a.sp===`bird`)a.fly=2.5,a.dir=Math.atan2(a.z-t,a.x-e);else if(a.flee=r+2.5,this.r()<.4&&(a.say=i[Math.floor(this.r()*i.length)],a.sayUntil=r+2.5),a.mode===`wander`||a.mode===`stand`||a.mode===`crowd`){let r=(n+1.5)/(o||1);a.to=[a.x+(a.x-e)*r*.5,a.z+(a.z-t)*r*.5],a.mode!==`crowd`&&(a.mode=`goto`)}}}}};function np(e,t){t=Math.max(0,Math.min(e.len-.001,t));for(let n of e.segs)if(t<=n.s0+n.len){let e=t-n.s0;return{x:n.a[0]+n.dx*e,z:n.a[1]+n.dz*e,under:n.under,dx:n.dx,dz:n.dz}}let n=e.segs[e.segs.length-1];return{x:n.b[0],z:n.b[1],under:n.under,dx:n.dx,dz:n.dz}}function rp(e){let t=new pf,n=[];e.rails.forEach(e=>{let r={id:e.id,name:e.name,col:e.col,y:hf(e.z),cars:e.cars,mono:e.mono||0,segs:[],len:0,stations:[]};for(let t=0;t+1<e.pts.length;t++){let n=e.pts[t],i=e.pts[t+1],a=Math.abs(i[0]-n[0])+Math.abs(i[1]-n[1]);r.segs.push({a:n,b:i,s0:r.len,len:a,under:!!e.under[t],dx:Math.sign(i[0]-n[0]),dz:Math.sign(i[1]-n[1])}),r.len+=a}for(let e=6;e<r.len-4;e+=14)np(r,e).under||r.stations.push(e);let i=r.mono?.1:.24,a=J(r.mono?`7a828a`:`b7bdc3`),o=J(r.col),s=J(`a4abb2`),c=r.y;r.segs.forEach((e,n)=>{if(!e.under){let n=Math.min(e.a[0],e.b[0]),l=Math.max(e.a[0],e.b[0]),u=Math.min(e.a[1],e.b[1]),d=Math.max(e.a[1],e.b[1]),f=e.dx?0:i,p=e.dz?0:i,m=.24;t.box(n-f-(e.dx?m:0),u-p-(e.dz?m:0),l-n+f*2+(e.dx?m*2:0),d-u+p*2+(e.dz?m*2:0),c-.3,c,a),r.mono||(e.dx?t.walls(n-m,d+i-.01,l-n+m*2,.02,c-.2,c-.1,o):t.walls(l+i-.01,u-m,.02,d-u+m*2,c-.2,c-.1,o));for(let n=1;n<e.len;n+=2){let r=e.a[0]+e.dx*n,a=e.a[1]+e.dz*n;t.box(r-.09,a-.09,.18,.18,0,c-.3,s),t.box(r-(e.dx?.12:i+.05),a-(e.dz?.12:i+.05),e.dx?.24:i*2+.1,e.dz?.24:i*2+.1,c-.42,c-.3,s)}}let l=n>0?r.segs[n-1]:null;l&&l.under!==e.under&&(t.box(e.a[0]-.45,e.a[1]-.45,.9,.9,0,.9,J(`6a7078`)),t.walls(e.a[0]-.3,e.a[1]+.45,.6,.01,0,.6,J(`101216`)))}),r.stations.forEach(e=>{let n=np(r,e),i=n.dx!==0,a=i?2.8:1.2,l=i?1.2:2.8,u=n.x-a/2,d=n.z-l/2;t.box(u,d,a,l,c-.35,c-.25,J(`cfd4d8`)),[[.05,.05],[a-.11,.05],[.05,l-.11],[a-.11,l-.11]].forEach(e=>t.box(u+e[0],d+e[1],.06,.06,c-.25,c+.55,J(`8a9098`))),t.box(u-.08,d-.08,a+.16,l+.16,c+.55,c+.62,o),t.box(n.x-.18,n.z-.18,.36,.36,0,c-.35,s)}),n.push(r)});let r=new yo(t.geometry(),new Ms({vertexColors:!0}));return r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,{mesh:r,lines:n}}var ip={x0:77,x1:108,z0:92,z1:123},ap=[`e8e8e8`,`1f1f1f`,`c0c4c8`,`8a8f96`,`b3261e`,`1f4e8c`,`f2f2ee`,`2f5d3a`,`6b4a2f`,`d9a400`,`eeeeee`,`3a3f47`,`9b1b30`,`4a6fa5`],op={car:[.42,.22,.13],taxi:[.42,.22,.13],police:[.44,.22,.13],bus:[1.15,.3,.3],bike:[.24,.08,.07],rider:[.24,.08,.07],lorry:[.9,.3,.27],van:[.5,.24,.2],amb:[.55,.26,.22]},sp=class{constructor(e,t){this.M=e,this.nodes=[],this.edges=[],this.vehs=[],this.trains=[],this.boats=[],this.planes=[],this.heli=null,this.id=0,this.r=yf(7),this.target=260,this.density=1,this.rainSlow=1,this.lorryWant=7,this.vs=1,this.lines=t,this.buildGraph(),t.forEach(e=>{let t=e.len>70?2:1;for(let n=0;n<t;n++)this.trains.push({L:e,s:e.len*(n+.3)/t,dir:n%2?-1:1,v:0,dwell:0,next:0})}),e.boats.forEach((e,t)=>this.boats.push({...e,p:e.lo+(e.hi-e.lo)*t/3,dir:1,x:0,z:0,hx:1,hz:0}));for(let e=0;e<2;e++)this.newPlane(e*.5)}buildGraph(){let e=this.M.roads,t={},n=(e,n)=>{let r=e+`,`+n;return t[r]||(t[r]=(this.nodes.push({x:e,z:n,e:[],light:!1,off:0,w:[0,0]}),this.nodes[this.nodes.length-1]))};e.forEach(t=>{t.nodes=e.filter(e=>e.ax!==t.ax&&e.c>=t.lo-.01&&e.c<=t.hi+.01&&t.c>=e.lo-.01&&t.c<=e.hi+.01).sort((e,t)=>e.c-t.c).map(e=>{let r=t.ax===`x`?n(e.c,t.c):n(t.c,e.c);return t.ax===`x`?(r.w[0]=Math.max(r.w[0],e.w),r.w[1]=Math.max(r.w[1],t.w)):(r.w[1]=Math.max(r.w[1],e.w),r.w[0]=Math.max(r.w[0],t.w)),t.art&&(r.art=1),r})}),e.forEach(e=>{let t=e.nodes;for(let n=0;n+1<t.length;n++)[[t[n],t[n+1]],[t[n+1],t[n]]].forEach(t=>{let n=Math.sign(t[1].x-t[0].x),r=Math.sign(t[1].z-t[0].z),i=e.w===2?.5:.25,a=r*i,o=-n*i,s=Math.max(.5,(n?t[0].w[0]:t[0].w[1])/2+.05),c=Math.max(.5,(n?t[1].w[0]:t[1].w[1])/2+.05),l={a:t[0],b:t[1],dx:n,dz:r,w:e.w,art:e.art||0,x0:t[0].x+n*s+a,z0:t[0].z+r*s+o,x1:t[1].x-n*c+a,z1:t[1].z-r*c+o,run:0,cars:[]};l.run=Math.max(.1,Math.abs(l.x1-l.x0)+Math.abs(l.z1-l.z0)),this.edges.push(l),t[0].e.push(l)})}),this.nodes.forEach(e=>{e.light=e.e.length>=3&&!!e.art,e.off=Math.abs(Math.sin(e.x*12.9898+e.z*78.233))*43758.5453%18})}green(e,t){let n=e.b;return!n.light||Math.floor((t+n.off)/9)%2==0==(e.dx!==0)}pickNext(e,t){let n=t.b.e.filter(e=>e.b!==t.a);if(n.length||(n=t.b.e),e.kind===`bus`){let e=n.filter(e=>e.art);e.length&&(n=e)}if(e.zone){let t=e.zone,r=n.filter(e=>{let n=(e.a.x+e.b.x)/2,r=(e.a.z+e.b.z)/2;return n>=t.x0&&n<=t.x1&&r>=t.z0&&r<=t.z1});r.length&&(n=r)}let r=n.filter(e=>e.dx===t.dx&&e.dz===t.dz);return r.length&&this.r()<.55?r[0]:n[Math.floor(this.r()*n.length)]}spawn(e,t,n,r={}){let i=this.r,a=J(e===`taxi`?`c62828`:e===`bus`?i()<.5?`d63031`:`1f6fd6`:e===`police`?`1f3f8f`:e===`amb`?`f4f4f4`:e===`lorry`?[`1f6f8b`,`c0392b`,`2e7d32`,`f1c40f`][Math.floor(i()*4)]:e===`rider`?`2f9e44`:ap[Math.floor(i()*ap.length)]),o=(e===`bike`||e===`rider`?1.9:e===`bus`||e===`lorry`?1.25:1.6)*(t.art?1:.75),s={id:++this.id,kind:e,e:t,t:n,v:o*.6,vmax:o,c:a,c2:e===`taxi`||e===`bus`?J(`f4f4f4`):e===`lorry`?J(`eef1f4`):a.clone().multiplyScalar(.8),x:0,z:0,y:0,hx:t.dx,hz:t.dz,turn:null,wait:0,hazard:!1,brake:!1,name:``,seed:Math.floor(i()*1e6),...r};return t.cars.push(s),this.vehs.push(s),this.place(s),s}place(e){let t=e.e;e.x=t.x0+t.dx*e.t,e.z=t.z0+t.dz*e.t,e.hx=t.dx,e.hz=t.dz}randomEdge(e,t){for(let n=0;n<40;n++){let r=this.edges[Math.floor(this.r()*this.edges.length)],i=(r.x0+r.x1)/2,a=(r.z0+r.z1)/2;if(!(i<e.x0||i>e.x1||a<e.z0||a>e.z1)&&!(t&&n<30&&i>t.x0&&i<t.x1&&a>t.z0&&a<t.z1))return r}return null}kindNow(){let e=this.r();return e<.6?`car`:e<.7?`taxi`:e<.83?`bike`:e<.88?`rider`:e<.93?`bus`:e<.97?`van`:e<.985?`police`:`amb`}reattach(e){let t=null,n=1e9,r=0;for(let i of this.edges){let a=Y((e.x-i.x0)*i.dx+(e.z-i.z0)*i.dz,0,i.run),o=i.x0+i.dx*a,s=i.z0+i.dz*a,c=Math.hypot(o-e.x,s-e.z);c<n&&(n=c,t=i,r=a)}t&&(e.e=t,e.t=r,e.turn=null,t.cars.push(e),e.x=t.x0+t.dx*r,e.z=t.z0+t.dz*r)}remove(e){e.e&&(e.e.cars=e.e.cars.filter(t=>t!==e)),this.vehs=this.vehs.filter(t=>t!==e)}stream(e,t){let n=Math.round(this.target*this.density);for(let t of this.vehs.slice())t.keep||t.held||(t.x<e.x0-4||t.x>e.x1+4||t.z<e.z0-4||t.z>e.z1+4||this.vehs.length>n+20)&&this.remove(t);let r=0;for(;this.vehs.filter(e=>!e.keep).length<n&&r++<60;){let n=this.randomEdge(e,t);if(!n)break;let r=this.r()*n.run;n.cars.some(e=>Math.abs(e.t-r)<.8)||this.spawn(this.kindNow(),n,r)}let i=this.vehs.filter(e=>e.kind===`lorry`&&e.zone).length;for(let e=i;e<this.lorryWant;e++){let e=this.randomEdge(ip);e&&this.spawn(`lorry`,e,this.r()*e.run,{zone:ip,keep:!0})}}update(e,t){for(let e of this.edges)e.cars.length>1&&e.cars.sort((e,t)=>t.t-e.t);for(let n of this.vehs){if(n.brake=!1,n.held)continue;if(n.vy!==void 0){n.y+=n.vy*e,n.vy-=9*e,n.y<=0&&(n.y=0,n.vy=void 0,n.spin=1.2,this.reattach(n));continue}if(n.spin&&n.spin>0){n.spin-=e;let t=Math.atan2(n.hz,n.hx)+e*9;n.hx=Math.cos(t),n.hz=Math.sin(t),n.spin<=0&&(n.spin=0,!n.e&&!n.turn&&this.reattach(n),n.e&&this.place(n));continue}if(n.life!==void 0&&(n.life-=e,n.life<=0)){this.remove(n);continue}if(n.wait>0){n.wait-=e,n.hazard=n.wait>.3&&n.kind===`lorry`;continue}n.hazard=!1;let r=n.vmax*this.rainSlow;if(n.turn){let t=n.turn;if(t.t+=(n.v=Math.min(r*.7,n.v+e))*e/Math.max(.2,t.len),t.t>=1){let e=t.next;(e.cars.length?Math.min.apply(null,e.cars.map(e=>e.t)):99)<.55?(t.t=1,n.v=0,n.brake=!0):(n.turn=null,n.e=e,n.t=0,e.cars.push(n),this.place(n))}else{let e=cp(t.p,t.t),r=cp(t.p,Math.min(1,t.t+.05));n.x=e[0],n.z=e[1];let i=r[0]-e[0],a=r[1]-e[1],o=Math.hypot(i,a);o>1e-4&&(n.hx=i/o,n.hz=a/o)}continue}let i=n.e;if(!i)continue;let a=i.cars.indexOf(n),o=a>0?i.cars[a-1]:null,s=op[n.kind]?op[n.kind][0]:.42,c=r;if(o){let e=o.t-n.t-(op[o.kind]?op[o.kind][0]:.42)/2-s/2;c=Math.min(c,Math.max(0,(e-.18)*2.2))}let l=i.run-.05;if(this.green(i,t)||(c=Math.min(c,Math.max(0,(l-n.t)*2.2))),n.brake=c<n.v-.05,n.v+=Y(c-n.v,-4*e,1.6*e),n.v=Math.max(0,n.v),n.t+=n.v*e,n.kind===`lorry`&&n.zone&&!i.art&&this.r()<e*.05&&n.t>1&&n.t<i.run-1&&(n.wait=6+this.r()*6,n.v=0),n.t>=l){if(!this.green(i,t)){n.t=l,n.v=0,this.place(n);continue}let e=this.pickNext(n,i);i.cars=i.cars.filter(e=>e!==n);let r=[i.x1,i.z1],a=[e.x0,e.z0],o;o=e.dx===-i.dx&&e.dz===-i.dz?[(r[0]+a[0])/2+i.dx*.6,(r[1]+a[1])/2+i.dz*.6]:e.dx===i.dx&&e.dz===i.dz?[(r[0]+a[0])/2,(r[1]+a[1])/2]:i.dx===0?[r[0],a[1]]:[a[0],r[1]],n.turn={p:[r,o,a],len:Math.hypot(o[0]-r[0],o[1]-r[1])+Math.hypot(a[0]-o[0],a[1]-o[1])+.05,t:0,next:e},n.e=null}else this.place(n)}for(let t of this.trains){let n=t.L;if(t.dwell>0){t.dwell-=e,t.dwell<=0&&(t.v=.2);continue}let r=n.stations.filter(e=>t.dir>0?e>t.s+.05:e<t.s-.05).sort((e,n)=>t.dir>0?e-n:n-e)[0],i=t.dir>0?n.len-.6:.6,a=r===void 0?i:r,o=Math.abs(a-t.s),s=Math.min(2.6,Math.max(.25,o*1.1));t.v+=Y(s-t.v,-2*e,.8*e),t.s+=t.dir*t.v*e,o<.06&&(t.s=a,r===void 0||Math.abs(a-i)<.1?(t.dir*=-1,t.dwell=6):t.dwell=4,t.v=0)}for(let t of this.boats){t.p+=t.dir*.45*e,t.p>t.hi&&(t.p=t.hi,t.dir=-1),t.p<t.lo&&(t.p=t.lo,t.dir=1);let n=t.dir>0?-.22:.22;t.ax===`x`?(t.x=t.p,t.z=t.c+n,t.hx=t.dir,t.hz=0):(t.z=t.p,t.x=t.c+n,t.hx=0,t.hz=t.dir)}for(let t of this.planes)t.x+=t.hx*t.v*e,t.z+=t.hz*t.v*e,(t.x<-80||t.x>210||t.z<-80||t.z>210)&&Object.assign(t,this.planeRoute(0));if(this.heli){let t=this.heli;t.a+=e*.25,t.x=t.cx+Math.cos(t.a)*6,t.z=t.cz+Math.sin(t.a)*6}}planeRoute(e){let t=this.r,n=Math.floor(t()*4),r=t()*128,i=n===0?{x:-60,z:r,hx:1,hz:(t()-.5)*.4}:n===1?{x:190,z:r,hx:-1,hz:(t()-.5)*.4}:n===2?{x:r,z:-60,hx:(t()-.5)*.4,hz:1}:{x:r,z:190,hx:(t()-.5)*.4,hz:-1},a=Math.hypot(i.hx,i.hz);return i.hx/=a,i.hz/=a,i.x+=i.hx*e*200,i.z+=i.hz*e*200,{...i,y:34+t()*14,v:7+t()*2,tail:[`2f6fd6`,`c0392b`,`1f9e89`,`e8a33d`,`6c5ce7`][Math.floor(t()*5)]}}newPlane(e){this.planes.push(this.planeRoute(e))}heliAt(e,t){this.heli={cx:e,cz:t,a:0,x:e,z:t,y:9}}heliOff(){this.heli=null}draw(e,t,n,r,i){let a=J(`2a3742`),o=J(`2b2f36`),s=J(`f2f4f6`),c=J(`ffd24f`);J(`c99a73`);let l=n<.45;for(let n of this.vehs){if(n.x<t.x0||n.x>t.x1||n.z<t.z0||n.z>t.z1)continue;let o=op[n.kind]||op.car,u=this.vs,d=u===1?o:[o[0]*u,o[1]*u,o[2]*u],f=Math.atan2(-n.hz,n.hx),p=n.y||0,m=n.kind;l?(e.box(n.x,p,n.z,d[0],d[2],d[1],f,n.c),i&&this.lightsOf(e,n,d,p)):(m===`bike`||m===`rider`?(e.box(n.x,p+.02*u,n.z,d[0],d[2],d[1],f,n.c),e.box(n.x-n.hx*.02*u,p+.07*u,n.z-n.hz*.02*u,.06*u,.08*u,.05*u,f,n.kind===`rider`?J(`2f9e44`):J(`2b6cb0`)),e.ball(n.x,p+.19*u,n.z,.03*u,n.kind===`rider`?J(`2f9e44`):s),m===`rider`&&e.box(n.x-n.hx*.1*u,p+.08*u,n.z-n.hz*.1*u,.1*u,.09*u,.1*u,f,J(`f08a24`))):m===`lorry`?(e.box(n.x-n.hx*d[0]*.17,p,n.z-n.hz*d[0]*.17,d[0]*.64,d[2],d[1],f,n.c2),e.box(n.x+n.hx*d[0]*.33,p,n.z+n.hz*d[0]*.33,d[0]*.3,d[2]*.72,d[1]*.95,f,n.c),e.box(n.x+n.hx*d[0]*.42,p+d[2]*.4,n.z+n.hz*d[0]*.42,d[0]*.13,d[2]*.22,d[1]*.92,f,a)):m===`bus`?(e.box(n.x,p,n.z,d[0],d[2]*.45,d[1],f,n.c),e.box(n.x,p+d[2]*.45,n.z,d[0]*1.005,d[2]*.33,d[1]*1.01,f,a),e.box(n.x,p+d[2]*.78,n.z,d[0],d[2]*.22,d[1],f,n.c2)):(e.box(n.x,p,n.z,d[0],d[2]*.55,d[1],f,n.c),e.box(n.x-n.hx*d[0]*.06,p+d[2]*.55,n.z-n.hz*d[0]*.06,d[0]*.56,d[2]*.38,d[1]*.9,f,a),e.box(n.x-n.hx*d[0]*.06,p+d[2]*.92,n.z-n.hz*d[0]*.06,d[0]*.5,d[2]*.06,d[1]*.86,f,m===`taxi`?s:n.c),m===`taxi`&&e.box(n.x-n.hx*.03*u,p+d[2]*.98,n.z-n.hz*.03*u,.08*u,.03*u,.05*u,f,c),(m===`police`||m===`amb`)&&Math.sin(r*12)>0&&e.light(n.x,p+d[2]+.04*u,n.z,Math.sin(r*6)>0?1:.15,.1,Math.sin(r*6)>0?.15:1)),(i||n.brake)&&this.lightsOf(e,n,d,p),n.hazard&&Math.sin(r*8)>0&&e.light(n.x-n.hx*d[0]/2,p+.06*u,n.z-n.hz*d[0]/2,1,.6,.1))}for(let n of this.trains){let r=n.L,o=r.cars,c=r.mono?.95:1.15;for(let u=0;u<o;u++){let o=np(r,n.s-n.dir*u*c);if(o.under||o.x<t.x0||o.x>t.x1||o.z<t.z0||o.z>t.z1)continue;let d=r.mono?0:n.dir>0?-.12:.12,f=o.dz*d,p=-o.dx*d,m=Math.atan2(-o.dz,o.dx),h=r.y+(r.mono?-.05:.02),g=r.mono?.28:.34;e.box(o.x+f,h,o.z+p,c*.94,.26,g,m,s),l||(e.box(o.x+f,h+.11,o.z+p,c*.95,.08,g*1.02,m,i?J(`ffe8b0`):a),e.box(o.x+f,h+.02,o.z+p,c*.95,.05,g*1.03,m,J(r.col))),i&&u===0&&e.light(o.x+f+o.dx*n.dir*.5,h+.12,o.z+p+o.dz*n.dir*.5,1,.95,.8)}}for(let t of this.boats){let n=Math.atan2(-t.hz,t.hx);e.box(t.x,-.07,t.z,.8,.12,.3,n,s),e.box(t.x-t.hx*.1,.05,t.z-t.hz*.1,.42,.12,.24,n,J(`e8a33d`)),i&&e.light(t.x,.2,t.z,1,.8,.5)}for(let t of this.planes){let n=Math.atan2(-t.hz,t.hx);e.box(t.x,t.y,t.z,2.4,.26,.26,n,s),e.box(t.x-t.hx*.1,t.y+.06,t.z-t.hz*.1,.5,.05,2.4,n,J(`dfe4e8`)),e.box(t.x-t.hx*1.05,t.y+.12,t.z-t.hz*1.05,.28,.42,.05,n,J(t.tail)),e.box(t.x-t.hx*1.05,t.y+.1,t.z-t.hz*1.05,.22,.04,.9,n,J(`dfe4e8`)),Math.sin(r*7+t.x)>.5&&e.light(t.x,t.y+.32,t.z,1,1,1);let i=-t.hz*1.2,a=t.hx*1.2;e.light(t.x+i-t.hx*.1,t.y+.08,t.z+a-t.hz*.1,1,.15,.15),e.light(t.x-i-t.hx*.1,t.y+.08,t.z-a-t.hz*.1,.2,1,.3)}if(this.heli){let t=this.heli,n=t.a+Math.PI/2;e.box(t.x,t.y,t.z,.5,.22,.22,n,o),e.box(t.x-Math.cos(-n)*.45,t.y+.08,t.z-Math.sin(-n)*.45,.5,.05,.05,n,o),e.box(t.x,t.y+.26,t.z,1.2,.01,.06,n+r*30,J(`bbbbbb`)),Math.sin(r*6)>0&&e.light(t.x,t.y-.02,t.z,1,.2,.2)}}lightsOf(e,t,n,r){let i=t.x+t.hx*n[0]/2,a=t.z+t.hz*n[0]/2,o=t.x-t.hx*n[0]/2,s=t.z-t.hz*n[0]/2,c=-t.hz*n[1]*.32,l=t.hx*n[1]*.32,u=this.vs;e.light(i+c,r+.06*u,a+l,1,.95,.75),t.kind!==`bike`&&t.kind!==`rider`&&e.light(i-c,r+.06*u,a-l,1,.95,.75);let d=t.brake?1:.55;e.light(o,r+.07*u,s,d,.05,.05)}nearest(e,t,n,r){let i=null,a=r;for(let r of this.vehs){let o=e(r.x,(r.y||0)+.1*this.vs,r.z);if(!o.on)continue;let s=Math.hypot(o.x-t,o.y-n);s<a&&(a=s,i=r)}return i}delivery(e,t,n){let r=null,i=1e9;for(let n of this.edges){let a=Math.hypot((n.x0+n.x1)/2-e,(n.z0+n.z1)/2-t);a<i&&(i=a,r=n)}return r?this.spawn(`lorry`,r,Math.min(r.run*.5,.5),{keep:!0,life:45,label:n,labelUntil:performance.now()/1e3+14,c:J(`16a34a`),c2:J(`eafff0`)}):null}};function cp(e,t){let n=1-t;return[n*n*e[0][0]+2*n*t*e[1][0]+t*t*e[2][0],n*n*e[0][1]+2*n*t*e[1][1]+t*t*e[2][1]]}var lp={auto:{label:`Auto · your heart`,icon:`🫀`,w:{rain:0,clouds:.15,haze:0,storm:0,hour:null}},clear:{label:`Clear`,icon:`☀️`,w:{rain:0,clouds:.05,haze:0,storm:0,hour:null}},cloudy:{label:`Cloudy`,icon:`☁️`,w:{rain:0,clouds:.85,haze:.1,storm:0,hour:null}},light:{label:`Light rain`,icon:`🌦️`,w:{rain:.35,clouds:.8,haze:.1,storm:0,hour:null}},heavy:{label:`Heavy tropical rain`,icon:`⛈️`,w:{rain:1,clouds:1,haze:.25,storm:1,hour:null}},haze:{label:`Haze`,icon:`🌫️`,w:{rain:0,clouds:.25,haze:.85,storm:0,hour:null}},golden:{label:`Golden hour`,icon:`🌇`,w:{rain:0,clouds:.2,haze:.15,storm:0,hour:18.75}},night:{label:`Night`,icon:`🌙`,w:{rain:0,clouds:.1,haze:0,storm:0,hour:21.5}}},up=class e{constructor(e){this.cur={rain:0,clouds:.15,haze:0,storm:0,hour:null},this.hourNow=12,this.hourShown=12,this.hourBlend=0,this.out={dayK:1,night:0,dusk:0,wind:.2,lv:0,sky:[`#4f86c6`,`#bcd6ea`],fogNear:1e4,fogFar:2e4},this.flash=0,this.boltT=0,this.fakeHour=null,this.godUntil=0,this.godW=null,this.sun=new _c(0xffffff,2.2),this.hemi=new nc(0xdbe9ff,4872762,1.1),this.amb=new vc(0xffffff,.15),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.02,e.add(this.sun,this.sun.target,this.hemi,this.amb);let t=6e3,n=new Float32Array(t*6),r=new Float32Array(t*2);for(let e=0;e<t;e++){let t=Math.random()*2-1,i=Math.random(),a=Math.random()*2-1,o=Math.random();for(let s=0;s<2;s++)n.set([t,i,a],(e*2+s)*3),r[e*2+s]=s===0?o:-1-o}let i=new Ja;i.setAttribute(`position`,new Na(n,3)),i.setAttribute(`seed`,new Na(r,1)),this.rainMat=new As({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uSize:{value:new V(40,30,40)},uWind:{value:.3},uA:{value:0},uLen:{value:.55},uCol:{value:new U(.75,.82,.92)}},vertexShader:`attribute float seed; uniform float uT; uniform vec3 uSize; uniform float uWind; uniform float uLen; varying float vA;
void main(){ float s = abs(seed) - (seed < 0.0 ? 1.0 : 0.0); bool tail = seed < 0.0;
 vec3 p = position; float y = fract(p.y - uT * (0.9 + s * 0.4)); vec3 w = vec3(p.x * uSize.x, y * uSize.y, p.z * uSize.z);
 w.x += uWind * y * 3.0; if (tail) { w.y += uLen; w.x -= uWind * uLen * 0.33; }
 vA = tail ? 0.0 : 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform float uA; uniform vec3 uCol; varying float vA; void main(){ gl_FragColor = vec4(uCol, uA * (0.25 + 0.75 * vA)); }`}),this.rain=new Xo(i,this.rainMat),this.rain.frustumCulled=!1,this.rain.renderOrder=5,this.rain.visible=!1,e.add(this.rain);let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,6,64,64,64);s.addColorStop(0,`rgba(255,255,255,0.95)`),s.addColorStop(.6,`rgba(255,255,255,0.5)`),s.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=s,o.fillRect(0,0,128,128);let c=new as(a);this.clouds=new Gi,this.shadows=new Gi;for(let e=0;e<26;e++){let e=12+Math.random()*18,t=Math.random()*180-26,n=Math.random()*180-26,r=new yo(new ys(e,e*.6),new oo({map:c,transparent:!0,depthWrite:!1,opacity:0,color:0xffffff}));r.rotation.x=-Math.PI/2,r.position.set(t,26+Math.random()*8,n),this.clouds.add(r);let i=new yo(new ys(e,e*.6),new oo({map:c,transparent:!0,depthWrite:!1,opacity:0,color:0}));i.rotation.x=-Math.PI/2,i.position.set(t-8,.06,n-6),i.renderOrder=1,this.shadows.add(i)}e.add(this.clouds,this.shadows),this.bolt=new Ko(new Ja,new Ro({color:0xeaf2ff,transparent:!0,opacity:0})),this.bolt.frustumCulled=!1,e.add(this.bolt)}static fromHeart(e){let t=Y((e-110)/40,0,1);return{rain:t,clouds:.15+.85*t,haze:.1*t,storm:t>.6?(t-.6)/.4:0,hour:null}}update(t,n,r,i,a,o,s,c=0){let l=this.godW&&n<this.godUntil?this.godW:r===`auto`?e.fromHeart(i):(lp[r]||lp.auto).w,u=vf(t,1);this.cur.rain=_f(this.cur.rain,l.rain,u),this.cur.clouds=_f(this.cur.clouds,l.clouds,u),this.cur.haze=_f(this.cur.haze,l.haze,u),this.cur.storm=_f(this.cur.storm,l.storm,u);let d=new Date;this.hourNow=this.fakeHour===null?d.getHours()+d.getMinutes()/60+d.getSeconds()/3600:this.fakeHour,this.hourBlend=_f(this.hourBlend,l.hour===null?0:1,vf(t,1.2)),l.hour!==null&&(this.hourShown=l.hour);let f=_f(this.hourNow,this.hourShown,this.hourBlend),p=Math.sin((f-7.1)/12.1*Math.PI),m=Y(p*3+.25,0,1),h=Y(1-Math.abs(p)*5,0,1)*+(p>-.2),g=this.cur,_=g.clouds*.65+g.rain*.35,v=(f-6)/12*Math.PI,y=p>-.05?new V(Math.cos(v)*.75,Math.max(.16,Math.sin(v)),.8).normalize():new V(-.4,.8,.5).normalize();this.sun.position.copy(a).addScaledVector(y,120),this.sun.target.position.copy(a),this.sun.target.updateMatrixWorld();let b=p>-.05?new U().lerpColors(J(`ff9a5a`),J(`fff4e2`),Y(p*3,0,1)):J(`8fa8ff`);this.sun.color.copy(b),this.sun.intensity=(p>-.05?2.3*Y(p*4+.3,0,1):.35)*(1-_*.7),this.hemi.intensity=_f(.55,1.15,m)*(1-_*.25),this.hemi.color.lerpColors(J(`7f8fc8`),J(`dbe9ff`),m).lerp(J(`ffc48a`),h*.55),this.hemi.groundColor.lerpColors(J(`1a2030`),J(`55604a`),m),h>.05&&this.sun.color.lerp(J(`ff8a3a`),h*.5),this.amb.intensity=.12+.1*(1-m),this.flash*=Math.exp(-t/.08);let x=!1;if(g.storm>.3&&Math.random()<t*.35*g.storm){this.flash=1,x=!0,this.boltT=.16;let e=_f(30/o,46,c),t=a.x+(Math.random()-.5)*e,n=a.z+(Math.random()-.5)*e-_f(10,0,c),r=[],i=34,s=t,l=n;for(;i>0;)r.push(new V(s,i,l)),i-=2+Math.random()*3,s+=(Math.random()-.5)*2.5,l+=(Math.random()-.5)*2.5;r.push(new V(s,0,l)),this.bolt.geometry.dispose(),this.bolt.geometry=new Ja().setFromPoints(r)}if(this.boltT-=t,this.bolt.material.opacity=+(this.boltT>0),this.flash>.02&&(this.hemi.intensity+=this.flash*2.2,this.amb.intensity+=this.flash*.6),this.sun.castShadow=s&&p>.05&&_<.8,this.sun.castShadow){let e=_f(26/o,18,c),t=this.sun.shadow.camera;t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.near=1,t.far=400,t.updateProjectionMatrix()}let S=_f(34/o,3.6,c);this.rain.visible=g.rain>.02,this.rain.position.set(a.x,0,a.z),this.rainMat.uniforms.uSize.value.set(S,_f(26+8/o,3.4,c),S),this.rainMat.uniforms.uLen.value=_f(.55,.08,c),this.rainMat.uniforms.uT.value=n*1.6,this.rainMat.uniforms.uWind.value=.3+g.storm*1.4,this.rainMat.uniforms.uA.value=Y(g.rain*.85,0,.75),this.rain.geometry.setDrawRange(0,Math.floor(12e3*Y(g.rain*1.1,0,1)));let C=.25+g.storm*1.5+g.rain*.4;this.clouds.children.forEach((e,n)=>{let r=e,i=this.shadows.children[n];r.position.x+=C*t*.8,r.position.x>160&&(r.position.x=-40),i.position.x=r.position.x-8,r.material.opacity=Y(g.clouds*.75,0,.75),r.material.color.setScalar(_f(1,.45,g.rain)*_f(.35,1,m)),i.material.opacity=Y(g.clouds*.18*m,0,.2)});let w=new U().lerpColors(J(`0b1020`),J(`4f86c6`),m),T=new U().lerpColors(J(`1a2238`),J(`bcd6ea`),m);T.lerp(J(`f0a060`),h*.6),w.lerp(J(`5a5a90`),h*.35);let E=new U().lerpColors(J(`1a1d24`),J(`8a939c`),m);w.lerp(E,_*.8),T.lerp(E,_*.7);let D=new U().lerpColors(J(`2a2a2a`),J(`c9b99a`),m);return w.lerp(D,g.haze*.7),T.lerp(D,g.haze*.85),this.flash>.02&&(w.lerp(J(`e8eeff`),this.flash*.7),T.lerp(J(`e8eeff`),this.flash*.7)),this.out={dayK:m,night:1-m,dusk:h,wind:C,lv:Math.round((1-m)*6),sky:[`#`+w.getHexString(),`#`+T.getHexString()],fogNear:0,fogFar:0},{flash:x}}god(e,t,n){this.godW=e,this.godUntil=n+t}},dp=new WeakMap;function fp(e){let t=dp.get(e);return t||(t=e.M.places.filter(e=>e.name.indexOf(`Your rack`)!==0).map(e=>({name:e.name.split(` · `)[0],x:e.x,z:e.y})),e.B.recs.forEach(e=>{e.group===`city`&&e.b.pick&&e.b.pick.name&&t.push({name:e.b.pick.name,x:(e.box.min.x+e.box.max.x)/2,z:(e.box.min.z+e.box.max.z)/2})}),dp.set(e,t),t)}function pp(e,t,n){let r=null,i=7;for(let a of fp(e)){let e=Math.hypot(a.x-t,a.z-n);e<i&&(i=e,r=a)}if(r)return`near `+r.name;let a=Math.floor(t),o=Math.floor(n),s=a>=0&&o>=0&&a<128&&o<128?e.M.lotAt[o*128+a]:-1,c=s>=0?e.M.lots[s]:null;if(c&&c.dist)return`in `+c.dist;let l=30,u=``;return e.M.districts.forEach(e=>{let r=Math.hypot(e.x-t,e.y-n);r<l&&(l=r,u=e.name)}),u?`in `+u:``}var mp={pasar:`At the pasar malam, between the stalls`,alor:`Queueing for supper at Jalan Alor`,busker:`Listening to the busker`,fountain:`Watching the fountain show at KLCC`,concert:`Dancing at the concert at Bukit Jalil`,match:`Cheering at the match at Bukit Jalil`,kenduri:`At a kenduri, with plenty of food`,taichi:`Doing tai chi with the morning group`,ritual:`At Merdeka Square: the city has news for you`,cmd:`Gathered at Merdeka Square, as you asked`},hp={cat:[`Prowling`,`Looking for a sunny spot`],dog:[`Sniffing around`,`Trotting about`],monkey:[`Looking for snacks`,`Climbing about`],chicken:[`Pecking about`,`Scratching for seeds`],goat:[`Grazing`,`Chewing on something`],bird:[`Pecking at crumbs`,`Strutting about`],hornbill:[`Perched`,`Looking around`],cow:[`Grazing`,`Resting`]},gp=e=>e.charAt(0).toUpperCase()+e.slice(1);function _p(e,t){let n=pp(e,t.x,t.z),r=n?` `+n:``,i=e.t,a=t.sp===`human`,o=e.WX.cur.rain>.15,s=e.WX.out.night>.5,c=``;if(t.held)c=`Being carried by you. Gently, please!`;else if(t.fly)c=`Flying`+(n?` over `+n.replace(/^(near|in) /,``):``)+`!`;else if(t.glide)c=`Gliding down to land`+r+`.`;else if(t.mode===`fall`)c=`Falling… whoa!`;else if(t.dizzy&&i<t.dizzy)c=`Still dizzy. What was that?`;else if(t.flee&&i<t.flee)c=`Getting away from whatever just happened!`;else if(t.dance&&i<t.dance)c=`Dancing, because you said so.`;else{let e=bt().filter(e=>e.pid===t.id)[0];if(e){let t=St(e.kind,e.key);c=`Watching `+t.text+(t.level===2?` (late!)`:t.level===1?` (due soon)`:``)+`.`}else if(t.crowd)c=(mp[t.crowd]||`In a crowd`+r)+`.`;else if(!a){if(t.mode===`follow`&&t.owner)c=`Following `+t.owner.n+` on a walk`+r+`.`;else{let e=hp[t.sp]||[`Wandering`,`Resting`];c=(t.mv?e[0]:e[1])+r+`.`}}else if(t.mode===`cross`)c=`Crossing the road`+r+`.`;else if(t.mode===`ring`)c=(t.role===`delivery rider`?`Walking to a pick-up`:`Walking round the block`)+r+`.`;else if(t.mode===`goto`)c=`On the way somewhere`+r+`.`;else if(t.mode===`wander`&&t.zone){let e=t.zone.kind;c=(e===`park`?t.role===`jogger`?`Jogging in the park`:`Strolling in the park`:e===`plaza`||e===`square`?t.role===`tourist`||t.role===`photographer`?`Taking photos`:`Hanging around the plaza`:e===`market`?`Browsing the market`:e===`kampung`?`Pottering around the kampung`:e===`forest`?`Walking among the trees`:`Wandering`)+r+`.`}else c=t.named?`Around`+(n?` `+n.replace(/^(near|in) /,``):` here`)+`, as always`+(t.q?`. Ask me about `+t.q:``)+`.`:t.mode===`wander`?(t.mv?`Wandering`:`Taking a break`)+r+`.`:`Standing`+r+`, taking a break.`;a&&o&&!t.crowd?c+=` Glad I brought my umbrella.`:a&&s&&(t.mode===`ring`||t.mode===`cross`)&&!e&&(c+=` It's late; the street lights are on.`)}return t.say&&(t.sayUntil||0)>i&&(c=`“`+t.say+`” `+c),gp(c)}var vp=`opsCity1`,yp=108e5,bp=[{n:`Tok Tan`,role:`city elder`,at:`square`,q:`what's due in 3 days`},{n:`Mei`,role:`librarian`,at:`library`,q:`lore`},{n:`Pak Hamid`,role:`station master`,at:`sentral`,q:`fastlane`},{n:`Dr Dewi`,role:`doctor`,at:`hospital`,q:`v-commit`},{n:`Kumar`,role:`tower guide`,at:`kltower`,q:`look-ahead`},{n:`Aina`,role:`city clerk`,at:`cityhall`,q:`my tasks`},{n:`Ah Seng`,role:`storekeeper`,at:`hq`,q:`how is the rack`},{n:`Siti`,role:`office worker`,at:`klcc`,q:`how is the rack`},{n:`Ah Kow`,role:`hawker`,at:`petaling`,q:`what's late`},{n:`Jason`,role:`busker`,at:`bb`,q:`due this week`},{n:`Boon`,role:`stadium announcer`,at:`stadium`,q:`what's late`},{n:`Auntie Lim`,role:`trader`,at:`cmarket`,q:`not in aoi`},{n:`Uncle Wong`,role:`scrap dealer`,at:`scrap`,q:`dead stock`},{n:`Kavitha`,role:`tower guide`,at:`m118`,q:`what's short`},{n:`Raju`,role:`lorry driver`,at:`rack`,q:`what's in bin W1`},{n:`Farid`,role:`bus captain`,at:`pudu`,q:`how is the rack`},{n:`Hafiz`,role:`delivery rider`,at:`alor`,q:`due in 3 days`},{n:`Oyen`,role:`cat`,sp:`cat`,at:`petaling`},{n:`Kopi`,role:`cat`,sp:`cat`,at:`chinatown`},{n:`Tompok`,role:`dog`,sp:`dog`,at:`lake`},{n:`Jojo`,role:`macaque`,sp:`monkey`,at:`kltower`},{n:`Ayam`,role:`chicken`,sp:`chicken`,at:`kampung`},{n:`Bao`,role:`goat`,sp:`goat`,at:`kampung`}],xp=class{constructor(e){this.scene=new ea,this.cam=new Rf,this.t=0,this.last=0,this.fps=60,this.ft=16,this.frameN=0,this.reduced=!1,this.pixelRatio=1,this.quality=`medium`,this.mem=a(vp,{ruins:{},moved:{},rocks:[]}),this.wh={},this.states={},this.whPos={},this.ritualOn=!1,this.events={},this.cmd=``,this.cmdUntil=0,this.beams=[],this.hover=null,this.selected=null,this.drag=null,this.pointers={},this.pinch=null,this.named=[],this.deliveries=[],this.watchAlerts=[],this.focusA=null,this.ptsPersp=!1,this.murk=0,this.bbCycle=0,this.rocks=[],this.shake=0,this.proj=(e,t,n)=>this.cam.toScreen(new V(e,t,n)),this.hoverTile=``,this.host=e}async init(e){this.reduced=!!(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),this.canvas=document.createElement(`canvas`),this.canvas.className=`kl-canvas`,this.host.appendChild(this.canvas),this.renderer=new Zd({canvas:this.canvas,antialias:e!==`low`,alpha:!0,powerPreference:`high-performance`}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=_r,this.renderer.shadowMap.type=2,this.setQuality(e),this.scene.fog=new $i(0xbcd6ea,1e4,2e4);let n=null;try{let e=await fetch(`city-assets/kl.tmj`,{cache:`no-cache`});e.ok&&(n=ff(await e.json()))}catch{}this.M=n||lf();let r=this.renderer.capabilities.getMaxAnisotropy();this.G=new Wf(this.M),this.scene.add(this.G.root),this.B=new Of(r),this.scene.add(this.B.root);let i=a(`opsCityHQ`,{});this.M.blds.forEach(e=>{e.st===`hq`&&(e.hqCol=i.col,e.hqFlag=i.flag)}),kf(this.B,this.M);let o=rp(this.M);this.scene.add(o.mesh),this.NAT=new Jf(this.M),this.scene.add(this.NAT.root),this.I=new Gf(this.scene),this.FX=new Vf(this.scene),this.WX=new up(this.scene),this.TR=new sp(this.M,o.lines),this.PP=new tp(this.M),this.LB=new Kf(this.host),this.selRing=new yo(new bs(.14,.19,24),new oo({color:2282478,transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1})),this.selRing.rotation.x=-Math.PI/2,this.selRing.visible=!1,this.selRing.renderOrder=10,this.scene.add(this.selRing);let s=new _s(new ls(1,1,1));s.translate(0,.5,0),this.boxSel=new Xo(s,new Ro({color:2282478,transparent:!0,opacity:.9,depthTest:!1})),this.boxSel.visible=!1,this.boxSel.renderOrder=10,this.scene.add(this.boxSel),this.ghost=new Xo(s.clone(),new Ro({color:3462041,depthTest:!1})),this.ghost.visible=!1,this.ghost.renderOrder=11,this.scene.add(this.ghost);for(let e=0;e<4;e++){let t=new ds(1.2,22,12,1,!0);t.translate(0,11,0);let n=new yo(t,new oo({color:[0xff4fd8,5232895,0xffd24f,7077775][e],transparent:!0,opacity:.16,blending:2,depthWrite:!1,side:2}));n.visible=!1,this.scene.add(n),this.beams.push(n)}this.applyMemory(),this.spawnNamed(),this.cam.onLeave=()=>this.clearFocus(),this.cam.occl=(e,t,n)=>this.B.rayDist(e,t,n),this.cam.ceil=e=>{let t=1/0;for(let n of this.B.recs)!n.ruined&&n.box.containsPoint(e)&&(t=Math.min(t,n.box.min.y+(n.box.max.y-n.box.min.y)*.6));return t},this.bindInput(),new ResizeObserver(()=>this.resize()).observe(this.host),this.resize(),t(`data`,()=>this.sync()),document.addEventListener(`visibilitychange`,()=>{this.last=0}),this.sync(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}setQuality(e){this.quality=e,this.pixelRatio=Math.min(window.devicePixelRatio||1,e===`high`?2:e===`medium`?1.5:1),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.shadowMap.enabled=e===`high`,this.TR&&(this.TR.target=e===`high`?380:e===`medium`?260:130),this.PP&&(this.PP.target=e===`high`?360:e===`medium`?240:120),this.resize()}resize(){let e=this.host.clientWidth||800,t=this.host.clientHeight||600;this.renderer.setSize(e,t,!1),this.cam.resize(e,t)}sync(){if(!this.B)return;let e=j();this.states=le(),this.B.dropGroup(`wh`),this.wh={};let t=this.M.whSlots,i=e.length>t.length?2:1;e.forEach((e,n)=>{let r=t[Math.floor(n/i)];if(!r)return;let a=i===2?n%2:-1,o=this.states[e]||{pcs:0,parts:[],dead:0,late:0,soon:0,week:0,notIn:0},s={id:`wh:`+e,st:`warehouse`,bin:e,x:a>=0?r.x+a*2:r.x,y:r.y,w:a>=0?2:4,d:3,m:o.pcs?Y(10+o.pcs*2,12,70):6,c:[`cfd6dc`,`bcc6cd`,`d9d4c7`,`c4cbd2`][n%4],state:o,pick:{name:`Warehouse `+(e===`UNASSIGNED`?`Unassigned`:e),q:`what's in bin `+e,who:{n:[`Raju`,`Ravi`,`Ah Chong`,`Farid`,`Mohan`,`Lee`,`Zul`,`Kamal`][n%8],role:`storekeeper`},bin:e}},c=this.B.add(s,`wh`);this.wh[e]=c,this.whPos[e]={x:s.x+s.w/2,z:s.y+s.d/2}}),this.B.finish(`wh`),Object.keys(this.mem.ruins).forEach(e=>{let t=this.B.byId[e];t&&t.group===`wh`&&this.applyRuin(t)});let a=ue(),o=r.ahead&&r.ahead.counts||r.meta&&r.meta.lookahead&&r.meta.lookahead.counts||null;this.B.paintBoard(`sentral`,[[`FASTLANE`,`#4fd8ff`],[r.fl&&!r.fl.empty?`IN BAY `+r.fl.inBay+` · YET `+r.fl.yet:`– no data –`,`#ffd24f`]]),this.B.paintBoard(`vc`,[[`V-COMMIT`,`#9fe7ff`],[r.vc&&!r.vc.empty?`DMR `+se(`PENDING DMR`)+` · IQA `+se(`PENDING IQA`):`– no data –`,`#ff8f8f`]]),this.B.paintBoard(`stadium`,[[`LATE `+a.late,a.late?`#ff5a5a`:`#6bff8f`],[`SOON `+a.soon,a.soon?`#ffd24f`:`#6bff8f`]]),this.B.towerRing&&this.B.towerRing.material.color.set(o&&o.SHORT?`#ff4d4d`:o&&o.PREP?`#fbbf24`:`#4fd8ff`),this.murk=Y((92-a.spo2)/40,0,.75),this.TR.density=.75+.5*Math.min(1,a.week/8),this.TR.lorryWant=5+Math.min(8,a.week),n(`world:synced`)}paintBB(){let e=[[[`YOUR RACK`,`#4fd8ff`],[ue().pcs+` PCS`,`#ffffff`]],[[`♥ `+Math.round(r.heart)+` BPM`,`#39ff8f`],[r.weatherMode===`auto`?`weather: your heart`:lp[r.weatherMode].label,`#cfe8ff`]],[[`DUE 7 DAYS`,`#ffd24f`],[String(ae(7).length),`#ffffff`]],[[`SELAMAT DATANG`,`#ff7ad9`],[`KL · OPS CITY`,`#ffffff`]]];this.B.paintBoard(`bb`,e[this.bbCycle++%e.length])}spot(e){let t=this.M,n=e=>t.blds.filter(t=>t.st===e)[0],r=e=>e?{x:e.x+e.w+.4,z:e.y+e.d+.4,r:.8}:{x:64,z:64,r:1},i=e=>t.zones.filter(t=>t.kind===e)[0];switch(e){case`square`:return{x:t.square.x-1.5,z:t.square.y,r:1.5};case`library`:return r(n(`library`));case`sentral`:return r(n(`sentral`));case`hospital`:return r(n(`hospital`));case`kltower`:return{...r(n(`kltower`)),r:1.2};case`cityhall`:return r(t.blds.filter(e=>e.civic)[0]);case`hq`:return{x:t.hq.x+1.6,z:t.hq.y+1.6,r:.8};case`klcc`:return{x:t.klcc.x,z:t.klcc.y-3,r:2};case`petaling`:{let e=t.props.filter(e=>e.kind===`pasar`)[0];return e?{x:e.x+2,z:e.y+1,r:1.5}:{x:60,z:52,r:1}}case`chinatown`:return{x:52,z:60.5,r:1};case`bb`:return{x:t.bb.x-.3,z:t.bb.y,r:.6};case`stadium`:return{x:t.stadium.x+5.2,z:t.stadium.y+5.2,r:1};case`cmarket`:return r(t.blds.filter(e=>e.pick&&e.pick.name===`Central Market`)[0]);case`scrap`:return r(n(`scrap`));case`m118`:return r(n(`m118`));case`rack`:return{x:92,z:99.6,r:1.2};case`pudu`:return{x:85.6,z:72.5,r:1};case`alor`:{let e=t.props.filter(e=>e.kind===`alor`)[0];return e?{x:e.x+1,z:e.y+2,r:1}:{x:70,z:55,r:1}}case`lake`:{let e=i(`park`);return e?{x:e.x+e.w/2,z:e.y+e.h/2,zone:e,r:2}:{x:25,z:60,r:2}}case`kampung`:{let e=i(`kampung`);return e?{x:e.x+e.w/2,z:e.y+e.h/2,zone:e,r:1.5}:{x:70,z:10,r:1}}}return{x:64,z:64,r:1}}spawnNamed(){bp.forEach((e,t)=>{let n=this.spot(e.at),r={n:e.n,role:e.role,named:!0,keep:!0,mode:`wander`,home:{x:n.x,z:n.z,r:n.r},zone:n.zone},i=e.sp?this.PP.makePet(e.sp,n.x,n.z,r):this.PP.make(n.x,n.z,r);i.q=e.q||``,i.at=e.at,i.id=`named`+t,e.n===`Tok Tan`&&(i.shirt=J(`7c5cbf`),i.hat=2,i.hc=J(`1f1f1f`)),e.n===`Dr Dewi`&&(i.shirt=J(`f4f6f8`),i.hat=1,i.hc=J(`14b8a6`)),e.n===`Ah Seng`&&(i.shirt=J(`22d3ee`),i.hat=3),e.n===`Raju`&&(i.hat=3),this.named.push(i)});let e=this.M.square;for(let t=0;t<10;t++)this.PP.makePet(`bird`,e.x+(Math.random()-.5)*4,e.y+2+Math.random()*2,{n:`Merpati`,role:`pigeon`,keep:!0,mode:`wander`,home:{x:e.x,z:e.y+3,r:2}})}saveMem(){o(vp,this.mem)}applyMemory(){Object.keys(this.mem.moved).forEach(e=>{let t=this.B.byId[e];t&&(t.moved=this.mem.moved[e],this.B.shape(t,1,t.moved[0],t.moved[1]))}),Object.keys(this.mem.ruins).forEach(e=>{let t=this.B.byId[e];t&&this.applyRuin(t)})}applyRuin(e){let t=Date.now()-(this.mem.ruins[e.id]||0),n=t>=yp?1:Y((t-6e5)/102e5,0,1);n>=1?(delete this.mem.ruins[e.id],this.saveMem(),e.ruined=!1,this.B.shape(e,1,(e.moved||[0,0])[0],(e.moved||[0,0])[1])):(e.ruined=!0,this.B.shape(e,Math.max(.004,n*.999),(e.moved||[0,0])[0],(e.moved||[0,0])[1]))}smash(e){if(e.ruined||e.b.st===`flagpole`)return!1;this.mem.ruins[e.id]=Date.now(),this.saveMem();let t=e.box.getCenter(new V),n=this.t,r=()=>{let t=Y((this.t-n)/.6,0,1);this.B.shape(e,Math.max(.004,1-t),(e.moved||[0,0])[0],(e.moved||[0,0])[1]),t<1?requestAnimationFrame(r):e.ruined=!0};return r(),this.FX.dust(t.x,t.z,90,Math.max(e.b.w,e.b.d),.3),this.shake=.6,this.PP.scare(t.x,t.z,6,this.t,[`Our building!`,`Why, mighty one?!`,`We will rebuild…`,`Spare us!`,`Alamak!`]),!0}bless(e,t){this.FX.sparkle(e,.4,t,80);let n=0;Object.keys(this.mem.ruins).forEach(r=>{let i=this.B.byId[r];if(!i)return;let a=i.box.getCenter(new V);Math.hypot(a.x-e,a.z-t)<5&&(delete this.mem.ruins[r],i.ruined=!1,this.B.shape(i,1,(i.moved||[0,0])[0],(i.moved||[0,0])[1]),this.FX.sparkle(a.x,1,a.z,60),n++)});let r=this.mem.rocks.length;return this.mem.rocks=this.mem.rocks.filter(n=>Math.hypot(n.x-e,n.z-t)>3),n+=r-this.mem.rocks.length,this.saveMem(),this.PP.list.concat(this.PP.pets).forEach(r=>{Math.hypot(r.x-e,r.z-t)<4&&(r.cheer=this.t+2.5,Math.random()<.3&&(r.say=n?`It's whole again! Praise!`:`Praise be!`,r.sayUntil=this.t+2.5))}),n}dropRock(e,t){let n=Math.floor(e),r=Math.floor(t),i=e=>e===G.ART||e===G.LOC||e===G.BRIDGE||e===G.BRIDGEL||e===G.WATER;for(let e=0;e<6&&i(this.M.g[r*128+n]);e++)n+=1,r+=1;let a=`rock`+Date.now();this.rocks.push({x:n+.5,z:r+.5,y:18,vy:0,id:a}),this.PP.scare(e,t,6,this.t,[`What's that?!`,`Look up!`,`Alamak, batu!`])}fireworks(e,t,n=6){for(let r=0;r<n;r++)setTimeout(()=>this.FX.firework(e+(Math.random()-.5)*4,t+(Math.random()-.5)*4),r*280)}command(e){let t=this.M.square;if(e===`stop`)return this.cmd=``,this.PP.endCrowd(`cmd`),this.PP.list.forEach(e=>e.dance=0),`They go back to their work.`;if(e===`rebuild`){let e=Object.keys(this.mem.ruins).length;return Object.keys(this.mem.ruins).forEach(e=>{let t=this.B.byId[e];t&&(t.ruined=!1,this.B.shape(t,1,(t.moved||[0,0])[0],(t.moved||[0,0])[1]))}),this.mem.ruins={},this.saveMem(),e?`By your word, `+e+(e===1?` ruin stands`:` ruins stand`)+` again.`:`Nothing is broken, mighty one.`}if(e===`rain`)return this.WX.god(lp.light.w,30,this.t),`Rain for 30 seconds. Umbrellas out.`;if(e===`sun`)return this.WX.god(lp.clear.w,60,this.t),`The clouds part for a minute (your weather setting decides after that).`;if(e===`fireworks`)return this.fireworks(this.M.klcc.x,this.M.klcc.y-3,10),this.fireworks(t.x,t.y,6),this.cam.flyTo(this.M.klcc.x,this.M.klcc.y,.6),`Fireworks over KLCC and Merdeka Square!`;if(e===`concert`)return this.cmd=`concert`,this.cmdUntil=this.t+120,this.cam.flyTo(this.M.stadium.x,this.M.stadium.y,.9),`A concert at Bukit Jalil, now. Listen to them roar.`;if(e===`gather`)return this.PP.crowd(`cmd`,t.x,t.y,40,3),this.cam.flyTo(t.x,t.y,1.1),this.cmd=`gather`,this.cmdUntil=this.t+40,`Everyone gathers at Merdeka Square.`;if(e===`dance`)return this.PP.list.forEach(e=>e.dance=this.t+12),`The whole city dances for you.`;if(e===`sleep`)return this.cmd=`sleep`,this.cmdUntil=this.t+30,`Everyone goes home to sleep for a while.`;if(e===`come`){let e=this.cam.look;return this.PP.list.forEach(t=>{Math.hypot(t.x-e.x,t.z-e.z)<8&&t.mode!==`crowd`&&(t.to=[e.x+(Math.random()-.5),e.z+(Math.random()-.5)],t.mode=`goto`)}),`They come and stand in front of you.`}return``}schedule(){let e=new Date,t=e.getHours()+e.getMinutes()/60,n=e.getDay(),r=this.M,i=this.PP,a={pasar:t>=17&&t<23.5,alor:t>=18||t<2,busker:t>=19&&t<23,fountain:[20,21,22].some(e=>t>=e&&t<e+1/6),concert:(n===5||n===6)&&t>=20&&t<23,match:(n===3||n===0)&&t>=20&&t<22,kenduri:(n===6||n===0)&&t>=11&&t<16,taichi:t>=6.5&&t<8.5,xmas:e.getMonth()===11,ritual:this.ritualOn,fireworksNY:e.getMonth()===11&&e.getDate()===31&&t>=23.9||e.getMonth()===0&&e.getDate()===1&&t<.4};this.cmd===`concert`&&this.t<this.cmdUntil&&(a.concert=!0);let o=r.props.filter(e=>e.kind===`pasar`)[0],s=r.props.filter(e=>e.kind===`alor`)[0],c=r.props.filter(e=>e.kind===`kenduri`)[0],l=(e,t,n)=>{a[e]&&!this.events[e]?(this.events[e]=!0,t()):!a[e]&&this.events[e]&&(this.events[e]=!1,n())};l(`pasar`,()=>o&&i.crowd(`pasar`,o.x+2,o.y+1,26,1.8,`stand`,!1),()=>i.endCrowd(`pasar`)),l(`alor`,()=>s&&i.crowd(`alor`,s.x+1,s.y+2,22,1.6,`stand`,!1),()=>i.endCrowd(`alor`)),l(`busker`,()=>i.crowd(`busker`,r.bb.x-.3,r.bb.y+.2,12,.7,`cheer`),()=>i.endCrowd(`busker`)),l(`fountain`,()=>i.crowd(`fountain`,r.klcc.x,r.klcc.y+2.8,24,1.8,`stand`,!1),()=>i.endCrowd(`fountain`)),l(`concert`,()=>{i.crowd(`concert`,r.stadium.x,r.stadium.y,60,2.2,`dance`,!1),this.TR.heliAt(r.stadium.x,r.stadium.y)},()=>{i.endCrowd(`concert`),this.TR.heliOff()}),l(`match`,()=>i.crowd(`match`,r.stadium.x,r.stadium.y,40,3.6,`cheer`),()=>i.endCrowd(`match`)),l(`kenduri`,()=>c&&i.crowd(`kenduri`,c.x+1,c.y+.7,18,1.2,`stand`,!1),()=>i.endCrowd(`kenduri`)),l(`taichi`,()=>{let e=r.zones.filter(e=>e.kind===`park`)[1];e&&i.crowd(`taichi`,e.x+e.w/2,e.y+e.h/2,12,1.2,`taichi`,!1)},()=>i.endCrowd(`taichi`)),l(`ritual`,()=>{i.crowd(`ritual`,r.square.x,r.square.y,44,2.6,`cheer`),this.TR.heliAt(r.square.x,r.square.y)},()=>{setTimeout(()=>i.endCrowd(`ritual`),12e3),this.TR.heliOff()}),l(`fireworksNY`,()=>{this.cmd=`ny`},()=>{this.cmd=``}),l(`xmas`,()=>{},()=>{})}bindInput(){let e=this.canvas,t=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,n=>{e.setPointerCapture(n.pointerId);let i=t(n);if(this.pointers[n.pointerId]=i,Object.keys(this.pointers).length===2){let e=Object.values(this.pointers),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);this.pinch={d:t,last:t,z:this.cam.wantZoom},this.drag=null;return}let a=this.pickAt(i.x,i.y);this.drag={x:i.x,y:i.y,lx:i.x,ly:i.y,g0:this.cam.ground(i.x,i.y),hit:a,moved:!1,mode:``,touch:n.pointerType===`touch`,t0:performance.now(),right:n.button===2},a&&r.tool===`hand`&&!this.drag.right&&!this.eyesOn&&!(this.cam.isPersp&&a.kind===`bld`)&&(this.drag.timer=setTimeout(()=>this.startCarry(),n.pointerType===`touch`?420:a.kind===`bld`?380:99999))}),e.addEventListener(`pointermove`,e=>{let n=t(e);if(this.pointers[e.pointerId]&&(this.pointers[e.pointerId]=n),this.pinch&&Object.keys(this.pointers).length===2){let e=Object.values(this.pointers),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);this.cam.isPersp?(this.cam.zoomAt(t/Math.max(10,this.pinch.last)),this.pinch.last=t):this.cam.wantZoom=Y(this.pinch.z*t/Math.max(10,this.pinch.d),this.cam.minZoom,this.cam.maxZoom);return}let i=this.drag;if(!i)this.hoverAt(n.x,n.y);else{if(!i.moved&&Math.hypot(n.x-i.x,n.y-i.y)>6&&(i.moved=!0,i.mode||(i.hit&&r.tool===`hand`&&!i.right&&!i.touch&&i.hit.kind!==`bld`&&!this.eyesOn?(clearTimeout(i.timer),this.startCarry()):(clearTimeout(i.timer),i.mode=this.cam.isPersp?`look`:`pan`))),i.mode===`look`)this.cam.lookBy(n.x-i.lx,n.y-i.ly);else if(i.mode===`pan`){let e=this.cam.ground(n.x,n.y);i.g0&&e&&(this.cam.panBy(i.g0.x-e.x,i.g0.z-e.z),this.cam.target.copy(this.cam.want),this.cam.apply())}else if(i.mode===`carry`){let e=this.cam.ground(n.x,n.y);e&&this.carryTo(e.x,e.z)}else if(i.mode===`move`){let e=this.cam.ground(n.x,n.y);e&&this.moveGhost(e.x,e.z)}i.lx=n.x,i.ly=n.y}});let i=e=>{if(delete this.pointers[e.pointerId],this.pinch){Object.keys(this.pointers).length<2&&(this.pinch=null);return}let t=this.drag;this.drag=null,t&&(clearTimeout(t.timer),t.mode===`carry`?this.dropCarry(t):t.mode===`move`?this.dropMove(t):t.mode!==`look`&&(t.moved?this.cam.remember():this.click(t.x,t.y,t.hit)))};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`wheel`,t=>{t.preventDefault();let n=e.getBoundingClientRect();this.cam.zoomAt(Math.exp(-t.deltaY*.0015),t.clientX-n.left,t.clientY-n.top),clearTimeout(this._wz),this._wz=setTimeout(()=>this.cam.remember(),400)},{passive:!1}),window.addEventListener(`keydown`,e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`))return;let i=e.key.toLowerCase(),a=3/this.cam.wantZoom;if(this.cam.isPersp&&!this.cam.leaving){let t=this.cam,r=t.mode===`eyes`,a=i===`arrowleft`||i===`a`?1:i===`arrowright`||i===`d`?-1:0,o=i===`arrowup`||i===`w`?1:i===`arrowdown`||i===`s`?-1:0;if(a||o){r?(t.lookYaw=Y(t.lookYaw+a*.25,-2.8,2.8),t.lookPitch=Y(t.lookPitch+o*.12,-1,1),t.lookIdle=0):(t.orbit+=a*.25,o&&t.zoomAt(o>0?1.15:1/1.15)),e.preventDefault();return}if(i===`escape`){document.querySelector(`.kl-panel.open, #klIss, .pmenu`)?n(`ui:escape`):this.stepBack(),e.preventDefault();return}if(i===`e`&&this.focusA){this.setEyes(!r),e.preventDefault();return}}if(i===`arrowleft`||i===`a`)this.cam.panBy(-a*.7,a*.7);else if(i===`arrowright`||i===`d`)this.cam.panBy(a*.7,-a*.7);else if(i===`arrowup`||i===`w`)this.cam.panBy(-a,-a);else if(i===`arrowdown`||i===`s`)this.cam.panBy(a,a);else if(i===`+`||i===`=`)this.cam.zoomAt(1.2);else if(i===`-`||i===`_`)this.cam.zoomAt(1/1.2);else if(i===`escape`)n(`ui:escape`);else if(i==="`")r.debug=!r.debug,n(`state`,{});else if(i>=`1`&&i<=`5`)n(`ui:tool`,[`hand`,`smash`,`rock`,`bless`,`fireworks`][i-1]);else return;e.preventDefault()})}pickAt(e,t){if(this.cam.isPersp){let n=this.cam.rayAt(e,t),r=this.cam.h/2/Math.tan(this.cam.fov*Math.PI/360),i=this.PP.pickRay(n,r,this.cam.viewFar,e=>this.B.rayDist(n.origin,n.direction,e,!0)<e-.05);if(i)return{kind:`agent`,a:i}}else{let n=this.PP.nearest(this.proj,e,t,16);if(n)return{kind:`agent`,a:n}}let n=this.TR.nearest(this.proj,e,t,14);if(n)return{kind:`veh`,v:n};let r=this.B.pick(this.cam.rayAt(e,t));return r?{kind:`bld`,r}:null}hoverAt(e,t){if(this._hT&&performance.now()-this._hT<60)return;this._hT=performance.now();let i=this.pickAt(e,t);this.hover=i;let a=this.cam.ground(e,t);if(a&&r.debug){let e=Math.floor(a.x),t=Math.floor(a.z);this.hoverTile=e+`,`+t+` `+(e>=0&&t>=0&&e<128&&t<128?[`grass`,`arterial`,`local road`,`water`,`sidewalk`,`park`,`forest`,`lot`,`bridge`,`local bridge`,`yard`,`pitch`,`rail ground`,`parking`,`kampung`,`plaza`,`riverside walk`,`edge`,`hill`][this.M.g[t*128+e]]:``)}n(`hover`,i?{x:e,y:t,text:i.kind===`agent`?i.a.n+` · `+i.a.role:i.kind===`veh`?Cp(i.v):Sp(i.r)}:null),this.canvas.style.cursor=i?r.tool===`hand`?`pointer`:`crosshair`:r.tool===`hand`?`grab`:`crosshair`}click(e,t,n){let i=this.cam.ground(e,t),a=r.tool;if(a===`hand`){if(n&&n.kind===`agent`){let e=n.a;e!==this.focusA&&(this.eyesOn||(e.say=[`Yes, mighty one?`,`Ask me anything.`,`Hello boss!`,`Saya di sini.`][Math.floor(Math.random()*4)],e.sayUntil=this.t+2.5),this.focus(e));return}if(n&&n.kind===`veh`){let e=n.v;e.wait=3,this.select({kind:`veh`,v:e});return}if(n&&n.kind===`bld`){this.select({kind:`bld`,r:n.r});return}if(this.focusA){this.eyesOn||this.unfocus();return}this.select(null),i&&(this.PP.list.forEach(e=>{Math.hypot(e.x-i.x,e.z-i.z)<1.5&&Math.random()<.6&&(e.say=`🙏`,e.sayUntil=this.t+1.8)}),this.PP.pets.forEach(e=>{e.sp===`bird`&&Math.hypot(e.x-i.x,e.z-i.z)<2.5&&(e.fly=2.5,e.dir=Math.random()*6.28)}))}else if(a===`smash`)n&&n.kind===`bld`?this.smash(n.r):n&&n.kind===`agent`?(n.a.dizzy=this.t+1.8,n.a.say=`@#!`,n.a.sayUntil=this.t+1.8):n&&n.kind===`veh`&&(n.v.spin=1.2,n.v.label=`HONK!`,n.v.labelUntil=this.t+1.5);else if(a===`rock`)i&&this.dropRock(i.x,i.z);else if(a===`bless`){let e=n&&n.kind===`bld`?n.r.box.getCenter(new V):i;e&&this.bless(e.x,e.z)}else a===`fireworks`&&i&&this.fireworks(i.x,i.z,4)}select(e){this.selected=e,r.selected=e,n(`select`,e)}alive(e){return this.PP.list.indexOf(e)!==-1||this.PP.pets.indexOf(e)!==-1}subjOf(e){if(!this.alive(e))return null;let t=e.sp===`human`,n=t?this.PP.vs:this.PP.petVs,r=e.sz||1,i=e.mv&&!this.reduced?Math.abs(Math.sin(e.ph))*(t?.006:.004)*n:0,a={cat:[.05,.04],dog:[.07,.06],monkey:[.08,.05],chicken:[.06,.03],goat:[.09,.08],cow:[.12,.1]},o=a[e.sp]||a.cat,s=t?.229*r:e.sp===`bird`||e.sp===`hornbill`?.068:(o[1]+o[0]*1.15)*r;return{x:e.x,y:e.y,z:e.z,dir:e.dir,mid:e.y+(t?.15*r:.06)*n,eye:e.y+s*n+i}}focus(e,t){if(!e)return;let i=!!this.focusA&&this.focusA!==e,a=this.cam.isPersp&&!this.cam.leaving;this.focusA&&this.focusA!==e&&this.release(this.focusA),this.focusA!==e&&(this.keep0=e.keep,e.keep=!0,e.owner&&(this.ownerKeep0=e.owner.keep,e.owner.keep=!0)),this.focusA=e,r.following=null,this.cam.follow=null,this.cam.subject=()=>this.subjOf(e);let o=t===void 0?a?this.cam.mode:`focus`:t?`eyes`:`focus`;a||(this.cam.dist=e.sp===`human`?3.4:2.3),this.cam.enter(o,this.reduced,i),this.select({kind:`agent`,a:e}),n(`focus`,{a:e,eyes:o===`eyes`})}setEyes(e){let t=this.focusA;t&&this.cam.isPersp&&!this.cam.leaving&&(this.cam.enter(e?`eyes`:`focus`,this.reduced),n(`focus`,{a:t,eyes:e}))}get eyesOn(){return!!this.focusA&&this.cam.mode===`eyes`&&!this.cam.leaving}stepBack(){this.focusA&&(this.eyesOn?this.setEyes(!1):this.unfocus())}unfocus(){this.focusA&&(this.cam.isPersp?this.cam.leave(this.reduced):this.clearFocus())}release(e){e.keep=this.keep0||!!e.watch||!!e.named,e.owner&&this.ownerKeep0!==void 0&&(e.owner.keep=this.ownerKeep0),this.keep0=void 0,this.ownerKeep0=void 0}clearFocus(){let e=this.focusA;e&&(this.release(e),this.focusA=null,this.selected&&this.selected.kind===`agent`&&this.selected.a===e&&this.select(null),n(`focus`,null))}thoughtOf(e){return _p(this,e)}startCarry(){let e=this.drag;if(e&&e.hit){if(e.hit.kind===`bld`){let t=e.hit.r;if([`deck`,`pillar`,`flagpole`].indexOf(t.b.st)!==-1)return;e.mode=`move`,this.moveGhost(t.box.getCenter(new V).x,t.box.getCenter(new V).z),n(`toast`,`Moving `+Sp(t)+`: drop it on free ground (not a road or the river).`)}else if(e.mode=`carry`,e.hit.kind===`agent`){let t=e.hit.a;t.held=!0,t.say=[`Put me down, O great one!`,`Whee!`,`I'm flying!`,`Not again…`,`Tolong!`][Math.floor(Math.random()*5)],t.sayUntil=this.t+2.5}else{let t=e.hit.v;t.held=!0,t.e&&(t.e.cars=t.e.cars.filter(e=>e!==t)),t.e=null,t.turn=null,t.label=`Hey! My car!`,t.labelUntil=this.t+2}}}carryTo(e,t){let n=this.drag.hit;this.drag.gx=e,this.drag.gz=t;let r=new V(Y(e,0,128),.5,Y(t,0,128)),i=this.cam.cam.position,a=Math.min(5,r.distanceTo(i)*.4),o=r.clone().addScaledVector(i.clone().sub(r).normalize(),a),s=n.kind===`agent`?n.a:n.v;s.x=o.x,s.z=o.z,s.y=o.y}dropCarry(e){let t=e.hit,n=e.gx,r=e.gz;if(n!==void 0){let e=t.kind===`agent`?t.a:t.v;e.x=n,e.z=r,e.y=1.1}if(t.kind===`agent`){let e=t.a;e.held=!1,e.mode=`fall`,e.vy=0,e.home=e.named&&e.home?e.home:{x:e.x,z:e.z,r:1.2},e.lot=void 0,e.named||(e.zone=void 0),e.say=[`Ouch!`,`Thank you… I think?`,`Where am I?`,`Pening kepala…`,`As you wish, mighty one.`][Math.floor(Math.random()*5)],e.sayUntil=this.t+2.5}else{let e=t.v;e.held=!1,e.vy=0}}moveGhost(e,t){let n=this.drag.hit.r,r=n.b,i=Math.round(e-r.w/2),a=Math.round(t-r.d/2);this.drag.dest=[i-r.x,a-r.y];let o=this.canPlace(n,i,a);this.drag.ok=o,this.ghost.visible=!0,this.ghost.position.set(i+r.w/2,0,a+r.d/2),this.ghost.scale.set(r.w,Math.max(.5,n.top),r.d),this.ghost.material.color.set(o?3462041:0xff4d4d)}canPlace(e,t,n){let r=e.b;for(let e=Math.floor(n);e<Math.ceil(n+r.d);e++)for(let n=Math.floor(t);n<Math.ceil(t+r.w);n++){if(n<2||e<2||n>125||e>125)return!1;let t=this.M.g[e*128+n];if(t===G.ART||t===G.LOC||t===G.WATER||t===G.BRIDGE||t===G.BRIDGEL||t===G.RAILG)return!1}let i=new ha(new V(t+.02,0,n+.02),new V(t+r.w-.02,5,n+r.d-.02));return!this.B.recs.some(t=>t!==e&&!t.ruined&&t.box.intersectsBox(i)&&t.b.st!==`podium`)}dropMove(e){this.ghost.visible=!1;let t=e.hit.r;if(!e.ok||!e.dest){n(`toast`,`No room there: buildings can't stand on roads, rails, the river or another building.`);return}t.moved=[e.dest[0],e.dest[1]],this.mem.moved[t.id]=t.moved,this.saveMem(),t.ruined?this.applyRuin(t):this.B.shape(t,1,t.moved[0],t.moved[1]);let r=t.box.getCenter(new V);this.FX.dust(r.x,r.z,30,Math.max(t.b.w,t.b.d)),this.shake=.3,this.PP.list.forEach(e=>{Math.hypot(e.x-r.x,e.z-r.z)<5&&Math.random()<.5&&(e.say=[`It moved!`,`The god rearranges us…`,`Wah!`][Math.floor(Math.random()*3)],e.sayUntil=this.t+2)}),t.b.bin&&n(`toast`,`Moved in the city only. Your bin `+t.b.bin+` is unchanged in the ISSUE SHEET.`)}loop(e){if(requestAnimationFrame(this.loop),document.hidden){this.last=0;return}let t=this.last?(e-this.last)/1e3:.016;this.last=e;let i=r.idle?1/15:0;if(i&&t<i&&this.frameN>10){this.last=e-t*1e3;return}let a=Math.min(.1,t);this.t+=a,this.frameN++,this.ft=this.ft*.95+t*1e3*.05,this.fps=1e3/Math.max(1,this.ft);let o=performance.now();if(this.cam.update(a,this.reduced),this.shake>.01){this.shake*=Math.exp(-a/.25);let e=this.cam.isPersp?Math.min(1,this.cam.dist3*.05):1;this.cam.cam.position.x+=(Math.random()-.5)*this.shake*.4*e,this.cam.cam.position.y+=(Math.random()-.5)*this.shake*.4*e,this.cam.cam.updateMatrixWorld()}let s=this.cam.isPersp,c=this.cam.zoomEq,l=this.cam.eyesK,u=this.cam.closeK,d=this.cam.look;this.WX.update(a,this.t,r.weatherMode,r.heart,d,c,this.quality===`high`,u).flash&&this.PP.scare(d.x,d.z,0,this.t,[]);let f=this.WX.out,p=f.night,m=this.WX.cur;this.host.style.background=`linear-gradient(180deg,`+f.sky[0]+` 0%,`+f.sky[1]+` 100%)`;let h=this.scene.fog;if(h.color.set(f.sky[1]),s){let e=this.cam.dist3,t=70/c,n=e-t*(1-m.haze*.9),r=e+t*(2.2-m.haze*1.9),i=_f(4,4.5,l)*(1-m.haze*.85),a=_f(58,44,l),o=e+i,s=o+(e+a-o)*(1-m.haze*.72);h.near=_f(n,o,u),h.far=_f(r,s,u),this.cam.viewFar=u>.5?h.far+2:1e4}else{let e=70/c;h.near=600-e*(1-m.haze*.9),h.far=600+e*(2.2-m.haze*1.9),this.cam.viewFar=1e4}let g=this.cam.viewRect(3),_=this.cam.viewRect(s?10:12/Math.max(.35,c));if(this.PP.vs=_f(1,.42,l),this.PP.petVs=_f(1,.35,l),this.TR.vs=_f(1,.68,l),this.PP.phK=_f(1,2.8,l),this.PP.hide=l>.55?this.focusA:null,s!==this.ptsPersp&&(this.ptsPersp=s,this.I.setPersp(s)),s){let e=this.cam.h/2,t=this.cam.dist3,n=Math.tan(this.cam.fov*Math.PI/360);this.I.pointSizes(_f(4,Math.min(40,.03*e/(t*n)),u)*t/e,_f(26,Math.min(160,.28*e/(t*n)),u)*t/e)}let v=f.dusk*(1-m.clouds*.6);this.canvas.style.filter=m.haze>.05||v>.05?`saturate(`+(1-m.haze*.35+v*.25).toFixed(2)+`) sepia(`+(m.haze*.25+v*.22).toFixed(2)+`)`:``,this.B.setNight(Y((p-.25)/.6,0,1)),this.G.update(this.t,p,this.murk,m.rain),this.NAT.update(this.t,f.wind*.4,Y((p-.3)/.5,0,1)),this.B.flags.forEach(e=>{let t=e.geometry.attributes.position,n=e.userData.base;for(let e=0;e<t.count;e++){let r=n[e*3];t.setZ(e,Math.sin(this.t*(4+f.wind*2)+r*4)*.08*r)}t.needsUpdate=!0});let y=this.cmd===`sleep`&&this.t<this.cmdUntil,b=new Date().getHours(),x=b<6?.35:b<7?.7:b>=7&&b<10||b>=17&&b<20?1.25:b>=23?.55:1;this.TR.rainSlow=1-m.rain*.25,this.PP.rainy=m.rain,this.TR.density=this.TR.density||1;let S=y?.1:x,C=this.quality===`high`?380:this.quality===`medium`?260:130,w=this.quality===`high`?360:this.quality===`medium`?240:120,T=this.fps<24?.6:this.fps<34?.8:1;if(this.TR.target=Math.round(C*S*T),this.PP.target=Math.round(w*(y?.05:b<6?.2:1)*T),this.frameN%20==0&&(this.TR.stream(_,g),this.PP.stream(_,g)),this.frameN%150==1&&this.schedule(),this.frameN%300==2&&this.paintBB(),this.TR.update(a*_f(1,.45,l),this.t),this.PP.update(a*_f(1,.25,l),this.t,m.rain),this.rocks.forEach(e=>{e.y>0&&(e.vy-=30*a,e.y+=e.vy*a,e.y<=0&&(e.y=0,this.FX.dust(e.x,e.z,50),this.shake=.8,this.PP.scare(e.x,e.z,5,this.t,[`AAAH!`,`A rock from the sky!`,`The god is angry!`]),this.mem.rocks.push({id:e.id,x:e.x,z:e.z}),this.saveMem()))}),this.rocks=this.rocks.filter(e=>e.y>0),this.frameN%600==5&&Object.keys(this.mem.ruins).forEach(e=>{let t=this.B.byId[e];t&&this.applyRuin(t)}),this.events.fountain){let e=[[.6,.85,1],[1,.5,.9],[.5,1,.7],[1,.9,.4]][Math.floor(this.t/3)%4];for(let t=0;t<6;t++)this.FX.jet(this.M.klcc.x+(t-3)*.6,this.M.klcc.y,3+Math.sin(this.t*2+t)*1.2,p>.4?e:[.85,.95,1])}let E=this.events.concert;this.beams.forEach((e,t)=>{e.visible=E,E&&(e.position.set(this.M.stadium.x+Math.cos(t*1.6)*2.5,.5,this.M.stadium.y+Math.sin(t*1.6)*2.5),e.rotation.set(Math.sin(this.t*.7+t)*.5,0,Math.cos(this.t*.6+t*2)*.5))}),(this.cmd===`ny`||this.events.fireworksNY)&&Math.random()<a*2&&this.FX.firework(this.M.klcc.x+(Math.random()-.5)*8,this.M.klcc.y-4+(Math.random()-.5)*6),this.frameN%8==0&&Object.keys(this.wh).forEach(e=>{let t=this.states[e],n=this.wh[e];t&&t.dead>0&&!n.ruined&&Math.random()<.3&&this.FX.dust(n.box.min.x+Math.random()*n.b.w,n.box.max.z+.1,3,.3,.1)}),this.FX.update(a,c*this.pixelRatio,s?this.cam.dist3:0);let D=p>.35||m.rain>.3;this.I.begin(),this.TR.draw(this.I,g,c,this.t,D),this.PP.draw(this.I,g,c,this.t,m.rain),this.drawProps(g,c,p),this.drawWarehouseLife(c),this.I.end();let O=this.selected;if(O&&O.kind===`agent`&&O.a===this.focusA&&l>.3)this.selRing.visible=!1,this.boxSel.visible=!1;else if(O&&O.kind===`agent`)this.selRing.visible=!0,this.selRing.position.set(O.a.x,O.a.y+.02,O.a.z),this.boxSel.visible=!1;else if(O&&O.kind===`veh`)this.selRing.visible=!0,this.selRing.position.set(O.v.x,(O.v.y||0)+.02,O.v.z),this.boxSel.visible=!1;else if(O&&O.kind===`bld`){this.selRing.visible=!1;let e=O.r.box;this.boxSel.visible=!0,this.boxSel.position.set((e.min.x+e.max.x)/2,0,(e.min.z+e.max.z)/2),this.boxSel.scale.set(e.max.x-e.min.x,e.max.y,e.max.z-e.min.z)}else this.selRing.visible=!1,this.boxSel.visible=!1;this.selRing.scale.setScalar(1+Math.sin(this.t*5)*.08),this.labels(c),this.renderer.render(this.scene,this.cam.cam),this.cpu=performance.now()-o,r.debug&&this.frameN%15==0&&n(`debug`,this.stats())}drawProps(e,t,n){let r=this.I,i=this.M,a=(t,n)=>t>e.x0&&t<e.x1&&n>e.z0&&n<e.z1;if(t<.4)return;let o=n>.35;for(let e of i.props)if(a(e.x,e.y)){if(e.kind===`pasar`&&this.events.pasar)for(let t=0;t<6;t++)for(let n of[.15,1.45]){let i=e.x+.2+t*.62,a=e.y+n,s=J([`e74c3c`,`f1c40f`,`3498db`,`2ecc71`,`e67e22`,`9b59b6`][(t+(n>1?3:0))%6]);r.box(i,0,a,.36,.16,.3,0,J(`8a6a4a`)),r.box(i,.28,a,.46,.03,.4,0,s),o&&r.light(i,.24,a,1,.85,.5)}else if(e.kind===`alor`&&this.events.alor){for(let t=0;t<7;t++){let n=e.x+.5+t%2,i=e.y+.3+t*.52;r.box(n,.08,i,.22,.02,.22,0,J(`e9e2d0`)),r.box(n,0,i,.03,.08,.03,0,J(`6a6a6a`))}for(let t=0;t<8;t++)r.ball(e.x+1,.75,e.y+.3+t*.48,.05,J(`e03b2f`)),o&&r.light(e.x+1,.75,e.y+.3+t*.48,1,.3,.2)}else if(e.kind===`kenduri`&&this.events.kenduri)[[0,0],[e.w,0],[0,e.h],[e.w,e.h]].forEach(t=>r.box(e.x+t[0],0,e.y+t[1],.03,.55,.03,0,J(`dddddd`))),r.box(e.x+e.w/2,.55,e.y+e.h/2,e.w+.1,.06,e.h+.1,0,J(`f1c40f`)),r.box(e.x+e.w/2,.61,e.y+e.h/2,e.w*.7,.12,e.h*.5,0,J(`f7dc6f`));else if(e.kind===`xmas`&&this.events.xmas){for(let t=0;t<4;t++)r.cone(e.x,1.25-t*.28,e.y,.45-t*.08,J(`1f7a3a`));r.ball(e.x,1.3,e.y,.06,J(`ffd24f`));for(let t=0;t<14;t++){let n=t*2.4+this.t*.5,i=.36-t%4*.07;Math.sin(this.t*3+t)>-.2&&r.light(e.x+Math.cos(n)*i,.35+t%4*.25,e.y+Math.sin(n)*i,[1,1,.3,1][t%4],[.3,.85,.8,1][t%4],[.3,.3,1,1][t%4])}}else if(e.kind===`lanterns`)for(let t=0;t<e.len;t+=.5)r.ball(e.x+t,.78+Math.sin(t*2)*.03,e.y,.045,J(`d0281e`),1.25),o&&r.light(e.x+t,.78,e.y,1,.25,.15);else if(e.kind===`garland`){if(o)for(let t=0;t<e.len;t+=.35){let n=Math.floor(t*3)%3;r.light(e.x+t,.72+Math.sin(t*3)*.06,e.y,[1,1,.3][n],[.8,.3,.85][n],[.3,.85,1][n])}}else if(e.kind===`buses`)for(let t=0;t<3;t++)r.box(e.x+.5,0,e.y+t*.45,1.1,.14,.3,0,J(t%2?`1f6fd6`:`d63031`)),r.box(e.x+.5,.14,e.y+t*.45,1.11,.1,.31,0,J(`2a3742`)),r.box(e.x+.5,.24,e.y+t*.45,1.1,.06,.3,0,J(`f4f4f4`));else if(e.kind===`parked`){let t=yf(Math.floor(e.x*31+e.y));for(let n=0;n<e.w;n+=.5)for(let i=0;i<e.h;i+=.9)t()<.6&&(r.box(e.x+n+.2,0,e.y+i+.3,.22,.07,.4,0,J([`e8e8e8`,`1f1f1f`,`c0c4c8`,`b3261e`,`1f4e8c`][Math.floor(t()*5)])),r.box(e.x+n+.2,.07,e.y+i+.3,.2,.05,.22,0,J(`2a3742`)))}else if(e.kind===`ktm`)for(let t=0;t<4;t++)r.box(e.x+t*1.2+.6,0,e.y,1.12,.26,.36,0,J(`eef1f4`)),r.box(e.x+t*1.2+.6,.1,e.y,1.13,.07,.37,0,J(`2a3742`)),r.box(e.x+t*1.2+.6,.02,e.y,1.13,.05,.37,0,J(`2f6fd6`));else if(e.kind===`lorrypark`)for(let t=0;t<2;t++)r.box(e.x+.45,0,e.y+.3+t*.5,.6,.26,.3,0,J(`eef1f4`)),r.box(e.x+.95,0,e.y+.3+t*.5,.28,.2,.28,0,J(t?`c0392b`:`1f6f8b`))}let s=Object.keys(this.wh).length,c=s>i.whSlots.length?2:1;i.whSlots.forEach((e,t)=>{if(t<Math.ceil(s/c)||!a(e.x+2,e.y+2))return;let n=yf(t*97+5);for(let t=0;t<4;t++)for(let i=0;i<2;i++){let a=1+Math.floor(n()*3);for(let o=0;o<a;o++)r.box(e.x+.7+t*.85,o*.17,e.y+.8+i*1.5,.78,.16,.32,0,J([`c0392b`,`1f6f8b`,`2e7d32`,`e67e22`,`8e44ad`,`f1c40f`][Math.floor(n()*6)]))}r.box(e.x+2,0,e.y+3.4,.08,1.4,.08,0,J(`e0a020`)),r.box(e.x+1.4,1.35,e.y+3.4,1.4,.06,.08,0,J(`e0a020`))});for(let e of this.mem.rocks)a(e.x,e.z)&&(r.ball(e.x,.25,e.z,.32,J(`6b6b6b`),.8),r.ball(e.x+.15,.35,e.z-.1,.18,J(`7a7a7a`)));for(let e of this.rocks)r.ball(e.x,e.y+.3,e.z,.32,J(`5a5a5a`),.9);Object.keys(this.mem.ruins).forEach(e=>{let t=this.B.byId[e];if(!t)return;let n=t.box.getCenter(new V);if(!a(n.x,n.z))return;let i=yf(e.length*31+Math.floor(n.x));for(let e=0;e<6;e++)r.ball(t.box.min.x+.2+i()*(t.b.w-.4),.06,t.box.min.z+.2+i()*(t.b.d-.4),.12+i()*.12,J([`8a8a84`,`a0a098`,`6b6b6b`][e%3]),.6);let o=(Date.now()-this.mem.ruins[e])/yp;if(o>.06){let e=Math.max(.3,t.top*o);r.box(t.box.max.x-.1,0,t.box.max.z-.1,.05,e+.8,.05,0,J(`f1c40f`)),r.box(t.box.max.x-.1-.6,e+.8,t.box.max.z-.1,1.3,.05,.05,0,J(`f1c40f`))}}),Object.keys(this.wh).forEach(e=>{let t=this.states[e],n=this.wh[e];if(!t||n.ruined)return;let i=n.top;t.notIn&&(r.box(n.box.min.x+.25,i,n.box.min.z+.25,.02,.7,.02,0,J(`e6edf6`)),r.box(n.box.min.x+.4,i+.55,n.box.min.z+.25,.3,.16,.01,0,J(`a78bfa`)))})}drawWarehouseLife(e){let t=this.I;this.WX.out.night>.3&&Math.sin(this.t*2.2)>.2&&this.B.tops.forEach(e=>t.glow(e.x,e.y,e.z,.8,.08,.06)),Object.keys(this.wh).forEach(e=>{let n=this.states[e],r=this.wh[e];if(!n||r.ruined)return;let i=r.top,a=(r.box.min.x+r.box.max.x)/2,o=(r.box.min.z+r.box.max.z)/2;Math.sin(this.t*6);let s=.55+.45*Math.sin(this.t*6);if(n.late){t.box(a-.6,i,o,.16,.08,.16,0,J(`3a3a3a`)),t.ball(a-.6,i+.16,o,.1,J(`ff3030`)),t.glow(a-.6,i+.18,o,s,.08*s,.06*s);let e=this.t*4;for(let n=1;n<=3;n++)t.light(a-.6+Math.cos(e)*.25*n,i+.18,o+Math.sin(e)*.25*n,1-n*.25,.1,.1)}n.soon&&(t.box(a+.6,i,o,.16,.08,.16,0,J(`3a3a3a`)),t.ball(a+.6,i+.16,o,.1,J(`ffb020`)),t.glow(a+.6,i+.18,o,1-s*.5,.65*(1-s*.5),.05))})}labels(e){let t=this.LB;t.begin();let r=this.cam.isPersp,i=this.cam.cam.position,o=r?_f(1e9,30,this.cam.closeK):1e9,s=new V,c=new V,l=_f(o,9,this.cam.eyesK),u=(e,n,a,u,d,f,p,m)=>{s.set(n,a,u);let h=0;if(r&&(h=s.distanceTo(i),h>(/^(n|say|w|wa):/.test(e)?l:o)))return;let g=this.cam.toScreen(s);g.on&&(r&&this.cam.closeK>.5&&h>.3&&(c.copy(s).sub(i).normalize(),this.B.rayDist(i,c,h-.15,!0)<h-.15)||t.put({key:e,x:n,y:a,z:u,text:d,cls:f,onClick:p,html:m},g.x,g.y))};if(e<.45){let e=0,t=0,n=0;Object.keys(this.states).forEach(r=>{let i=this.states[r];e+=i.pcs,t+=i.late,n+=i.soon}),u(`rackall`,92,3,104,`🏭 Your rack · `+e+` pcs`+(t?` · `+t+` late`:``)+(n?` · `+n+` soon`:``),`wh`+(t?` late`:n?` soon`:``),()=>this.cam.flyTo(92,104,.95))}else Object.keys(this.wh).forEach(e=>{let t=this.wh[e],r=this.states[e]||{};u(`wh:`+e,(t.box.min.x+t.box.max.x)/2,t.top+.5,(t.box.min.z+t.box.max.z)/2,(e===`UNASSIGNED`?`Unassigned`:e)+` · `+(r.pcs||0)+` pcs`+(r.late?` · `+r.late+` late`:r.soon?` · `+r.soon+` soon`:``),`wh`+(r.late?` late`:r.soon?` soon`:``)+(t.ruined?` ruin`:``),()=>n(`ui:warehouse`,e))});e<.42?this.M.districts.forEach((e,t)=>{e.name!==`Your rack`&&u(`d`+t,e.x,1,e.y,e.name,`dist`)}):e<1.6&&this.B.recs.forEach(t=>{!t.b.pick||t.group!==`city`||e<.7&&t.top<6||t.b.st===`twin`&&t.b.x>85||u(`pk:`+t.id,(t.box.min.x+t.box.max.x)/2,t.top+.3,(t.box.min.z+t.box.max.z)/2,t.b.pick.name,`place`)});let d=this.M.blds.filter(e=>e.st===`hq`)[0],f=a(`opsCityHQ`,{});d&&u(`hq`,d.x+1,hf(18)+2.2,d.y+1,`🏠 `+(f.name||`Your HQ`),`hq`),this.ritualOn&&u(`ritual`,this.M.square.x,2.2,this.M.square.y,`🔥 The city summons you · tap to hear them`,`ritual`,()=>n(`ui:ritual`));let p=this.PP.hide;for(let t of this.PP.list.concat(this.PP.pets)){if(t===p)continue;let n=t.sp===`human`?this.PP.vs:this.PP.petVs;t.say&&(t.sayUntil||0)>this.t?u(`say:`+t.id,t.x,t.y+.42*n,t.z,t.say,`say`):t.watch?u(`w:`+t.id,t.x,t.y+.4*n,t.z,`👁 `+t.watch,`watch`):t.named&&e>1.1&&u(`n:`+t.id,t.x,t.y+.36*n,t.z,t.n,`name`)}for(let e of this.TR.vehs)e.label&&(e.labelUntil||0)>this.t&&u(`v:`+e.id,e.x,(e.y||0)+.5,e.z,e.label,e.kind===`lorry`&&e.keep?`deliv`:`say`);for(let e of this.watchAlerts)e.until>this.t&&u(`wa:`+e.a.id,e.a.x,e.a.y+.55*this.PP.vs,e.a.z,`❗ `+e.text,`alert`,()=>n(`ui:talk`,e.a));this.watchAlerts=this.watchAlerts.filter(e=>e.until>this.t),t.end()}stats(){let e=this.renderer.info;return{fps:Math.round(this.fps),ms:(this.cpu||0).toFixed(1),calls:e.render.calls,tris:e.render.triangles,cars:this.TR.vehs.length,people:this.PP.list.length,pets:this.PP.pets.length,particles:this.FX.list.length,zoom:this.cam.zoomEq.toFixed(2),x:this.cam.look.x.toFixed(1),z:this.cam.look.z.toFixed(1),q:this.quality,cam:this.cam.mode+(this.cam.leaving?` (leaving)`:``)+(this.cam.isPersp?` · lens `+this.cam.fov.toFixed(0)+`° · `+this.cam.dist3.toFixed(1)+` away`:``)+(this.focusA?` · with `+this.focusA.n:``)}}flyToBin(e){let t=this.whPos[e];t&&this.cam.flyTo(t.x,t.z,1.2)}whereIs(e){return this.M.places.filter(t=>t.name===e)[0]}deliveryFrom(e,t){let n=this.whPos[e];if(!n)return;let r=this.TR.delivery(n.x,n.z+2,`✓ `+t);r&&(r.labelUntil=this.t+14,this.FX.confetti(n.x,1.5,n.z))}watcherAlert(e,t){let n=this.cam.look;e.mode=`goto`,e.to=[n.x+(Math.random()-.5),n.z+(Math.random()-.5)],e.speed=.8,this.watchAlerts.push({a:e,text:t,until:this.t+30})}setRitual(e){this.ritualOn=e,this.schedule()}rebuildCity(){let e=a(`opsCityHQ`,{});this.M.blds.forEach(t=>{t.st===`hq`&&(t.hqCol=e.col,t.hqFlag=e.flag)}),this.B.flags=this.B.flags.filter(e=>!this.B.recs.some(t=>t.group===`city`&&t.dyn.indexOf(e)!==-1)),this.B.dropGroup(`city`),this.B.tops=[],kf(this.B,this.M),this.applyMemory()}resetMoved(){Object.keys(this.mem.moved).forEach(e=>{let t=this.B.byId[e];t&&(t.moved=void 0,t.ruined?this.applyRuin(t):this.B.shape(t,1,0,0))}),this.mem.moved={},this.saveMem()}};function Sp(e){let t=e.b;return t.pick?t.pick.name:{terrace:`Terrace houses`,bungalow:`Bungalow`,kampung:`Kampung house`,shop:`Shophouses`,flats:`Flats`,podium:`Podium`,condo:`Condominium`,office:`Office tower`,mall:`Mall`,factory:`Factory`,shed:`Market shed`,colonial:`Heritage building`,hq:`Your HQ`}[t.st]||`Building`}function Cp(e){return{car:`Car`,taxi:`Taxi`,bus:`Rapid bus`,bike:`Motorbike`,rider:`Delivery rider`,lorry:`Lorry`,van:`Van`,amb:`Ambulance`,police:`Police car`}[e.kind]||`Vehicle`}function X(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=String(n)),r}function Z(e,...t){return t.forEach(t=>{t!=null&&t!==!1&&e.appendChild(typeof t==`string`?document.createTextNode(t):t)}),e}function Q(e,t,n,r){let i=X(`button`,`btn `+(t||``),e);return i.type=`button`,n&&(i.onclick=e=>{e.stopPropagation(),n(i)}),r&&(i.title=r,i.setAttribute(`aria-label`,r)),i}function wp(e,t,n,r){let i=X(`input`,r||``);return i.type=e,t!=null&&(i.value=String(t)),n&&(i.placeholder=n),i}function Tp(e,t,n,r){let i=X(`option`,void 0,n);return i.value=t,r&&(i.selected=!0),e.appendChild(i),i}var Ep=null;function Dp(e,t){let n=document.querySelector(`.kl-toast`);n||(n=X(`div`,`kl-toast`),n.setAttribute(`role`,`status`),n.onclick=()=>n.hidden=!0,document.getElementById(`kl`).appendChild(n)),n.textContent=e,n.className=`kl-toast`+(t===`bad`?` bad`:``),n.hidden=!1,clearTimeout(Ep),Ep=setTimeout(()=>n.hidden=!0,t===`bad`?7e3:4200)}function Op(e,t){let n=X(`div`,`tbl`),r=-1,i=1,a=e=>{let t=String(e??``).replace(/,/g,``);return/^-?[0-9]+([.][0-9]+)?$/.test(t)?parseFloat(t):t.toLowerCase()},o=()=>{n.innerHTML=``;let s=X(`table`),c=X(`tr`);e.forEach((e,t)=>{let n=X(`th`,``,e+(r===t?i>0?` ▲`:` ▼`:``));n.onclick=()=>{r===t?i>0?i=-1:r=-1:(r=t,i=1),o()},c.appendChild(n)});let l=X(`thead`);l.appendChild(c),s.appendChild(l);let u=t.map((e,t)=>t);r>=0&&u.sort((e,n)=>{let o=a(t[e][r]),s=a(t[n][r]);return(o<s?-1:+(o>s))*i||e-n});let d=X(`tbody`);u.forEach(e=>{let n=X(`tr`);t[e].forEach(e=>{let t=X(`td`,typeof e==`number`?`n`:``,e??``);n.appendChild(t)}),d.appendChild(n)}),s.appendChild(d),n.appendChild(s),t.length||n.appendChild(X(`div`,`note`,`  (no rows)`))};return o(),n}var kp=new class{constructor(){this.kind=``}mount(e){this.host=X(`div`,`kl-panel`),this.host.setAttribute(`role`,`dialog`);let t=X(`div`,`ph`);this.titleEl=X(`b`),this.extra=X(`span`),Z(t,this.titleEl,this.extra,Q(`✕`,`sm`,()=>this.close(),`Close`)),this.body=X(`div`,`pb`),this.foot=X(`div`,`pf`),Z(this.host,t,this.body,this.foot),this.host.addEventListener(`pointerdown`,e=>e.stopPropagation()),this.host.addEventListener(`wheel`,e=>e.stopPropagation(),{passive:!0}),e.appendChild(this.host)}open(e,t,n,r,i=``){this.kind=i,this.titleEl.textContent=e,this.extra.innerHTML=``,(r||[]).forEach(e=>this.extra.appendChild(e)),this.body.firstChild!==t&&(this.body.innerHTML=``,this.body.appendChild(t)),this.foot.innerHTML=``,n&&this.foot.appendChild(n),this.foot.hidden=!n,this.host.classList.add(`open`)}close(){this.host.classList.remove(`open`),this.kind=``}get isOpen(){return this.host.classList.contains(`open`)}},Ap={"city elder":`👴`,librarian:`📚`,"station master":`🚉`,doctor:`⚕️`,"tower guide":`🗼`,"city clerk":`🏛️`,storekeeper:`📦`,"office worker":`💼`,hawker:`🍜`,busker:`🎸`,"stadium announcer":`🎙️`,trader:`🛍️`,"scrap dealer":`♻️`,"lorry driver":`🚚`,"bus captain":`🚌`,"delivery rider":`🛵`,cat:`🐈`,dog:`🐕`,macaque:`🐒`,chicken:`🐔`,goat:`🐐`,pigeon:`🕊️`,hornbill:`🦜`},jp={cat:`Meow. `,dog:`Woof! `,monkey:`Ook ook! `,chicken:`Bawk! `,goat:`Mehh! `,bird:`Coo… `};function Mp(e,t){return(e&&jp[e.sp]?jp[e.sp]:``)+t}var Np=null,Pp=null,Fp=null;function Ip(){return Fp=X(`div`),Pp=X(`div`,`vc-msgs`),Fp.appendChild(Pp),Pp.children.length||Pp.appendChild(Vp({intent:`intro`,key:``,by:null,lines:[`I'm Tok Tan, the city elder. Ask anyone in KL about your rack, jobs, the look-ahead or the dashboards. We only say what we can check, and we show you the rows.`],proof:[],self:[],taught:[],acts:[],did:[],ts:0},!0)),Fp}function Lp(){let e=X(`div`),t=X(`div`,`chips`);[`What's late?`,`Due in 3 days`,`Dead stock`,`What's short?`,`Fastlane`,`V-Commit`,`How is the rack?`,`Help`].forEach(e=>t.appendChild(Q(e,`sm`,()=>Bp(e))));let n=X(`form`,`row`),r=wp(`text`,``,`Ask: 2110-0023 · who took… · remember X means Y`,`grow`);r.id=`klQ`,r.autocomplete=`off`,n.onsubmit=e=>{e.preventDefault();let t=r.value.trim();t&&(r.value=``,Bp(t))};let i=Q(`Ask`,`pri`);return i.type=`submit`,Z(n,r,i),Z(e,t,n),e}function Rp(e,t){Np=e||null;let n=Np?(Ap[Np.role]||`🙂`)+` `+Np.n+` · `+Np.role:`💬 Ask the city`;Fp||Ip(),kp.open(n,Fp,Lp(),[Q(`📜 Lore`,`sm`,()=>Up())]),kp.titleEl,t&&Bp(t),setTimeout(()=>{let e=document.getElementById(`klQ`);e&&innerWidth>760&&e.focus()},60)}function zp(e){Pp.appendChild(e);let t=Pp.parentElement.parentElement;return t.scrollTop=t.scrollHeight,e}async function Bp(e){Fp||Rp(Np),zp(X(`div`,`vc-msg me`,e));let t=zp(X(`div`,`vc-wait`,(Np?Np.n:`The city`)+` is checking…`));Np&&(Np.say=Mp(Np,`Let me check…`),Np.sayUntil=window.__klT+2);try{let n=await at(e,Np);t.remove(),zp(Vp(n)),Np&&(Np.say=Mp(Np,n.taught.some(e=>!e.ok)?`Hmm, I broke one of your rules…`:`Checked!`),Np.sayUntil=window.__klT+2.5)}catch(e){if(t.remove(),e&&e.message===`Locked`)return;zp(X(`div`,`callout bad`,e&&e.message||`Could not check that.`))}}function Vp(e,t){let n=X(`div`,`vc-ans`),r=e.by;if(Z(n,X(`div`,`vc-who`,r?(Ap[r.role]||`🙂`)+` `+r.n+` · `+r.role:t?`👴 Tok Tan`:`🏙️ The city`)),e.lines.forEach((e,t)=>n.appendChild(X(`div`,`vc-line`+(e.indexOf(`• `)===0||e.indexOf(`→ `)===0?` li`:``),t===0&&r?Mp(r,e):e))),e.did.forEach(e=>n.appendChild(X(`div`,`vc-did`,`🔧 Did by myself (safe): `+e+`.`))),e.taught.length){let t=e.taught.filter(e=>!e.ok),r=e.taught.filter(e=>e.ok);t.length&&n.appendChild(X(`div`,`vc-taught bad`,`❌ This answer breaks `+D(t.length,`rule`)+` you taught: `+t.map(e=>e.text).join(`; `)+`. Don't trust it: tell me what changed, or fix the rule in 📜 Lore.`)),r.length&&n.appendChild(X(`div`,`vc-taught`,`✅ Passes `+D(r.length,`rule`)+` you taught: `+r.map(e=>e.text).join(`; `)+`.`))}if(e.self.length){let t=X(`div`,`vc-self`);e.self.forEach(e=>t.appendChild(X(`span`,e.ok?`ok`:`bad`,(e.ok?`✓ `:`✗ `)+e.text))),n.appendChild(t)}let i=e.proof.reduce((e,t)=>e+t.rows.length,0);if(e.proof.length){let t=X(`details`,`vc-proof`);t.appendChild(X(`summary`,void 0,`Proof · `+D(i,`row`)+` · the rows this answer used`)),e.proof.forEach(e=>{t.appendChild(X(`div`,`note`,e.title)),t.appendChild(Op(e.head,e.rows))}),n.appendChild(t)}if(e.acts.length){let t=X(`div`,`row`);e.acts.forEach(e=>{let n=Q(e.label+(e.kind===`prep`?` · you press`:``),`sm`+(e.kind===`prep`?` good`:``),t=>{if(e.ask)Bp(e.ask);else if(e.aoi){let t=zp(X(`div`,`vc-wait`,`Reading AOI…`));lt(e.aoi).then(e=>{t.remove(),zp(Vp(e))},()=>t.remove())}else e.run&&e.run(t)});n.title=e.kind===`prep`?`Prepared for you: nothing changes until you press the final button`:`Safe: only reads, or refreshes a check`,t.appendChild(n)}),n.appendChild(t)}if(!t&&e.q){let t=X(`div`,`row`);Z(t,Q(`✓ Right`,`sm`,e=>{e.disabled=!0,e.textContent=`✓ Thanks`}),Q(`✗ Wrong`,`sm`,()=>t.replaceWith(Hp(e)))),n.appendChild(t)}return n}function Hp(e){let t=X(`div`,`callout info`),n=X(`select`);Tp(n,`must say`,`It should say…`),Tp(n,`must not say`,`It should NOT say…`),Tp(n,`term`,`A word means something else…`);let r=wp(`text`,``,`e.g. Xiang Ping   or   2 pcs`,`grow`),i=X(`select`);Tp(i,`q:`+P(e.q||``),`for this question`),e.key&&Tp(i,e.intent+`:`+e.key.toLowerCase(),`for every question about `+e.key),Tp(i,`intent:`+e.intent,`for every '`+e.intent+`' question`);let a=wp(`text`,``,`the word`);a.style.display=`none`,n.onchange=()=>{let e=n.value===`term`;a.style.display=e?``:`none`,i.style.display=e?`none`:``};let o=Q(`Save rule`,`pri`,async o=>{let s=r.value.trim();if(!s)Dp(`Type what it should say.`,`bad`);else{o.disabled=!0;try{let r=n.value===`term`?await ye(`term`,a.value.trim(),s,`from: `+e.q):await ye(`check`,i.value,n.value+`: `+s,`from: `+e.q);r&&r.ok!==!1?(t.replaceWith(X(`div`,`vc-did`,`📜 Saved in Ops_Lore. Asking again with your rule…`)),Bp(e.q||``)):(o.disabled=!1,Dp(r&&r.error||`Could not save.`,`bad`))}catch{o.disabled=!1}}});return Z(t,X(`div`,`note`,`Tell me what's right. It becomes a rule I check on every answer from now on (ISSUE SHEET tab Ops_Lore).`),Z(X(`div`,`row`),n,a,r),Z(X(`div`,`row`),i,o,Q(`Cancel`,`sm`,()=>t.remove()))),t}async function Up(){Fp||Rp(Np);let e=X(`div`,`vc-ans`),t=()=>{e.innerHTML=``,Z(e,X(`div`,`vc-who`,`📜 The lore · ISSUE SHEET tab Ops_Lore`)),[[`term`,`Words you taught`],[`alias`,`Other names (read as)`],[`check`,`Rules (checked on every answer)`]].forEach(n=>{let r=xe().filter(e=>e.type===n[0]);e.appendChild(X(`div`,`note`,n[1]+` · `+r.length)),r.forEach(r=>e.appendChild(Z(X(`div`,`row`),X(`span`,`grow`,r.key+(n[0]===`alias`?` → `:n[0]===`term`?` = `:` · `)+r.value),Q(`✕`,`sm`,()=>be(r.row,r.key).then(t,()=>{})))))});let n=wp(`text`,``,`word, e.g. PO-NPI`),r=wp(`text`,``,`meaning / other name`,`grow`),i=X(`select`);Tp(i,`term`,`means`),Tp(i,`alias`,`is another name for`),Z(e,Z(X(`div`,`row`),n,i,r,Q(`+ Teach`,`pri`,()=>{!n.value.trim()||!r.value.trim()?Dp(`Type the word and what it means.`,`bad`):ye(i.value,n.value.trim(),r.value.trim(),``).then(t,()=>{})})));let a=X(`div`);Z(e,Z(X(`div`,`row`),Q(`▶ Run all checks`,``,async e=>{e.disabled=!0,a.textContent=`Running every rule…`;try{let e=await ct();if(a.innerHTML=``,!e.length){a.appendChild(X(`div`,`note`,`No rules yet. Press ✗ Wrong under an answer to make one.`));return}let t=e.filter(e=>!e.ok).length;a.appendChild(X(`div`,t?`vc-taught bad`:`vc-taught`,(t?`❌ `+t+` of `+e.length+` rules fail`:`✅ All `+e.length+` rules pass`)+`.`)),a.appendChild(Op([`Question`,`Rule`,`Result`],e.map(e=>[e.q,e.text,e.ok?`✅ pass`:`❌ fail`])))}finally{e.disabled=!1}})),a)};await ve(),t(),zp(e)}function Wp(e,t){Rp(t),zp(Vp(e))}function Gp(){return Np}n(`chat:ready`);var Kp={};function qp(e){let t=ne(e),r=X(`div`),i={pcs:0,late:0,soon:0,dead:0};t.forEach(e=>{i.pcs+=e.rackQty,i.dead+=e.deadQty||0;let t=N(M(e.partNum));t&&t.days!==null&&(t.days<0?i.late++:t.days<=3&&i.soon++)});let a=X(`div`,`whhead`);[[i.pcs,`pieces`],[t.length,`lines`],[i.late,`late`],[i.soon,`due ≤ 3 days`]].forEach(e=>Z(a,Z(X(`div`),X(`div`,`v`,e[0]),X(`div`,`l`,e[1])))),Z(r,X(`div`,`note`,`Warehouse = bin `+E(e)+` on your Memory Rack. Height = pieces · red beacon = late · amber = due in 3 days · dust = dead stock.`),a),t.length||r.appendChild(X(`div`,`callout info`,`Empty: no lines in this bin.`));let o=[];t.forEach(e=>{let t=T(e.partNum);o.indexOf(t)===-1&&o.push(t)});let s=X(`span`),c=Q(`✓ Issue ticked`,`good`,()=>{let t=o.filter(e=>Kp[e]);t.length?Yp(t,e):Dp(`Tick the parts to issue first.`,`bad`)}),l=()=>{let e=o.filter(e=>Kp[e]).length;c.textContent=`✓ Issue ticked (`+e+`)`,c.disabled=!e,s.textContent=``};o.forEach(e=>{let i=t.filter(t=>T(t.partNum)===e),a=i.reduce((e,t)=>e+t.rackQty,0),o=M(e),s=N(o),c=Math.min(a,Rt(e)),u=X(`div`,`part`+(Kp[e]?` tick`:``)),d=X(`label`,`tk`),f=wp(`checkbox`);f.checked=!!Kp[e],f.onchange=()=>{Kp[e]=f.checked,u.classList.toggle(`tick`,f.checked),l()};let p=o?o.notFound?X(`span`,`pill p-vio`,`Not in AOI`):s?X(`span`,`pill `+(s.days===null?`p-none`:s.days<0||s.days<=3?`p-bad`:s.days<=7?`p-warn`:`p-ok`),s.job+` · `+s.start+` · `+k(s.days)+` · ×`+s.qty):X(`span`,`pill p-none`,o.issued&&o.issued.length?`✓ Issued from rack`:`No MRF job`):X(`span`,`pill p-none`,`Not checked`);Z(d,f,Z(X(`div`,`grow`),Z(X(`div`,`row`),X(`span`,`pn`,e),X(`span`,`note`,`×`+a+` here`),p),X(`div`,`note`,c?`Issue starts at ×`+c+` (what the planned jobs need)`+(a>c?` · `+(a-c)+` stay on the rack`:``):`No planned job needs it now: stays on the rack.`),i.some(e=>e.deadQty)?X(`div`,`note`,`🕸 `+i.reduce((e,t)=>e+(t.deadQty||0),0)+` pcs counted as dead stock`):null)),u.appendChild(d),u.appendChild(Z(X(`div`,`row`),Q(`💬 Ask about it`,`sm`,()=>n(`ui:ask`,{q:e})),Q(`📜 Who took it`,`sm`,()=>n(`ui:ask`,{q:`who took `+e})))),r.appendChild(u)});let u=Q(`Tick all with a job`,`sm`,()=>{o.forEach(e=>{Rt(e)>0&&(Kp[e]=!0)}),qp(e)}),d=Z(X(`div`,`row`),u,X(`span`,`grow`),c);l(),kp.open(`🏭 Warehouse `+E(e),r,t.length?d:null,[Q(`💬 Ask`,`sm`,()=>n(`ui:ask`,{q:`what's in bin `+e}))],`wh:`+e)}var Jp=null;function Yp(e,t){let n=It(e);n.lines.length?(Jp={lines:n.lines,notes:n.notes,err:``,errPart:``,all:``,bin:t||``},Zp()):Dp(n.notes.length?n.notes.join(`
`):`None of these parts is on the rack any more.`,`bad`)}function Xp(){let e=document.getElementById(`klIss`);e&&e.remove(),Jp=null}function Zp(){if(!Jp)return;let e=Jp,t=document.getElementById(`klIss`);t||(t=X(`div`,`modal`),t.id=`klIss`,t.onclick=e=>{e.target===t&&Xp()},t.addEventListener(`pointerdown`,e=>e.stopPropagation()),t.addEventListener(`wheel`,e=>e.stopPropagation(),{passive:!0}),document.getElementById(`kl`).appendChild(t)),t.innerHTML=``;let i=X(`div`,`modalbox`);t.appendChild(i);let a=()=>e.lines.reduce((e,t)=>e+Nt(t),0),o=()=>`✓ Issue `+a()+` pcs · `+D(e.lines.length,`part`),s=X(`h1`,void 0,o());Z(i,Z(X(`div`,`row`),Z(X(`div`,`grow`),s,X(`div`,`note`,`Each part: which job(s), and who took it. One press issues them all; every job gets its own Rack_Log row. Rules: `+jt+`.`)),Q(`✕`,`sm`,Xp))),r.demo&&i.appendChild(X(`div`,`callout info`,`Preview with demo data: issuing changes only this demo, not your ISSUE SHEET.`)),e.notes.length&&i.appendChild(X(`div`,`callout warn`,e.notes.join(`
`)));let c=[],l=[],u,d=[];e.lines.forEach(e=>Ft(e).forEach(e=>{d.indexOf(e)===-1&&d.push(e)}));let f=t=>{e.all=t,e.lines.forEach(e=>e.who=t),c.forEach(e=>{e.value=t,e.classList.toggle(`need`,t.trim().length<2)})},p=wp(`text`,e.all,`Same name for all parts (optional)`,`grow`);p.oninput=()=>f(p.value);let m=X(`div`,`chips`);d.slice(0,10).forEach(t=>m.appendChild(Q(t,`sm`,()=>{p.value=t,f(t),e.err&&(e.err=``,e.errPart=``,Zp())}))),Z(i,Z(X(`div`,`issall`),Z(X(`div`,`row`),X(`b`,void 0,`All parts`),p),d.length?m:null));let h=()=>{s.textContent=o(),u&&(u.textContent=o()),l.forEach(e=>{Pt(e.l),e.head.textContent=`  ×`+Nt(e.l)+` · `+e.l.max+` on the rack`,e.bins.forEach(e=>e.i.value=String(e.b.qty))})};e.lines.forEach(t=>{let n=X(`span`,`note`),r=Z(X(`div`,`isscard`+(e.errPart===t.partNum?` bad`:``)),Z(X(`div`,`row`),Z(X(`div`,`grow`),X(`b`,`pn`,t.partNum),n),Q(`✕ Not this one`,`sm`,()=>{e.lines=e.lines.filter(e=>e!==t),Kp[t.partNum]=!1,e.lines.length?(e.err=``,Zp()):Xp()}))),a={l:t,head:n,bins:[]};l.push(a),t.rows.forEach((n,i)=>{let a=X(`select`);t.choices.forEach(e=>Tp(a,e.job,e.job+` · start `+e.start+(e.days===null?``:` (`+O(e.days)+`)`)+` · needs ×`+e.qty+(e.snoozed?` · 💤 snoozed`:``),e.job===n.sel)),Tp(a,`__other`,`Other job / system…`,n.sel===`__other`),Tp(a,`__none`,`No job (say why)`,n.sel===`__none`),n.sel.indexOf(`__`)!==0&&!t.choices.some(e=>e.job===n.sel)&&(n.sel=`__other`,a.value=`__other`);let o=wp(`text`,n.other,`Job no., e.g. 037973SWIR`),s=wp(`text`,n.why,`Why no job?`,`grow`);o.style.display=n.sel===`__other`?``:`none`,s.style.display=n.sel===`__none`?``:`none`;let c=wp(`number`,n.qty,``,`qtyin`);c.min=`0`,c.max=String(t.max),a.onchange=()=>{n.sel=a.value,e.err=``,Zp()},o.oninput=()=>n.other=o.value,s.oninput=()=>n.why=s.value,c.oninput=()=>{n.qty=parseInt(c.value,10)||0,e.err=``,h()},Z(r,Z(X(`div`,`row`),a,o,s,X(`span`,`note`,`×`),c,t.rows.length>1?Q(`✕`,`sm`,()=>{t.rows.splice(i,1),Zp()}):null))});let o=Q(`+ Another job`,`sm`,()=>{let e=t.rows.map(e=>e.sel),n=t.choices.filter(t=>e.indexOf(t.job)===-1)[0];t.rows.push({sel:n?n.job:`__other`,qty:1,other:``,why:``}),Zp()}),s=Z(X(`div`,`row`),X(`span`,`note`,t.bins.length>1?`From (oldest first):`:`From`));t.bins.forEach(n=>{if(t.bins.length===1){Z(s,X(`b`,void 0,E(n.bin)),X(`span`,`note`,`(`+n.have+` in the bin)`));return}let r=wp(`number`,n.qty,``,`qtyin`);r.min=`0`,r.max=String(n.have),r.oninput=()=>{t.binsAuto=!1,n.qty=Math.max(0,parseInt(r.value,10)||0),e.err=``},a.bins.push({i:r,b:n}),Z(s,X(`b`,void 0,E(n.bin)),r,X(`span`,`note`,`of `+n.have+(n.days!==null&&n.days!==void 0?` · `+n.days+`d`:``)))}),Z(r,Z(X(`div`,`row`),o),s);let u=wp(`text`,t.who,`Who took it?`,`grow`+(String(t.who||``).trim().length<2?` need`:``));u.oninput=()=>{t.who=u.value,u.classList.toggle(`need`,u.value.trim().length<2),e.err=``},c.push(u);let d=X(`div`,`chips`);Ft(t).slice(0,8).forEach(n=>d.appendChild(Q(n,`sm`,()=>{t.who=n,u.value=n,u.classList.remove(`need`),e.err&&(e.err=``,e.errPart=``,Zp())}))),Z(r,Z(X(`div`,`row`),X(`b`,void 0,`Taken by`),u),d.children.length?d:null),i.appendChild(r)}),e.err&&i.appendChild(X(`div`,`callout bad`,e.err)),u=Q(o(),`good`,async t=>{let r=Lt(e.lines);if(r.error)e.err=r.error,e.errPart=r.part||``,Zp();else{t.disabled=!0,t.textContent=`Issuing…`;try{let i=await b(`rackAction`,[`ISSUE`,r.out,``],`Issuing from the rack…`);if(i&&i.ok===!1){t.disabled=!1,t.textContent=o(),Dp(i.error||`Failed.`,`bad`);return}let a=r.out||[],s=a[0];Xp(),Dp(C(i,`Issued.`)),Object.keys(Kp).forEach(e=>Kp[e]=!1);let c={};a.forEach(e=>{(c[e.bin]=c[e.bin]||[]).push(e.partNum+` ×`+e.qty+` → `+e.job)}),Object.keys(c).forEach(e=>n(`world:delivery`,{bin:e,text:c[e][0]+(c[e].length>1?` +`+(c[e].length-1):``)})),n(`rack:changed`,s?s.bin:e.bin)}catch(e){t.disabled=!1,t.textContent=o(),e&&e.message!==`Locked`&&Dp(e.message,`bad`)}}}),Z(i,Z(X(`div`,`row`),Q(`Cancel`,``,Xp),X(`span`,`grow`),u)),h()}var Qp=null,$p=null,em;function tm(e){em=e;let t=()=>{if(requestAnimationFrame(t),!Qp||!$p)return;let e=nm($p),n=em.cam.toScreen(new V(e.x,e.y+.3*em.TR.vs,e.z));Qp.style.left=n.x+`px`,Qp.style.top=n.y+`px`,Qp.style.display=n.on?``:`none`};t()}function nm(e){return e.kind===`agent`?{x:e.a.x,y:e.a.y,z:e.a.z}:{x:e.v.x,y:e.v.y||0,z:e.v.z}}function rm(){Qp&&Qp.remove(),Qp=null,$p=null}function im(){return a(`opsCityFav`,[])}var am=[`Uncle Lim`,`Abang Zul`,`Kak Ros`,`Mr Raj`,`Ah Boy`];function om(e){if(rm(),!e||e.kind!==`veh`)return;$p=e,Qp=X(`div`,`pmenu`),Qp.addEventListener(`pointerdown`,e=>e.stopPropagation());let t=e.v,n=am[t.id%5];Z(Qp,X(`div`,`nm`,Cp(t)),X(`div`,`rl`,`driver: `+n+(t.kind===`lorry`&&t.zone?` · rack district`:``)));let i=X(`div`,`acts`);Z(i,Q(`💬 Talk to the driver`,`pri`,()=>{Rp({n,role:t.kind===`lorry`?`lorry driver`:t.kind===`bus`?`bus captain`:t.kind===`taxi`?`taxi driver`:`driver`,sp:`human`}),rm()}),Q(`🎥 Follow`,``,()=>{rm(),em.focusA&&em.unfocus(),setTimeout(()=>{r.following=t,em.cam.follow=()=>new V(t.x,0,t.z),em.cam.wantZoom=Math.max(em.cam.wantZoom,1.2)},em.cam.isPersp?1250:0)}),Q(`👋 Dismiss`,``,()=>{em.select(null),rm()})),Qp.appendChild(i),document.getElementById(`kl`).appendChild(Qp)}function sm(e,t){let n=X(`div`,`wbox`),i=X(`select`);Tp(i,`bin`,`a bin (warehouse)`),Tp(i,`part`,`a part`),Tp(i,`job`,`a job`);let a=wp(`text`,``,`pick or type`,`grow`),o=X(`datalist`);o.id=`klWatchList`,a.setAttribute(`list`,o.id);let s=()=>{o.innerHTML=``;let e=i.value===`bin`?j():i.value===`part`?ie():cm();e.forEach(e=>Tp(o,e,e)),a.value=i.value===`bin`&&e.length?e[0]:``};return i.onchange=s,s(),Z(n,X(`div`,`note`,e.n+` will stand at it and run to you when it turns late, due soon or changes.`),Z(X(`div`,`row`),i),Z(X(`div`,`row`),a,o),Q(`Assign`,`pri`,()=>{let n=T(a.value);if(!n){Dp(`Pick what to watch.`,`bad`);return}let o=Ct(e.id,e.n,i.value,n);e.watch=i.value+` `+(i.value===`bin`?E(n):n);let s=i.value===`bin`?n:i.value===`part`?(r.rack.items.filter(e=>T(e.partNum)===n)[0]||{}).bin:null,c=s?em.whPos[s]:null;c&&(e.home={x:c.x+1.6,z:c.z+2.2,r:.4},e.mode=`goto`,e.to=[e.home.x,e.home.z],e.zone=void 0,e.lot=void 0,e.keep=!0),e.say=`I'll watch it for you!`,e.sayUntil=em.t+3,Dp(e.n+` now watches `+o.text+`.`),t()})),n}function cm(){let e={},t=r.rack&&r.rack.issueCheck&&r.rack.issueCheck.parts||{};return Object.keys(t).forEach(n=>(t[n].jobs||[]).forEach(t=>e[T(t.job)]=1)),Object.keys(e).sort()}function lm(){bt().forEach(e=>{let t=em.named.concat(em.PP.list).filter(t=>t.id===e.pid)[0];if(!t)return;t.watch=e.kind+` `+e.key;let n=e.kind===`bin`?e.key:null,r=n?em.whPos[n]:null;r&&(t.home={x:r.x+1.6,z:r.z+2.2,r:.4},t.zone=void 0)})}var $,um,dm={};function fm(e,a){$=e,um=a;let o=X(`div`,`kl-top`),s=X(`div`,`kl-brand`),c=X(`div`,`kl-chips`);[`time`,`wx`,`hr`,`net`].forEach(e=>{dm[e]=X(`span`,`chip`+(e===`hr`?` hr`:``)),c.appendChild(dm[e])}),Z(s,X(`span`,`eb`,`VITROX OPS · KL`),X(`b`,void 0,`🏙️ Your rack city`),c);let l=X(`div`,`kl-btns`),u=X(`div`,`search`),d=wp(`text`,``,`🔍 Search places, bins, parts, people`),f=X(`div`,`sugg`);f.hidden=!0,d.id=`klSearch`,d.oninput=()=>hm(d.value,f),d.onfocus=()=>hm(d.value,f),d.onkeydown=e=>{if(e.key===`Enter`){let e=f.querySelector(`button`);e&&e.click()}e.key===`Escape`&&(f.hidden=!0,d.blur())},Z(u,d,f);let p=X(`div`,`search`),m=Q(`🧭 Go to`,``,()=>gm(p,_m)),h=X(`div`,`search`),g=Q(`★`,``,()=>gm(h,vm),`Favourites and watchers`);Z(p,m),Z(h,g);let _=Q(`↩ Ops app`,``,()=>n(`ui:openApp`),`Back to the Ops app`);Z(l,u,Z(X(`span`,`hide-sm`),p),h,Q(`⚙`,``,()=>xm(),`Settings`),_),Z(o,s,X(`div`,`kl-sp`),l),um.appendChild(o),document.addEventListener(`pointerdown`,e=>{e.target.closest(`.search`)||(f.hidden=!0,um.querySelectorAll(`.menu`).forEach(e=>e.remove()))}),window.addEventListener(`keydown`,e=>{e.key===`/`&&document.activeElement!==d&&(e.preventDefault(),d.focus())});let v=X(`button`,`kl-banner`);v.hidden=!0,v.id=`klBanner`,v.onclick=()=>n(`ui:ritual`),um.appendChild(v);let y=X(`div`,`kl-tools`),b={};[[`hand`,`✋`,`Hand: tap to ask · hold & drag to pick up people or move buildings`],[`smash`,`💥`,`Smash (they rebuild in 3 hours)`],[`rock`,`🪨`,`Drop a rock`],[`bless`,`✨`,`Bless (rebuilds ruins, clears rocks)`],[`fireworks`,`🎆`,`Fireworks`]].forEach(e=>{let t=Q(e[1],e[0]===r.tool?`on`:``,()=>x(e[0]),e[2]);b[e[0]]=t,y.appendChild(t)});let x=e=>{i({tool:e}),Object.keys(b).forEach(t=>b[t].classList.toggle(`on`,t===e)),e!==`hand`&&rm()};t(`ui:tool`,e=>x(e)),y.appendChild(X(`span`,`sep`));let S=Q(`⛅`,``,()=>mm(),`Weather`);S.appendChild(X(`span`,`t`,`Weather`));let C=Q(`💬`,``,()=>Rp(null),`Ask the city`);C.appendChild(X(`span`,`t`,`Ask`)),Z(y,S,C,Q(`🏠`,``,()=>{let e=$.M.hq;$.cam.flyTo(e.x,e.y,1.3)},`Your HQ (Rack Office)`),Q(`🏭`,``,()=>{$.cam.flyTo(92,106,.85)},`Your rack (warehouses)`),X(`span`,`sep`),Q(`−`,``,()=>$.cam.zoomAt(1/1.3),`Zoom out`),Q(`+`,``,()=>$.cam.zoomAt(1.3),`Zoom in`)),y.addEventListener(`pointerdown`,e=>e.stopPropagation()),um.appendChild(y),Sm();let w=X(`div`,`kl-tip`);w.hidden=!0,um.appendChild(w),t(`hover`,e=>{!e||innerWidth<760?w.hidden=!0:(w.hidden=!1,w.textContent=e.text,w.style.left=e.x+`px`,w.style.top=e.y+`px`)});let T=X(`div`,`kl-busy`),E=X(`div`,`kl-busytext`);T.hidden=E.hidden=!0,Z(um,T,E),t(`busy`,e=>{T.hidden=!e.on,E.hidden=!e.on||!e.text,E.textContent=e.text||``});let D=X(`div`,`kl-debug`);D.hidden=!0,um.appendChild(D),t(`debug`,e=>{D.hidden=!r.debug,D.textContent=`FPS `+e.fps+` · cpu `+e.ms+` ms · `+e.q+`
draw calls `+e.calls+` · triangles `+(e.tris/1e3).toFixed(0)+`k
cars `+e.cars+` · people `+e.people+` · pets `+e.pets+` · particles `+e.particles+`
camera `+e.x+`, `+e.z+` · zoom `+e.zoom+`
view: `+e.cam+($.hoverTile?`
tile `+$.hoverTile:``)}),t(`state`,()=>{r.debug||(D.hidden=!0)}),t(`toast`,e=>Dp(e)),t(`toastBad`,e=>Dp(e,`bad`)),setInterval(pm,1e3),pm(),t(`ui:escape`,()=>{rm(),kp.close(),$.select(null);let e=document.getElementById(`klIss`);e&&e.remove()}),t(`select`,e=>{e?e.kind===`veh`?om(e):e.kind===`agent`?rm():e.kind===`bld`&&(rm(),ym(e.r)):rm()})}function pm(){let e=new Date,t=$.WX.cur,n=r.weatherMode;dm.time.textContent=e.toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`}),dm.wx.textContent=(n===`auto`?t.storm>.3?`⛈ storm`:t.rain>.12?`🌧 rain`:$.WX.out.night>.5?`🌙 calm`:`☀ calm`:lp[n].icon+` `+lp[n].label)+(n===`auto`?` · auto`:``),dm.hr.textContent=`♥ `+Math.round(r.heart)+(r.heartSrc===`app`?` · app`:``),dm.hr.title=r.heartSrc===`app`?`Your heart from the Ops app window`:`Your heart from moving in the city (open the Ops app beside it to use the app's monitor)`,dm.net.textContent=r.demo?`demo data`:r.online?`● live`:`● offline`,dm.net.className=`chip `+(r.demo?``:r.online?`ok`:`bad`)}function mm(){let e=um.querySelector(`.wxpop`);if(e){e.remove();return}let t=X(`div`,`wxpop`),n=X(`div`,`wxgrid`);Z(t,X(`h3`,void 0,`Weather · Auto follows your heart (♥ `+Math.round(r.heart)+`): rain from 110, storm from ~135`)),Object.keys(lp).forEach(e=>{let a=Q(lp[e].icon+` `+lp[e].label,(r.weatherMode===e?`on `:``)+(e===`auto`?`auto`:``),()=>{i({weatherMode:e}),o(`opsCityWx`,e),t.remove(),Dp(e===`auto`?`Weather follows your heart again.`:lp[e].label+`. Pick Auto to give it back to your heart.`)});n.appendChild(a)}),t.appendChild(n),t.addEventListener(`pointerdown`,e=>e.stopPropagation()),um.appendChild(t)}function hm(e,t){e=e.trim().toLowerCase(),t.innerHTML=``;let n=[];$.M.places.forEach(t=>{e&&t.name.toLowerCase().indexOf(e)===-1||n.push([t.name,`place`,()=>$.cam.flyTo(t.x,t.y,1)])}),j().forEach(t=>{e&&(`bin `+t+` warehouse`).toLowerCase().indexOf(e)===-1||n.push([`Warehouse `+E(t),`bin`,()=>{$.flyToBin(t),qp(t)}])}),e.length>=2&&ie().forEach(t=>{if(t.toLowerCase().indexOf(e)!==-1){let e=te(t)[0];n.push([t,`part · `+(e?E(e.bin):``),()=>{e&&($.flyToBin(e.bin),qp(e.bin))}])}}),$.named.forEach(t=>{e.length>=2&&(t.n+` `+t.role).toLowerCase().indexOf(e)!==-1&&n.push([t.n,t.role,()=>$.focus(t)])}),e.length>=3&&n.push([`Ask: `+e,`question`,()=>Rp(null,e)]),n.slice(0,14).forEach(e=>{let n=X(`button`);Z(n,X(`span`,void 0,e[0]),X(`span`,`k`,e[1])),n.onclick=()=>{t.hidden=!0,document.getElementById(`klSearch`).value=``,e[2]()},t.appendChild(n)}),t.hidden=!n.length}function gm(e,t){let n=e.querySelector(`.menu`);if(um.querySelectorAll(`.menu`).forEach(e=>e.remove()),n)return;let r=X(`div`,`menu`);t(r),e.appendChild(r),r.addEventListener(`pointerdown`,e=>e.stopPropagation())}function _m(e){Z(e,X(`div`,`hd`,`PLACES`)),$.M.places.forEach(t=>e.appendChild(Q(t.name,``,()=>{e.remove(),$.cam.flyTo(t.x,t.y,1)}))),Z(e,X(`div`,`hd`,`DISTRICTS (ZOOMED OUT)`),Q(`🗺 Whole city`,``,()=>{e.remove(),$.cam.flyTo(64,64,.22)}))}function vm(e){let t=im(),n=bt();Z(e,X(`div`,`hd`,`★ FAVOURITES`)),t.length||e.appendChild(X(`div`,`note`,`  Tap someone → ☆ Favourite.`)),t.forEach(t=>e.appendChild(Q(`★ `+t.n+` · `+t.role,``,()=>{e.remove();let n=$.named.concat($.PP.list,$.PP.pets).filter(e=>e.id===t.id)[0];n?$.focus(n):Dp(t.n+` isn't around right now.`)}))),Z(e,X(`div`,`hd`,`👁 WATCHERS`)),n.length||e.appendChild(X(`div`,`note`,`  Tap someone → 👁 Assign watcher.`)),n.forEach(t=>e.appendChild(Q(`👁 `+t.name+` → `+t.kind+` `+t.key,``,()=>{e.remove();let n=$.named.concat($.PP.list).filter(e=>e.id===t.pid)[0];n&&$.focus(n)})))}function ym(e){let t=e.b,n=X(`div`);if(t.bin){qp(t.bin);return}let r=t.pick;Z(n,X(`div`,`note`,(r?`Landmark`:`Building`)+` · `+($.M.lots[$.M.lotAt[Math.floor(t.y)*128+Math.floor(t.x)]]||{dist:`KL`}).dist+(e.ruined?` · 🧱 in ruins (rebuilds by itself in 3 hours, or ✨ bless it)`:``))),r&&r.q&&Z(n,X(`div`,`callout info`,`Here the city shows: `+{fastlane:`Fastlane (in bay / yet in bay) on the departure board`,"v-commit pending":`V-Commit DMR / IQA on the hospital board`,"look-ahead":`the look-ahead: the ring glows red for SHORT, amber for PREP`,lore:`the lore you taught`,"my tasks":`your tasks today`,"what's late":`LATE / SOON on the giant screen`,"what's due in 3 days":`the city's news (rituals) on Merdeka Square`,"dead stock":`dead stock`,"how is the rack":`how the rack is`,"not in aoi":`parts AOI doesn't know`,"what's short":`what's short in the next 14 days`,"due this week":`what's due this week`}[r.q]||r.q));let i=X(`div`,`row`);r&&r.who?i.appendChild(Q(`💬 Ask `+r.who.n+(r.q?` · `+r.q:``),`pri`,()=>{Rp($.named.filter(e=>e.n===r.who.n)[0]||{n:r.who.n,role:r.who.role,sp:r.who.sp||`human`},r.q||void 0)})):i.appendChild(Q(`💬 Ask a resident`,`pri`,()=>Rp({n:[`Mak Cik Ros`,`Pak Ali`,`Mr Tan`,`Ms Devi`,`Encik Hafiz`][Math.floor(t.x+t.y)%5],role:`resident`,sp:`human`}))),e.ruined&&i.appendChild(Q(`✨ Rebuild now`,`good`,()=>{let t=e.box.getCenter(new V);$.bless(t.x,t.z),kp.close()})),Z(n,i,X(`div`,`note`,`God powers: 💥 smash it · hold & drag it with ✋ to move it (free ground only) · ✨ bless to rebuild. Only the city changes, never your data.`)),t.st===`hq`&&n.appendChild(bm()),kp.open((r?`🏛 `:`🏢 `)+Sp(e),n,null,[],`bld`)}function bm(){let e=a(`opsCityHQ`,{}),t=X(`div`,`callout info`),n=wp(`text`,e.name||``,`Your HQ`),r=wp(`color`,`#`+(e.col||`1f6f8b`)),i=wp(`color`,`#`+(e.flag||`22d3ee`));return Z(t,X(`b`,void 0,`🏠 Customise your HQ`),Z(X(`div`,`form-grid`),X(`span`,`note`,`Name`),n,X(`span`,`note`,`Glass colour`),r,X(`span`,`note`,`Flag colour`),i),Q(`Save`,`pri`,()=>{o(`opsCityHQ`,{name:n.value.trim()||`Your HQ`,col:r.value.slice(1),flag:i.value.slice(1)}),$.rebuildCity(),Dp(`Your HQ is repainted.`)})),t}function xm(){let e=X(`div`),t=X(`div`,`row`);Z(t,X(`b`,`grow`,`Quality`)),[`low`,`medium`,`high`].forEach(e=>t.appendChild(Q(e===`low`?`Low`:e===`medium`?`Medium`:`High`,r.quality===e?`on sm`:`sm`,()=>{i({quality:e}),o(`opsCityQ`,e),$.setQuality(e),xm()}))),Z(e,t,X(`div`,`note`,`Low: fewer cars and people, no antialiasing, sharper on old laptops. High: real sun shadows (heavier). Medium is the default.`)),Z(e,Z(X(`div`,`row`),X(`b`,`grow`,`Debug overlay (FPS, counts)`),Q(r.debug?`On`:`Off`,r.debug?`on sm`:`sm`,()=>{r.debug=!r.debug,n(`state`,{}),xm()})),X(`div`,`note`,"Shortcut: the ` key."));let a=bt();Z(e,X(`h4`,void 0,`👁 Watchers`)),a.length||e.appendChild(X(`div`,`note`,`None. Tap someone → 👁 Watcher.`)),a.forEach(t=>e.appendChild(Z(X(`div`,`row`),X(`span`,`grow`,t.name+` watches `+t.kind+` `+t.key+` (`+t.text+`)`),Q(`✕`,`sm`,()=>{wt(t.pid);let e=$.named.concat($.PP.list).filter(e=>e.id===t.pid)[0];e&&(e.watch=void 0),xm()})))),Z(e,X(`h4`,void 0,`City memory (this device)`),X(`div`,`note`,Object.keys($.mem.ruins).length+` ruins · `+Object.keys($.mem.moved).length+` moved buildings · `+$.mem.rocks.length+` rocks`),Z(X(`div`,`row`),Q(`✨ Rebuild everything`,`sm`,()=>{Dp($.command(`rebuild`)),xm()}),Q(`Put moved buildings back`,`sm`,()=>{$.resetMoved(),xm()}),Q(`Clear rocks`,`sm`,()=>{$.mem.rocks=[],o(`opsCity1`,$.mem),xm()}))),Z(e,X(`h4`,void 0,`Tour`),Q(`▶ Show me around again`,`sm`,()=>{kp.close(),n(`ui:tour`)})),Z(e,X(`h4`,void 0,`Map`),X(`div`,`note`,`The layout is the Tiled map city-assets/kl.tmj (open it in Tiled: ground + trees are painted tiles; buildings, roads, rails, zones and places are objects). Save it in the same place and reload the city.`)),Z(e,X(`h4`,void 0,`Keys`),X(`div`,`note`,"Drag: move · wheel / pinch: zoom · WASD or arrows: pan · + −: zoom · 1–5: tools · /: search · Esc: close · `: debug"),X(`div`,`note`,`Tap anyone to follow them (Focus): drag circles round · wheel: closer · E: 👁 Their eyes · Esc: step back. In Their eyes: drag or arrows look around · tap someone to jump into their eyes.`)),Z(e,X(`div`,`note`,`KL City v52 · Focus mode + Their eyes · “already issued” check`)),kp.open(`⚙ City settings`,e,null,[],`settings`)}function Sm(){let e=X(`div`,`kl-mini`),t=X(`canvas`);t.width=336,t.height=192,e.appendChild(t),um.appendChild(e);let n=X(`canvas`);n.width=336,n.height=192;let r=n.getContext(`2d`),i={0:`#4f7d3c`,1:`#5a5e66`,2:`#6a6e76`,3:`#2f7aa8`,4:`#9a958a`,5:`#5fa04a`,6:`#2f6a35`,7:`#b5ae9f`,8:`#5a5e66`,9:`#6a6e76`,10:`#a89f8a`,11:`#4caa4a`,12:`#8a7a68`,13:`#5a5e66`,14:`#8fb05a`,15:`#b9977a`,16:`#a9b3b5`,17:`#3f7a3f`,18:`#3f7f3a`},a=(e,t)=>168+(e-t)*1.3,o=(e,t)=>12+(e+t)*.65;for(let e=0;e<128;e++)for(let t=0;t<128;t++)r.fillStyle=i[$.M.g[e*128+t]]||`#4f7d3c`,r.fillRect(a(t,e)-1,o(t,e),2.6,1.4);$.M.blds.forEach(e=>{e.m>60&&(r.fillStyle=`rgba(230,240,250,0.8)`,r.fillRect(a(e.x,e.y)-1,o(e.x,e.y)-1,2.5,2))});let s=t.getContext(`2d`),c=()=>{if(s.clearRect(0,0,336,192),s.drawImage(n,0,0),Object.keys($.wh).forEach(e=>{let t=$.whPos[e],n=$.states[e];s.fillStyle=n&&n.late?`#ff4d4d`:n&&n.soon?`#fbbf24`:`#22d3ee`,s.beginPath(),s.arc(a(t.x,t.z),o(t.x,t.z),3.2,0,Math.PI*2),s.fill()}),$.ritualOn){let e=$.M.square;s.fillStyle=`#f97316`,s.beginPath(),s.arc(a(e.x,e.y),o(e.x,e.y),4.5,0,Math.PI*2),s.fill()}let e=[[0,0],[$.cam.w,0],[$.cam.w,$.cam.h],[0,$.cam.h]].map(e=>$.cam.ground(e[0],e[1])).filter(Boolean),t=$.focusA;t&&(s.fillStyle=`#22d3ee`,s.strokeStyle=`#ffffff`,s.lineWidth=1.5,s.beginPath(),s.arc(a(t.x,t.z),o(t.x,t.z),4,0,Math.PI*2),s.fill(),s.stroke()),e.length===4&&!$.cam.isPersp&&(s.strokeStyle=`#ffffff`,s.lineWidth=1.5,s.beginPath(),e.forEach((e,t)=>t?s.lineTo(a(e.x,e.z),o(e.x,e.z)):s.moveTo(a(e.x,e.z),o(e.x,e.z))),s.closePath(),s.stroke())};setInterval(c,400),c(),e.addEventListener(`pointerdown`,e=>{e.stopPropagation();let n=t.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*336,i=(e.clientY-n.top)/n.height*192,a=(r-168)/1.3,o=(i-12)/.65;$.cam.flyTo((a+o)/2,(o-a)/2)})}function Cm(e,t,n){let r=X(`div`,`kl-lock`),i=X(`div`,`dots`),a=X(`div`,`keys`),o=X(`div`,`note`,n||`Enter your Ops PIN (the same as the Ops app).`),s=``;for(let e=0;e<6;e++)i.appendChild(X(`i`));let c=()=>Array.prototype.forEach.call(i.children,(e,t)=>e.classList.toggle(`on`,t<s.length)),l=async n=>{if(s!==`busy`&&(n===`del`?s=s.slice(0,-1):n===`clr`?s=``:s.length<6&&(s+=n),c(),s.length===6)){let n=s;s=`busy`,o.textContent=`Checking…`;try{let i=await t(n);s=``,c(),i.ok?(r.remove(),window.removeEventListener(`keydown`,u),e()):o.textContent=i.error||`Wrong PIN.`}catch(e){s=``,c(),o.textContent=e.message}}};[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`clr`,`0`,`del`].forEach(e=>a.appendChild(Q(e===`del`?`⌫`:e===`clr`?`C`:e,``,()=>l(e))));let u=e=>{e.key>=`0`&&e.key<=`9`?l(e.key):e.key===`Backspace`?l(`del`):e.key===`Escape`&&l(`clr`)};window.addEventListener(`keydown`,u),Z(r,X(`div`,`note`,`VITROX OPS · KL CITY`),X(`b`,void 0,`🔒 Locked`),i,a,o,X(`div`,`note`,`Your PIN session is shared with the Ops app on this device.`)),um.appendChild(r)}var wm=[{text:`Selamat datang, mighty one. This is Kuala Lumpur, and it runs on your rack. I'll show you around in six steps.`,go:e=>e.cam.flyTo(64,64,.3)},{text:`Your rack lives here, in the warehouse district. Each warehouse is one bin: taller = more pieces. A red beacon means a late part, amber means due within 3 days, dust means dead stock. Tap a warehouse to see its parts and issue them.`,go:e=>e.cam.flyTo(92,104,.9)},{text:`Tap anyone (a person, a cat, a pigeon) and the camera follows them up close. 💬 Ask asks them about your work (each answer shows its proof rows); 👁 Their eyes shows the city as they see it. Hold and drag to pick them up. They obey, and complain.`,go:e=>e.cam.flyTo(e.M.square.x,e.M.square.y,1.3)},{text:`When something changes on your dashboards (parts becoming due, Fastlane, V-Commit), the city gathers here at Merdeka Square and summons you. The Ops app shows a slim banner too.`,go:e=>e.cam.flyTo(e.M.square.x,e.M.square.y,1)},{text:`The weather follows your heart monitor: work calmly and the sky stays clear, rush around and the rain comes. ⛅ Weather lets you pick any weather yourself.`,go:e=>e.cam.flyTo(e.M.klcc.x,e.M.klcc.y-4,.7)},{text:`Your tools: ✋ hand · 💥 smash (we rebuild in 3 hours) · 🪨 rock · ✨ bless · 🎆 fireworks. Nothing you do here changes your data; only the green Issue button does. Enjoy KL!`}];function Tm(e,t=!1){if(!t&&a(`opsCityTour`,0))return;let n=0,r=X(`div`,`kl-tour`);r.addEventListener(`pointerdown`,e=>e.stopPropagation());let i=()=>{r.innerHTML=``;let t=wm[n];t.go&&t.go(e),Z(r,X(`div`,`who`,`👴 Tok Tan · `+(n+1)+` / `+wm.length),X(`p`,void 0,t.text),Z(X(`div`,`row`),Q(`Skip`,`sm`,s),X(`span`,`grow`),n>0?Q(`Back`,`sm`,()=>{n--,i()}):null,Q(n===wm.length-1?`Start`:`Next`,`pri sm`,()=>{n===wm.length-1?s():(n++,i())})))},s=()=>{r.remove(),o(`opsCityTour`,1)};um.appendChild(r),i()}function Em(e){let t=document.getElementById(`klBanner`);t&&(t.hidden=!e,e&&(t.textContent=e))}var Dm,Om=null,km=null,Am=!1,jm=null,Mm=null,Nm={cat:`cat`,dog:`dog`,monkey:`macaque`,chicken:`chicken`,goat:`goat`,bird:`pigeon`,hornbill:`hornbill`,cow:`cow`};function Pm(e){Dm=e,t(`focus`,e=>{e?(km=e.a,Am=!!e.eyes,Im()):Fm()}),setInterval(()=>{if(Om&&km&&jm){let e=Dm.thoughtOf(km);jm.textContent!==`💭 `+e&&(jm.textContent=`💭 `+e)}},500)}function Fm(){Om&&Om.remove(),Om=null,km=null,jm=null,Mm=null,document.body.classList.remove(`kl-eyes`)}function Im(){let e=km;if(!e)return;Om||(Om=X(`div`,`kl-focus`),Om.addEventListener(`pointerdown`,e=>e.stopPropagation()),Om.addEventListener(`wheel`,e=>e.stopPropagation()),document.getElementById(`kl`).appendChild(Om)),Om.innerHTML=``,Om.classList.toggle(`eyes`,Am),document.body.classList.toggle(`kl-eyes`,Am);let t=e.sp===`human`,r=e.sp===`bird`||e.sp===`hornbill`,i=bt().filter(t=>t.pid===e.id)[0],a=im().some(t=>t.id===e.id),s=t?e.role:Nm[e.sp]||e.sp,c=X(`div`,`hd`);Z(c,Z(X(`div`,`who`),X(`div`,`nm`,(Am?`👁 `:``)+e.n),X(`div`,`rl`,s+(e.named?` · lives near `+Lm(e.at):``)+(i?` · 👁 watching `+i.kind+` `+i.key:``))),Q(`✕`,`x`,()=>Dm.unfocus(),`Back to the city (Esc)`)),jm=X(`div`,`th`,`💭 `+Dm.thoughtOf(e));let l=X(`div`,`acts`);Z(l,Q(`💬 Ask`,`pri`,()=>{Rp(e),e.q&&setTimeout(()=>n(`ui:askAs`,{who:e,q:e.q}),50)},`Ask `+e.n+` about your work`),Am?Q(`⬆ Step back`,``,()=>Dm.setEyes(!1),`Back to following them (Esc or E)`):Q(`👁 Their eyes`,`eye`,()=>Dm.setEyes(!0),`See what `+e.n+` sees (E)`),r?Q(`🕊 Fly`,``,()=>{e.fly=3+Math.random()*2,e.glide=0,e.mode=`wander`,e.to=void 0,Dp(e.n+` takes off!`)},`Make `+e.n+` fly`):null,r?null:i?Q(`👁 Stop watching`,``,()=>{wt(e.id),e.watch=void 0,Dp(e.n+` stops watching.`),Im()}):Q(`👁 Watcher`,``,()=>{let t=sm(e,()=>Im());Om.appendChild(t)},e.n+` watches a bin, part or job for you`),Q(a?`★ Unpin`:`☆ Favourite`,``,()=>{let t=im().filter(t=>t.id!==e.id);a||t.push({id:e.id,n:e.n,role:e.role}),o(`opsCityFav`,t),Dp(a?e.n+` unpinned.`:e.n+` pinned to ★ Favourites.`),Im()})),Mm=X(`div`,`hint`,Am?`Drag to look around · wheel = lens · tap someone to jump into their eyes · Esc steps back`:`They keep walking · drag to circle round · wheel to come closer · tap empty ground or Esc to leave`),Z(Om,c,jm,l,Mm)}function Lm(e){return{square:`Merdeka Square`,library:`the library`,sentral:`KL Sentral`,hospital:`the hospital`,kltower:`KL Tower`,cityhall:`City Hall`,hq:`your HQ`,klcc:`KLCC`,petaling:`Petaling Street`,chinatown:`Chinatown`,bb:`Bukit Bintang`,stadium:`Bukit Jalil`,cmarket:`Central Market`,scrap:`the scrapyard`,m118:`Merdeka 118`,rack:`your rack`,pudu:`Pudu`,alor:`Jalan Alor`,lake:`the lake`,kampung:`the kampung`}[e]||`here`}var Rm=document.getElementById(`kl`);r.demo=/[?&]demo/.test(location.search),r.quality=a(`opsCityQ`,window.matchMedia(`(max-width: 760px)`).matches||(navigator.hardwareConcurrency||8)<=4?`low`:`medium`),r.weatherMode=a(`opsCityWx`,`auto`);var zm=Z(X(`div`,`kl-loading`),X(`b`,void 0,`VITROX OPS · KL`),X(`div`,void 0,`Building Kuala Lumpur…`));Rm.appendChild(zm);var Bm,Vm=(()=>{try{return new BroadcastChannel(`opsCity`)}catch{return null}})(),Hm=0,Um=0;async function Wm(){Bm=new xp(Rm),await Bm.init(r.quality),window.KL={city:Bm,S:r,emit:n,forceHeart:kt,demo:r.demo?d():null},kp.mount(Rm),fm(Bm,Rm),tm(Bm),Pm(Bm),pe.ritual=()=>ht(),pe.command=e=>Bm.command(e),Zm(),Dt(),setInterval(()=>window.__klT=Bm.t,100),zm.remove(),r.demo?await Km():await h()?m()?Km():Cm(()=>Km(),S):Gm()}function Gm(){let e=Z(X(`div`,`kl-lock`),X(`b`,void 0,`🏙️ KL · your rack city`),X(`div`,`note`,`Open the Ops app once on this device (it tells the city where your ISSUE SHEET script is), then come back.`),Q(`Open the Ops app`,`pri`,()=>window.open(`ops.html`,`opsApp`)));Rm.appendChild(e)}async function Km(){try{let e=await b(`boot`,[],`Loading your rack…`);if(!e||e.ok===!1){Dp(e&&e.error||`Could not load the rack.`,`bad`);return}r.rack=e.rack,r.tasks=e.tasks,r.meta=e,Um=Date.now(),i({lastSync:Date.now()}),n(`data`);let t=(e,t)=>b(e).then(e=>{e&&e.ok!==!1&&(r[t]=e,n(`data`))},()=>{});t(`fastlane`,`fl`),t(`vcommit`,`vc`),t(`lookahead`,`ahead`),ve(),Mt(),setTimeout(()=>{lm(),Tm(Bm),location.hash===`#ritual`?setTimeout(qm,900):a(`opsCityTour`,null)&&!a(`opsCityNew51`,null)&&(o(`opsCityNew51`,1),setTimeout(()=>Dp(`New in the city: tap anyone to follow them up close, then 👁 Their eyes to see what they see.`),1500))},400)}catch(e){e instanceof y||Dp(e.message,`bad`)}}function qm(){let e=ht(),t=Bm.M.square;Bm.cam.flyTo(t.x,t.y,1.2);let n=Bm.named.filter(e=>e.n===`Tok Tan`)[0],r=Qe(e);r.by=n?{n:n.n,role:n.role,sp:`human`}:null,r.q=``,Wp(r,n),e&&(_t(),Bm.setRitual(!1),Em(null),Bm.fireworks(t.x,t.y,8),Vm&&Vm.postMessage({t:`seen`}))}var Jm=!1;function Ym(){let e=r.rack&&r.rack.issueCheck,t=e&&e.closedStale||[];if(!t.length||Jm||e&&e.rulesChanged||r.demo)return;let i={};try{i=JSON.parse(localStorage.getItem(`opsClosedRe`)||`{}`)||{}}catch{i={}}let a=Date.now(),o=[],s=[];if(t.forEach(e=>{let t=e.part+`|`+e.job;i[t]&&a-i[t]<864e5||(i[t]=a,o.indexOf(e.part)===-1&&o.push(e.part),s.push(e.job+` (`+e.part+`)`))}),o.length){try{localStorage.setItem(`opsClosedRe`,JSON.stringify(i))}catch{}Jm=!0,b(`check`,[o]).then(e=>b(`rack`).then(t=>{Jm=!1,t&&t.ok!==!1&&(r.rack=t,n(`data`),Vm&&Vm.postMessage({t:`rackChanged`})),e&&e.ok!==!1&&Dp(`AOI closed `+s.join(`, `)+` after your rack issue: re-checked, so it no longer shows as needed.`)}),()=>{Jm=!1})}}function Xm(){Ym();let e=gt();Bm.setRitual(!!e),Em(e?`🔥 Crowds at Merdeka Square: `+vt(e)+` · tap to hear them`:null),Tt().forEach(e=>{let t=Bm.named.concat(Bm.PP.list).filter(t=>t.id===e.w.pid)[0];if(!t){let n=e.w.kind===`bin`?Bm.whPos[e.w.key]:null;t=Bm.PP.make(n?n.x+1.6:Bm.cam.target.x,n?n.z+2.2:Bm.cam.target.z,{n:e.w.name,role:`watcher`,keep:!0,mode:`wander`,home:n?{x:n.x+1.6,z:n.z+2.2,r:.4}:void 0}),t.id=e.w.pid,t.watch=e.w.kind+` `+e.w.key}Bm.watcherAlert(t,e.now.text),Dp(`👁 `+e.w.name+` runs to you: `+e.now.text)}),kp.isOpen&&kp.kind.indexOf(`wh:`)===0&&qp(kp.kind.slice(3))}function Zm(){t(`data`,Xm),t(`ui:warehouse`,e=>{Bm.flyToBin(e),qp(e)}),t(`ui:issue`,e=>Yp(e)),t(`ui:fly`,e=>{e.bin&&Bm.flyToBin(e.bin)}),t(`ui:lore`,()=>Up()),t(`ui:ask`,e=>{Rp(Gp(),e.q)}),t(`ui:askAs`,e=>Bp(e.q)),t(`ui:talk`,e=>{Rp(e),e.watch&&Bp(e.watch.indexOf(`bin `)===0?`what's in `+e.watch:e.watch.replace(/^part /,``).replace(/^job /,`job `))}),t(`ui:ritual`,()=>qm()),t(`ui:tour`,()=>Tm(Bm,!0)),t(`world:delivery`,e=>Bm.deliveryFrom(e.bin,e.text)),t(`rack:changed`,()=>{b(`rack`).then(e=>{e&&e.ok!==!1&&(r.rack=e,Um=Date.now(),n(`data`),Vm&&Vm.postMessage({t:`rackChanged`}))},()=>{})}),t(`freshRack`,e=>{r.rack=e,Um=Date.now()}),t(`locked`,()=>Cm(()=>Km(),S,`Your session ended. Enter the Ops PIN again.`)),t(`offline`,()=>Dp(`No connection to the ISSUE SHEET script: the city keeps running with the last data.`,`bad`)),t(`ui:app`,e=>Qm(e.a,e.args||[])),t(`ui:openApp`,()=>$m()),t(`state`,()=>{Bm&&Bm.setQuality(r.quality)});let e={};Vm&&(Vm.onmessage=t=>{let i=t.data||{};i.t===`hr`?Ot(+i.hr,!!i.vis):i.t===`data`?(i.rack&&(r.rack=i.rack),i.tasks&&(r.tasks=i.tasks),i.meta&&(r.meta=i.meta),i.fl&&(r.fl=i.fl),i.vc&&(r.vc=i.vc),Hm=Um=Date.now(),n(`data`)):i.t===`ack`?e[i.id]=!0:i.t===`ritual`&&qm()}),window.__acked=e,window.addEventListener(`storage`,e=>{if(e.key===`opsCitySeen`){let e=gt();Bm.setRitual(!!e),Em(e?`🔥 Crowds at Merdeka Square: `+vt(e)+` · tap to hear them`:null)}}),setInterval(()=>{document.hidden||r.demo||!m()||Date.now()-Hm>24e4&&Date.now()-Um>3e5&&(Um=Date.now(),b(`rack`).then(e=>{e&&e.ok!==!1&&(r.rack=e,n(`data`))},()=>{}))},6e4),setInterval(()=>{document.hidden||r.demo||!m()||b(`fastlane`).then(e=>(e&&e.ok!==!1&&(r.fl=e),b(`vcommit`))).then(e=>{e&&e.ok!==!1&&(r.vc=e),n(`data`)},()=>{})},9e5);let i=Date.now();[`pointermove`,`pointerdown`,`wheel`,`keydown`].forEach(e=>window.addEventListener(e,()=>{i=Date.now(),r.idle=!1},{passive:!0})),setInterval(()=>{r.idle=!Bm.focusA&&Date.now()-i>12e4},5e3),window.addEventListener(`beforeunload`,()=>Bm.cam.remember())}function Qm(e,t){if(r.demo){Dp(`In your real city this opens the Ops app (`+e+`). This preview has no app beside it.`);return}let n=String(Date.now())+Math.random();try{localStorage.setItem(`opsCityAct`,JSON.stringify({a:e,args:t,at:Date.now()}))}catch{}Vm&&Vm.postMessage({t:`act`,a:e,args:t,id:n}),setTimeout(()=>{if(window.__acked[n]){Dp(`Opened in the Ops app ↗`);try{window.opener&&!window.opener.closed&&window.opener.focus()}catch{}}else $m()},900)}function $m(){if(r.demo)Dp(`In your real city this button goes back to the Ops app.`);else{try{if(window.opener&&!window.opener.closed){window.opener.focus();return}}catch{}window.open(`ops.html`,`opsApp`)}}Wm();