const mode = $('#mode');
const loadingSources = new Set();
window.rebuildSources = Object.create(null);

const checks = {
  supercar: 'ลองเลื่อนผ่านเฟรม 191–192 ทั้งสองทิศไปถึงเฟรม 383 ทดสอบข้ามบท แกลเลอรี ปุ่มเสียง และเปิดการ์ด PNG ที่ส่งออก',
  mori: 'เลื่อนไปกลับ ข้ามไป Latte เปิดสมุดภาพและสูตรทั้งสาม ลองปิดการโหลดคลิปหลักเพื่อตรวจคลิปสำรอง',
  etale: 'ตรวจฉากโหลด เปิดฝาหอยแล้วเลื่อนย้อนกลับ ลองเมนูข้ามบทและเลือกราคาทั้งสองขนาด ตรวจจำนวนใน Bag และรัน npm run lint บันทึกข้อผิดพลาด TypeScript แยกจากผล build',
  'arch-residence': 'ทดสอบป้ายและเมนูทั้งเจ็ดจุด ตรวจฉากค่ำ เล่นซ้ำ และตรวจที่อยู่ในลิงก์ mailto โดยไม่ส่งอีเมล',
  orbita: 'ลองข้ามทั้งสี่จุด เลื่อนย้อน ใช้ปุ่มลูกศร กลับจุดเริ่ม ย่อขยายหน้าจอ และตรวจภาพสำรองเมื่อปิด WebGL',
  'turbofan-xray': 'ลองทั้งสามโหมด เลนส์ X-ray ป้ายชื่อ เส้นลม รีเซ็ต ปุ่ม 1–5 และเล่นอัตโนมัติ เปิด dist/Turbofan.html แบบออฟไลน์หลัง build'
};

function fullPrompt(p, source) {
  const data = content[p.id][language];
  const {files, assets} = source;
  const pkg = files['package.json'] && JSON.parse(files['package.json']);
  const names = Object.keys(files);
  const sections = [
    '# ' + p.name + ' — ' + title(p),
    t('สร้างเว็บไซต์พร้อมรันในโฟลเดอร์ใหม่ตามซอร์สที่แนบไว้ด้านล่าง เขียนแต่ละบล็อก File ลงในพาธที่กำกับไว้โดยคงตัวพิมพ์และโครงสร้างเดิม ใช้โค้ดในบล็อกเป็นต้นฉบับเมื่อคำบรรยายต่างจากโค้ด รักษาค่ากล้อง จุดเปลี่ยนฉาก shader ฟอนต์ และการควบคุมเดิม หากมีโฟลเดอร์ ZIP ที่แตกไว้แล้ว ให้ใช้เป็นแหล่งไฟล์ประกอบและเก็บต้นฉบับไว้',
      'Build a runnable website in a fresh directory from the source below. Write each File block to its exact case-sensitive path. Treat the code as authoritative if the description differs. Preserve camera keys, timing, shaders, fonts and controls. If an extracted ZIP is supplied, use it as a read-only source for companion files.'),
    t('## ภาพรวมและลำดับฉาก','## Experience and scene direction'),
    data.prompt,
    t('## เทคโนโลยี','## Technology') + '\n' + p.stack,
  ];
  if (pkg) {
    const deps = {...pkg.dependencies, ...pkg.devDependencies};
    sections.push(Object.entries(deps).map(([name, version]) => '- ' + name + ' ' + version).join('\n'));
  }
  sections.push(t('## เตรียมไฟล์','## File preparation'), data.prep);
  if (assets.length) {
    sections.push(t('คัดลอกไฟล์ต่อไปนี้จาก ZIP ลงในโปรเจกต์ใหม่ตามพาธเดิม หากขาดสื่อ ให้ระบุรายการที่ขาดและขอไฟล์จากผู้ใช้ก่อนยืนยันผลภาพ',
      'Copy the following companions from the ZIP preserving paths. If any are missing, list them and request them before confirming visual fidelity.'),
      'https://nattapon2005.github.io/framevault/library/' + p.id + '.zip',
      assets.map(path => '- ' + path).join('\n'));
  } else {
    sections.push(t('โค้ดและการตั้งค่าครบในข้อความนี้ ติดตั้งแพ็กเกจผ่าน npm ได้โดยไม่ต้องมีไฟล์ภาพหรือคลิปเพิ่มเติม',
      'All application code and configuration are included below. Install dependencies with npm. No separate media is required.'));
  }
  sections.push(t('## รายการไฟล์ที่ต้องสร้าง','## Files to create'), names.map(path => '- ' + path).join('\n'),
    t('## ขั้นตอนเปิดและตรวจงาน','## Run and verify'),
    pkg ? t('ใช้ Node.js 22.12+ รันทีละคำสั่งจากโฟลเดอร์ที่มี package.json แล้วเปิด URL ที่ Vite แสดง',
      'With Node.js 22.12+, run each command from the package.json directory and open the URL printed by Vite.')
      : t('เปิดเซิร์ฟเวอร์ในโฟลเดอร์ที่มี index.html แล้วเข้า http://127.0.0.1:8080/',
          'Serve the folder containing index.html and visit http://127.0.0.1:8080/'),
    '~~~sh\n' + p.run + '\n~~~');
  if (pkg) sections.push(t('เปิดอีกเทอร์มินัลแล้วรัน npm run build ตรวจไฟล์ใน dist/ และเปิดด้วย npm run preview',
    'In a second terminal run npm run build, inspect dist/ and serve the result with npm run preview.'));
  sections.push(t(checks[p.id], p.test),
    t('ตรวจจอ 390×844 และ 1440×900 เลื่อนและใช้ปุ่มจริง ตรวจว่าไม่มีสื่อหายหรือข้อความทับปุ่ม รายงานผลทดสอบและข้อจำกัดที่พบ หากข้อความถูกตัดกลางไฟล์ ให้แจ้งพาธและขอส่วนที่เหลือก่อนทำต่อ',
      'Check 390×844 and 1440×900 viewports. Exercise controls, check missing resources and overlapping text, and report actual test results and limitations. If the prompt ends mid-file, identify the path and request the missing portion before continuing.'));
  for (const [path, body] of Object.entries(files)) {
    sections.push('## File: ' + path + '\n~~~~' + path.split('.').pop() + '\n' + body + '\n~~~~');
  }
  sections.push('<!-- END ' + p.id + ' · ' + names.length + ' files -->');
  return sections.join('\n\n');
}

function updatePrompt() {
  const p = activeProject;
  const full = mode.value === 'full';
  const source = window.rebuildSources[p.id];
  const hint = $('#instructions');
  copy.disabled = $('#save-prompt').disabled = full && !source;
  copy.textContent = full ? t('คัดลอกฉบับเต็ม','Copy full prompt') : t('คัดลอกบรีฟ','Copy brief');
  promptText.scrollTop = 0;
  if (!full) {
    promptText.textContent = content[p.id][language].prompt;
    hint.textContent = t('บรีฟสำหรับออกแบบต่อ ใช้ฉบับเต็มเมื่อต้องการโค้ดตามเดโม','Use this brief to explore a design. Choose the full prompt for the demo code.');
    return;
  }
  if (source) {
    promptText.textContent = fullPrompt(p, source);
    const count = Object.keys(source.files).length;
    hint.textContent = t('แนบ Prompt TXT กับผู้ช่วยเขียนโค้ดในโฟลเดอร์ว่าง มีโค้ดครบ ' + count + ' ไฟล์ ',
      'Attach the prompt TXT in an empty workspace. Includes ' + count + ' source files. ') +
      (source.assets.length ? t('แนบ ZIP ด้วยสำหรับไฟล์ประกอบตามรายการในพรอมป์','Include the ZIP for the listed companion files.')
        : t('ไม่ต้องแนบสื่อเพิ่ม','No extra media needed.'));
    return;
  }
  promptText.textContent = '';
  hint.textContent = t('กำลังโหลดซอร์ส…','Loading source…');
  if (loadingSources.has(p.id)) return;
  loadingSources.add(p.id);
  const script = document.createElement('script');
  script.src = 'rebuild/' + p.id + '.js';
  script.onload = script.onerror = () => {
    loadingSources.delete(p.id);
    script.remove();
    if (activeProject !== p || mode.value !== 'full') return;
    if (window.rebuildSources[p.id]) updatePrompt();
    else hint.textContent = t('โหลดซอร์สไม่ได้ ลองเปิดใหม่หรือดาวน์โหลด ZIP','Source unavailable. Reopen this template or download the ZIP.');
  };
  document.head.append(script);
}
mode.onchange = updatePrompt;
applyLanguage();
showLinkedPrompt();
