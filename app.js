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

function openPrompt(project) {
  activeProject = project;
  document.querySelector('#detail-title').textContent = project.name + ' · Website prompt';
  document.querySelector('#detail-stack').textContent = project.stack;
  document.querySelector('#prompt-text').textContent = project.build_prompt;
  document.querySelector('#demo').href = demoUrl(project);
  document.querySelector('#download').href = zipUrl(project);
  copy.textContent = 'Copy prompt';
  document.querySelector('#detail-cover').src = 'library/' + project.id + '.jpg';
  if (!dialog.open) dialog.showModal();
  document.querySelector('.dialog-body').scrollTop = 0;
}

function templateCard(project) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <a class="cover" href="${demoUrl(project)}" target="_blank" rel="noopener" aria-label="Open ${project.name} live demo">
      <img src="library/${project.id}.jpg" alt="" loading="lazy" width="960" height="570">
      <span>Live demo ↗</span>
    </a>
    <div class="card-body">
      <h3>${project.name}</h3>
      <p>${project.tagline}</p>
      <small>${project.subject} · ${project.tech}</small>
      <div class="card-actions">
        <a class="button prompt-button" href="${promptLink(project)}" aria-label="View prompt for ${project.name}">Get prompt ↗</a>
        <a class="button" href="${zipUrl(project)}" download aria-label="Download ${project.name} ZIP">ZIP ↓ <small>${sizeLabel(project.bytes)}</small></a>
      </div>
    </div>`;
  return card;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = projects.filter(project =>
    (category === 'All' || project.type === category) &&
    [project.name, project.subject, project.tech, project.tagline].join(' ').toLowerCase().includes(query)
  );
  cards.replaceChildren(...matches.map(templateCard));
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  document.querySelector('#empty').hidden = matches.length > 0;
}

for (const type of ['All', ...new Set(projects.map(project => project.type))]) {
  const button = document.createElement('button');
  button.textContent = type === '3D' ? 'Interactive 3D' : type;
  button.dataset.category = type;
  button.onclick = () => {
    category = type;
    render();
  };
  filters.append(button);
}
for (const project of projects) {
  const button = document.createElement('a');
  button.href = promptLink(project);
  button.className = 'prompt-row';
  button.innerHTML = `<strong>${project.name}</strong><span>${project.tagline}</span><span class="prompt-arrow" aria-hidden="true">↗</span>`;
  document.querySelector('.prompt-list').append(button);
}
search.addEventListener('input', render);
document.querySelector('#close').onclick = () => dialog.close();
copy.onclick = async () => {
  const project = activeProject;
  try {
    await navigator.clipboard.writeText(project.build_prompt);
    if (!dialog.open || project !== activeProject) return;
    copy.textContent = 'Copied ✓';
    clearTimeout(statusTimer);
    status.textContent = project.name + ' prompt copied.';
    statusTimer = setTimeout(() => { status.textContent = ''; }, 2200);
  } catch {
    if (!dialog.open || project !== activeProject) return;
    window.getSelection().selectAllChildren(document.querySelector('#prompt-text'));
    copy.textContent = 'Press Ctrl+C to copy';
  }
};
render();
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
document.querySelector('#save-prompt').onclick = () => {
  const url = URL.createObjectURL(new Blob([activeProject.build_prompt + '\n'], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = activeProject.id + '-website-prompt.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
showLinkedPrompt();
