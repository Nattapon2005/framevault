const projects = catalogData.templates;
const search = document.querySelector('.search input');
const cards = document.querySelector('.cards');
const filters = document.querySelector('.filters');
const dialog = document.querySelector('dialog');
const copy = document.querySelector('#copy');
const status = document.querySelector('#status');
let category = 'All';
let activeProject;
let statusTimer;
let previousHash = "#prompts";
const promptLink = project => "#prompt/" + project.id;

const demoUrl = project => 'library/' + project.id + '/index.html';
const zipUrl = project => 'library/' + project.id + '.zip';
const sizeLabel = bytes => bytes >= 1048576
  ? (bytes / 1048576).toFixed(1) + ' MB'
  : Math.ceil(bytes / 1024) + ' KB';

const profiles = {
  supercar: ['Automotive launches · Vehicle tours', 'Canvas 2D', 'Scroll, chapter links, sound'],
  mori: ['Tea brands · Café menus · Origin stories', 'Video + GSAP', 'Scroll, recipes, sound'],
  etale: ['Fragrance launches · Beauty · Concept stores', 'Three.js + GLSL', 'Scroll, sound, size picker'],
  'arch-residence': ['Architecture portfolios · Property tours', 'Three.js', 'Camera stops, replay, enquiry'],
  orbita: ['Space exhibitions · Science education', 'WebGL 2 + GLSL', 'Scroll, arrow keys, flight plan'],
  'turbofan-xray': ['Engineering demos · Product education', 'Three.js + GLSL', 'Orbit, X-ray, autoplay']
};
const stories = {
  supercar: 'เลื่อนเพื่อควบคุมภาพรถ 384 เฟรมตั้งแต่ภาพรวมไปจนถึงห้องโดยสาร เลื่อนกลับเพื่อดูมุมเดิมอีกครั้ง หรือกดข้ามไปยัง Performance และ Aerodynamics ได้ทันที',
  mori: 'เดินทางจากไร่ชาถึงแก้วมัทฉะผ่านวิดีโอเดียวที่แบ่งเป็น 6 บท ลองเลื่อนย้อนจากคาเฟ่กลับไปดูขั้นตอนการผลิต แล้วเปิดดูสูตรเครื่องดื่มทั้ง 3 สูตร',
  etale: 'ฝาหอยมุกค่อย ๆ เปิดออกเหนือผิวน้ำ เผยขวดแก้วทรงกลมที่ลอยขึ้นก่อนกล้องจะดำลงไปใต้ทะเล ทั้ง 6 ฉากสร้างด้วยโค้ด ตอนจบเลือกขนาด 50 หรือ 100 ml เพื่อดูราคาและลองเพิ่มลงกระเป๋าได้ในร้านจำลอง',
  'arch-residence': 'กล้องพาผ่านช่องเปิดบนหลังคา ระเบียง ห้องนั่งเล่น และห้องสมุด ก่อนกลับมาที่สระน้ำในช่วงค่ำ จุดสุดท้ายเปิดโปรแกรมอีเมลให้ผู้ชมเขียนข้อความสอบถาม',
  orbita: 'เริ่มจากดาวเสาร์เต็มดวง เข้าใกล้แนวเมฆ ผ่านระนาบวงแหวน แล้วเข้าสู่เงาคราส ใช้แผนการบินหรือปุ่มลูกศรเพื่อกลับไปดูแต่ละช่วงได้',
  'turbofan-xray': 'หมุนเครื่องยนต์เพื่อสำรวจชิ้นส่วน สลับระหว่างภาพผ่าซีก ภาพประกอบ และภาพแยกชิ้น แล้วเปิดเลนส์ X-ray เพื่อตามเส้นทางลมทั้ง 5 ขั้น ใช้ปุ่ม 1–5 เลือกขั้นที่อยากดู'
};
const $ = selector => document.querySelector(selector);
const note = $('#note-text');
const promptText = $('#prompt-text');
const storageFallback = new Map();
let localOnly = false;
function readSetting(key) {
  if (storageFallback.has(key)) return storageFallback.get(key);
  try { return localStorage.getItem('framevault.' + key); }
  catch { localOnly = true; return null; }
}
function saveSetting(key, value) {
  storageFallback.set(key, value);
  try { localStorage.setItem('framevault.' + key, value); }
  catch { localOnly = true; }
}
let language = readSetting('language') || 'th';
const t = (th, en) => language === 'th' ? th : en;
const title = p => t(content[p.id].th.title, p.tagline);
const translated = document.querySelectorAll('[data-th]');
translated.forEach(el => el.dataset.en = el.innerHTML);

function noteState() {
  $('#note-state').textContent = localOnly
    ? t('บันทึกได้เฉพาะหน้านี้ ดาวน์โหลดโน้ตก่อนปิด', 'Session only. Download your notes before closing.')
    : t('บันทึกอัตโนมัติในเบราว์เซอร์นี้ แยกตามเทมเพลต', 'Saved automatically in this browser for this template.');
  $('#save-note').disabled = !note.value.trim();
}
note.oninput = () => {
  saveSetting('notes.' + activeProject.id, note.value);
  noteState();
};

function describe(p) {
  const data = content[p.id][language];
  const [uses, renderer, controls] = profiles[p.id];
  const vite = p.run.includes('npm');
  $('#detail-title').textContent = p.name;
  $('#detail-stack').textContent = p.stack;
  $('#description').textContent = title(p);
  $('#story').textContent = t(stories[p.id], p.summary);
  $('#uses').textContent = data.uses || uses;
  $('#prep').textContent = data.prep;
  $('#setup').textContent = t(p.setup, vite
    ? 'Extract the ZIP. Install Node.js 22.12+ and run these commands in the folder containing package.json. Open the URL printed by Vite.'
    : 'Extract the ZIP. Open index.html or run this command in its folder with Python 3 and visit http://127.0.0.1:8080/.');
  $('#run').textContent = p.run;
  const facts = $('#facts');
  facts.replaceChildren();
  for (const [key, value] of [
    [t('การแสดงผล','Rendering'), renderer],
    [t('การควบคุม','Controls'), data.controls || controls],
    [t('ระบบที่ใช้','Setup'), vite ? 'Node.js + Vite' : 'HTML'],
    [t('ไฟล์ใน ZIP','ZIP contents'), p.files.length + t(' ไฟล์',' files') + ' · ' + sizeLabel(p.bytes)]
  ]) {
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = key;
    detail.textContent = value;
    facts.append(term, detail);
  }
  updatePrompt();
  noteState();
}
function openPrompt(project) {
  activeProject = project;
  mode.value = 'full';
  note.value = readSetting('notes.' + project.id) || '';
  dialog.querySelectorAll('details').forEach(el => el.open = false);
  describe(project);
  $('#demo').href = demoUrl(project);
  $('#download').href = zipUrl(project);
  $('#detail-cover').src = 'library/' + project.id + '.jpg';
  if (!dialog.open) dialog.showModal();
  $('.dialog-body').scrollTop = 0;
}

function templateCard(p) {
  const card = document.createElement('article');
  card.className = 'card';
  const demo = t('ดูเดโม','Live demo');
  const view = t('ดูพรอมป์','Get prompt');
  card.innerHTML = `
    <a class="cover" href="${demoUrl(p)}" target="_blank" rel="noopener" aria-label="${demo} ${p.name}">
      <img src="library/${p.id}.jpg" alt="" loading="lazy" width="960" height="570">
      <span>${demo} ↗</span>
    </a>
    <div class="card-body">
      <h3>${p.name}</h3><p>${title(p)}</p>
      <small>${t(content[p.id].th.subject, p.subject)} · ${p.tech}</small>
      <div class="card-actions">
        <a class="button prompt-button" href="${promptLink(p)}" aria-label="${view} ${p.name}">${view} ↗</a>
        <a class="button" href="${zipUrl(p)}" download aria-label="${t('ดาวน์โหลด','Download')} ${p.name} ZIP">${t('ซอร์สโค้ด','Source')} ZIP ↓ <small>${sizeLabel(p.bytes)}</small></a>
      </div>
    </div>`;
  attachPreview(card, p.id);
  return card;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = projects.filter(p =>
    (category === 'All' || p.type === category) &&
    [p.name,p.subject,p.tech,p.tagline,content[p.id].th.subject,content[p.id].th.title].join(' ').toLowerCase().includes(query)
  );
  previews.disconnect();
  cards.querySelectorAll("video").forEach(video => video.pause());
  cards.replaceChildren(...matches.map(templateCard));
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  $('#empty').hidden = matches.length > 0;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = t('FrameVault — เทมเพลตเว็บและพรอมป์ AI','FrameVault — Motion templates & AI prompts');
  translated.forEach(el => el.innerHTML = el.dataset[language]);
  document.querySelectorAll('.language').forEach(button => {
    button.textContent = t('EN','ไทย');
    button.setAttribute('aria-label', t('Switch to English','เปลี่ยนเป็นภาษาไทย'));
  });
  $('nav').setAttribute('aria-label', t('เมนูหลัก','Main'));
  updateMotionLabel();
  filters.setAttribute('aria-label', t('กรองตามประเภท','Filter by type'));
  search.placeholder = t('ค้นหาเทมเพลต','Search templates');
  search.setAttribute('aria-label', search.placeholder);
  $('#close').setAttribute('aria-label',t('ปิด','Close'));
  note.setAttribute('aria-label',t('โน้ตของฉัน','My notes'));
  note.placeholder = t('จดชื่อไฟล์ สี หรือจุดที่ต้องการแก้…','Note files, colors or changes…');
  filters.replaceChildren();
  for (const [type,label] of [['All',t('ทั้งหมด','All')],['Cinematic',t('ภาพยนตร์','Cinematic')],['3D',t('โต้ตอบ 3D','Interactive 3D')]]) {
    const button = document.createElement('button');
    button.textContent = label;
    button.dataset.category = type;
    button.onclick = () => { category = type; render(); };
    filters.append(button);
  }
  $('.prompt-list').replaceChildren(...projects.map(p => {
    const link = document.createElement('a');
    link.href = promptLink(p);
    link.className = 'prompt-row';
    link.innerHTML = `<img loading="lazy" src="library/${p.id}.jpg" alt=""><strong>${p.name}</strong><span>${title(p)}</span><span class="prompt-arrow" aria-hidden="true">↗</span>`;
    return link;
  }));
  render();
  if (dialog.open) describe(activeProject);
}
document.querySelectorAll('.language').forEach(button => button.onclick = () => {
  language = t('en','th');
  saveSetting('language',language);
  applyLanguage();
});
search.addEventListener('input', render);
$('#close').onclick = () => dialog.close();
copy.onclick = async () => {
  const text = promptText.textContent;
  const label = copy.textContent;
  try {
    await navigator.clipboard.writeText(text);
    if (!dialog.open || promptText.textContent !== text) return;
    copy.textContent = t('คัดลอกแล้ว ✓','Copied ✓');
    clearTimeout(statusTimer);
    status.textContent = activeProject.name + ' · ' + copy.textContent;
    statusTimer = setTimeout(() => {
      status.textContent = '';
      if (promptText.textContent === text) copy.textContent = label;
    }, 2200);
  } catch {
    if (!dialog.open || promptText.textContent !== text) return;
    window.getSelection().selectAllChildren(promptText);
    copy.textContent = t('เลือกแล้ว กดคัดลอก','Copy selection');
  }
};
function downloadText(filename, text) {
  const url = URL.createObjectURL(new Blob([text + '\n'], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('#save-prompt').onclick = () => downloadText(activeProject.id + '-' + mode.value + '-prompt-' + language, promptText.textContent);
$('#save-note').onclick = () => downloadText(activeProject.id + '-notes', note.value);
function showLinkedPrompt() {
  const project = projects.find(entry => promptLink(entry) === location.hash);
  if (project) openPrompt(project);
  else if (dialog.open) dialog.close();
}
window.addEventListener('hashchange', event => {
  const oldHash = new URL(event.oldURL).hash;
  if (!oldHash.startsWith('#prompt/')) previousHash = oldHash;
  showLinkedPrompt();
});
dialog.addEventListener('close', () => {
  if (location.hash === promptLink(activeProject)) {
    history.replaceState(null, '', previousHash || location.pathname + location.search);
  }
});
