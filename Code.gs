/** Optional Google Apps Script adapter. Use only with calendars you are authorized to access. */
const CONFIG = { rosterSheet: 'Equipe', outputSheet: 'Snapshot', timezone: 'America/Sao_Paulo', days: 30 };
function gerarSnapshot() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Use um projeto vinculado a uma planilha.');
  const sheet = ss.getSheetByName(CONFIG.rosterSheet);
  if (!sheet) throw new Error('Crie a aba Equipe com id, nome, equipe, calendarId.');
  const values = sheet.getDataRange().getDisplayValues();
  if (values[0].join(',') !== 'id,nome,equipe,calendarId') throw new Error('Cabeçalho incorreto.');
  const now = new Date();
  const start = Utilities.formatDate(now, CONFIG.timezone, 'yyyy-MM-dd');
  const endDate = new Date(now.getTime() + CONFIG.days * 86400000);
  const end = Utilities.formatDate(endDate, CONFIG.timezone, 'yyyy-MM-dd');
  const people = [], events = [], seen = new Set();
  for (const [id, name, team, calendarId] of values.slice(1)) {
    if (![id,name,team,calendarId].some(Boolean)) continue;
    if (![id,name,team,calendarId].every(Boolean) || seen.has(id)) throw new Error('Linha incompleta ou id repetido.');
    seen.add(id);
    const cal = CalendarApp.getCalendarById(calendarId);
    if (!cal) throw new Error('Calendário inacessível: ' + id);
    if (cal.getTimeZone() !== CONFIG.timezone || Session.getScriptTimeZone() !== CONFIG.timezone) throw new Error('Configure o mesmo fuso nos calendários e no projeto.');
    people.push({id,name,team});
    const records = cal.getEvents(new Date(start+'T00:00:00-03:00'), new Date(end+'T00:00:00-03:00'));
    for (const e of records) {
      if (!e.isAllDayEvent()) continue;
      const from = Utilities.formatDate(e.getAllDayStartDate(), CONFIG.timezone, 'yyyy-MM-dd');
      const to = Utilities.formatDate(e.getAllDayEndDate(), CONFIG.timezone, 'yyyy-MM-dd');
      const title = e.getTitle();
      const match = title.match(/^\[(ALOCACAO|FERIAS|INDISPONIVEL)\]\s*(.*)$/i);
      if (!match) continue;
      const type = {ALOCACAO:'allocation',FERIAS:'vacation',INDISPONIVEL:'unavailable'}[match[1].toUpperCase()];
      // Export only explicitly tagged events. Calendar IDs and raw event IDs are excluded.
      events.push({id:id+'-'+events.length,personId:id,type,title:match[2]||match[1],start:from,end:to});
    }
  }
  const json = JSON.stringify({referenceDate:start,people,events});
  if (json.length > 49000) throw new Error('Snapshot grande demais para uma célula; reduza a janela.');
  // Publish only after every calendar has been read successfully.
  const output = ss.getSheetByName(CONFIG.outputSheet) || ss.insertSheet(CONFIG.outputSheet);
  output.getRange('A1').setValue(json);
  return 'Snapshot atualizado: '+people.length+' colaboradores, '+events.length+' eventos.';
}
