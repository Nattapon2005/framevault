from pathlib import Path
import shutil, re, zipfile
root = Path(__file__).resolve().parent
library = root / 'library'
library.mkdir(exist_ok=True)
for file in ['inter.woff2','Inter-LICENSE.txt']:
    shutil.copy2(root.parent / 'orbita' / file,root / file)
for slug in ['etale','mori','supercar','orbita','arch-residence','turbofan-xray']:
    source = root.parent / slug
    destination = library / slug
    destination.mkdir(exist_ok=True)
    archive = library / (slug + '.zip')
    if (source / 'dist').exists():
        shutil.copytree(source / 'dist',destination,dirs_exist_ok=True)
        for file in destination.rglob('*'):
            if file.suffix in ['.css','.html','.js']:
                text = file.read_text(encoding='utf-8')
                text = re.sub(r"""(["'`(])/(assets/|frames/|mark.svg|[a-z]+\.webp)""",r'\1./\2',text)
                if file.suffix=='.css':
                    text=text.replace('./assets/','./')
                if slug=='arch-residence':
                    text=text.replace('loadAsync("/"+','loadAsync("./"+')
                file.write_text(text,encoding='utf-8')
    else:
        for file in source.iterdir():
            if file.is_file() and file.suffix in ['.woff2','.html','.js','.css','.mp4','.webp','.png','.txt','.mjs']:
                shutil.copy2(file,destination)
    if slug=='supercar':
        shutil.copy2(source/'Veloce-Template.zip',archive)
        continue
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
        if (source/'dist').exists():
            for file in source.iterdir():
                if file.name in ['src','public']:
                    for item in file.rglob('*'):
                        if item.is_file(): z.write(item,item.relative_to(source))
                elif file.suffix in ['.json','.html','.js','.ts','.mjs','.md']:
                    z.write(file,file.name)
        else:
            for file in destination.iterdir():
                z.write(file,file.name)
    print(slug,archive.stat().st_size)

# Restore the documentation and file lists after rebuilding the source ZIPs.
import subprocess, sys
subprocess.run([sys.executable, '-B', str(root / 'package_guides.py')],check=True)
