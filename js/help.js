// help.js - naslag: foutcodes, led- en pieppatronen van de print, met oorzaken en oplossingen.
// Vaste tekst, dus ook zonder verbinding en zonder internet te lezen.
// Bron: firmware 0.3.11 (ui.c, control.c fault_code(), blupair.c), DIP-profielen 0.3.13. Wijzigt de firmware een patroon,
// werk dan dit bestand bij.
// IMeTech Engineering, project 5008

// LED1 knippert bij een fout n keer (0,2 s aan, 0,2 s uit) en pauzeert dan 1 s. Bij meer fouten
// tegelijk toont de led alleen de bovenste uit deze lijst (volgorde = voorrang in de firmware).
export const FAULT_HELP = [
  { n: 5, name: 'Blokkade of te vroeg gestopt',
    what: 'De motorstroom was te hoog (blokkade), of de motor schakelde ruim voor de geleerde looptijd af.',
    causes: ['Koepel klemt of er zit iets in de weg', 'Gevoeligheid te streng ingesteld', 'Kalibratie past niet meer (andere motor, slag of last)'],
    fix: 'Controleer de koepel. Niets aan de hand: speel de rit af op de tab Kalibratie, zet de gevoeligheid lager of kalibreer opnieuw. Verdwijnt na een rit die goed in de eindstand komt.' },
  { n: 4, name: 'Stroom na STOP',
    what: 'Na het stoppen liep er nog meer dan 100 mA. De print blokkeert alle bewegingen.',
    causes: ['Relais blijft kleven', 'Bedrading M1 fout aangesloten', 'Stroommeting klopt niet (fout in de print)'],
    fix: 'Maak de print spanningsloos en controleer de bedrading van M1. Wis daarna de fouten. Komt het terug: foutlog exporteren en IMeTech bellen.' },
  { n: 3, name: 'Maximale looptijd',
    what: 'De motor schakelde niet zelf af binnen de toegestane tijd: 120 s zonder kalibratie, met kalibratie 1,5x de geleerde looptijd plus 5 s.',
    causes: ['Koepel haalt de eindstand niet', 'Motor schakelt in de eindstand niet zelf af', 'Looptijd is veranderd sinds de kalibratie'],
    fix: 'Controleer of de koepel de eindstand haalt. Is de looptijd veranderd, kalibreer dan opnieuw. Verdwijnt na een rit die goed in de eindstand komt.' },
  { n: 6, name: 'Accu te laag',
    what: 'De accuspanning in rust is onder de ingestelde drempel. OPEN is geblokkeerd tot de accu weer boven de vrijgavedrempel komt.',
    causes: ['Accu leeg, lader of zonnepaneel levert niet', 'Drempels passen niet bij het accutype', 'Slechte verbinding naar de accu'],
    fix: 'Laad de accu en controleer lader of zonnepaneel. Controleer accutype en drempels bij Instellingen. Verdwijnt vanzelf.' },
  { n: 7, name: 'Temperatuur te hoog',
    what: 'De processor is warmer dan de ingestelde grens. De print start geen motor.',
    causes: ['Print in de volle zon of in een te warme kast', 'Grens te laag ingesteld'],
    fix: 'Laat de print afkoelen. Verdwijnt vanzelf.' },
  { n: 2, name: 'Inschakelduur motor',
    what: 'De motor heeft te lang gedraaid binnen het ingestelde venster (KSA S12: 180 s per 600 s). OPEN is geblokkeerd; DICHT en STOP werken wel.',
    causes: ['Veel ritten kort na elkaar (testen, duurtest)'],
    fix: 'Wachten. Verdwijnt vanzelf als de motor is afgekoeld.' },
  { n: 8, name: 'Geen motorstroom of nulpunt stroomsensor',
    what: 'De motor werd aangestuurd vanuit de andere eindstand maar er liep geen stroom, of de stroomsensor gaf in rust geen geldige waarde.',
    causes: ['Motor niet aangesloten op M1, stekker los of draadbreuk', 'Motor defect', 'Stroomsensor defect (fout in de print)'],
    fix: 'Controleer motor en bedrading. In de app zie je welke van de twee het is. "Geen motorstroom" verdwijnt na een goede rit; het nulpunt wis je met Fouten wissen. Komt het nulpunt terug: IMeTech bellen.' },
  { n: 9, name: 'DIP-stand of loopstroom klopt niet',
    what: 'De loopstroom was minder dan de helft of meer dan het dubbele van de kalibratie van dit profiel. Firmware tot en met 0.3.12 geeft deze code ook bij DIP 1 uit en 2 aan (toen een gereserveerde stand).',
    causes: ['DIP 1 en 2 passen niet bij het aantal motoren', 'DIP omgezet na het kalibreren (elk profiel heeft een eigen kalibratie)', 'Andere motor of last dan bij het kalibreren'],
    fix: 'DIP 1+2: beide uit = 1 motor, alleen 2 aan = 2 motoren zonder M-COM, alleen 1 aan = twinmotor, beide aan = 3 motoren + M-COM. Klopt de DIP-stand, kalibreer dit profiel dan opnieuw. Blijft staan tot je de fouten wist (of de print herstart).' },
];

export const LED1_HELP = [
  ['Uit', 'Rust, alles in orde. De print slaapt zuinig en luistert naar de afstandsbediening.'],
  ['Kort flitsje, 1x per seconde', 'Servicevenster open (5 minuten na de servicetoets): de app kan verbinden.'],
  ['Snel knipperen (5x per seconde)', 'Koppelmodus: de print zoekt een afstandsbediening of wacht op een knopdruk.'],
  ['Gelijkmatig knipperen (0,2 s aan, 0,2 s uit), zonder pauze', 'Waarschuwing: de koepel sluit over 5 s automatisch (regen of accu, met DIP 4 aan). De buzzer piept 5x mee.'],
  ['n keer knipperen, dan 1 s pauze', 'Foutcode n: zie de lijst Foutcodes hierboven.'],
  ['1 s continu aan', 'Duurtest gestart (met 3 piepjes).'],
];

export const EXT_HELP = [
  ['Uit', 'Rust, geen fout.'],
  ['Continu aan', 'De motor loopt.'],
  ['Knippert (0,5 s aan, 0,5 s uit)', 'Er staat een fout. Welke fout zie je aan LED1 op de print of in de app.'],
];

export const BEEP_HELP = [
  ['2 korte piepjes', 'Servicetoets ingedrukt: het servicevenster is 5 minuten open en de print zoekt 60 s naar een knop in koppelmodus. Ook: afstandsbediening of gateway is gekoppeld.'],
  ['1 heel kort tikje', 'De app verbindt of verbreekt de verbinding.'],
  ['1 lange piep (0,4 s)', 'Opdracht geweigerd. Oorzaken: DIP 4 aan en de knop niet vastgehouden, accu te laag (OPEN), inschakelduur bereikt (OPEN), temperatuur te hoog, fout "Stroom na STOP", of de eindtest is actief.'],
  ['1 extra lange piep (0,8 s)', 'Zelf koppelen: de print heeft de knop gevonden. Druk nu 1x op een knop van de afstandsbediening.'],
  ['3 korte piepjes', 'Knop koppelen mislukt (probeer opnieuw: servicetoets, dan de knop 4x kort indrukken en bij de print houden). Samen met 1 s LED1 aan: duurtest gestart.'],
  ['5 lange piepen', 'Waarschuwing: de koepel sluit over 5 s automatisch (regen of accu, met DIP 4 aan).'],
];

// DIP-schakelaars op de print (control.c read_dip): 1+2 motorprofiel, 3 12 V-uitgang, 4 dodemans
export const DIP_PROFILE_HELP = [
  ['1 uit, 2 uit', '1 motor.'],
  ['1 aan, 2 uit', 'Twinmotor.'],
  ['1 uit, 2 aan', '2 motoren zonder M-COM (firmware 0.3.13 en nieuwer). Met oudere firmware is dit een gereserveerde stand: de print gedraagt zich dan als 1 motor en geeft foutcode 9x.'],
  ['1 aan, 2 aan', '3 motoren + M-COM.'],
];
export const DIP_OTHER_HELP = [
  ['DIP 3 aan', '12 V-uitgang (CN2) in gebruik: de uitgang staat aan. Bij een te lage accu schakelt de print hem uit. De 24 V-uitgang stel je in de app in (Instellingen), niet met een DIP.'],
  ['DIP 3 uit', '12 V-uitgang uit.'],
  ['DIP 4 aan', 'Dodemansbediening: OPEN en DICHT werken alleen zolang de knop wordt vastgehouden (afstandsbediening, bedrade ingang of app); loslaten is STOP. Een korte druk wordt geweigerd met 1 lange piep.'],
  ['DIP 4 uit', 'Gewone bediening: één druk en de koepel loopt zelf door tot de eindstand.'],
];
export const DIP_NOTES = [
  'De print leest de DIP-schakelaars bij het opstarten en daarna elke 2 seconden, maar alleen als de motor stilstaat. Herstarten is niet nodig. Een wijziging komt in het foutlog ("DIP gewijzigd").',
  'Elk motorprofiel (DIP 1+2) heeft een eigen kalibratie en gevoeligheid. Zet je DIP 1 of 2 om, dan geldt de kalibratie van dat andere profiel; is die er nog niet, kalibreer dan opnieuw.',
  'Bij de update naar firmware 0.3.13 blijven de kalibraties van 1 motor, twinmotor en 3 motoren staan. Het profiel 2 motoren is nieuw en moet je eenmalig kalibreren.',
  'Past de loopstroom niet bij de kalibratie van het gekozen profiel (minder dan de helft of meer dan het dubbele), dan geeft de print foutcode 9x. Meestal staat DIP 1+2 dan niet goed voor het aantal motoren.',
  'Met DIP 4 aan: kalibreren in de app kan niet (de motor moet zelf uitlopen), via de Shelly-gateway werkt alleen STOP, de duurtest opent niet, en automatisch sluiten bij regen of lage accu gebeurt alleen als "Automatisch sluiten met DIP 4" aan staat (dan met 5 s waarschuwing: 5 piepen).',
  'Zet DIP 4 dus uit om te kalibreren en zet hem daarna terug in de stand voor de klant.',
];

export const APP_ONLY_HELP = [
  ['Regensensor ontbreekt', 'Gereserveerde melding; firmware 0.3.11 zet hem nog niet.'],
  ['Watchdog-herstart', 'Gereserveerde melding; firmware 0.3.11 zet hem nog niet.'],
  ['Geen toegang / Alleen met IMeTech-code', 'De functie vraagt de IMeTech-code (tab Instellingen, Toegang). Na 3 foute codes: verbinding verbreken en opnieuw verbinden.'],
  ['Ongeldige waarde', 'De print weigert een instelling die buiten het toegestane bereik ligt. Er is niets opgeslagen.'],
  ['Print is bezig', 'De motor loopt of de eindtest is actief. Stop de motor en probeer opnieuw.'],
  ['Geen antwoord van de print', 'De verbinding is weggevallen of te zwak. Ga dichter bij de print staan en verbind opnieuw.'],
];

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const table = (rows) => `<div class="help-table">${rows.map(([a, b]) => `<div class="help-row"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;

// activeCodes: led-codes van fouten die nu op de verbonden print staan (worden gemarkeerd)
export function renderHelp(root, activeCodes = [], dip = null) {
  const dipNow = dip === null ? '' : `<p class="note">Deze print nu: DIP 1 ${dip & 1 ? 'aan' : 'uit'}, 2 ${dip & 2 ? 'aan' : 'uit'}, 3 ${dip & 4 ? 'aan' : 'uit'}, 4 ${dip & 8 ? 'aan' : 'uit'}.</p>`;
  const faults = FAULT_HELP.map((f) => `<details class="help-fault${activeCodes.includes(f.n) ? ' active' : ''}"${activeCodes.includes(f.n) ? ' open' : ''}>
      <summary><span class="help-n">${f.n}x</span><span>${esc(f.name)}${activeCodes.includes(f.n) ? ' <em>(nu actief)</em>' : ''}</span></summary>
      <p>${esc(f.what)}</p>
      <p class="muted small-text">Mogelijke oorzaken</p><ul>${f.causes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <p class="muted small-text">Wat te doen</p><p>${esc(f.fix)}</p>
    </details>`).join('');
  root.innerHTML = `
    <div class="panel"><h3>Foutcodes (LED1 op de print)</h3>
      <p class="muted small-text">Bij een fout knippert LED1 een aantal keer en pauzeert dan 1 seconde. Tel de knippers. Staan er meer fouten tegelijk, dan toont de led alleen de bovenste uit deze lijst; de app toont ze allemaal (tab Live). Tik op een regel voor oorzaken en oplossing.</p>
      ${faults}
    </div>
    <div class="panel"><h3>DIP-schakelaars</h3>${dipNow}
      <p class="muted small-text">DIP 1 en 2: motorprofiel</p>${table(DIP_PROFILE_HELP)}
      <p class="muted small-text">DIP 3 en 4</p>${table(DIP_OTHER_HELP)}
      <p class="muted small-text">Goed om te weten</p><ul class="steps">${DIP_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    </div>
    <div class="panel"><h3>LED1 op de print</h3>${table(LED1_HELP)}</div>
    <div class="panel"><h3>Externe led</h3>${table(EXT_HELP)}</div>
    <div class="panel"><h3>Piepjes</h3>${table(BEEP_HELP)}</div>
    <div class="panel"><h3>Meldingen in de app</h3>${table(APP_ONLY_HELP)}
      <p class="muted small-text">Fouten wissen: tab Instellingen, Print. Foutlog: tab Log. Geldt voor firmware 0.3.11.</p></div>`;
}

// foutbits uit de status naar de led-code die de print laat zien (zelfde voorrang als de firmware)
export function ledCodes(faults) {
  const out = [];
  if (faults & 1) out.push(5);
  if (faults & 4) out.push(4);
  if (faults & 2) out.push(3);
  if (faults & 16) out.push(6);
  if (faults & 256) out.push(7);
  if (faults & 64) out.push(2);
  if (faults & (8 | 512)) out.push(8);
  if (faults & 128) out.push(9);
  return out;
}
