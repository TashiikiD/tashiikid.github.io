// The illustrations are small mechanisms, not quantitative simulation outputs.
(() => {
  const root = document.getElementById('sky-round');
  const find = selector => root.querySelector(selector);
  const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const track = (d, color = 'aqua', weight = 1) =>
    `<path class="sky-pipe" d="${d}"/><path class="sky-flow ${color}" d="${d}" stroke-width="${weight === 2 ? 4 : 2.3}"/>`;
  const scene = content => `<svg aria-hidden="true" class="sky-scene" viewBox="0 0 300 178" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${content}</svg>`;
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" class="sky-cloud">
    <path d="M0 24Q-7 12 8 9C13 -7 38 -6 41 7Q55 3 59 16Q74 13 75 24Z" fill="#214a53" stroke="#89c7cf"/>
    <path d="M10 15q4-6 10-5m4-5q5-2 10 1" stroke="#b0dcda"/></g>`;
  const moon = `<circle cx="229" cy="34" r="17" fill="#ffbd79"/><circle cx="236" cy="28" r="16" fill="#0d323a"/>`;
  const basin = `<path d="M110 135H190L181 161H119Z" fill="#0c212c" stroke="#c6dcbb" stroke-width="2"/>
    <path d="M115 145Q124 142 136 145T160 145T185 145L180 158H120Z" fill="#4ab7bc"/>
    <path d="M126 149h19m14 4h13" stroke="#c5ffed" stroke-width="2"/>`;
  const mist = () => scene(`
    ${moon}${cloud(32,36,0.92)}${cloud(189,55,0.72)}
    <g stroke="#92d3cd" stroke-width="1.5" class="sky-wind">
      ${repeat(5,i=>`<path d="M${12+i%3*9} ${70+i*10}q20 -4 44 0t58 0"/>`)}
    </g>
    <g stroke="#ffca88" stroke-width="3"><path d="M100 26v100M199 26v100M98 35Q150 56 201 35M100 103Q150 124 199 103"/></g>
    <g stroke="#92e8cd" stroke-width="1" opacity=".84">
      ${repeat(8,i=>`<path d="M${107+i*12} ${38+9*Math.sin(i*.45)}v67"/>`)}
      ${repeat(6,i=>`<path d="M100 ${45+i*10}q50 21 99 0"/>`)}
    </g>
    ${track('M120 69v41l30 16')}${track('M180 69v41l-30 16')}${track('M150 85v51')}${basin}
  `);
  const rain = () => scene(`
    ${cloud(68,15,1.18)}${cloud(140,7,1.4)}
    <g stroke="#8ee4fe" stroke-width="2" class="sky-rain">
      ${repeat(13,i=>`<path d="M${75+i*13} ${47+i%3*4}l-7 34"/>`)}
    </g>
    <path d="M46 67V151M254 67V151" stroke="#d7b883" stroke-width="4"/>
    <path d="M45 70Q150 129 255 70L166 128H134Z" fill="#ce855a" stroke="#f9d195" stroke-width="2"/>
    <path d="M72 85L138 125M228 85L162 125M120 100L146 127M180 100L154 127" stroke="#ffd098" stroke-width="2"/>
    ${track('M51 70Q105 101 149 101V138')}${track('M249 70Q195 101 151 101V138')}${basin}
  `);
  const dew = () => scene(`
    ${moon}
    <g stroke="#76c9ac" stroke-width="2.5">
      ${repeat(3,i=>`<g transform="translate(${[76,150,224][i]} ${[122,95,122][i]})">
        <path d="M0 0v-57" />
        <path d="M0-25Q-42 -19 -48-61Q-4 -65 0-25M0-42Q4-83 39-78Q39-43 0-42" fill="#217766"/>
        <path d="M-38 -54L0 -25M28 -69L0 -42" stroke="#adf4b8"/>
        <circle r="4" cy="-26" fill="#9df6ff" stroke="#dbfafa" class="sky-dew" style="animation-delay:-${i*.66}s"/>
      </g>`)}
    </g>
    ${track('M76 113v8l53 15')}${track('M150 93v43')}${track('M224 113v8l-53 15')}${basin}
  `);
  const house = `<g stroke="#ffd298" stroke-width="2.5">
    <path fill="#995738" d="M45 114l-22 18h6v21h32v-21h6Z"/>
    <path d="M23 132l22-18 22 18M38 153v-14h10v14"/><path d="M53 136v5" stroke="#ffed9e" stroke-width="4"/></g>`;
  const orchard = `<g stroke="#a8e5a6" stroke-width="2.5">
    <path fill="#236653" d="M255 141Q226 145 232 115Q258 112 255 141M256 130Q256 107 278 110Q277 132 256 130Z"/>
    <path d="M255 154v-24l14-12m-14 23-15-17m-3 30h36"/></g>`;
  function network(left, right, bank) {
    return scene(`
      <g stroke="#548587" stroke-dasharray="2 5"><path d="M45 105V33h70M255 102V33h-70"/></g>
      ${track('M119 55H57Q45 55 45 67v38','gold',left)}
      ${track('M181 55h62q12 0 12 12v35','mint',right)}
      ${bank ? track('M150 70v36','aqua',bank) : ''}
      <g stroke="#9be4f2" stroke-width="2">
        <path d="M116 18v40q0 10 34 10t34-10V18" fill="#0b2630"/>
        <path d="M119 35q30 12 62 0v22q-29 14-62 0Z" fill="#288a9e" stroke="none"/>
        <ellipse cx="150" cy="18" rx="34" ry="8" fill="#204d5c"/>
        <path d="M119 35q30 12 62 0"/>
      </g>
      ${house}${orchard}
      ${bank ? '<g transform="translate(15 -12) scale(.9)">'+basin+'</g>' : ''}
      <g fill="#cdf1e8" text-anchor="middle" font-weight="600" font-size="16">
        <text x="45" y="172">Homes</text><text x="255" y="172">Gardens</text>
        ${bank ? '<text x="150" y="151">Reserve</text>' : ''}
      </g>
      <g fill="#effaec" text-anchor="middle" font-size="17" font-weight="600">
        <text x="80" y="81">${left}</text><text x="220" y="81">${right}</text>
        ${bank ? '<text x="166" y="95">'+bank+'</text>' : ''}
      </g>`);
  }
  // The workshop asks for a game about planning ahead for dry weather.
  const questions = [
    {
      id: 'home', title: 'Where should the village live?', undo: 'Hard to reverse',
      prompt: 'Players need to see how today’s choices affect the next dry spell.',
      recommend: () => 'island',
      options: [
        {
          id: 'island', title: 'A floating island', summary: 'Build a permanent village on one crag.',
          pro: 'Deep cisterns fit inside the rock.',
          con: 'Hauling water uphill takes work.',
          opens: 'Reservoir upgrades as the town grows.',
          closes: 'Moving the village to wetter skies.',
          reason: ['Long-term planning', 'The waterline shows the effects of past decisions.'],
          art: () => '<img loading="lazy" width="1152" height="648" src="island.webp" alt="A terraced village on a floating crag, with waterfalls trailing into the clouds.">'
        },
        {
          id: 'fleet', title: 'An airship fleet', summary: 'Move the village with the weather.',
          pro: 'Crews can steer into a rain front.',
          con: 'Heavy tanks displace other cargo.',
          opens: 'Route scouting and trade between ships.',
          closes: 'A permanent stone reservoir.',
          reason: ['Exploration', 'A course change can turn a bad forecast into a new route.'],
          art: () => '<img loading="lazy" width="1152" height="648" src="fleet.webp" alt="A convoy of garden airships with striped balloons and lanterns at dusk.">'
        }
      ]
    },
    {
      id: 'water', title: 'How should the village collect water?', undo: 'Hard to reverse',
      prompt: 'The collector determines which weather matters and how much storage the village needs.',
      recommend: () => picked('home') === 'fleet' ? 'fog' : 'rain',
      options: [
        {
          id: 'fog', title: 'Fog nets', summary: 'Comb droplets out of passing mist.',
          pro: 'Light mesh takes little space.',
          con: 'Still air stops the flow.',
          opens: 'A wind puzzle about net placement.',
          closes: 'Collecting from still air on calm nights.',
          reason: () => picked('home') === 'fleet'
            ? ['Mobile collectors', 'The fleet can chase mist without losing much deck space.']
            : ['Wind puzzles', 'Small changes in net angle can boost the catch.'],
          art: mist
        },
        {
          id: 'rain', title: 'Rain sails', summary: 'Funnel downpours into tanks.',
          pro: 'A storm can refill a large tank.',
          con: 'Little arrives between storms.',
          opens: 'Seasonal storage and spillways.',
          closes: 'Daily refills in a rainless season.',
          reason: () => picked('home') === 'fleet'
            ? ['Cargo puzzles', 'Each storm forces a decision about what to carry.']
            : picked('home') === 'island'
            ? ['Seasonal storage', 'The island’s deep cisterns can bank a whole downpour.']
            : ['Seasonal storage', 'Big refill events make storage decisions easy to see.'],
          art: rain
        },
        {
          id: 'dew', title: 'Dew gardens', summary: 'Collect dew on broad leaves at night.',
          pro: 'Cool nights yield water without rain.',
          con: 'Warm nights bring little dew.',
          opens: 'New collector beds grown from cuttings.',
          closes: 'Cutting irrigation without risking supply.',
          reason: ['Feedback loops', 'Plants need water today to collect more tomorrow.'],
          art: dew
        }
      ]
    },
    {
      id: 'drought', title: 'Where should the last four barrels go?', undo: 'Easy to revise',
      prompt: 'Saving any barrels for tomorrow means cutting back now.',
      recommend: () => picked('water') === 'dew' ? 'crops' : 'reserve',
      options: [
        {
          id: 'all', title: 'Meet today’s needs', summary: 'Two each, none saved.',
          pro: 'Everyone gets a full share.',
          con: 'The tank empties tonight.',
          opens: 'A full harvest if the rain returns.',
          closes: 'A safety margin if tomorrow stays dry.',
          reason: ['A guaranteed refill', 'Both groups can avoid rationing until the next delivery.'],
          art: () => network(2,2,0)
        },
        {
          id: 'homes', title: 'Protect households', summary: 'Two for homes, one for crops, one saved.',
          pro: 'Every household gets enough.',
          con: 'Young plants may wilt.',
          opens: 'A barrel for emergency drinking water.',
          closes: 'Full irrigation of every crop bed.',
          reason: ['Public trust', 'A dependable ration gives families a reason to trust the council.'],
          art: () => network(2,1,1)
        },
        {
          id: 'crops', title: 'Protect the harvest', summary: 'One for homes, two for crops, one saved.',
          pro: 'All plants stay watered.',
          con: 'Families ration immediately.',
          opens: 'A harvest of water-intensive crops.',
          closes: 'Full household rations today.',
          reason: () => picked('water') === 'dew'
            ? ['Dew collectors', 'Protecting these plants also safeguards tomorrow’s water.']
            : ['Harvest season', 'One dry day could cost a season of food.'],
          art: () => network(1,2,1)
        },
        {
          id: 'reserve', title: 'Stretch the reserve', summary: 'One each, two saved.',
          pro: 'Two barrels remain at dawn.',
          con: 'Both groups go short today.',
          opens: 'Another day on the same rations.',
          closes: 'A full ration for either group today.',
          reason: () => picked('water') === 'dew'
            ? ['Hardy collector plants', 'If half rations keep them alive, the spare water can cover another night.']
            : ['Uncertain weather', 'A second day of supply buys time for the weather to change.'],
          art: () => network(1,1,2)
        }
      ]
    }
  ];

  const fields = [['Pros', 'pro'], ['Cons', 'con'], ['Opens', 'opens'], ['Closes', 'closes']];
  const guidance = option => typeof option.reason === 'function' ? option.reason() : option.reason;
  function picked(id) {
    const index = questions.findIndex(q => q.id === id);
    const a = answers[index];
    return a.custom ? undefined : questions[index].options[a.pick]?.id;
  }

  function card(q, option, i) {
    const a = answers[step];
    const best = q.recommend() === option.id;
    const [fit, reason] = guidance(option);
    return `<label>
      <input type="radio" name="sky-${q.id}" value="${option.id}" ${!a.custom && a.pick === i ? 'checked' : ''}>
      <span class="sky-art">${option.art()}</span>
      <span class="sky-caption">
        <b>${option.title}</b><span>${option.summary}</span>
        <span class="sky-facts">${fields.map(([name, key]) =>
          `<span><strong>${name}</strong><span>${option[key]}</span></span>`).join('')}</span>
        <span class="sky-advice ${best ? 'sky-best' : ''}">
          <span><strong>Best for</strong><span>${fit}</span></span>
          <span><strong>Why</strong><span>${reason}</span></span>
        </span>
      </span>
    </label>`;
  }
  const answers = questions.map(() => ({ pick: null, note: '', custom: false, disputed: false }));
  const panel = find('#sky-panel');
  const heading = find('#sky-question');
  const next = find('#sky-next');
  const back = find('#sky-back');
  const clear = find('#sky-clear');
  const motion = find('#sky-motion');
  const steps = Array.from(root.querySelectorAll('[data-step]'));
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let step = 0;

  function syncMotion() {
    root.classList.toggle('sky-paused', paused);
    motion.textContent = paused ? 'Play diagrams' : 'Pause diagrams';
  }
  motion.onclick = () => { paused = !paused; syncMotion(); };
  preference.addEventListener('change', () => { paused = preference.matches; syncMotion(); });

  function answer(i) {
    const {pick, custom, note} = answers[i];
    if (custom) return note.trim() ? note : null;
    return questions[i].options[pick]?.title ?? null;
  }

  function progress() {
    steps.forEach((button, index) => {
      const done = index < questions.length && answer(index) !== null;
      button.classList.toggle('sky-done', done);
      button.setAttribute('aria-label', button.textContent + (done ? ', answered' : ''));
      if (index === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    const count = questions.filter((_, i) => answer(i) !== null).length;
    find('#sky-progress').textContent = (step === 3 ? 'Decision brief' : 'Question 0' + (step + 1)) + ' · ' + count + '/3 answered';
    root.classList.toggle('sky-picked', step !== 3 && answer(step) !== null);
    if (step === 3) return;
    const a = answers[step];
    clear.hidden = a.pick === null && !a.custom;
    next.textContent = answer(step) === null ? 'Leave open →' : ['Next · Water →', 'Next · Drought →', 'Review brief →'][step];
    if (a.custom && !a.note.trim()) next.textContent = 'Add your answer →';
  }

  function context(i) {
    const start = ['The island has deep cisterns, but only the right weather fills them.',
      'The fleet can chase weather, but every collector must fit on deck.'];
    const failure = ['Still air has left the fog nets dry.', 'The storms have passed and the rain sails are dry.', 'A string of warm nights has left the leaves dry.'];
    if (i === 1 && !answers[0].custom) return start[answers[0].pick] ?? questions[i].prompt;
    if (i === 2 && !answers[1].custom) return failure[answers[1].pick] ?? 'No new water arrives today.';
    return questions[i].prompt;
  }

  function drawQuestion() {
    const q = questions[step];
    const a = answers[step];
    heading.textContent = q.title;
    panel.innerHTML = `
      <div class="sky-judgment">
        <p><strong>Premise</strong> ${context(step)}</p>
        ${step === 2 ? '<p><strong>Daily need</strong> Two barrels for homes and two for gardens.</p>' : ''}
        <p><strong>Reversibility</strong> ${q.undo}</p>
        <p><strong>Agent pick</strong> ${q.options.find(o => o.id === q.recommend()).title}</p>
      </div>
      <fieldset class="sky-options sky-${q.id}" aria-labelledby="sky-question">
        ${q.options.map((option, i) => card(q, option, i)).join('')}
      </fieldset>
      <details class="sky-notes">
        <summary>Question the premise or add your own answer</summary>
        <label><input type="checkbox" id="sky-dispute">I disagree with this premise</label>
        <label for="sky-note">What would you change or question?</label>
        <textarea id="sky-note" rows="3" maxlength="800"></textarea>
        <label><input type="checkbox" id="sky-own">Use this note as my answer</label>
      </details>`;
    const note = find('#sky-note');
    const own = find('#sky-own');
    const picks = Array.from(panel.querySelectorAll('[type=radio]'));
    note.value = a.note;
    own.checked = a.custom;
    const dispute = find('#sky-dispute');
    dispute.checked = a.disputed;
    dispute.onchange = () => { a.disputed = dispute.checked; };
    find('.sky-notes').open = a.custom || a.disputed || a.note.length > 0;
    note.oninput = () => { a.note = note.value; note.setCustomValidity(''); progress(); };
    picks.forEach((input, index) => {
      input.onchange = () => {
        a.pick = index;
        a.custom = own.checked = false;
        note.setCustomValidity('');
        progress();
      };
    });
    own.onchange = () => {
      a.custom = own.checked;
      note.setCustomValidity('');
      picks.forEach((input, i) => { input.checked = !a.custom && i === a.pick; });
      if (a.custom) note.focus();
      progress();
    };
    clear.onclick = () => {
      a.pick = null;
      a.custom = own.checked = false;
      picks.forEach(input => { input.checked = false; });
      note.setCustomValidity('');
      progress();
      picks[0].focus();
    };
  }

  function comparison() {
    const supply = ['still air', 'a week without rain', 'warm nights'][answers[1].pick];
    const stress = !answers[1].custom && supply ? supply : 'a week without fresh water';
    const other = picked('drought') === 'all' ? 'Save two barrels' : 'Spend all four barrels today';
    return [
      ['Starting water', 'Four barrels in each run'],
      ['Conditions', stress],
      ['Run A', answer(2) ?? 'Meet today’s needs'],
      ['Run B', answer(2) === null ? 'Save two barrels' : other],
      ['Track', 'Household shortages'],
      ['Track', 'Crop losses']
    ];
  }

  function drawBrief() {
    heading.textContent = 'Your sky village brief';
    panel.innerHTML = `<p class="sky-premise">Review your choices, then save a copy to share with an agent. Open questions travel with the brief.</p>
      <ol class="sky-review"></ol>
      <div class="sky-test"><b>Proposed experiment</b><dl></dl></div>
      <button id="sky-copy" type="button">Copy brief</button>
      <span role="status" id="sky-status"></span>
      <textarea id="sky-manual" readonly hidden aria-label="Brief to copy"></textarea>`;
    const lines = ['# Sky village · Visual design round v1', ''];
    function addRows(list, items) {
      for (const [name, value] of items) {
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = name;
        description.textContent = value;
        list.append(term, description);
        lines.push('- **' + name + '** — ' + value.replaceAll('\n', '\n  '));
      }
    }
    questions.forEach((q, i) => {
      const a = answers[i];
      const title = answer(i) ?? 'Open for discussion';
      const choice = !a.custom ? q.options[a.pick] : null;
      const best = q.options.find(o => o.id === q.recommend());
      const row = document.createElement('li');
      row.innerHTML = `<div><span class="label">Q${i+1} · ${steps[i].textContent}</span><b></b></div>
        <button type="button" aria-label="Edit ${q.id} decision">Edit</button><dl></dl>`;
      row.querySelector('b').textContent = title;
      row.querySelector('button').onclick = () => go(i);
      find('.sky-review').append(row);
      lines.push('## Q' + (i + 1) + ' · ' + q.title, '', '- **Your decision** — ' + title.replaceAll('\n', '\n  '));
      const details = [];
      if (!a.custom && a.note.trim()) details.push(['Your note', a.note]);
      if (a.disputed) details.push(['Premise disputed', context(i)]);
      if (choice) {
        details.push(['Rule', choice.summary], ...fields.map(([name,key]) => [name,choice[key]]));
        details.push(['Best for', guidance(choice)[0]]);
        if (choice !== best) details.push(['Why choose it', guidance(choice)[1]]);
      }
      details.push(['Agent recommendation', best.title], ['Reason', guidance(best)[1]]);
      addRows(row.querySelector('dl'), details);
      lines.push('');
    });
    lines.push('## Proposed experiment', '');
    addRows(find('.sky-test dl'), comparison());
    lines.push('', 'Design discussion only. No changes have been applied.');
    const text = lines.join('\n');
    find('#sky-copy').onclick = async () => {
      const status = find('#sky-status');
      const manual = find('#sky-manual');
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Copied';
        manual.hidden = true;
      } catch {
        manual.value = text;
        manual.hidden = false;
        manual.focus();
        manual.select();
        status.textContent = 'Select and copy the text below.';
      }
    };
    next.onclick = () => {
      const a = document.createElement('a');
      a.download = 'sky-village-brief.md';
      a.href = URL.createObjectURL(new Blob([text], {type:'text/markdown;charset=utf-8'}));
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      find('#sky-status').textContent = 'Brief prepared for download.';
    };
  }

  function go(target, initial = false) {
    if (!initial && (target === 3 || (target === step + 1 && answers[step]?.custom))) {
      const missing = answers.findIndex((a, i) => (target === 3 || i === step) && a.custom && !a.note.trim());
      if (missing >= 0) {
        if (step !== missing) go(missing);
        const note = find('#sky-note');
        find('.sky-notes').open = true;
        note.setCustomValidity('Enter your idea or uncheck “Use this note as my answer”.');
        note.reportValidity();
        return;
      }
    }
    step = target;
    motion.hidden = step !== 1 && step !== 2;
    back.hidden = step === 0;
    clear.hidden = step === 3;
    if (step === 3) {
      next.textContent = 'Save brief ↓';
      drawBrief();
    } else {
      drawQuestion();
      next.onclick = () => go(step + 1);
    }
    progress();
    if (!initial) {
      heading.focus({preventScroll:true});
      root.scrollIntoView({block:'start', behavior:'instant'});
    }
  }
  steps.forEach((button, i) => { button.onclick = () => go(i); });
  back.onclick = () => go(step - 1);
  syncMotion();
  go(0, true);
  root.hidden = false;
})();
