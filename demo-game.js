(() => {
  'use strict';
  const button = (label, key) => `<button type="button" data-act="${key}">${label}</button>`;

  // Bind events only to the current article. Removing the demo releases its controls.
  function scene(host, label, graphic, controls) {
    host.innerHTML = `<div class="gd-example">
      <div class="gd-stage">${graphic}</div>
      <div class="gd-status" role="status"></div>
      <div class="gd-controls" role="group" aria-label="${label}">${controls}</div>
    </div>`;
    return (selector) => host.querySelector(selector);
  }

  // All three examples run their displayed JavaScript locally. No project source is embedded.
  function checks(host, tx, model, title, cases, context, note) {
    const passed = cases.filter((row) => row.ok).length;
    const rows = cases.map(({ input, expected, observed, ok }) => `<tr data-pass="${ok}">
      <th scope="row">${input}</th><td>${expected}</td>
      <td>${observed}${ok ? '' : tx([' (failed)', '（未通过）'])}</td>
    </tr>`);
    host.insertAdjacentHTML('beforeend', `<div class="gd-checks">
      <table>
        <caption>${tx(title)}
          <span>${passed} / ${cases.length} ${tx(['passed', '通过'])}</span>
        </caption>
        <thead><tr><th scope="col">${tx(['Input', '输入'])}</th>
          <th scope="col">${tx(['Expected', '预期'])}</th>
          <th scope="col">${tx(['Observed', '实测'])}</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
      <p>${tx(context)}</p>
      <details>
        <summary>${tx(['View the JavaScript behind the demo', '查看驱动演示的 JavaScript 代码'])}</summary>
        <p>${tx(note)}</p>
        <pre><code></code></pre>
      </details>
    </div>`);
    host.querySelector('.gd-checks code').textContent = model.toString().replace(/^  /gm, '');
  }

  function sphereBox(radius) {
    // One unit equals 100 steps on this demo's slider.
    const center = [130, 140, 0];
    const min = [-100, -100, -100];
    const max = [100, 100, 100];
    let distanceSquared = 0;
    for (let i = 0; i < 3; i++) {
      const nearest = Math.min(max[i],
        Math.max(min[i], center[i]));
      const delta = center[i] - nearest;
      distanceSquared += delta * delta;
    }
    const radiusSquared = radius * radius;
    const relation = Math.sign(
      distanceSquared - radiusSquared
    );
    return {
      distanceSquared: distanceSquared / 10000,
      relation
    };
  }

  function physics(host, tx) {
    const label = tx(['Sphere radius', '球体半径']);
    const get = scene(
      host,
      label,
      `
      <svg class="gd-sphere" viewBox="0 0 470 242" role="img" aria-label="${tx(['Slice through the sphere and box at z = 0', '球和盒体在 z = 0 的截面'])}">
        <g font-size="16" fill="#b2cbc2">
          <text x="21" y="32">Z = 0</text>
          <path d="M0 190H240V242H0" fill="#36736a" fill-opacity=".52" stroke="#7fd2bb" stroke-width="2"/>
          <text x="21" y="221" fill="#dafff4">AABB</text>
          <g transform="translate(288 126)">
            <rect class="gd-bounds" x="-80" y="-80" width="160" height="160" stroke="#80afa7" stroke-dasharray="5 4" fill="none"/>
            <circle class="gd-orb" r="80" fill="#84e9cc" fill-opacity=".24" stroke="#a0f5d2" stroke-width="2"/>
          </g>
          <path d="M240 190h48v-64" stroke="#eefff8" stroke-dasharray="4 4" fill="none"/>
          <path d="M240 190L288 126" stroke="#d7fc6b" stroke-width="2"/>
          <path d="M240 190 195 166H82M288 126 367 27H451" fill="none" stroke="#acecd7"/>
          <circle cx="240" cy="190" r="4.5" fill="#d7fc6b"/>
          <circle cx="288" cy="126" r="4" fill="#e6ffed"/>
          <g fill="#f4fffb">
            <text x="82" y="155">(1, 1, 0)</text>
            <text x="446" y="20" text-anchor="end">(1.3, 1.4, 0)</text>
            <text x="250" y="237">0.3</text><text x="297" y="169">0.4</text>
          </g>
        </g>
      </svg>`,
      `<label class="gd-slider"><span>${label}</span>
        <input type="range" min="0.4" max="0.6" value="0.5" step="0.01" aria-label="${label}">
        <strong></strong></label>
        ${[45, 50, 55].map((i) => button((i / 100).toFixed(2), i)).join('')}`,
    );
    const slider = get('input');
    const describe = (relation) => relation === 0
      ? tx(['Touching', '刚好相切'])
      : relation > 0 ? tx(['Miss', '未接触']) : tx(['Overlapping', '相交']);
    function update() {
      const n = Math.round(slider.valueAsNumber * 100);
      const radius = (n / 100).toFixed(2);
      const r = 1.6 * n;
      get('.gd-orb').setAttribute('r', r);
      for (const key of ['x', 'y', 'width', 'height']) {
        get('.gd-bounds').setAttribute(key, key.length === 1 ? -r : 2 * r);
      }
      get('strong').textContent = radius;
      slider.setAttribute('aria-valuetext', radius);
      const { distanceSquared, relation } = sphereBox(n);
      const sign = relation === 0 ? '=' : relation > 0 ? '>' : '<';
      get('.gd-status').textContent = `${describe(relation)}   ·   ${distanceSquared} ${sign} ${radius}²`;
      for (const b of host.querySelectorAll('button')) {
        b.setAttribute('aria-pressed', Number(b.dataset.act) === n);
      }
    }
    slider.oninput = update;
    for (const b of host.querySelectorAll('button')) {
      b.onclick = () => {
        slider.value = Number(b.dataset.act) / 100;
        update();
      };
    }
    update();
    const cases = [[45, 1], [50, 0], [55, -1]].map(([r, expected]) => {
      const result = sphereBox(r);
      return { input: (r / 100).toFixed(2), expected: describe(expected), observed: describe(result.relation),
        ok: result.relation === expected && result.distanceSquared === 0.25 };
    });
    checks(get('.gd-example'), tx, sphereBox, ['Corner checks', '盒角验证'], cases,
      ['The nearest point stays at (1, 1, 0). Only the sphere radius changes.',
       '最近点固定在 (1, 1, 0)，只改变球体半径。'],
      ['I recreated the geometry using integer hundredths so that the touching case is exact. For a radius of 0.50, call sphereBox(50).',
       '我用 JavaScript 独立复现这组几何计算，以百分之一为单位做整数运算，避免相切时的舍入误差。半径为 0.50 时调用 sphereBox(50)。']);
  }

  // This function is also the source shown in the article.
  function createDash() {
    let current;
    let impulses = 0;
    let protectedNow = false;
    let speed = 0;
    const states = new Map([
      ['Idle', {
        enter() {},
        exit() {}
      }],
      ['Dash', {
        enter() {
          impulses++;
          protectedNow = true;
          speed = 1;
        },
        exit() {
          protectedNow = false;
          speed = 0;
        }
      }]
    ]);

    function request(key) {
      const next = states.get(key);
      if (!next) return 'rejected';
      if (current === next) return 'unchanged';
      current?.exit();
      current = next;
      current.enter();
      return 'changed';
    }

    request('Dash');
    const read = () => ({
      running: current === states.get('Dash'),
      impulses, protectedNow, speed
    });
    return { request, read };
  }

  function dashChecks(host, tx) {
    // Run the sequence on a separate instance so the visitor can experiment freely.
    const test = createDash();
    const cases = [
      [tx(['Dash again', '再次冲刺']), 'Dash', 'unchanged', 1, true],
      [tx(['Unknown key', '未注册状态']), 'Unknown', 'rejected', 1, true],
      [tx(['Expire timer', '计时结束']), 'Idle', 'changed', 1, false],
      [tx(['Start next dash', '下次冲刺']), 'Dash', 'changed', 2, true],
    ];
    const describe = (count, shield) =>
      count + ' <span>·</span> ' + (shield ? tx(['Protected', '免伤']) : tx(['Vulnerable', '可受伤']));
    const rows = cases.map(([input, key, expected, count, shield]) => {
      const outcome = test.request(key);
      const { running, impulses, protectedNow, speed } = test.read();
      const ok = outcome === expected && impulses === count && protectedNow === shield
        && running === shield && speed === Number(shield);
      return { input, expected: describe(count, shield), observed: describe(impulses, protectedNow), ok };
    });
    checks(host, tx, createDash, ['Dash checks', '冲刺验证'], rows,
      [
        'A separate run tracks impulses and protection after each input. You trigger expiry manually and bypass controller cooldown.',
        '独立实例按顺序验证每次输入后的累计冲量次数和免伤状态。演示手动触发计时结束，省略手柄输入冷却。',
      ], [
        'I recreated the transition logic in JavaScript. The C# version throws on an unknown key. This demo returns “rejected” and keeps the active state.',
        '我用 JavaScript 独立复现了状态切换逻辑。原 C# 版本对未注册的键抛出异常，演示返回“rejected”并保留当前状态。',
      ]);
  }

  function dash(host, tx) {
    const idle = tx(['Idle', '待机']),
      active = tx(['Dash', '冲刺']);
    const get = scene(
      host,
      tx(['State requests', '状态请求']),
      `
      <svg viewBox="0 0 480 170" role="img" aria-label="${tx(['Dash state and progress', '冲刺状态与进度'])}">
        <g stroke="#42635f" stroke-width="2">
          <path d="M40 125H440"/><path d="M40 120v10m100-10v10m100-10v10m100-10v10m100-10v10"/>
        </g>
        <g class="gd-actor">
          <g class="gd-trail" fill="#8bf1d8">
            <path d="M-103-8h80v4h-80zm27 9h57v5h-57zm-56 10h102v2h-102Z" opacity=".65"/>
            <path d="M-15-30Q0-44 23-30V0L4 24Q-18 8-15-30Z" fill="#9cfeda" opacity=".3"/>
            <circle r="36" stroke="#9cfeda" stroke-width="2" fill="none"/>
          </g>
          <path fill="#d7fc6b" d="M-16-19 23 0-16 19-8 0Z"/>
          <path fill="#37545a" d="M-6-7 12 0-6 7-2 0Z"/>
        </g>
        <text class="gd-state" fill="#d7fc6b" font-size="17" x="40" y="35"/>
        <text class="gd-count" fill="#e0eeed" font-size="16" x="440" y="35" text-anchor="end"/>
      </svg>`,
      button(tx(['Dash again', '再次冲刺']), 'dash') +
        button(tx(['Unknown key', '未注册状态']), 'unknown') +
        button(tx(['Expire timer', '计时结束']), 'expire'),
    );
    const model = createDash();
    const action = get('[data-act="dash"]');
    const once = tx(['One impulse. Temporary protection is active.', '施加一次冲量，角色暂时免伤。']);
    function update(message) {
      const { running, impulses: count, protectedNow } = model.read();
      get('.gd-actor').style.transform = `translate(${running ? 254 : 425}px, 81px)`;
      get('.gd-trail').style.visibility = protectedNow ? 'visible' : 'hidden';
      get('.gd-state').textContent = running ? active : idle;
      get('.gd-count').textContent = tx(['Impulses', '累计冲量次数']) + ' × ' + count;
      get('.gd-status').textContent = message;
      action.textContent = running ? tx(['Dash again', '再次冲刺']) : tx(['Start next dash', '下次冲刺']);
      get('[data-act="expire"]').disabled = !running;
    }
    action.onclick = () => {
      if (model.request('Dash') === 'unchanged')
        return update(
          tx([
            'Already dashing. The timer continues without a second impulse.',
            '正在冲刺，保留计时进度，不重复施加冲量。',
          ]),
        );
      update(once);
    };
    get('[data-act="unknown"]').onclick = () => {
      model.request('Unknown');
      update(
        model.read().running
          ? tx(['Rejected. The dash and protection remain active.', '请求被拒，冲刺与免伤仍在生效。'])
          : tx(['Rejected. Still idle.', '请求被拒，仍处于待机。']),
      );
    };
    get('[data-act="expire"]').onclick = () => {
      model.request('Idle');
      update(
        tx([
          'Dash ended. Velocity is zero and the player can take damage.',
          '冲刺结束，速度清零，角色恢复可受伤状态。',
        ]),
      );
    };
    update(once);
    dashChecks(get('.gd-example'), tx);
  }

  function campFocus(hits, now) {
    const total = { player: 0, enemy: 0 };
    let until = 0;
    function expire(time) {
      if (time >= until) {
        total.player = 0;
        total.enemy = 0;
      }
    }
    for (const [time, side, amount] of hits) {
      if (time > now) break;
      expire(time);
      total[side] += amount;
      until = time + 20;
    }
    expire(now);
    let focus = null;
    if (now < until) {
      focus = total.enemy >= total.player
        ? 'enemy' : 'player';
    }
    return { total, focus };
  }

  function camp(host, tx) {
    const player = tx(['Player', '玩家']),
      enemy = tx(['Enemy', '敌方']);
    const hits = [[0, 'player', 12], [1, 'enemy', 8], [2, 'enemy', 7]];
    const name = (side) => side === null ? tx(['Neutral', '中立']) : side === 'player' ? player : enemy;
    const steps = [
      [
        player + ' +12',
        0,
        tx(['Player leads. The defenders focus on the player.', '玩家伤害领先，营地守卫优先对付玩家。']),
      ],
      [
        enemy + ' +8',
        1,
        tx([
          'The enemy hit refreshes aggro. The player still leads.',
          '敌方攻击刷新仇恨时间，玩家伤害仍然领先。',
        ]),
      ],
      [
        enemy + ' +7',
        2,
        tx(['The enemy takes the lead. All defenders switch focus.', '敌方累计伤害反超，守卫统一转向敌方。']),
      ],
      [
        tx(['20 s later', '20 秒后']),
        22,
        tx(['Aggro expired. Damage, targets and paths cleared.', '仇恨到期，清空累计伤害、目标与移动路径。']),
      ],
    ];
    const get = scene(
      host,
      tx(['Choose an encounter step', '选择交战阶段']),
      `
      <svg viewBox="0 0 460 212" role="img" aria-label="${tx(['Damage by faction and camp focus', '阵营伤害与营地仇恨方向'])}">
        <circle cx="230" cy="93" r="59" stroke="#749592" stroke-dasharray="4 5" fill="#a9dfcf0d"/>
        <text x="230" y="24" text-anchor="middle" font-size="15" fill="#bbd3cd">${tx(['Camp', '营地'])}</text>
        <path class="gd-routing" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
        ${[
          [230, 66],
          [209, 109],
          [251, 109],
        ]
          .map(
            ([x, y]) =>
              `<g transform="translate(${x} ${y})"><path class="gd-defender" d="M-14-13H14V2Q14 10 0 17Q-14 10-14 2Z" stroke="#d8ebe2" stroke-width="1.2"/><path d="M-7-3H7M0-9V6" stroke="#122222" stroke-width="3"/></g>`,
          )
          .join('')}
        <g text-anchor="middle" font-size="17" font-weight="600">
          ${[player, enemy]
            .map(
              (name, i) => `<g transform="translate(${i ? 395 : 65} 94)" fill="${i ? '#ffad87' : '#8ee6ce'}">
            <text y="-52">${name}</text><circle r="35" fill-opacity=".12" stroke="currentColor"/>
            <text class="gd-total${i}" y="9" font-size="28"></text>
            <rect x="-45" y="54" width="90" height="7" opacity=".2"/>
            <rect class="gd-score${i}" x="-45" y="54" height="7"/>
          </g>`,
            )
            .join('')}
        </g>
        <text class="gd-focus" x="230" y="194" text-anchor="middle" font-size="17" fill="#f4fff1"/>
      </svg>`,
      steps.map(([action], i) => button(`${i + 1}. ${action}`, i)).join(''),
    );
    function update(i) {
      const [, now, message] = steps[i];
      const { total: { player: a, enemy: b }, focus } = campFocus(hits, now);
      const color = focus === 'player' ? '#8ee6ce' : focus === 'enemy' ? '#ffad87' : '#bbc5c6';
      const target = focus === 'player' ? 105 : 355;
      [a, b].forEach((n, j) => {
        get('.gd-total' + j).textContent = n;
        get('.gd-score' + j).setAttribute('width', n * 6);
      });
      get('.gd-routing').setAttribute(
        'd',
        !focus ? '' : `M230 66L${target} 94 209 109M251 109L${target} 94`,
      );
      get('.gd-routing').setAttribute('stroke', color);
      host.querySelectorAll('.gd-defender').forEach((unit) => unit.setAttribute('fill', color));
      get('.gd-focus').textContent =
        (focus ? tx(['Focus → ', '优先阵营 → ']) : '') + name(focus);
      get('.gd-status').textContent = message;
      host.querySelectorAll('button').forEach((el, j) => el.setAttribute('aria-pressed', i === j));
    }
    host.querySelectorAll('button').forEach((el, i) => {
      el.onclick = () => update(i);
    });
    update(1);
    const cases = [
      ['12 / 8', hits, 1, 'player'],
      ['12 / 12', [[0, 'player', 12], [1, 'enemy', 12]], 1, 'enemy'],
      ['12 / 15', hits, 2, 'enemy'],
      ['+19 s', hits, 21, 'enemy'],
      ['+20 s', hits, 22, null],
    ].map(([input, sequence, now, expected]) => {
      const { focus, total } = campFocus(sequence, now);
      const ok = focus === expected && (expected !== null || total.player + total.enemy === 0);
      return { input, expected: name(expected), observed: name(focus), ok };
    });
    checks(get('.gd-example'), tx, campFocus, ['Aggro checks', '仇恨验证'], cases,
      ['Damage is listed as player / enemy. Times are measured from the last hit in the 12 / 15 encounter.',
       '伤害按玩家 / 敌方排列。计时从 12 / 15 这场交火的最后一击算起。'],
      ['I recreated the targeting rule in JavaScript. Each hit is [time in seconds, faction, damage], in chronological order.',
       '我用 JavaScript 独立复现了目标选择逻辑。每次命中按 [时间（秒）, 阵营, 伤害] 记录，按时间顺序传入。']);
  }

  function cards(host, tx) {
    const icons = [
      'M20 4 34 10V21Q33 31 20 37Q7 31 6 21V10ZM20 11V30M12 19H28',
      'M23 3 7 23H19L16 37 34 16H21Z',
      'M4 23 20 7 36 23M4 35 20 19 36 35',
    ];
    const card = tx(['Card', '卡片']);
    const get = scene(
      host,
      tx(['Card controls', '卡片操作']),
      `
      <div class="gd-cards" role="group" aria-label="${tx(['Choose a card with the arrow keys', '用方向键切换卡片'])}">
        ${icons
          .map(
            (d, i) => `<button class="gd-card" type="button">
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="${d}" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linejoin="round"/></svg>
          ${card} ${'ABC'[i]}</button>`,
          )
          .join('')}
      </div>`,
      button(tx(['← Left', '← 向左']), 'left') +
        button(tx(['Right →', '向右 →']), 'right') +
        button(tx(['Confirm', '确认']), 'confirm') +
        button(tx(['Reopen', '重新打开']), 'reopen'),
    );
    const items = Array.from(host.querySelectorAll('.gd-card'));
    let current = 1;
    function select(index) {
      if (!items[index]) return;
      current = index;
      items.forEach((b, i) => {
        b.setAttribute('aria-pressed', i === current);
        b.tabIndex = i === current ? 0 : -1;
      });
      get('[data-act="left"]').disabled = current === 0;
      get('[data-act="right"]').disabled = current === 2;
      get('.gd-status').textContent = tx(['Focus → ', '当前焦点 → ']) + card + ' ' + 'ABC'[current];
    }
    function confirm() {
      get('.gd-status').textContent = tx(['Confirmed → ', '已确认 → ']) + card + ' ' + 'ABC'[current];
    }
    items.forEach((item, i) => {
      item.onclick = (event) => {
        select(i);
        if (event.detail === 0) confirm();
      };
    });
    get('.gd-example').onkeydown = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      select(current + (event.key === 'ArrowLeft' ? -1 : 1));
      items[current].focus({ preventScroll: true });
    };
    get('[data-act="left"]').onclick = () => select(current - 1);
    get('[data-act="right"]').onclick = () => select(current + 1);
    get('[data-act="confirm"]').onclick = confirm;
    get('[data-act="reopen"]').onclick = () => select(1);
    select(1);
  }

  Object.assign(window.noteDemos, {
    'physics-system': physics,
    'state-machine': dash,
    'neutral-camps': camp,
    'ui-system': cards,
  });
})();
