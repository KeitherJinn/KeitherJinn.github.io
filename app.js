'use strict';

const el = (id) => document.getElementById(id);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const mobile = matchMedia('(max-width: 760px)');
const navIds = ['home', 'work', 'resume', 'skills', 'engineering', 'notes'];
const navIcons = ['home', 'pad', 'brief', 'school', 'cube', 'writing'];
const detail = el('detail');
const reelDialog = el('showreel');
const reelVideo = el('reel-video');
const projectsById = new Map(projects.map((p) => [p.id, p]));
const postsById = new Map(notes.map((n) => [n.id, n]));
const storedLanguage = () => {
  try {
    return localStorage.getItem('dw-language');
  } catch {
    return null;
  }
};
const preferred = storedLanguage();
const browserLang = navigator.languages?.[0] || navigator.language || 'en';
let lang = ['en', 'zh'].includes(preferred) ? preferred : /^zh(?:-|$)/i.test(browserLang) ? 'zh' : 'en';
const tx = (pair) => pair[lang === 'zh' ? 1 : 0];
const t = () => copy[lang];
let filter = 0;
let opener = null;
let readingPosition = null;

let reelStatus = '';
const copyTimers = new WeakMap();

function combo(key, before, after) {
  return (icons[before] || '') + t()[key] + (icons[after] || '');
}

function translateUI() {
  const c = t();
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = tx([
    'Daoming Wang — Gameplay Programmer & Software Engineer',
    'Daoming Wang · 游戏玩法程序员与软件工程师',
  ]);
  all('[data-roles]').forEach((node) => {
    const [game, software] = c.occupation.split(' / ');
    node.innerHTML = `<span>${game}</span><span class="role-divider"> / </span><span>${software}</span>`;
  });
  all('[data-label]').forEach((n) => (n.textContent = c[n.dataset.label]));
  all('[data-aria]').forEach((n) => n.setAttribute('aria-label', c[n.dataset.aria]));
  all('[data-icon]').forEach((n) => (n.innerHTML = icons[n.dataset.icon]));
  all('[data-combo]').forEach((n) => {
    const [before, key, after] = n.dataset.combo.split(' ');
    n.innerHTML = combo(key, before, after);
  });
  all('[data-language]').forEach((n) => {
    n.setAttribute('aria-label', tx(['切换到中文', 'Switch to English']));
    n.innerHTML =
      n.id === 'language'
        ? icons.globe + tx(['English <span>/</span> 中文', '中文 <span>/</span> English'])
        : tx(['中文', n.id === 'mobile-language' ? 'EN' : 'English']);
  });
  all('[data-email],[data-send]').forEach((n) => {
    n.href = 'mailto:' + emailAddress;
    if (n.hasAttribute('data-email')) n.textContent = emailAddress;
  });
  all('[data-copy]').forEach((n) => {
    n.setAttribute('aria-live', 'polite');
    setCopied(n, false);
  });
  el('nav').innerHTML = navIds
    .map((id, i) => {
      const group = id === 'resume' ? c.background : id === 'engineering' ? c.personal : '';
      return (
        (group ? `<div class="small navhead">${group}</div>` : '') +
        `<a class="navlink" href="#${id}">${icons[navIcons[i]]}${c.nav[i]}` +
        (id === 'work' ? `<span class="game-count">${projects.filter((p) => p.image).length}</span>` : '') +
        '</a>'
      );
    })
    .join('');
  el('search').placeholder = c.search;
  el('filters').innerHTML = c.filters.map((s, i) => {
    const total = projects.filter((p) => !i || p.group === i).length;
    return `<button data-filter="${i}">${s} <span>${total}</span></button>`;
  }).join('');
  el('feature-title').textContent = tx(projectsById.get('starsea').title);
  el('case-title').textContent = tx(postsById.get('physics-system').title);
  setReelStatus(reelStatus);
}

function renderGames() {
  el('games').innerHTML = projects
    .filter((p) => p.image)
    .map((p) => {
      const [duration, ...summary] = gamePreviews[p.id] || ['', ...p.desc];
      return `<article><a href="#project/${p.id}">
      <div class="still"><img src="./media/${p.image}" alt="" width="480" height="270">
        ${p.video ? `<small>${icons.play} ${duration}</small>` : ''}
      </div>
      <div class="blurb"><h3>${tx(p.title)}${icons.arrow}</h3><p>${tx(summary)}</p></div>
    </a></article>`;
    })
    .join('');
}

function renderProjects() {
  const query = el('search').value.trim().toLowerCase();
  const priority = Object.keys(projectHighlights);
  const matches = projects.filter((p) => {
    if (filter && p.group !== filter) return false;
    const text = [
      ...p.title,
      ...p.desc,
      ...p.type,
      p.tech,
      p.dates,
      ...p.role,
      ...p.place,
      ...(p.sections || [p]).flatMap((part) => [...(part.heading || []), ...part.body.flat()]),
      p.image ? 'Unity C#' : '',
      ...(projectHighlights[p.id] || []),
      ...(gamePreviews[p.id] || []),
    ];
    return text.join(' ').toLowerCase().includes(query);
  });
  function rank(p) {
    if (p.image) return priority.length + 1;
    return priority.includes(p.id) ? priority.indexOf(p.id) : priority.length;
  }
  matches.sort((a, b) => rank(a) - rank(b));
  el('projects').innerHTML = matches
    .map((p) => {
      const [glyph, en, zh, descEn, descZh] = projectHighlights[p.id] || [
        p.image ? 'pad' : 'code',
        ...p.title,
        ...p.desc,
      ];
      const tech = p.tech.split(' · ').slice(0, 3).join(' · ');
      const name = tx([en, zh]);
      if (p.image) {
        return `<article class="clip-row"><a href="#project/${p.id}">
          <div class="pname">${icons.play}${name}</div>
          <span>${tx(p.type)}</span><small>${gamePreviews[p.id]?.[0] || ''}</small>${icons.arrow}
        </a></article>`;
      }
      const summary = tx([descEn, descZh]);
      const heading = `<div class="pname">${icons[glyph]}<div>${name}<span>${tech}</span></div></div>`;
      if (p.diagram) {
        const [image, ...caption] = p.diagram;
        return `<article class="spotlight"><a href="#project/${p.id}">
          <figure><img src="./media/${image}" loading="lazy" width="360" height="150" alt="">
            <figcaption class="small">${tx(caption)}</figcaption></figure>
          ${heading}${icons.arrow}<p>${summary}</p>
        </a></article>`;
      }
      return `<article><a href="#project/${p.id}">${heading}<p>${summary}</p>${icons.arrow}</a></article>`;
    })
    .join('');
  el('no-results').hidden = !!matches.length;
  all('#filters button').forEach((n, i) => n.setAttribute('aria-pressed', String(i === filter)));
}

function renderNotes() {
  el('note-count').textContent = tx([notes.length + ' articles', '共 ' + notes.length + ' 篇']);
  el('featured-notes').innerHTML = Object.entries(featuredNotes)
    .map(([id, [cover, en, zh, descEn, descZh]]) => {
      const note = postsById.get(id);
      if (!note) return '';
      return `<article><a href="#post/${id}">
      <div class="diagram"><img loading="lazy" src="./media/${cover}" alt=""></div>
      <div class="small">${tx([en, zh])}${id === 'feedback' ? ' · ' + t().recording : ''}</div>
      <h3>${tx(note.title)}${icons.arrow}</h3><p>${tx([descEn, descZh])}</p>
    </a></article>`;
    })
    .join('');
  el('articles').innerHTML = notes
    .filter((n) => n.id !== 'physics-system' && !featuredNotes[n.id])
    .map(
      (n) =>
        `<a href="#post/${n.id}" class="article-link"><span>${tx(n.topic)}</span><strong>${tx(n.title)}</strong>${icons.arrow}</a>`,
    )
    .join('');
}

function dateRange(value) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return value
    .split(/\s*[–—]\s*/)
    .map((date) => {
      if (!date) return tx(['Present', '至今']);
      const [year, month] = date.split('.');
      if (!month) return year;
      return tx([months[+month - 1] + ' ' + year, year + ' 年 ' + Number(month) + ' 月']);
    })
    .join(' – ');
}

function noteLinks(ids = []) {
  const links = ids.map((id) => postsById.get(id)).filter(Boolean);
  if (!links.length) return '';
  return `<div class="note-links">${links.map((post) =>
    `<a class="read" href="#post/${post.id}">${tx(post.linkLabel || post.title)}${icons.right}</a>`
  ).join('')}</div>`;
}

const expandedRoles = new Set();
function roleEntry([date, name, role, summary, relatedNotes]) {
  const company = lang === 'zh' ? roleCompaniesZh[name] || name : name;
  const bullets = tx(summary)
    .split(/\n+/)
    .filter(Boolean)
    .map((text) => {
      const highlighted = text.replace(
        /25–65%|25%–65%|100\+|50\+|0\.25 seconds|0\.25 秒|up to four local players|最多四人|100 余名|50 余人|100 个以上|within one month|一个月内/g,
        '<b>$&</b>',
      );
      return `<li>${highlighted}</li>`;
    });
  const id = 'role-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const isOpen = expandedRoles.has(id);
  const toggle = bullets.length > 2
    ? `<button class="role-toggle" aria-controls="${id}" aria-expanded="${isOpen}">
        ${isOpen ? t().collapse : t().expand}${icons.down}</button>`
    : '';
  return `<article><div class="jobhead"><h3>${company}</h3><time>${dateRange(date)}</time></div>
    <div class="position">${tx(role)}</div><ul id="${id}" class="${isOpen ? 'expanded' : ''}">${bullets.join('')}</ul>
    ${toggle}${noteLinks(relatedNotes)}</article>`;
}

function showResume() {
  const group = (label, cls, entries) =>
    `<section class="${cls}"><div class="heading"><h2>${label}</h2></div>${entries.join('')}</section>`;
  const simple = (entry) => `<article><h4>${tx(entry.label)}</h4><p>${tx(entry.text)}</p></article>`;
  el('work-history').innerHTML = workRoles.map(roleEntry).join('');
  const priority = (name) => (name === 'Tencent' ? 0 : name === 'LiquidMeow Games' ? 1 : 2);
  el('internships').innerHTML = [...internshipRoles]
    .sort((a, b) => priority(a[1]) - priority(b[1]) || b[0].localeCompare(a[0]))
    .map(roleEntry)
    .join('');
  el('skills').innerHTML =
    group(
      t().education,
      'education',
      education.map(
        (s) =>
          `<article><time>${dateRange(s.dates)}</time><h3>${tx(s.degree)}</h3><p>${tx(s.school)}</p></article>`,
      ),
    ) +
    group(t().skills, 'skillset', skills.map(simple)) +
    group(t().interests, 'skillset', interests.map(simple));
}

function setCopied(button, success) {
  clearTimeout(copyTimers.get(button));
  button.innerHTML = combo(success ? 'copied' : button.dataset.copy, success ? 'check' : 'copy');
  button.classList.toggle('copied', success);
  button.setAttribute('aria-label', success ? t().copied : t().copy);
  if (success)
    copyTimers.set(
      button,
      setTimeout(() => setCopied(button, false), 2200),
    );
}

async function copyEmail(button) {
  try {
    await navigator.clipboard.writeText(emailAddress);
    setCopied(button, true);
  } catch {
    window.prompt(t().copy, emailAddress);
  }
}

function toggleMenu(open) {
  const wasOpen = document.body.classList.contains('menuopen');
  document.body.classList.toggle('menuopen', open);
  el('menu').setAttribute('aria-expanded', String(open));
  el('home').inert = open;
  if (open) el('menu-close').focus();
  else if (wasOpen && mobile.matches) el('menu').focus({ preventScroll: true });
}

function highlightNav() {
  const limit = 105;
  let current = 'home';
  for (const id of navIds.slice(1)) {
    const section = el(id);
    if (id === 'skills' && !matchMedia('(max-width:920px)').matches && location.hash !== '#skills') continue;
    if (section.getBoundingClientRect().top <= limit) current = id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = 'notes';
  all('#nav a').forEach((a) => {
    if (a.hash === '#' + current) {
      if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'location');
    } else a.removeAttribute('aria-current');
  });
}

function setReelStatus(key) {
  reelStatus = key;
  el('reel-status').textContent = key ? t()[key] : '';
}

function releaseVideo(video) {
  if (!video) return;
  video.pause();
  video.removeAttribute('src');
  video.load();
}

function openReel() {
  if (reelDialog.open) return;
  setReelStatus('');
  markChapter(0);
  reelDialog.showModal();
  reelVideo.src = el('reel-player').dataset.src;
  playReel();
}

function playReel() {
  reelVideo.play().catch((error) => {
    if (reelDialog.open && error.name !== 'AbortError')
      setReelStatus(error.name === 'NotAllowedError' ? 'reelManual' : 'reelFailed');
  });
}
const chapterButtons = all('#reel-player [data-seek]');
function markChapter(time) {
  const current = chapterButtons.filter((button) => Number(button.dataset.seek) <= time).at(-1);
  chapterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button === current)));
}
reelVideo.addEventListener('timeupdate', () => markChapter(reelVideo.currentTime));
for (const chapter of chapterButtons) {
  chapter.addEventListener('click', () => {
    const start = Number(chapter.dataset.seek);
    reelVideo.currentTime = start;
    markChapter(start);
    playReel();
  });
}
reelVideo.addEventListener('error', () => {
  if (reelDialog.open) setReelStatus('reelFailed');
});
reelVideo.addEventListener('playing', () => setReelStatus(''));

// Use the original game clip and its timestamps, so each step is a verifiable gameplay frame.
window.noteDemos.feedback = (host, translate) => {
  const steps = [
    [26.08, 'Idle', '待触发'],
    [26.8, 'Switch', '踩按钮'],
    [27.52, 'Flames', '喷火'],
    [29.2, 'Score drops', '扣分'],
    [31.05, 'Respawn', '重生'],
  ];
  const video = document.createElement('video');
  video.controls = video.playsInline = true;
  video.preload = 'metadata';
  video.poster = './media/trap.jpg';
  video.setAttribute(
    'aria-label',
    translate(['Flame trap in Fruit Shadow Duel', '《水果影武决》喷火机关实机演示']),
  );
  host.innerHTML = `<div class="trap-controls"><button type="button">${icons.play}${translate(['Play sequence', '播放全程'])}</button>${steps.map(([time, en, zh]) => `<button type="button" data-time="${time}">${translate([en, zh])}</button>`).join('')}</div>`;
  host.prepend(video);
  let sequence = false;

  const select = (time) =>
    host
      .querySelectorAll('[data-time]')
      .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.time) === time)));
  video.addEventListener(
    'loadedmetadata',
    () => {
      if (video.paused && !video.currentTime) {
        video.currentTime = steps[0][0];
        select(steps[0][0]);
      }
    },
    { once: true },
  );
  host.querySelector('.trap-controls').onclick = (event) => {
    const b = event.target.closest('button');
    if (!b) return;
    sequence = !b.dataset.time;
    if (sequence) {
      video.currentTime = 25.65;
      video.play().catch(() => {
        sequence = false;
      });
    } else {
      video.pause();
      video.currentTime = Number(b.dataset.time);
      select(Number(b.dataset.time));
    }
  };
  function checkEnd() {
    if (sequence && video.currentTime >= 31.08) {
      sequence = false;
      video.pause();
      video.currentTime = 31.05;
    }
  }
  video.onplaying = () => {
    function checkFrame() {
      if (!sequence || video.paused || !video.isConnected) return;
      checkEnd();
      requestAnimationFrame(checkFrame);
    }
    checkFrame();
  };
  video.ontimeupdate = () => {
    checkEnd();
    const step = steps.filter(([time]) => time <= video.currentTime + 0.025).at(-1);
    select(video.currentTime < 31.2 && step ? step[0] : 0);
  };
  video.addEventListener('error', () => {
    if (video.hasAttribute('src')) host.textContent = t().videoUnavailable;
  });
  video.src = './media/' + projectsById.get('fruit').video;
};

function renderEvolution(stages) {
  const section = document.createElement('section');
  section.className = 'evolution';
  section.innerHTML = `<h3 class="small">${tx(['System evolution', '系统演进'])}</h3>
    <ol>${stages.map(({ period, title, text }) => `
      <li><span>${period}</span><h4>${tx(title)}</h4><p>${tx(text)}</p></li>`
    ).join('')}</ol>`;
  return section;
}

function renderArticle(item, body) {
  const demo = window.noteDemos[item.id];
  if (demo) {
    const label = item.id === 'feedback' ? t().recording : t().interactive;
    body.innerHTML = `<div class="demo-label small">${label}</div><div class="note-demo"></div>`;
    demo(body.querySelector('.note-demo'), tx);
  } else body.replaceChildren();
  if (item.evolution) body.append(renderEvolution(item.evolution));
  const article = document.createElement('article');
  article.className = 'blog-body';
  for (const [title, paragraphs] of tx(item.body)) {
    const heading = document.createElement('h3');
    heading.textContent = title;
    article.append(heading);
    for (const text of paragraphs.split(/\n\s*\n/)) {
      const p = document.createElement('p');
      p.textContent = text;
      article.append(p);
    }
  }
  body.append(article);
}

function openDetail(item, isPost) {
  const content = el('detail-content');
  const changed = content.dataset.route !== location.hash;
  el('close').innerHTML = history.state?.fromProject
    ? tx(['← Back to project', '← 返回项目'])
    : combo('close', '-', 'close');
  if (changed) {
    releaseVideo(content.querySelector('video'));
    content.dataset.route = location.hash;
    content.innerHTML =
      '<div class="detail-intro"></div><div class="detail-media"></div><div class="detail-body"></div>';
    const media = content.querySelector('.detail-media');
    if (item.video) {
      const video = document.createElement('video');
      video.controls = video.playsInline = true;
      video.preload = 'none';
      video.poster = './media/' + item.image;
      const status = document.createElement('p');
      status.hidden = true;
      status.setAttribute('role', 'status');
      video.onerror = () => {
        status.hidden = false;
      };
      video.src = './media/' + item.video;
      media.append(video, status);
    } else if (item.image) {
      media.innerHTML = `<img src="./media/${item.image}" alt="">`;
    }
  }
  const credit = isPost
    ? ''
    : `<p class="project-credit">${[dateRange(item.dates), tx(item.role), tx(item.place), item.tech].filter(Boolean).join(' · ')}</p>`;
  content.querySelector('.detail-intro').innerHTML =
    `<div class="small">${tx(item.type || item.topic)}</div><h2 id="detail-title">${tx(item.title)}</h2>${credit}`;
  const body = content.querySelector('.detail-body');
  if (isPost) {
    releaseVideo(body.querySelector('video'));
    renderArticle(item, body);
  } else {
    if (item.video) {
      content.querySelector('video').setAttribute('aria-label', tx(item.title) + ' · ' + t().gameplayVideo);
      content.querySelector('[role="status"]').textContent = t().videoUnavailable;
    } else if (item.image) {
      content.querySelector('img').alt = t().photo + tx(item.title);
    }
    body.innerHTML = (item.sections || [item]).map((part) => {
      const title = part.heading ? `<h3 class="project-heading">${tx(part.heading)}</h3>` : '';
      const paragraphs = tx(part.body).map((p) => `<p>${p}</p>`).join('');
      const [url, ...label] = part.source || [];
      const source = url
        ? `<a class="read" href="${url}" target="_blank" rel="noopener noreferrer">${tx(label)}${icons.arrow}</a>`
        : '';
      return title + paragraphs + noteLinks(part.relatedNotes) + source;
    }).join('');
  }
  if (item.video || item.id === 'feedback')
    body.insertAdjacentHTML(
      'beforeend',
      `<a class="read" href="${reel}" target="_blank" rel="noopener noreferrer">${t().watchFull}${icons.arrow}</a>`,
    );
  if (!detail.open) detail.showModal();
  else if (changed) el('close').focus({ preventScroll: true });
  if (changed || isPost) detail.scrollTop = 0;
}

// Keep the original #project/... and #post/... URLs shareable and compatible with Back.
function route() {
  const [kind, id] = location.hash.slice(1).split('/');
  const item = kind === 'project' ? projectsById.get(id) : kind === 'post' ? postsById.get(id) : null;
  if (kind !== 'showreel' && reelDialog.open) reelDialog.close();
  if (!item && detail.open) detail.close();
  if (kind === 'showreel') openReel();
  if (item) openDetail(item, kind === 'post');
  if (!item && kind !== 'showreel' && readingPosition) {
    const saved = readingPosition;
    readingPosition = null;
    if (saved.hash === location.hash) {
      const original = [...document.links].find(
        (a) => a.hash === saved.href && a.closest('section')?.id === saved.section,
      );
      if (original) {
        window.scrollBy(0, original.getBoundingClientRect().top - saved.top);
        original.focus({ preventScroll: true });
      }
    }
  }
  highlightNav();
}

function closeDialog(dialog) {
  if (dialog === el('email')) {
    dialog.close();
    return;
  }
  if (history.state?.fromProject) {
    history.back();
    return;
  }
  const link = opener?.hash === location.hash ? opener : null;
  const [kind, id] = location.hash.slice(1).split('/');
  const next =
    kind === 'post'
      ? '#notes'
      : dialog === reelDialog
        ? '#home'
        : projectsById.get(id)?.image
          ? '#work'
          : '#engineering';
  if (history.state?.portfolioDialog) history.back();
  else history.replaceState(null, '', next);
  dialog.close();
  if (link) {
    const focus = link.isConnected
      ? link
      : all('a[href]').find((a) => a.hash === link.hash && a.closest('section')?.id === link.sectionId);
    focus?.focus({ preventScroll: true });
  } else if (!history.state?.portfolioDialog) el(next.slice(1))?.scrollIntoView();
  opener = null;
  highlightNav();
}

for (const dialog of [detail, reelDialog, el('email')]) {
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('#close,[data-close]')) closeDialog(dialog);
    else if (e.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
        closeDialog(dialog);
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    releaseVideo(dialog.querySelector('video'));
    if (dialog === detail) {
      el('detail-content').replaceChildren();
      delete el('detail-content').dataset.route;
    }
  });
}

function render() {
  translateUI();
  renderGames();
  renderProjects();
  renderNotes();
  showResume();
  route();
}

document.addEventListener('click', (e) => {
  if (e.target === el('sidebar') || e.target.closest('#menu-close')) toggleMenu(false);
  if (e.target.closest('#menu')) toggleMenu(true);
  if (e.target.closest('[data-contact]') && !mobile.matches && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    el('email').showModal();
    return;
  }
  const toggle = e.target.closest('.role-toggle');
  if (toggle) {
    const list = el(toggle.getAttribute('aria-controls'));
    const expanded = list.classList.toggle('expanded');
    if (expanded) expandedRoles.add(list.id);
    else expandedRoles.delete(list.id);
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.innerHTML = (expanded ? t().collapse : t().expand) + icons.down;
    if (!expanded) toggle.closest('article').scrollIntoView({ block: 'nearest' });
  }
  const copyButton = e.target.closest('[data-copy]');
  if (copyButton) copyEmail(copyButton);
  if (e.target.closest('[data-language]')) {
    const anchor = all('main > section,footer').find((s) => s.getBoundingClientRect().bottom > 100);
    const offset = anchor?.getBoundingClientRect().top;
    const selectedId = opener?.sectionId;
    lang = lang === 'en' ? 'zh' : 'en';
    if (mobile.matches && !detail.open) toggleMenu(false);
    try {
      localStorage.setItem('dw-language', lang);
    } catch {}
    render();
    if (detail.open && selectedId) {
      const origin = all('a[href]').find(
        (a) => a.hash === location.hash && a.closest('section')?.id === selectedId,
      );
      if (origin) origin.scrollIntoView({ block: 'nearest' });
    } else if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - offset);
  }
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if (link.closest('.sidebar')) toggleMenu(false);
  if (/^#(post\/|project\/|showreel)/.test(link.hash)) {
    // Keep the original page anchor when following a project link into a technical note.
    const fromProject = detail.contains(link);
    if (!fromProject) {
      opener = link;
      opener.sectionId = link.closest('section')?.id;
      readingPosition = {
        hash: location.hash,
        href: link.hash,
        section: opener.sectionId,
        top: link.getBoundingClientRect().top,
      };
    }
    // Start playback in the click gesture, including on touch devices.
    e.preventDefault();
    history.pushState({ portfolioDialog: true, fromProject }, '', link.hash);
    route();
  }
});
el('search').addEventListener('input', renderProjects);
el('filters').addEventListener('click', (e) => {
  const target = e.target.closest('button');
  if (target) {
    filter = Number(target.dataset.filter);
    renderProjects();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menuopen')) toggleMenu(false);
});
mobile.addEventListener('change', () => toggleMenu(false));
window.addEventListener('hashchange', route);
window.addEventListener('scroll', highlightNav, { passive: true });
window.addEventListener('resize', highlightNav);
render();
if ([...navIds, 'contact'].includes(location.hash.slice(1))) el(location.hash.slice(1)).scrollIntoView();
