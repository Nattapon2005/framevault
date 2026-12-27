"""Build file manifests and embed a guide in every source archive, without changing demo code."""
import json
import zipfile
from pathlib import Path
from catalog import templates, media, website_prompts

root = Path(__file__).resolve().parent
guide = 'FRAMEVAULT.md'


def export_source(project, archive, names):
    # Keep the landing page small. Each project loads its own source on demand.
    vendor = {'gsap.min.js', 'ScrollTrigger.min.js', 'three.mjs'}
    files = {}
    assets = []
    for name in sorted(names):
        if name.endswith('.md'):
            continue
        if name in vendor or name.endswith(('.mp4', '.webp', '.woff2', '.png')):
            assets.append(name)
            continue
        body = archive.read(name).decode('utf-8-sig')
        files[name] = body.replace('\r\r\n', '\n').replace('\r\n', '\n')
    if project['id'] == 'supercar':
        assets = ['film-public/frames/000.webp … 383.webp (384 WebP)'] + [
            name for name in assets if not name.startswith('film-public/frames/')]
    data = dict(files=files, assets=assets)
    folder = root / 'rebuild'
    folder.mkdir(exist_ok=True)
    key = project['id']
    (folder / (key + '.js')).write_text(
        f'window.rebuildSources[{json.dumps(key)}] = ' +
        json.dumps(data, ensure_ascii=False) + ';\n', encoding='utf8')


def package(p):
    path = root / 'library' / (p['id'] + '.zip')
    temp = path.with_suffix('.zip.tmp')
    with zipfile.ZipFile(path) as source:
        names = [s for s in source.namelist() if s != guide]
        missing = set(p['edits']) - set(names)
        if missing:
            raise ValueError(f"{p['name']} missing {missing}")
        if p['id'] == 'supercar':
            assert all(f'film-public/frames/{x:03}.webp' in names for x in range(384))
        vite = 'package.json' in names
        if vite:
            scripts = json.loads(source.read('package.json'))['scripts']
            assert 'dev' in scripts and 'build' in scripts
            install = 'npm ci' if 'package-lock.json' in names else 'npm install'
            p['run'] = install + '\nnpm run dev'
            p['setup'] = 'ใช้ Node.js 22.12+ และ npm เปิด Terminal ที่โฟลเดอร์เดียวกับ package.json ใช้อินเทอร์เน็ตตอนติดตั้ง รันทีละบรรทัดแล้วเปิด URL ที่ Vite แสดง ถ้า PowerShell บล็อก npm ให้ใช้ npm.cmd'
            p['publish'] = 'หยุดเซิร์ฟเวอร์ด้วย Ctrl+C แล้วรัน npm run build ตรวจด้วย npm run preview อัปโหลดทุกไฟล์ใน dist/ ไปที่รากเว็บไซต์ ใช้ index.html เป็นหน้าแรก'
        else:
            p['setup'] = 'เปิด index.html ได้เลย ไม่ต้องใช้ npm หากต้องการทดสอบผ่าน localhost ให้ใช้ Python 3 เปิด Terminal ที่โฟลเดอร์เดียวกับ index.html รันคำสั่งนี้แล้วเข้า http://127.0.0.1:8080/ บน Windows ใช้ py แทน python ได้'
            p['run'] = 'python -m http.server 8080 --bind 127.0.0.1'
            p['publish'] = 'อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์ที่แตกไว้พร้อม index.html ไปยัง static hosting คงชื่อและตำแหน่งไฟล์เดิม ไม่ต้อง build'
        mapping = '\n'.join(f'- {k} — {v}' for k, v in p['edits'].items())
        p['prompt'] = '\n\n'.join([
            f"Work in the extracted {path.name} project ({p['stack']}). Inspect index.html and the relevant source files first. Adapt this {p['subject'].lower()} website for the supplied brand. Keep existing assets where replacements are unavailable. Do not invent product details or missing media.",
            p['spec'], 'File map\n' + mapping,
            'Keep the existing stack, relative asset structure and license notices. Preserve keyboard and touch controls. Provide visible focus, a reduced-motion path and responsive text at 360, 768 and 1440 px.',
            ('Run ' + install + ', npm run dev and npm run build. ' if vite else 'Serve the static directory over localhost without adding a build step. ') + p['test'],
            'Report changed paths, remaining assets needed, commands to run and results of checks. Flag anything you could not test.'
        ])
        p['build_prompt'] = website_prompts[p['id']]
        export_source(p, source, names)
        extras = '\n\n'.join('\n\n'.join(['## ' + m['name'], m['prep'], m['prompt'], m['output']])
                              for m in media if m['project'] == p['id'])
        doc = '\n\n'.join([
            '# FrameVault · ' + p['name'], p['summary'], p['stack'],
            '## 1. เตรียมไฟล์', 'แตก ' + path.name + ' ทั้งชุดก่อนเริ่ม เก็บสำเนาต้นฉบับแยกไว้', p['prep'],
            '## 2. เปิดงาน', p['setup'], '~~~sh\n' + p['run'] + '\n~~~',
            '## 3. ปรับแต่ง', '\n'.join(f'{i}. {s}' for i, s in enumerate(p['tasks'], 1)),
            '## 4. ทดสอบและเผยแพร่', p['test'], p['publish'], p['tip'],
            '## 5. พรอมต์สร้างเว็บจากโปรเจกต์ว่าง', p['build_prompt'],
            '## 6. พรอมต์แก้เว็บจาก ZIP', 'เปิดโฟลเดอร์ที่แตกไว้ในผู้ช่วยเขียนโค้ด แนบชื่อแบรนด์และข้อมูลที่จะเปลี่ยน แล้วส่งคำสั่งต่อไปนี้', p['prompt'], extras,
            '## Source files', '\n'.join('- ' + s for s in sorted(names))
        ]) + '\n'
        if guide not in source.namelist() or source.read(guide) != doc.encode():
            with zipfile.ZipFile(temp, 'w', zipfile.ZIP_DEFLATED) as dest:
                for name in names:
                    dest.writestr(source.getinfo(name), source.read(name))
                dest.writestr(guide, doc.encode())
            with zipfile.ZipFile(temp) as checked:
                assert checked.testzip() is None
                assert all(checked.getinfo(n).CRC == source.getinfo(n).CRC for n in names)
        else:
            temp = None
    if temp:
        temp.replace(path)
    with zipfile.ZipFile(path) as zipped:
        p['files'] = sorted([f.filename, f.file_size] for f in zipped.infolist())
    p['bytes'] = path.stat().st_size
    print(p['id'], len(p['files']), p['bytes'])


if __name__ == '__main__':
    for template in templates:
        package(template)
    assert len(set(m['id'] for m in media)) == len(media)
    assert all(m['project'] in {p['id'] for p in templates} for m in media)
    data = dict(templates=templates, media=media)
    (root / 'catalog.js').write_text('// Generated by package_guides.py\nconst catalogData = ' +
        json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf8')
