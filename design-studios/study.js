const select = selector => document.querySelector(selector);
const day = select('#day');
const results = select('.results');
let data;

function scenario() {
  const storage = select('[name=storage]:checked').value === 'bank';
  const release = storage ? Number(select('[name=release]:checked').value) : 0;
  return {storage, release};
}

function preview() {
  const {storage, release} = scenario();
  select('#follow').hidden = !storage;
  select('#follow').disabled = !storage;
  select('#node').textContent = storage ? 'Storage' : 'River';
  select('#draft').textContent = storage
    ? 'Store six units each wet day. Release up to ' + release + ' per dry day. Compare habitat flow and full demand against a river without storage.'
    : 'Let the whole inflow pass downstream. Skip the release decision and repeat the reference run to check the model.';
  results.hidden = true;
}

function simulate({storage, release}) {
  let reserve = 0;
  return Array.from({length:9}, (_, i) => {
    const inflow = i < 3 ? 12 : 0;
    const stored = storage && inflow ? 6 : 0;
    const released = inflow ? 0 : Math.min(reserve, release);
    reserve += stored - released;
    return {day:i+1, inflow, reserve, flow:inflow-stored+released, reference:inflow};
  });
}

function inspect() {
  const index = Number(day.value) - 1;
  const row = data.days[index];
  select('#date').textContent = 'day ' + row.day;
  select('#reading').textContent = 'Day ' + row.day + ' · ' + row.reserve + ' stored · ' + row.flow + ' flowing downstream · ' + row.reference + ' in the reference. ' +
    (row.flow >= 6 ? 'Both thresholds met.' : row.flow >= 3 ? 'Habitat minimum met. Settlement below full demand.' : 'Neither threshold met.');
  const x = 48 + index * 57;
  select('#cursor').setAttribute('x', x - 23);
}

function run() {
  const rule = scenario();
  const days = simulate(rule);
  const dry = days.slice(3);
  const habitat = dry.filter(r => r.flow >= 3).length;
  const full = dry.filter(r => r.flow >= 6).length;
  data = {model:'River workshop v1', brief:select('#draft').textContent, rule, days, habitat, full};
  select('#outcome').textContent = habitat + ' of 6 dry days meet the habitat minimum';
  select('#result').textContent = 'The settlement gets its full six units on ' + full + ' dry days. ' + (rule.storage ?
    (rule.release === 3 ? 'The reserve lasts the entire dry spell, but the settlement always falls short.' : 'The reserve runs out after day 6. For the last three days, the river runs dry.') :
    'The two runs match. You let the entire surplus pass downstream during the wet season.');
  select('#variant').textContent = rule.storage ? 'Your rule · release ' + rule.release : 'Your rule · no storage';
  const bars = days.map((row, i) => {
    const x = 48 + i * 57;
    return `<rect x="${x-17}" y="${194-row.reference*13}" width="15" height="${row.reference*13}" fill="var(--mint)"/>
      <rect x="${x+2}" y="${194-row.flow*13}" width="15" height="${row.flow*13}" fill="var(--orange)"/>
      <text x="${x}" y="218">${row.day}</text>`;
  }).join('');
  select('#chart').innerHTML = `<svg viewBox="0 0 545 228" role="img" aria-label="Downstream flow each day. Daily numbers are in the table below.">
    <text x="105" y="19">Wet days</text><text x="361" y="19">Dry days</text>
    <rect id="cursor" width="46" height="194" y="31" rx="6" fill="#ffffff1a"/>
    ${[0,3,6,12].map(v => `<text x="11" y="${199-v*13}">${v}</text><path d="M26 ${194-v*13}h505" stroke="#fff4" stroke-dasharray="3 3"/>`).join('')}
    <path d="M190 30v166" stroke="#fff5"/>${bars}</svg>`;
  select('tbody').innerHTML = days.map(r => `<tr><th scope="row">${r.day}</th><td>${r.inflow}</td><td>${r.reserve}</td><td>${r.flow}</td><td>${r.reference}</td></tr>`).join('');
  day.value = 4;
  inspect();
  results.hidden = false;
  results.focus({preventScroll:true});
  results.scrollIntoView({block:'start'});
}

select('#save').onclick = () => {
  const sample = data.days[Number(day.value)-1];
  const record = {...data, selected:sample, unit:'water units per day for flows, water units for reserve', assumption:'All flow passes downstream. No consumption or losses.', threshold:{habitat:3, demand:6}};
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(record,null,2)], {type:'application/json'}));
  link.download = 'river-reading-day-' + sample.day + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

select('.questions').addEventListener('change', preview);
select('#run').onclick = run;
day.addEventListener('input', inspect);
preview();
select('.lab').hidden = false;

const copy = document.querySelector('#copy');
const feedback = document.querySelector('.feedback');
const manual = document.querySelector('#manual');
copy.hidden = false;
copy.onclick = async () => {
  try {
    const response = await fetch('Studio-Agent-Brief.md');
    if (!response.ok) throw new Error('Unavailable');
    const text = await response.text();
    try {
      await navigator.clipboard.writeText(text);
      manual.hidden = true;
      feedback.textContent = 'Brief copied. Replace the bracketed fields with your project details.';
    } catch {
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
      feedback.textContent = 'Select and copy the brief below.';
    }
  } catch {
    feedback.textContent = 'Couldn’t load the brief. Use Download brief to save the file instead.';
  }
};
