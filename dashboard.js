'use strict';
const $=id=>document.getElementById(id), S=Scheduler;
const labels={allocated:'Alocado',available:'Disponível',vacation:'Férias',unavailable:'Indisponível',conflict:'Conflito'};
let data=S.validate(SAMPLE_DATA); const fmt=d=>d.split('-').reverse().join('/');
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function cell(row,text){const c=el('td',text);row.append(c);return c;}
function tag(s){return el('span',labels[s],`tag ${s}`);}
function replace(id,items){$(id).replaceChildren(...items);}
function teams(){replace('team',[new Option('Todas',''),...[...new Set(data.people.map(p=>p.team))].sort().map(t=>new Option(t,t))]);}
function render(){const d=$('day').value,t=$('team').value;if(!d)return;const snap=S.snapshot(data,d,t), w=S.week(data,d,t);
replace('cards',[['Total',snap.total],...Object.entries(snap.counts).map(([k,v])=>[labels[k],v])].map(([k,v])=>{const c=el('div',undefined,'card');c.append(el('div',k,'label'),el('div',String(v),'value'));return c;}));
replace('rows',snap.rows.map(r=>{const tr=el('tr');cell(tr,r.name);cell(tr,r.team);cell(tr).append(tag(r.status));cell(tr,r.events.map(e=>e.title).join(' · ')||'—');return tr;}));
const head=el('tr');head.append(el('th','Colaborador'));w.forEach(x=>head.append(el('th',fmt(x.date).slice(0,5))));replace('week-head',[head]);
replace('week-body',snap.rows.map((r,i)=>{const tr=el('tr');cell(tr,r.name);w.forEach(x=>{const c=cell(tr);c.className='weekcell';c.append(tag(x.rows[i].status));});return tr;}));
replace('upcoming',S.upcoming(data,d,14,t).map(e=>{const tr=el('tr');[fmt(e.start),fmt(e.end),e.person,e.title].forEach(x=>cell(tr,x));return tr;}));}
function ref(){return data.referenceDate||new Date().toISOString().slice(0,10);}
$('day').value=ref();teams();render();$('day').onchange=render;$('team').onchange=render;$('prev').onclick=()=>{$('day').value=S.addDays($('day').value||ref(),-1);render();};$('next').onclick=()=>{$('day').value=S.addDays($('day').value||ref(),1);render();};$('reset').onclick=()=>{$('day').value=ref();render();};$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{try{const f=$('file').files[0];if(!f)return;const candidate=S.validate(JSON.parse(await f.text()));if(candidate.referenceDate)S.addDays(candidate.referenceDate,0);data=candidate;teams();$('day').value=ref();render();$('message').className='muted';$('message').textContent='Snapshot importado: '+f.name;}catch(e){$('message').className='error';$('message').textContent='Importação rejeitada: '+e.message;}finally{$('file').value='';}};
