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
      const result =
        n === 50
          ? tx(['Touching', '刚好相切'])
          : n < 50
            ? tx(['Miss', '未接触'])
            : tx(['Overlapping', '相交']);
      const sign = n === 50 ? '=' : n < 50 ? '>' : '<';
      get('.gd-status').textContent = `${result}   ·   0.25 ${sign} ${radius}²`;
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
    let running = true,
      count = 1;
    const action = get('[data-act="dash"]');
    const once = tx(['One impulse. Temporary protection is active.', '施加一次冲量，角色暂时免伤。']);
    function update(message) {
      get('.gd-actor').style.transform = `translate(${running ? 254 : 425}px, 81px)`;
      get('.gd-trail').style.visibility = running ? 'visible' : 'hidden';
      get('.gd-state').textContent = running ? active : idle;
      get('.gd-count').textContent = tx(['Impulses', '累计冲量次数']) + ' × ' + count;
      get('.gd-status').textContent = message;
      action.textContent = running ? tx(['Dash again', '再次冲刺']) : tx(['Start next dash', '下次冲刺']);
      get('[data-act="expire"]').disabled = !running;
    }
    action.onclick = () => {
      if (running)
        return update(
          tx([
            'Already dashing. The timer continues without a second impulse.',
            '正在冲刺，保留计时进度，不重复施加冲量。',
          ]),
        );
      count++;
      running = true;
      update(once);
    };
    get('[data-act="unknown"]').onclick = () =>
      update(
        running
          ? tx(['Rejected. The dash and protection remain active.', '请求被拒，冲刺与免伤仍在生效。'])
          : tx(['Rejected. Still idle.', '请求被拒，仍处于待机。']),
      );
    get('[data-act="expire"]').onclick = () => {
      running = false;
      update(
        tx([
          'Dash ended. Velocity is zero and the player can take damage.',
          '冲刺结束，速度清零，角色恢复可受伤状态。',
        ]),
      );
    };
    update(once);
  }

  function camp(host, tx) {
    const player = tx(['Player', '玩家']),
      enemy = tx(['Enemy', '敌方']);
    const steps = [
      [
        player + ' +12',
        12,
        0,
        tx(['Player leads. The defenders focus on the player.', '玩家伤害领先，营地守卫优先对付玩家。']),
      ],
      [
        enemy + ' +8',
        12,
        8,
        tx([
          'The enemy hit refreshes aggro. The player still leads.',
          '敌方攻击刷新仇恨时间，玩家伤害仍然领先。',
        ]),
      ],
      [
        enemy + ' +7',
        12,
        15,
        tx(['The enemy takes the lead. All defenders switch focus.', '敌方累计伤害反超，守卫统一转向敌方。']),
      ],
      [
        tx(['Timeout', '脱战']),
        0,
        0,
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
      const [, a, b, message] = steps[i];
      const color = a > b ? '#8ee6ce' : b > a ? '#ffad87' : '#bbc5c6';
      const target = a > b ? 105 : 355;
      [a, b].forEach((n, j) => {
        get('.gd-total' + j).textContent = n;
        get('.gd-score' + j).setAttribute('width', n * 6);
      });
      get('.gd-routing').setAttribute(
        'd',
        a === b ? '' : `M230 66L${target} 94 209 109M251 109L${target} 94`,
      );
      get('.gd-routing').setAttribute('stroke', color);
      host.querySelectorAll('.gd-defender').forEach((unit) => unit.setAttribute('fill', color));
      get('.gd-focus').textContent =
        a === b ? tx(['Neutral', '中立']) : tx(['Focus → ', '优先阵营 → ']) + (a > b ? player : enemy);
      get('.gd-status').textContent = message;
      host.querySelectorAll('button').forEach((el, j) => el.setAttribute('aria-pressed', i === j));
    }
    host.querySelectorAll('button').forEach((el, i) => {
      el.onclick = () => update(i);
    });
    update(1);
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
