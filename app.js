const el = id => document.getElementById(id);
const ids = ['work','notes','resume'];
function readPreference(key) {
  try {return localStorage.getItem(key)} catch {return null}
}
function remember(key,value) {
  try {localStorage.setItem(key,value)} catch {}
}
const preferred = readPreference('dw-language');
const browserLang = navigator.languages?.[0] || navigator.language || 'en';
let lang = ['en','zh'].includes(preferred) ? preferred : (/^zh(?:-|$)/i.test(browserLang) ? 'zh':'en');
let filter = 0;
let featuredGame = 'starsea';
let lastOpener;
let copyTimer;
const tx = pair => pair[lang==='zh'?1:0];
const t = () => copy[lang];
const dialogLanguage = document.createElement('button');
dialogLanguage.type='button';
document.querySelector('.dialog-top').prepend(dialogLanguage);
function write(id,value){el(id).textContent=value}
const reelPlayer = el('reel-player');
const reelButton = el('reel-play');
const reelButtonLabel = el('reel-play-label');
const reelVideo = el('reel-video');
let reelStatus = '';

function setReelStatus(key){
  reelStatus=key;
  write('reel-status',key?t()[key]:'');
}

function showReelLabels(){
  write('reel-title',t().reelTitle);
  write('reel-external',t().reelExternal);
  reelButtonLabel.textContent=t().reelPlay;
  reelButton.setAttribute('aria-label',t().reelPlay);
  setReelStatus(reelStatus);
}
reelButton.addEventListener('click',()=>{
  reelButton.hidden=true;
  reelVideo.hidden=false;
  reelVideo.src=reelPlayer.dataset.src;
  reelVideo.focus({preventScroll:true});
  reelVideo.play().catch(error=>{
    if(!reelVideo.hidden && error.name==='NotAllowedError' && !reelVideo.error){
      setReelStatus('reelManual');
    }
  });
});
reelVideo.addEventListener('playing',()=>setReelStatus(''));
reelVideo.addEventListener('error',()=>{
  if(reelVideo.hasAttribute('src'))setReelStatus('reelFailed');
});
function resetReel(){
  if(reelVideo.hidden)return;
  reelVideo.pause();
  reelVideo.removeAttribute('src');
  reelVideo.load();
  reelVideo.hidden=true;
  reelButton.hidden=false;
  setReelStatus('');
}

const gallery = projects.filter(project=>project.image);
function showFeature(){
  const project=gallery.find(item=>item.id===featuredGame);
  el('feature-image').src='./media/'+(project.id==='starsea'?'hero.jpg':project.image);
  el('feature-image').alt=t().photo+tx(project.title);
  el('feature-link').href='#project/'+project.id;
  write('feature-title',tx(project.title));
  write('feature-caption-label',t().details);
  el('game-selector').querySelectorAll('button').forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.game===project.id));
  });
}
function showGallery(){
  write('gallery-label',tx(['Shipped arcade games','已上线的机厅游戏']));
  el('game-selector').innerHTML=gallery.map(p=>'<button type="button" data-game="'+p.id+'"><img alt="" src="./media/'+p.image+'"><span>'+tx(p.title)+'</span></button>').join('');
  showFeature();
}
el('game-selector').addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(button){featuredGame=button.dataset.game;showFeature()}
});
function projectMarkup(p){
  const image = p.image ? '<img src="./media/'+p.image+'" alt="" loading="lazy">' : '';
  return '<a class="card '+(p.image?'':'text-card')+'" href="#project/'+p.id+'">'+image+
    '<div class="card-body"><span class="type">'+tx(p.type)+'</span><h3>'+tx(p.title)+'</h3><p>'+tx(p.desc)+'</p><div class="card-foot"><span class="tag">'+p.tech+'</span><span class="card-detail">'+(p.video?t().watchGameplay:t().details)+'</span></div></div></a>';
}
function showProjects(){
  const query = el('search').value.trim().toLowerCase();
  const visible = projects.filter(p=>(filter===0 || p.group===filter) && [...p.title,...p.desc,...p.type,p.tech].join(' ').toLowerCase().includes(query));
  el('projects').innerHTML=visible.map(projectMarkup).join('');
  el('no-results').hidden=visible.length>0;
  el('filters').querySelectorAll('button').forEach((button,n)=>button.setAttribute('aria-pressed',String(n===filter)));
}
function dateRange(value){
  return value.replace(/[–—]\s*$/, '– ' + tx(['Present','至今']));
}
function heading(text){
  const h=document.createElement('h3');
  h.className='subhead';
  h.textContent=text;
  return h;
}
function entry(title,meta,subtitle,description){
  const article=document.createElement('article');
  article.className='entry';
  for(const [tag,text] of [['small',meta],['h4',title],['strong',subtitle],['p',description]]){
    if(!text)continue;
    const element=document.createElement(tag);
    element.textContent=text;
    article.append(element);
  }
  return article;
}
function backgroundGroup(title,items){
  const section=document.createElement('section');
  section.append(heading(title), ...items);
  return section;
}
function showResume(){
  const roleEntry=([date,name,role,summary])=>entry(
    lang==='zh' ? (roleCompaniesZh[name] || name) : name,dateRange(date),tx(role),tx(summary)
  );
  el('history').replaceChildren(
    backgroundGroup(t().workHistory,workRoles.map(roleEntry)),
    backgroundGroup(t().internships,internshipRoles.map(roleEntry))
  );
  const schools=education.map(school=>entry(tx(school.school),dateRange(school.dates),tx(school.degree),tx(school.place)));
  const shortEntry=item=>entry(tx(item.label),'','',tx(item.text));
  el('background').replaceChildren(
    backgroundGroup(t().education,schools),
    backgroundGroup(t().skills,skills.map(shortEntry)),
    backgroundGroup(t().interests,interests.map(shortEntry))
  );
}
function render(){
  const c=t();
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  document.title=tx(['Daoming Wang — Game Programmer & Software Engineer','Daoming Wang · 游戏程序员与软件开发工程师']);
  el('nav').innerHTML=c.nav.map((n,i)=>'<a href="#'+ids[i]+'">'+n+'</a>').join('');
  write('language',lang==='en'?'中文':'English');
  dialogLanguage.textContent=el('language').textContent;
  el('language').setAttribute('aria-label',lang==='en'?'切换到中文':'Switch to English');
  for(const [id,key] of Object.entries({'occupation':'occupation','intro':'intro','watch':'watch','see-resume':'resume','work-title':'work','notes-title':'notes','resume-title':'history','contact-label':'contact','copy':'copy','no-results':'none','search-label':'search','close':'close'}))write(id,c[key]);
  showGallery();showReelLabels();
  el('search').placeholder=c.search;
  el('filters').innerHTML=c.filters.map((s,i)=>'<button data-filter="'+i+'" type="button">'+s+'</button>').join('');
  el('articles').innerHTML=notes.map(n=>'<a class="article-link" href="#post/'+n.id+'"><span class="meta">'+tx(n.topic)+'</span><strong>'+tx(n.title)+'</strong></a>').join('');
  showProjects();showResume();showDetail();
}
function renderArticle(sections){
  const article=document.createElement('article');
  article.className='blog-body';
  for(const [title,body] of sections){
    const section=document.createElement('section');
    section.append(heading(title));
    for(const text of body.split(/\n\s*\n/)){
      const paragraph=document.createElement('p');
      paragraph.textContent=text;
      section.append(paragraph);
    }
    article.append(section);
  }
  return article;
}
function clearDetailMedia(){
  const player=el('detail-content').querySelector('video');
  if(player){
    player.pause();
    player.removeAttribute('src');
    player.load();
  }
}

function prepareDetail(item,route){
  const content=el('detail-content');
  if(content.dataset.route===route)return;
  clearDetailMedia();
  content.dataset.route=route;
  content.innerHTML='<div class="detail-intro"></div><div class="detail-media"></div><div class="detail-body"></div>';
  const media=content.querySelector('.detail-media');
  if(item.video){
    const player=document.createElement('video');
    player.className='project-video';
    player.controls=true;
    player.playsInline=true;
    player.preload='none';
    player.poster='./media/'+item.image;
    const status=document.createElement('p');
    status.setAttribute('role','status');
    status.hidden=true;
    player.addEventListener('error',()=>{status.hidden=false});
    player.src='./media/'+item.video;
    media.append(player,status);
  }else if(item.image){
    const image=document.createElement('img');
    image.src='./media/'+item.image;
    media.append(image);
  }
  el('detail').scrollTop=0;
}
function showDetail(){
  const [kind,id]=location.hash.slice(1).split('/');
  const item=kind==='project'?projects.find(p=>p.id===id):kind==='post'?notes.find(p=>p.id===id):null;
  const dialog=el('detail');
  if(!item){if(dialog.open)dialog.close();return}
  resetReel();
  prepareDetail(item,kind+'/'+id);
  const heading='<span class="meta">'+tx(item.type || item.topic)+'</span><h2 id="detail-title">'+tx(item.title)+'</h2>';
  const body=kind==='project'?tx(item.body).map(p=>'<p>'+p+'</p>').join(''):'';
  const action=(item.image||item.id==='feedback')?'<a class="primary" href="'+reel+'" target="_blank" rel="noopener noreferrer">'+t().watchFull+'</a>':'';
  const credit=kind==='project'?'<p class="project-credit">'+[dateRange(item.dates),tx(item.role),tx(item.place),item.tech].filter(Boolean).join(' · ')+'</p>':'';
  const content=el('detail-content');
  content.querySelector('.detail-intro').innerHTML=heading+credit;
  const media=content.querySelector('.detail-media');
  if(item.video){
    media.querySelector('video').setAttribute('aria-label',tx(item.title)+' · '+t().gameplayVideo);
    media.querySelector('[role="status"]').textContent=t().videoUnavailable;
  }else if(item.image){
    media.querySelector('img').alt=t().photo+tx(item.title);
  }
  const description=content.querySelector('.detail-body');
  description.innerHTML=body;
  if(kind==='post')description.append(renderArticle(tx(item.body)));
  if(action)description.insertAdjacentHTML('beforeend',action);
  if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#project/"],a[href^="#post/"]');
  if(link)lastOpener=link;
});
function exitDetail(){
  const opener=lastOpener?.hash===location.hash && lastOpener.isConnected ? lastOpener : null;
  const target=location.hash.startsWith('#post/')?'#notes':'#work';
  lastOpener=null;
  history.replaceState(null,'',target);
  el('detail').close();
  if(opener)opener.focus({preventScroll:true});else document.querySelector(target)?.scrollIntoView();
}
window.addEventListener('hashchange',showDetail);
el('detail').addEventListener('close',()=>{
  if(el('detail').open)return;
  clearDetailMedia();
  const content=el('detail-content');
  content.replaceChildren();
  delete content.dataset.route;
});
el('close').addEventListener('click',exitDetail);
el('detail').addEventListener('cancel',e=>{e.preventDefault();exitDetail()});
el('detail').addEventListener('click',e=>{if(e.target===el('detail')){const b=el('detail').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)exitDetail()}});
el('search').addEventListener('input',showProjects);
el('filters').addEventListener('click',e=>{const button=e.target.closest('button');if(button){filter=Number(button.dataset.filter);showProjects()}});
el('language').onclick=()=>{lang=lang==='en'?'zh':'en';remember('dw-language',lang);render()};
dialogLanguage.onclick=()=>el('language').click();
el('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText('Daoming_Wang@outlook.com');write('copy',t().copied);clearTimeout(copyTimer);copyTimer=setTimeout(()=>write('copy',t().copy),2000)}
  catch{window.prompt(t().copy,'Daoming_Wang@outlook.com')}
};
render();
