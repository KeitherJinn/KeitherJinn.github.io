(() => {
  // Illustrative, local examples. No files, audio, or external services are used.
  function panel(host, tx, title, contents) {
    host.innerHTML = `<div class="td-panel">
      <div class="td-title">${tx(title)}<span class="td-tag">${tx(['Example', '示例'])}</span></div>
      ${contents}
      <div class="td-result" role="status"></div>
    </div>`;
    return (selector) => host.querySelector(selector);
  }

  function options(host, labels, update) {
    host.setAttribute('role', 'group');
    host.innerHTML = labels.map((label) => `<button type="button">${label}</button>`).join('');
    const buttons = [...host.children];
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      update(index);
    }
    buttons.forEach((button, i) => (button.onclick = () => select(i)));
    select(0);
  }

  function crates(host, tx) {
    const $ = panel(
      host,
      tx,
      ['Place 12 crates inside the marked area', '在指定区域内放置 12 个箱子'],
      `
      <div class="td-visual">
        <svg viewBox="0 0 400 166" class="td-drawing" aria-hidden="true">
          <rect x="37" y="8" width="326" height="150" rx="3" fill="#8ce0ce0d" stroke="#8ce0ce" stroke-dasharray="6 4"/>
          <g class="td-crates"></g>
        </svg>
        <div class="td-row"><span class="td-label">${tx(['White dot = pivot', '白点表示轴心'])}</span><span class="td-count"></span></div>
      </div>
      <div class="td-actions"></div>`,
    );
    options(
      $('.td-actions'),
      [tx(['Fit pivots', '轴心在内']), tx(['Fit whole crates', '整个箱子在内'])],
      (fit) => {
        let inside = 0;
        $('.td-crates').innerHTML = Array.from({ length: 12 }, (_, index) => {
          // The mesh extends 9 units left and 27 units right of the pivot.
          const x = 56 + (index % 4) * (fit ? 92 : 100);
          const y = 35 + Math.floor(index / 4) * 48;
          const valid = x - 9 >= 37 && x + 27 <= 363;
          if (valid) inside++;
          const color = valid ? '#8ce0ce' : '#ffab77';
          return `<g transform="translate(${x} ${y})" stroke="${color}" stroke-width="1.45">
          <rect x="-9" y="-18" width="36" height="36" rx="2" fill="${valid ? '#18413c' : '#673730'}"/>
          <path d="M-5-14H23V14H-5Z M-5-14 23 14 M-5 14 23-14" fill="none" opacity=".75"/>
          <circle r="3.6" fill="#fff" stroke="#0c1519"/>
        </g>`;
        }).join('');
        $('.td-count').textContent = tx([`${inside}/12 fully inside`, `${inside}/12 个完整入界`]);
        $('.td-result').textContent = fit
          ? tx([
              'Allowing for the offset pivot keeps every edge inside the rectangle.',
              '考虑轴心偏移后，所有箱子的边缘都在矩形范围内。',
            ])
          : tx([
              'All 12 pivots fit, but the three orange crates cross the right edge.',
              '12 个轴心都在界内，但右侧三个橙色箱子越过了边界。',
            ]);
      },
    );
  }

  function timing(host, tx) {
    const seconds = tx(['s', ' 秒']);
    function run(label, wait) {
      return `<div class="td-row">${tx(label)}<span class="td-count">${80 + wait}${seconds}</span></div>
        <div class="td-track"><span class="td-wait" style="width:${wait / 1.2}%">${wait}${seconds}</span>
        <span class="td-drive">80${seconds}</span></div>`;
    }
    const $ = panel(
      host,
      tx,
      ['Same route, different wait', '相同路线，不同等待时间'],
      `
      <div class="td-visual">
        <div class="td-key"><span>${tx(['Waiting', '等待'])}</span><span>${tx(['Driving', '行驶'])}</span></div>
        ${run(['Run A', '任务 A'], 40)}
        <div class="td-run"></div>
      </div>
      <label class="td-range">${tx(['Run B wait', '任务 B 等待'])}
        <input type="range" min="0" max="40" value="10" step="1"><span class="td-count"></span>
      </label>`,
    );
    const slider = $('input');
    function update() {
      const wait = Number(slider.value);
      const saved = 40 - wait;
      const percent = Number(((saved / 120) * 100).toFixed(1));
      $('.td-run').innerHTML = run(['Run B', '任务 B'], wait);
      if (wait < 20) $('.td-run .td-wait').textContent = '';
      $('.td-range .td-count').textContent = wait + seconds;
      slider.setAttribute('aria-valuetext', wait + seconds);
      $('.td-result').textContent = tx([
        `Run B saves ${saved}s (${percent}%). Both drives take 80s. Only the wait changed.`,
        `任务 B 节省了 ${saved} 秒（${percent}%）。两次行驶都用了 80 秒，变化只来自等待时间。`,
      ]);
    }
    slider.oninput = update;
    update();
  }

  function audio(host, tx) {
    function cue(release) {
      const name = release ? tx(['Release', '释放']) : tx(['Wind-up', '蓄力']);
      const bars = Array.from({ length: 42 }, (_, i) => {
        const envelope = release ? Math.exp(-i / 17) : Math.sin(i / 28);
        const amplitude = 1 + 12 * envelope * (0.7 + 0.3 * Math.sin(i * 7.3));
        return `M${i * 3 + 1} ${14 - amplitude}v${2 * amplitude}`;
      }).join('');
      return `<span class="td-cue ${release ? 'td-release' : ''}">${name}
        <svg class="td-wave" aria-hidden="true" viewBox="0 0 126 28" preserveAspectRatio="none">
          <path d="${bars}" stroke="currentColor" stroke-width="1.75"/>
        </svg></span>`;
    }
    const first = cue(false),
      second = cue(true);
    const arrow = '<span aria-hidden="true">→</span>';
    const $ = panel(
      host,
      tx,
      ['Cue order', '音效时序'],
      `
      <div class="td-visual">
        <div class="td-label">${tx(['Ready first → ready last', '先加载完成 → 后加载完成'])}</div>
        <div class="td-audio">${second}${arrow}${first}</div>
        <div class="td-label">${tx(['Playback order', '播放顺序'])}</div>
        <div class="td-audio td-playback"></div>
      </div>
      <div class="td-actions"></div>`,
    );
    options(
      $('.td-actions'),
      [tx(['Preserve sequence', '保持技能顺序']), tx(['Play when ready', '就绪即播放'])],
      (immediate) => {
        $('.td-playback').innerHTML = immediate ? second + arrow + first : first + arrow + second;
        $('.td-result').textContent = immediate
          ? tx([
              'The release cue plays before the wind-up because its asset finishes loading first.',
              '释放音更早加载完成，因此会先于蓄力音播放。',
            ])
          : tx([
              'The release cue waits for the wind-up. Both assets can load in parallel.',
              '释放音等到蓄力音播放后才响起。两份资源仍然可以并行加载。',
            ]);
      },
    );
  }

  function cleanup(host, tx) {
    const refs = [
      ['Playlist A', '歌单 A'],
      ['Playlist B', '歌单 B'],
      ['Live queue', '当前队列'],
      ['Saved queue', '已保存队列'],
      ['Pending undo', '待撤销操作'],
    ];
    const $ = panel(
      host,
      tx,
      ['Can the app remove this track?', '这首歌可以清理吗？'],
      `
      <div class="td-visual">
        <div class="td-row"><div class="td-file">
          <svg viewBox="0 0 26 30" aria-hidden="true"><path d="M3 1H16L23 8V29H3Z M16 1V8H23 M12 21V13L18 11" stroke="currentColor" stroke-width="1.7" fill="none"/><ellipse cx="9.5" cy="21" rx="3.5" ry="2.6" fill="currentColor"/></svg>
          Orbit.mp3 <span class="td-label">4 MB</span></div><span class="td-count"></span>
        </div>
        <div class="td-actions td-refs">${refs.map((label) => `<button type="button" class="td-chip">${tx(label)}</button>`).join('')}</div>
      </div>
      <div class="td-actions">
        <button type="button" class="td-primary td-scan">${tx(['Scan', '扫描'])}</button>
        <button type="button" class="td-confirm" hidden>${tx(['Confirm', '确认清理'])}</button>
        <button type="button" class="td-cancel" hidden>${tx(['Cancel', '取消'])}</button>
        <button type="button" class="td-reset">${tx(['Reset', '重置'])}</button>
      </div>`,
    );
    const controls = [...$('.td-refs').children];
    const active = new Set();
    let pending, removed;
    function update(message) {
      controls.forEach((button, index) => {
        button.setAttribute('aria-pressed', String(active.has(index)));
        button.disabled = removed;
      });
      $('.td-count').textContent = removed
        ? tx(['Removed', '已清理'])
        : tx([`${active.size} reference${active.size === 1 ? '' : 's'}`, `${active.size} 处引用`]);
      $('.td-scan').disabled = removed || pending;
      $('.td-confirm').hidden = $('.td-cancel').hidden = !pending;
      $('.td-result').textContent = tx(message);
    }
    const ready = ['No references remain. Scan to check the file.', '所有引用已解除，可以尝试扫描。'];
    const inUse = [
      'Select or clear references above, then scan. Any remaining reference protects this file.',
      '点击上方按钮添加或解除引用，再尝试扫描。只要还有一处引用，文件就会保留。',
    ];
    const estimate = [
      '4 MB eligible. Try adding a queue reference before confirming to test the second scan.',
      '预计可清理 4 MB。试试在确认前把曲目加回队列，观察二次扫描结果。',
    ];
    controls.forEach(
      (button, index) =>
        (button.onclick = () => {
          if (active.has(index)) active.delete(index);
          else active.add(index);
          if (pending && active.size)
            update([
              'The estimate is now stale. Confirm to run a fresh scan.',
              '估算后出现了新引用，点击确认会再次扫描。',
            ]);
          else update(pending ? estimate : active.size ? inUse : ready);
        }),
    );
    $('.td-scan').onclick = () => {
      pending = !active.size;
      update(
        pending
          ? estimate
          : ['0 MB eligible. A reference still needs this track.', '可清理 0 MB。曲目仍被引用。'],
      );
      if (pending) $('.td-confirm').focus({ preventScroll: true });
    };
    $('.td-confirm').onclick = () => {
      pending = false;
      removed = !active.size;
      update(
        removed
          ? [
              'Second scan passed. The example removes one file and reclaims 4 MB.',
              '二次扫描通过。示例清理了一个文件，释放 4 MB。',
            ]
          : [
              'Second scan found a new reference. The file stays in place.',
              '二次扫描发现新引用，文件已保留。',
            ],
      );
      $('.td-reset').focus({ preventScroll: true });
    };
    $('.td-cancel').onclick = () => {
      pending = false;
      update(['Cancelled. The track is still available.', '已取消清理，曲目仍在。']);
      $('.td-scan').focus({ preventScroll: true });
    };
    function reset() {
      active.clear();
      active.add(2);
      pending = removed = false;
      update(inUse);
    }
    $('.td-reset').onclick = reset;
    reset();
  }

  Object.assign(window.noteDemos, {
    'unity-scene-tools': crates,
    'robotics-deployment': timing,
    'fmod-playback': audio,
    cleanup,
  });
})();
