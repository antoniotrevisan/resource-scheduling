/* Entirely synthetic data. End dates are exclusive, as in all-day calendar events. */
const SAMPLE_DATA={
  referenceDate:'2026-11-23',
  people:[{id:'p1',name:'Marina Costa',team:'Implantação'},{id:'p2',name:'Lucas Lima',team:'Implantação'},{id:'p3',name:'Beatriz Rocha',team:'Implantação'},{id:'p4',name:'Rafael Silva',team:'Suporte'},{id:'p5',name:'Camila Alves',team:'Suporte'},{id:'p6',name:'André Souza',team:'Suporte'},{id:'p7',name:'Julia Melo',team:'Dados'},{id:'p8',name:'Pedro Reis',team:'Dados'}],
  events:[
    {id:'e1',personId:'p1',type:'allocation',title:'Projeto Aurora',start:'2026-11-23',end:'2026-11-26'},
    {id:'e2',personId:'p2',type:'allocation',title:'Projeto Horizonte',start:'2026-11-23',end:'2026-11-25'},
    {id:'e3',personId:'p3',type:'vacation',title:'Férias',start:'2026-11-23',end:'2026-11-28'},
    {id:'e4',personId:'p4',type:'allocation',title:'Projeto Vértice',start:'2026-11-24',end:'2026-11-27'},
    {id:'e5',personId:'p5',type:'unavailable',title:'Indisponível',start:'2026-11-23',end:'2026-11-24'},
    {id:'e6',personId:'p7',type:'allocation',title:'Projeto Aurora',start:'2026-11-23',end:'2026-11-26'},
    {id:'e7',personId:'p7',type:'allocation',title:'Projeto Horizonte',start:'2026-11-23',end:'2026-11-24'},
    {id:'e8',personId:'p8',type:'allocation',title:'Projeto Vértice',start:'2026-11-26',end:'2026-11-28'},
    {id:'e9',personId:'p6',type:'allocation',title:'Projeto Aurora',start:'2026-11-30',end:'2026-12-03'}
  ]
};
