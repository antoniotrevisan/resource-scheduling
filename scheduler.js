/* Pure calendar rules; usable in browser and Node.js. */
(function(root){
  'use strict';
  const day = s => { if(typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) throw Error('Data inválida'); const d=new Date(s+'T00:00:00Z'); if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s) throw Error('Data inválida'); return +d; };
  const date = n => new Date(n).toISOString().slice(0,10);
  function addDays(s,n){return date(day(s)+n*86400000)}
  function validate(data){
    if(!data || !Array.isArray(data.people)||!Array.isArray(data.events)) throw Error('Snapshot inválido');
    const ids=new Set(), ev=new Set();
    for(const p of data.people){if(!p.id||!p.name||!p.team||ids.has(p.id)) throw Error('Colaborador inválido ou duplicado');ids.add(p.id);}
    for(const e of data.events){if(!e.id||ev.has(e.id)||!ids.has(e.personId)||!['allocation','vacation','unavailable'].includes(e.type)||day(e.end)<=day(e.start)||!e.title) throw Error('Evento inválido ou duplicado');ev.add(e.id);}
    return data;
  }
  function active(events,id,d){day(d);return events.filter(e=>e.personId===id && e.start<=d && d<e.end);}
  function status(events){const allocations=events.filter(e=>e.type==='allocation').length; const away=events.some(e=>e.type!=='allocation'); if(allocations>1||(allocations&&away))return 'conflict'; if(events.some(e=>e.type==='vacation'))return 'vacation'; if(away)return 'unavailable'; return allocations?'allocated':'available';}
  function snapshot(data,d,team='') {validate(data); day(d); const rows=data.people.filter(p=>!team||p.team===team).map(p=>{const events=active(data.events,p.id,d);return {...p,events,status:status(events)}});const counts={allocated:0,available:0,vacation:0,unavailable:0,conflict:0};rows.forEach(r=>counts[r.status]++);return {rows,counts,total:rows.length};}
  function week(data,start,team=''){validate(data);return Array.from({length:7},(_,i)=>({date:addDays(start,i),...snapshot(data,addDays(start,i),team)}));}
  function upcoming(data,start,days=14,team=''){validate(data);const end=addDays(start,days); const people=new Map(data.people.filter(p=>!team||p.team===team).map(p=>[p.id,p]));return data.events.filter(e=>people.has(e.personId)&&e.start>=start&&e.start<end&&e.type==='allocation').sort((a,b)=>a.start.localeCompare(b.start)||a.id.localeCompare(b.id)).map(e=>({...e,person:people.get(e.personId).name}));}
  const api={addDays,validate,active,status,snapshot,week,upcoming}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Scheduler=api;
})(typeof globalThis!=='undefined'?globalThis:this);
