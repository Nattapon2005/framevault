"""Editorial content. Run python package_guides.py to publish to the static library."""
templates = [
    dict(id='supercar', name='VELOCE', subject='Automotive', tech='Canvas', type='Cinematic',
         tagline='A scroll-controlled supercar film', stack='Canvas 2D · Vite · Web Audio',
         summary='Scrub 384 frames from runway to cockpit, explore the gallery and export a configuration card.',
         prep='มีภาพและคลิปพร้อมใช้ หากเปลี่ยนรถ ให้เตรียมภาพต่อเนื่อง 384 เฟรมสำหรับทัวร์ และคลิปอีก 8 วินาทีพร้อมภาพปกสำหรับส่วน Design',
         tasks=[
             'เปลี่ยนชื่อแบรนด์และจุดข้ามบทใน index.html แก้ชื่อรุ่นและสเปกใน src/cars.js ตรวจตัวเลขตัวอย่างก่อนเผยแพร่',
             'วาง WebP ขนาด 1280×720 เรียงชื่อ 000.webp ถึง 383.webp ใน film-public/frames/ ห้ามขาดเลข ชุดเดิมแบ่งเป็น 000–191 และ 192–383 ที่ 24 fps',
             'ถ้าจำนวนภาพเปลี่ยน ให้แก้ last, fps, จุดเปลี่ยนข้อความและพิกัดใน src/sequence.js ตามด้วย data-go ใน index.html และเลขภาพใน src/collection.js',
             'เปลี่ยน src/feature.mp4 และ src/feature.webp เป็นคู่ ภาพยนตร์นี้ใช้ในส่วน Design เท่านั้น ดูคำแนะนำใน FILM-PROMPTS.md',
         ],
         edits={'index.html':'Brand, title, chapter links and hero markup','src/cars.js':'APEX data, specifications and callouts','src/sequence.js':'Frame decoding, scroll mapping, hotspots and chapter thresholds','src/sequence.css':'Film layout, navigation and responsive type','src/collection.js':'Gallery, Design film and calendar export','src/collection.css':'Gallery and Design section styles','src/pass.js':'Configure options and PNG export','src/sound.js':'Synthesized engine audio','film-public/frames/000.webp':'Start of the 384-frame sequence','src/feature.mp4':'Separate Design film · 8 s, 1280×720, 24 fps','src/feature.webp':'Design film poster','FILM-PROMPTS.md':'Camera direction and export instructions'},
         spec='Use a black runway stage, white italic display type and red accents. Scrub film-public/frames/000.webp through 383.webp reversibly at 24 fps on a canvas. Keep the directional decode cache. Link Overview, Performance, Aerodynamics and Cockpit to frames 0, 110, 192 and 340. Keep the separate Design movie and gallery frames 000, 060, 110, 192, 240 and 340. Configure changes the exported PNG card only. Treat all performance numbers as sample data.',
         test='Scroll forward and backward across frames 191 and 192. Test the last frame, chapter links, gallery, sound toggle and PNG export.',
         tip='ถ้าทัวร์เป็นจอดำ ตรวจชื่อภาพสามหลักและดูว่า film-public อยู่ข้าง package.json สร้าง Veloce.html สำหรับเปิดออฟไลน์ด้วย npm run portable เพิ่มอีกคำสั่ง'),
    dict(id='mori', name='MORI', subject='Tea house', tech='GSAP', type='Cinematic',
         tagline='A six-chapter matcha journey', stack='HTML · GSAP · ScrollTrigger',
         summary='Follow the harvest through a Japanese tea house, then open the illustrated journal and three drink recipes.',
         prep='มีวิดีโอหลักและสำรองพร้อมภาพประกอบ ใช้ได้ทันที หากเปลี่ยนเรื่อง ให้เตรียมวิดีโอ 16:9 ที่ 24 fps ภาพเปิด ภาพบันทึก 6 ช่องและภาพเครื่องดื่ม 3 ช่อง',
         tasks=[
             'เปลี่ยนชื่อและเมนูใน index.html แก้ chapters และ recipes ใน journey.js ให้ครบ 6 บทและ 3 สูตร',
             'แทน flow-flight.mp4 ด้วยคลิป 35 วินาที 1280×720 ถ้าตัดใหม่ให้กำหนด flowStops ทั้งหกค่าใน journey.js เป็นวินาที เดิมคือ 0, 12, 21, 28, 32, 34.8',
             'อัปเดต flight.mp4 สำหรับกรณีคลิปหลักโหลดไม่ได้ และแก้ previewStops ซึ่งใช้เลขเฟรมที่ 24 fps เดิมคือ 0, 75, 135, 195, 255, 330',
             'แทน flow-poster.webp, journal.png แบบ 2 คอลัมน์ 3 แถว และ drinks.webp แบบ 3 คอลัมน์ ตรวจตำแหน่งตัดภาพใน style.css',
         ],
         edits={'index.html':'Page shell and journal dialog','journey.js':'Chapters, recipes, film seeking, navigation and fallback','style.css':'Layout and sprite cropping','ambience.js':'Ambient sound controls','flow-flight.mp4':'Main film · 35 s, 1280×720, 24 fps','flight.mp4':'Backup film · 1152×648, 24 fps','flow-poster.webp':'Opening still','drinks.webp':'Three drink panels','journal.png':'Six journal illustrations','gsap.min.js':'Bundled animation library','ScrollTrigger.min.js':'Bundled scroll plugin'},
         spec='Retain a rice-paper background, forest-green serif headings and pill navigation. Drive flow-flight.mp4 from GSAP ScrollTrigger. Interpolate Origin, Harvest, Craft, Café, Ritual and Latte at 0, 12, 21, 28, 32 and 34.8 seconds. Keep the poster visible until a frame is ready. Keep flight.mp4 and its separate previewStops fallback. Pair all six chapters with journal art and finish with three recipe cards.',
         test='Scrub both directions, jump to Latte, open the journal and all recipes. Block the main film once to check the fallback.',
         tip='ถ้าวิดีโอกระตุก ให้ใช้ H.264 ที่มีคีย์เฟรมถี่และคง 24 fps หากแก้จำนวนบท ต้องปรับช่วงเวลาและสูตรแบ่งช่วงใน journey.js ด้วย'),
    dict(id='etale', name='Étale', subject='Fragrance', tech='Three.js', type='3D',
         tagline='A fragrance reveal under water', stack='React · TypeScript · Three.js · Lenis · Vite',
         summary='Open a translucent shell, dive through the fragrance notes and choose a flacon size in a concept store.',
         prep='เตรียมชื่อแบรนด์ ข้อความสลัก กลิ่น ขนาดและราคา ฉากเปลือกหอยกับขวดสร้างด้วยโค้ด ไม่มีไฟล์โมเดลหรือวิดีโอที่ต้องเจนเพิ่ม',
         tasks=[
             'แก้ BRAND, ENGRAVE_SUB, NOTES, ACCORDS และ SIZES ใน src/content.ts แล้วแก้ชื่อหน้าใน index.html ตรวจราคายูโรของ 50 ml และ 100 ml',
             'ปรับ CHAPTERS, span, anchor และ SCROLL_VH ใน src/content.ts ให้ตรงกับจังหวะใน src/engine/timeline.ts ค่าเริ่มต้นคือ 850vh',
             'แก้สีและวัสดุใน src/engine/ ปรับตัวอักษรและตำแหน่งปุ่มใน src/index.css และ src/ui/ หากเปลี่ยนรูปทรงให้ตรวจจุดประกบเปลือกหอยกับขวดทุกช่วง',
             'ตรวจปุ่ม Add to bag ใน src/ui/Copy.tsx และสถานะใน src/App.tsx ระบบนี้เป็นตัวอย่าง หากต้องการรับเงินจริงต้องเชื่อมร้านค้าและระบบชำระเงินเอง',
         ],
         edits={'src/content.ts':'Brand, engraving, scroll windows, notes, sizes and prices','src/App.tsx':'Lenis, engine lifecycle, progress and bag state','src/index.css':'Layout, typography and UI states','src/ui/Chrome.tsx':'Navigation, scope, gauge and loader','src/ui/Copy.tsx':'Chapter copy and mock product selector','src/engine/Engine.ts':'Rendering and scene orchestration','src/engine/timeline.ts':'Animation cues','src/engine/shellGeo.ts':'Shell geometry','src/engine/shell.ts':'Shell assembly','src/engine/orb.ts':'Crystal sphere and engraving','src/engine/palette.ts':'Scene colors','src/audio.ts':'Ambient audio'},
         spec='Preserve the midnight-blue ocean, pearlescent scallop and engraved crystal sphere. Map the six windows in CHAPTERS to Étale, The shell, The notes, The surface, The deep and The flacon. Keep Lenis progress and the reversible 850vh scene synchronized. Preserve the size selector and local bag state. The store is a concept with checkout unavailable. Keep this disclosure visible.',
         test='Check loading, shell opening and reversal, navigation anchors and both size prices. Run npm run lint and report any TypeScript errors separately.',
         tip='เปิดการเร่งกราฟิกของเบราว์เซอร์หากฉากไม่ขึ้น ตรวจ Console และรอโหลดฟอนต์ก่อนตรวจข้อความสลัก'),
    dict(id='arch-residence', name='ARCH', subject='Architecture', tech='Three.js', type='3D',
         tagline='A seven-stop architectural tour', stack='Three.js · JavaScript · Vite',
         summary='Fly through a cliffside home, cross the oculus and pool, then return at night for an enquiry.',
         prep='เตรียมข้อมูลที่พัก อีเมลผู้รับ และภาพพื้นผิว WebP หากเปลี่ยนบรรยากาศ อาคารและกล้องสร้างด้วยโค้ด ไม่มีไฟล์ CAD หรือ GLB ที่ต้องดาวน์โหลด',
         tasks=[
             'เปลี่ยนชื่อ คำบรรยายจุดสำคัญ และขนาดอาคารตัวอย่างใน index.html แก้ข้อความที่เปลี่ยนระหว่างทัวร์ใน src/main.js ด้วย',
             'ใส่อีเมลผู้รับใน index.html หลัง mailto: ก่อน ?subject= เดิมปล่อยว่างไว้ ลิงก์นี้เปิดแอปอีเมลของผู้ชม ไม่มีระบบส่งฟอร์มหลังบ้าน',
             'แทนภาพทั้งห้าใน public/ ตามชื่อเดิม เก็บอัตราส่วนและการแบ่งช่องของพื้นผิวป่า หากเปลี่ยนชื่อให้แก้รายชื่อไฟล์ใน src/house.js',
             'ปรับตำแหน่งใน keys และ chapters ของ src/camera.js ให้กล้องผ่านช่องเปิดและไม่ชนผนัง ตรวจ data-at ของป้ายใน index.html เมื่อเปลี่ยนลำดับ',
         ],
         edits={'index.html':'Property callouts, measurements, metadata and mailto recipient','src/main.js':'Tour interaction, captions, labels and day/night title','src/camera.js':'Keyframes, chapter positions and field of view','src/house.js':'Architecture, materials and texture paths','src/water.js':'Pool surface and reflections','src/style.css':'Layout and tour UI','public/cliff.webp':'Rock texture','public/forest.webp':'Foliage atlas','public/interior.webp':'Room surfaces','public/lounge.webp':'Living room view','public/library.webp':'Library view'},
         spec='Keep the cream editorial opening, oversized architectural lettering and procedural arch over the round pool. Respect the seven destinations Arch, Oculus, Terraces, Living room, Library, Pool and Enquire. Synchronize camera keys, data-at markers, reflections and the day-to-night transition. Preserve the mailto flow. Ask for a real recipient before publishing and do not imply that a form was submitted.',
         test='Visit each marker and menu destination, check the dark ending and replay, then inspect the mailto destination without sending mail.',
         tip='หากรูปไม่โหลด ตรวจตัวพิมพ์เล็กใหญ่ของชื่อ WebP เว็บนี้โหลดรูปจากรากโดเมน หากโฮสต์ในโฟลเดอร์ย่อยต้องปรับทั้ง base และเส้นทางใน src/house.js'),
    dict(id='orbita', name='ORBITA', subject='Space exploration', tech='WebGL', type='3D',
         tagline='A real-time Saturn expedition', stack='HTML · WebGL 2 · GLSL',
         summary='Travel from the cloud belts to eclipse in a shader-rendered Saturn scene with a four-stop flight plan.',
         prep='เตรียมชื่อโปรเจกต์และเนื้อหา 4 ช่วง ดาวและวงแหวนสร้างด้วย shader ภาพนักบินบนหน้า FrameVault เป็นภาพโปรโมตแยกจากเดโม ไม่ต้องแนบวิดีโอ',
         tasks=[
             'แก้ชื่อหน้า เมนูและข้อความเริ่มต้นใน index.html แล้วแก้ chapters ใน flight.js ให้ตรงกัน',
             'แก้สี ลายเมฆและวงแหวนใน render.js ตรวจการส่งค่า travel จากการเลื่อน และเก็บ fallback สำหรับอุปกรณ์ที่ใช้ WebGL 2 ไม่ได้',
             'ปรับตัวอักษร ตำแหน่งข้อความ และความสูงพื้นที่เลื่อนใน style.css ถ้าเพิ่มจุดแวะ ต้องแก้จำนวน 04 ช่วง 0–3 และปุ่มถัดไปใน flight.js ด้วย',
         ],
         edits={'index.html':'Canvas, introductory copy, navigation and flight plan dialog','flight.js':'Chapter text, scroll mapping, keyboard and route selection','render.js':'WebGL 2 shaders, stars, resizing and fallback','style.css':'Typography, page height and mobile composition','inter.woff2':'Bundled Inter font'},
         spec='Preserve a full-viewport star field, warm gold and ivory type. Render Saturn, cloud belts, the ring plane and shadows procedurally. Feed travel from flight.js into the shader in render.js. Use Saturn, Clouds, Rings and Eclipse as the four stops. Preserve the flight plan dialog, left and right arrow navigation, return action, pixel ratio cap and fallback renderer. Do not depend on the astronaut promotional artwork.',
         test='Verify all four anchors, reverse scrolling, arrow keys, final return, resize and the non-WebGL fallback. No network assets should be required.',
         tip='ถ้าเห็นภาพแบบเรียบ ให้ตรวจ WebGL 2 และการเร่งกราฟิก หากไม่มีดาว ตรวจว่า render.js โหลดก่อน flight.js'),
    dict(id='turbofan-xray', name='AEROLAB', subject='Engineering', tech='Three.js', type='3D',
         tagline='An interactive jet engine cutaway', stack='Three.js · GSAP · GLSL · Vite',
         summary='Inspect a turbofan in three views, reveal its core with X-ray and follow five stages of airflow.',
         prep='เตรียมคำอธิบาย 5 ขั้นและโลโก้ SVG เครื่องยนต์สร้างจากโค้ด ใช้เพื่ออธิบายหลักการเท่านั้น ไม่ใช่ข้อมูลผลทดสอบทางวิศวกรรม',
         tasks=[
             'เปลี่ยนชื่อและปุ่มใน index.html กับโลโก้ public/mark.svg แก้ stages ใน src/ui.js ให้ชื่อ ป้าย และคำอธิบายเรียงตามชิ้นส่วน',
             'ปรับชิ้นส่วนใน src/engine.js และระยะการแยกใน src/scene.js ถ้าเปลี่ยนจำนวนขั้น ตรวจดัชนี ปุ่มตัวเลข และการเล่นอัตโนมัติใน src/main.js',
             'ปรับอนุภาคใน src/airflow.js สีและเส้นใน src/flow.frag และ src/flow.vert ตรวจมุมมองทั้งสามและการเปิดปิดเลนส์ X-ray',
         ],
         edits={'index.html':'Header, mode and tool buttons','public/mark.svg':'Brand icon','src/ui.js':'Five stages, icons and descriptions','src/main.js':'Playback, keyboard shortcuts and stage navigation','src/engine.js':'Procedural turbofan parts','src/scene.js':'Camera, X-ray and assembled, cutaway and exploded views','src/airflow.js':'Particle paths','src/flow.vert':'Airflow vertex shader','src/flow.frag':'Airflow fragment shader','src/alloy.frag':'Metal shading','src/post.frag':'Post-processing','src/style.css':'Instrument panel and responsive layout','portable.mjs':'Builds the offline HTML edition'},
         spec='Keep a dark technical viewer with cyan bypass air and warm core gas. Start in Cutaway, allow Assembled and Exploded, and switch between orbit dragging and the X-ray lens. The five stages are Suck, Squeeze, Bang, Blow and Exhaust. Retain stage buttons, a seven-second autoplay interval, 1–5 navigation and arrow keys. Do not replace the controls with scroll scrubbing. Mark temperatures, speed and spacing as illustrative.',
         test='Toggle each mode, X-ray, labels, airflow and reset. Use keys 1–5, test playback and open the generated dist/Turbofan.html offline.',
         tip='ต้อง build ก่อนจึงจะมี dist/Turbofan.html ถ้าภาพไม่ขึ้น ให้เปิด WebGL 2 และตรวจว่าอยู่ในโฟลเดอร์ที่มี package.json'),
]

# Standalone prompts describe the rendered experience, independent of the source package.
website_prompts = {
    'supercar': """สร้างเว็บไซต์เปิดตัวซูเปอร์คาร์ VELOCE รุ่น APEX ให้ใช้งานได้จริง เริ่มจากหน้าจอว่าง สร้างงานภาพและอินเทอร์เฟซให้ครบโดยใช้ Canvas 2D และ JavaScript ให้ประสบการณ์หลักเป็นหนังโฆษณาที่ผู้ชมกำกับเวลาด้วยการเลื่อน เมื่อต้องสร้างภาพเองให้เรนเดอร์รถสามมิติแบบต่อเนื่อง ใช้รถคันเดียวที่รูปทรง สี ล้อ และรายละเอียดคงเดิมในทุกมุม

ภาพเปิดที่จอ 1440×900
ให้ภาพกินเต็มขอบจอ มองจากระดับไฟหน้าที่มุมสามส่วนด้านหน้า เห็นรถสีแดงเชอร์รีเงาจัด ตัวถังเตี้ยกว้าง หลังคาดำ ไฟหน้าเรียว ช่องลมคาร์บอน ล้อซี่ดำ และปีกหลัง รถอยู่กลางภาพค่อนไปทางขวา จมูกชี้ขวา ฉากเป็นทางวิ่งยาวในทะเลทราย แดดเย็นอุ่น ขอบฟ้าภูเขาไกล มีรอยยางนำสายตา เงาสัมผัสพื้นต้องแน่น ท้องฟ้าซีดและเนื้อถนนคม ภาพกลางจอสว่างชัด ไล่เงาดำโปร่งจากบนและล่างเฉพาะบริเวณตัวหนังสือ

วางขอบซ้ายขวา 4% ใช้ Inter สีขาว ไฮไลต์แดง #ff3828 โลโก้ V ทรงปีกกับ VELOCE ตัวพิมพ์ใหญ่เอียงอยู่ซ้ายบน กลางแถบเรียง Overview, Performance, Aerodynamics, Cockpit, Design พร้อมเส้นแดงใต้บทปัจจุบัน ขวาบนมีปุ่มเสียงวงกลมและ Configure โครงเส้นขาว วางจุดข้ามบท 01–04 ชิดขวาตามแนวตั้ง
มุมล่างซ้ายเรียงขีดแดงสั้น ตามด้วย 01 / VELOCE CONCEPT แล้วขึ้น APEX แบบ Orbitron 900 เอียง -12 องศา ขนาดเล็กกว่าระหว่าง 6.1vw กับ 9vh ถัดมาเป็น Engineering beyond limits. ใต้ข้อความวาง 950 hp, 2.4 s, 365 km/h เป็นสามคอลัมน์พร้อมคำกำกับ Max power, 0–100 km/h, Top speed แยกด้วยเส้นตั้งบาง ด้านขวาล่างวางปุ่มแดงทรงแคปซูล Explore performance และลูกศรเฉียง

กำกับกล้องด้วยการเลื่อน
ตรึงฉากสูงหนึ่งจอไว้ตลอดระยะเลื่อนเพิ่ม 6000px แปลงความคืบหน้า 0–1 เป็นเฟรม 0–383 ที่ 24 fps เทียบเท่า 16 วินาที ล้อเมาส์และนิ้วเลื่อนกลับทิศได้ทันที ปล่อยแล้วหยุดตรงเฟรมล่าสุด ใช้ requestAnimationFrame โหลดภาพใกล้ตำแหน่งปัจจุบันก่อน เก็บภาพล่าสุดระหว่างรอ ห้ามกระพริบดำหรือกระโดดไปต้นเรื่อง
• 0–72 กล้องเคลื่อนขนานไปกับรถที่เริ่มออกตัว ล้อหมุน ภูเขาเลื่อนช้ากว่าพื้นถนน รักษาพื้นที่ให้ชื่อ APEX
• 73–191 กล้องลดต่ำตามซุ้มล้อและเคลื่อนเข้าด้านข้าง เปลี่ยนพาดหัวเป็น 6.5 L V12 พร้อม Naturally aspirated. 950 horsepower. แทนแถวตัวเลขด้วยกราฟรอบเครื่องและความเร็วจำลองที่เปลี่ยนตามภาพ
• 192–297 เผยช่องรับลมข้าง แนวสันตัวถังและดิฟฟิวเซอร์หลัง ใช้ชื่อ Airflow ให้จุดกดเล็ก ๆ ยึดกับชิ้นส่วนขณะกล้องเคลื่อน เปิดคำอธิบายเมื่อกด
• 298–383 กล้องเข้าสู่ห้องโดยสารคาร์บอน เห็นพวงมาลัย มาตรวัด และปุ่มสตาร์ตแดง ค้างมุมคนขับ ใช้ Driver focus และ Configure your Apex
ให้ปุ่มนำทางพาไปเฟรม 0, 110, 192, 340 ตามลำดับ เปลี่ยนหัวข้อด้วยเฟดสั้นและเลื่อนขึ้น 12px รองรับลูกศรทีละเฟรม Space เล่นหรือหยุด และเสียงเครื่องสังเคราะห์ที่เริ่มหลังผู้ชมกดเท่านั้น

หลังภาพสุดท้ายปล่อยการตรึงเข้าสู่ Apex in motion มีช็อตอิสระ 8 วินาที เริ่มใกล้ล้อหน้าแล้วถอยเป็นวงโค้งให้เห็นทั้งคันบนรันเวย์ ตามด้วย Performance gallery หกภาพจากเฟรม 0, 60, 110, 192, 240, 340 เปิดดูภาพใหญ่ได้ จบที่ Take the wheel พร้อมเลือกโหมดขับ วัสดุภายใน และล้อ แล้วบันทึกบัตรสเปกเป็น PNG ระบุว่าค่าประสิทธิภาพเป็นตัวอย่าง
บนมือถือจัดรถให้อยู่เหนือข้อความ ใช้เมนูย่อ เก็บปุ่มหลักไว้ในระยะนิ้วโป้ง ตรวจว่าเลื่อนย้อนจากห้องขับกลับภาพเปิดได้ตรงกันและปุ่มข้ามบทไม่แย่งการเลื่อนของผู้ชม""",

    'mori': """สร้างเว็บไซต์ MORI สำหรับโรงชามัทฉะในอุจิ เป็นการเดินทางผ่านโลกจำลองขนาดเล็กด้วยกล้องเดียวจากไร่ถึงแก้วชา ใช้ GSAP ScrollTrigger คุมเวลา ให้ฉากทุกช่วงต่อเนื่องและเลื่อนย้อนกลับได้ ทำหน้าเว็บพร้อมภาพและการโต้ตอบจริงตั้งแต่ครั้งแรกที่เปิด

กำกับภาพแรก
ใช้พื้นกระดาษข้าวสี #f8f3e5 หมึกเขียวสน #183d29 และเขียวชา #627847 แสงอาทิตย์อ่อนจากซ้ายบน มีหมอกสีครีมจาง ๆ ให้พื้นที่ซ้ายหนึ่งในสามสงบ ด้านขวาเป็นเนินไร่ชาสามมิติลอยอยู่ในแสงเช้า มีแนวพุ่มชาโค้งตามระดับเนิน ทางหินแทรกกลาง คนเก็บใบชาตัวจิ๋ว ตะกร้าสาน บ้านไม้ญี่ปุ่นหลังคากระเบื้องสีเข้ม ร่มกระดาษแดง และกิ่งซากุระด้านขวาบน ใช้พื้นผิวละเอียด เงาใต้ชายคาและระยะชัดตื้นแบบถ่ายงานโมเดลจริง สร้างฉากที่มีหลายระยะและกล้องเคลื่อนได้เมื่อไม่มีภาพยนตร์ต้นทาง

การจัดหน้า
เว้นขอบแนวนอน 4.4% หัวและท้ายอยู่ห่างขอบจอ 4% โลโก้ใบชาสามใบกับ MORI อยู่ซ้ายบน เมนูแคปซูลสีครีมโปร่งแสงกลางบนมี Origin, Harvest, Craft, Café, Ritual, Latte บทปัจจุบันเป็นแคปซูลเขียวเข้มตัวหนังสือขาว ขวาบนมี Tea journal พร้อมไอคอนหนังสือ
วางข้อความที่ x=6% และกึ่งกลาง y=51% กว้าง 34vw ใช้ลำดับบทแบบ 01 / ORIGIN ขนาด 11px ระยะตัวอักษร 0.15em หัวเรื่อง Georgia น้ำหนักปกติขนาด clamp(58px,6.8vw,145px) ระยะบรรทัด .94em บรรทัดสองเป็นตัวเอียง ใต้หัวเรื่องมีคำบรรยายภาษาอังกฤษสองบรรทัดและปุ่มลูกศร Scroll to begin ใช้ Inter กับเมนูและเนื้อหา ท้ายจอมี Sound off, Play tour และสถานะบท

ลำดับกล้องและข้อความ
ตรึงฉากหนึ่งจอในระยะ 1250svh ใช้ความคืบหน้าต่อเนื่อง 0–5 แต่ละช่วงใช้ระยะเลื่อนเท่ากันแล้วแปลงเป็นเวลา 0, 12, 21, 28, 32, 34.8 วินาทีของหนัง 35 วินาที 24 fps ใช้ scrub 0.32 วินาที ขณะข้ามบทให้ข้อความเก่าจางลงและข้อความใหม่กลับมาคมที่จุดพัก อัปเดตปุ่มเมนูพร้อมหัวเรื่อง
• Origin ที่ 0 วินาที “The hills, / at dawn.” เริ่มกว้างเห็นบ้านทั้งหลังเหนือแนวชา บรรยายยามเช้าที่อุจิ
• Harvest ที่ 12 วินาที “The first / leaves.” บินต่ำแทรกระหว่างแถวชา ผ่านมือเก็บยอดสีอ่อนลงตะกร้า
• Craft ที่ 21 วินาที “Between / stones.” เคลื่อนใกล้โม่หิน เห็นผงมัทฉะสีเขียวละเอียดตกจากร่อง อธิบายการบดเทนฉะ
• Café ที่ 28 วินาที “Behind the / curtain.” เข้าหาโรงชาตามทางหิน ผ่านผ้าม่านโนเรนสีเขียวที่แหวกกลาง สู่เคาน์เตอร์ไม้แสงอุ่น
• Ritual ที่ 32 วินาที “A slow / pour.” หยุดระดับโต๊ะ เห็นชามเซรามิกอยู่ขวาบนและแก้วนมใส่น้ำแข็งบนถาดไม้
• Latte ที่ 34.8 วินาที “One last / pour.” สายมัทฉะไหลเป็นริ้วผ่านนม ค้างที่ชั้นสีเขียวขาวให้เห็นชัด

ปุ่มแต่ละบทเลื่อนไปจุดพักตรงกับภาพ Play tour เล่นตามลำดับ กดหยุดหรือเลื่อนเองแล้วรับช่วงควบคุมทันที เปิดเสียงธรรมชาติได้ด้วยการกด เปิด Tea journal เป็นหน้าคู่ภาพประกอบกับบันทึกของบทนั้น มี Previous, Next, ปิดด้วย Escape และกลับตำแหน่งเดิม
หลังจบให้เลื่อนเข้าหน้า MORI Tea Menu มีภาพเครื่องดื่มสามแก้วและปุ่ม View recipe แยกกัน Iced Matcha Latte ใช้มัทฉะ 2 กรัม น้ำ 50 มล. นม 150 มล. และน้ำแข็ง, Usucha ใช้ 2 กรัมกับน้ำ 70 มล. 75°C, Matcha Oat Latte ใช้ 2 กรัม น้ำ 40 มล. และนมโอ๊ตอุ่น 160 มล. บนมือถือให้ภาพอยู่ด้านบนราวสองในสาม ข้อความอยู่ล่าง พับเมนูยาวและรักษาปุ่มควบคุมที่แตะได้ทุกจังหวะ""",

    'etale': """สร้างเว็บไซต์น้ำหอม ÉTALE N°01 · EAU DE PARFUM แบบอินเทอร์แอ็กทีฟเต็มจอ ใช้ React, TypeScript, Three.js และ Lenis เรนเดอร์เปลือกหอยกับขวดแก้วเป็นวัตถุสามมิติจริง กล้องเคลื่อนจากเหนือผิวน้ำลงไปใต้ทะเลในช็อตเดียว ผูกทุกตำแหน่งกับการเลื่อนและหมุนย้อนกลับได้ตลอดทาง

ภาพและวัสดุ
เริ่มด้วยมหาสมุทรสีน้ำเงินดำ #020814 มีแสงสะท้อนเป็นตาข่ายใต้ผิวน้ำและแสงฟ้าเฉียงจากขวาบน ตัวแบบอยู่ที่ประมาณ 65% ของความกว้างจอ เป็นเปลือกหอยเชลล์ทรงพัดมีสันนูนรัศมีจากบานพับไปขอบหยัก ทำสองฝาประกบกันจริง ผิวนอกมุกเหลือบคราม ม่วง และฟ้า ด้านในเป็นมุกขาวอมชมพู เงาไล่ตามร่อง วางขวดน้ำหอมทรงลูกแก้วใสในแอ่งฝาล่าง ให้เห็นการหักเห ขอบสะท้อนแสงและตราสลัก ÉTALE ที่หันเข้ากล้อง วัตถุต้องมีเงาและแสงรวมตัวบนพื้นผิวด้านล่าง
ให้อินเทอร์เฟซเหมือนเครื่องวัดระดับน้ำ เส้นรวมศูนย์ละเอียดรอบหอย มีขีดแบ่งองศา เสี้ยววงหมุนช้าและป้าย SEA SHELL ผูกกับตำแหน่งวัตถุ ใช้สี #7ef7ff สำหรับจุดสว่าง #eaf8ff สำหรับหัวเรื่อง #b5c8da สำหรับเนื้อหา ใช้ IBM Plex Mono กับตัวเลขและป้ายเล็ก, Inter กับปุ่ม, Bodoni Moda กับข้อความเชิงบรรณาธิการ ทำโลโก้ ÉTALE แบบเส้นเรขาคณิตบางเว้นช่องพร้อมสัญลักษณ์พัด

โครงจอ
เว้นขอบ clamp(24px,4.6vw,110px) ซ้ายบนตราและชื่อแบรนด์ กลางบน Experience, Composition, Flacon ขวาบนปุ่มคลื่นเสียง ปุ่ม Bag พร้อมตัวนับ และเมนู แถบล่างมีลำดับ 01–06 เส้นความคืบหน้าและมาตรวัดความลึกเป็นเมตร ขณะเริ่มเรนเดอร์แสดงตราหอย เส้นโหลดบาง และเปอร์เซ็นต์จริง แล้วเฟดเปิดภาพหลัก

กำกับการเลื่อน 850vh ด้วย p จาก 0 ถึง 1 ใช้ Lenis lerp 0.135 และ interpolation แบบ smoothstep ให้ภาพ ข้อความ และระดับน้ำสัมพันธ์กัน
• 0–10% มุมเงยจากระนาบน้ำ 74° ระยะกล้อง 10.4 มองลงที่หอยปิด ฝั่งซ้ายวาง EAU DE PARFUM / N°01 ตามด้วยโลโก้ขนาดใหญ่ “The hush between tides.” คำโปรย Sea spray, white orris and driftwood, suspended in a sphere of crystal. และปุ่ม Enter descent
• 10–28% “Opened / by the light.” กล้องถอยสู่ระยะ 13.2 คลื่นวงแหวนกระเพื่อมออก ฝาบนหมุนรอบบานพับเผยลูกแก้วที่ยังนอนอยู่ในแอ่ง ห้ามให้ลูกแก้วลอยก่อนเปิดฝา
• 28–45% “Salt, / warmed by skin.” ลูกแก้วยกขึ้นเข้าหากล้อง เงาแยกออกจากจุดแสงบนเปลือก เผย Top — Sea spray · bergamot, Heart — White orris · fleur de sel, Base — Driftwood · ambrette แสดงสัดส่วน Marine 46%, Mineral 32%, Woody 22%
• 45–64% “The horizon / goes quiet.” ลดมุมกล้องจาก 74° สู่ 6° ที่ 60% ระยะ 8.6 เห็นเส้นขอบฟ้าสนธยาและฝาหอยตั้งขึ้นด้านหลัง วางตัวหนังสือให้ต่ำลง
• 64–82% “Below, / only blue.” ลูกแก้วดิ่งลง กล้องตามผ่านแนวผิวน้ำที่ประมาณ 70.5% ให้มีช่วงที่เห็นทั้งบนและใต้น้ำก่อนลงถึง -6.5° เห็นลำแสงจากด้านบน ฝูงปลาระยะไกลและอนุภาคตามกระแส
• 82–100% กล้องเข้าระยะ 6.7 ลูกแก้วลอยหลังเลนส์ใส ปรากฏรายละเอียดสินค้า เลือก 50 ml ราคา €165 หรือ 100 ml ราคา €240 อัปเดตราคาและจำนวนใน Bag เมื่อกด Add to bag แสดง Concept store · Checkout unavailable

ให้จุดข้ามบทอยู่ที่ 0%, 23.5%, 40%, 61.5%, 78.5%, 100% เฟดข้อความเข้าออกพร้อมขยับขึ้น 26px แสดงทีละชุด บนจอแนวตั้งย้ายตัวแบบขึ้นเหนือข้อความ ย่อวงวัดให้พอดี รักษาพื้นที่กดปุ่มสินค้าและควบคุมเสียง ปิดการเร่งเลื่อนเมื่อผู้ใช้เลือกลดการเคลื่อนไหว""",

    'arch-residence': """สร้าง ARCH เว็บไซต์ทัวร์บ้านพักบนหน้าผาแบบพิพิธภัณฑ์สถาปัตยกรรม ใช้ Three.js และ JavaScript สร้างอาคาร ภูมิประเทศ น้ำ และเส้นทางกล้องแบบสามมิติให้ทำงานจริง เปิดมาเห็นแบบจำลองตัดขวางลอยกลางพื้นกระดาษสีงาช้าง #f5f3ed เป้าหมายคือพาผู้ชมจากภาพรวมผ่านช่องเปิดบนหลังคา ลงสู่ห้องพักและผิวน้ำ แล้วกลับไปเห็นบ้านยามค่ำจากมุมเดิม

ภาพเปิดและอาคาร
วางตัวอักษร ARCH ทรงเรขาคณิตหนาขนาดใหญ่สีเทาอุ่นจางเกือบเต็มความกว้างไว้หลังโมเดล อาคารกินพื้นที่กลางจอประมาณ 55–65% ของความกว้าง ฐานเป็นมวลหินบะซอลต์ผ่าซีก เห็นผนังหินขรุขระใต้แนวน้ำ สระกลมสีเขียวเทอร์ควอยซ์ด้านหน้าสะท้อนส่วนโค้งและสวน ผนังคอนกรีตงาช้างโค้งบางข้ามจากฝั่งลากูนไปถึงหน้าผาขวา ระยะพาด 114 เมตร เจาะ oculus 20 เมตรเหนือสระ 55 เมตร จัดระเบียงปลูกต้นไม้ห้าชั้นไล่ระดับตามหน้าผา มีแผ่นพื้นบาง กระจกสูง ห้องไม้โอ๊ก เฟิร์น พุ่มไม้ ใบไม้หลายระดับและเงาสัมผัสจริง

วาง ARCH ตัวหนาซ้ายบน เมนู Tour + ขวาบน ใช้ Helvetica Neue หรือ Arial ขนาดฐาน 15px หมึก #24251e ขอบจอ 2.3vw ใช้เส้นนำสายตาบางพร้อมจุดเล็กโยงป้ายจากสองข้างเข้าหาชิ้นส่วนจริง ฝั่งซ้าย The arch และ The round pool ฝั่งขวา The oculus, Five terraces และ The section เมื่อเปลี่ยนขนาดจอให้อัปเดตจุดฉายสามมิติ ตรงล่างซ้ายวาง “A private residence, under one span” ล่างขวามี Scroll to explore ↓

การเดินทาง
ตรึงมุมมองตลอดหน้า 1050vh ใช้ p เป็นสัดส่วนระยะเลื่อนที่ใช้ได้จริง สร้าง spline ต่อเนื่องสำหรับตำแหน่งกล้อง มุมมอง และ FOV เก็บค่าการหมุนแบบต่อเนื่องขณะก้มผ่านช่องเปิด เฟดป้ายและตัวอักษรยักษ์ออกเมื่อเข้าใกล้ คำบรรยายแต่ละจุดปรากฏชั่วครู่ด้วยเส้นบางและข้อความเล็ก ไม่บังพื้นที่อาคาร
• เริ่มที่ตำแหน่ง (-5,23,81) FOV 26.6° เห็นทั้งฐาน ค่อย ๆ เคลื่อนไปทางซ้ายถึง (-13,22,27) ที่ 11.2% เพื่อเน้นแนวโค้ง
• 22.2% เข้าตรงเหนือ oculus ที่ (-0.5,27,2.6) ก้ม 78° ขยาย FOV เป็น 63° แล้วลอดลงผ่านศูนย์กลางช่วง 26–34% ระวังไม่ให้กล้องตัดผนัง
• 44.5% หันเข้าระเบียงสีเขียว ให้เห็นความลึกระหว่างต้นไม้และกระจก พร้อม “Five terraces / A garden on every floor”
• 57.4% เข้าห้องนั่งเล่นที่ระดับสายตา 1.3 เปิด FOV ถึง 91° เผยหิน ไม้โอ๊ก เตาผิง แสงสะท้อนอุ่น จากนั้นถอยออกและกวาดผ่านขอบสระช่วง 66–70%
• 80.3% ขึ้นห้องสมุดระดับ 3.65 แสงไฟอ่านหนังสือสีอำพัน ชั้นหนังสือเต็มผนัง เห็นน้ำผ่านกระจก
• 90.7% ถอยกลับสู่สระ มองโค้งเหนือศีรษะและเงาสะท้อน จากนั้นถอยจนเห็นทั้งบ้าน เปลี่ยนแสงเป็นกลางคืน เปิดไฟห้องทีละชั้น
• 100% แสดง “Someone left the lights on.” ปุ่ม Enquire เปิดอีเมลที่มีหัวข้อเรื่องทัวร์สถาปัตยกรรม และ Back to daylight ↑ พากลับจุดเริ่ม

ให้เมนูเปิดรายชื่อ Arch, Oculus, Terraces, Living room, Library, Pool, Enquire กดแล้วเลื่อนกล้องไปตามเส้นทางเดียวกัน ป้ายบนโมเดลกดได้ เลื่อนย้อนกลับแล้วแสงและมุมกล้องกลับตรงเดิม บนมือถือย่อป้ายรอบนอก แยกข้อความกับโมเดลตามแนวตั้ง ให้เข้าถึงทั้งเจ็ดจุดผ่านเมนูได้""",

    'orbita': """สร้าง ORBITA — Saturn Expedition เป็นเว็บไซต์สำรวจดาวเสาร์เต็มหน้าจอด้วย HTML, CSS, JavaScript และ WebGL 2 เขียน shader เรนเดอร์ดาว วงแหวน เงา และบรรยากาศตามตำแหน่งกล้องจริง ทุกอย่างเคลื่อนตามการเลื่อนบนฉากเดียว เปิดมาจากอวกาศ เห็นดาวเต็มดวงพร้อมวงแหวนพาดทแยงจากซ้ายล่างไปขวาบน พื้นที่ด้านซ้ายว่างพอสำหรับชื่อขนาดใหญ่

ศิลป์และการจัดวาง
พื้นหลัง #06070b มีหมอกแสงน้ำตาลจางหลังดาวและดาวฤกษ์หลายขนาดกระจายอย่างเป็นธรรมชาติ ใช้สีงาช้าง #fff7e8 และทองอ่อน #edbf87 เฟรมแรกให้ศูนย์กลางดาวอยู่ x=69.5%, y=50.5% ของจอ ฝั่งรับแสงเป็นสีครีมน้ำผึ้ง อีกฝั่งมืดอย่างนุ่มนวล เห็นเส้นเมฆโค้งตามละติจูด แถบเมฆมีรายละเอียดหลายความถี่ ขั้วดาวออกเทาหม่น วงแหวนเป็นฝุ่นน้ำแข็งแถบบางนับร้อยเส้นสลับช่องว่าง โปร่งแสงบางช่วง แสดงด้านหน้าทับดาวและส่วนด้านหลังถูกบังอย่างถูกต้อง
เว้นขอบ 5.5vw ซ้ายบนเป็นไอคอนเส้นรูปดาววงแหวนและ ORBITA เว้นระยะตัวอักษร ขวาบน Flight plan พร้อมไอคอนเมนู วางเนื้อหาซ้ายกึ่งกลางระดับ 49% ใช้ Inter 11px ตัวพิมพ์ใหญ่ tracking 0.16em สำหรับป้าย ใช้ Georgia น้ำหนัก 400 ขนาด clamp(76px,11.5vw,205px) tracking -0.065em กับชื่อบท ตามด้วยคำอธิบายสั้นและปุ่มลูกศรวงกลมพร้อม Scroll to explore
ด้านล่างห่างขอบ 4vh เป็นเส้นแนวนอนบางกว้าง 75% ของพื้นที่ด้านใน มีสี่จุดขนาด 7px กับชื่อ Saturn, Clouds, Rings, Eclipse วางใต้เส้น เติมสีทองตามความคืบหน้า ตัวนับ 01 / 04 อยู่ขวาล่าง

กำกับการเดินทาง
ใช้ความสูงเอกสาร 760svh ตรึงฉากเต็มจอ แปลงระยะเลื่อนเป็น t จาก 0 ถึง 3 เลือกบทใกล้ที่สุดเพื่อแสดงข้อความ แต่คำนวณภาพจาก t แบบต่อเนื่อง กำหนดรัศมีดาวเป็น 1 ให้ A = smoothstep(0,1.4,t), B = smoothstep(1.55,3,t) ระยะกล้องจากศูนย์กลางเท่ากับ mix(3.6,1.69,A)+2.85B มุมเอียงของระนาบวงแหวนเป็นเรเดียน 0.37−0.60×smoothstep(0.38,1.78,t)+0.48B ให้กล้องข้ามจากเหนือวงแหวนไปด้านใต้ก่อนถอยออก
• t=0 “Solar system / Planet VI” หัวเรื่อง Saturn คำโปรย “Fly through the rings of a gas giant and into the shadow of its far side.”
• t=1 “Upper atmosphere” หัวเรื่อง Cloud belts ให้ดาวขยายล้นขอบภาพ เห็นแถบเมฆสีงาช้างและทอง ปรับเงาหลังข้อความให้ยังอ่านได้
• t=2 “Ring plane” หัวเรื่อง Ice & dust ให้เห็นแสงลอดช่องน้ำแข็ง คำนวณการตัดกันของรังสีกับทรงกลมและระนาบ เริ่มวงที่รัศมี 1.1 และค่อย ๆ จางที่ 2.29 มีช่องมืดเด่นราว 1.951 แสดงเงาดาวตกกระทบวงแหวน
• t=3 “Far side” หัวเรื่อง Eclipse เลื่อนแหล่งแสงไปหลังดาว เหลือขอบทองบางตัดกับฉากมืด ปุ่มสุดท้ายเป็น Return to Saturn ↑

เปิด Flight plan เป็นกล่องเลือกสี่จุด กด Escape ปิด คลิกจุดบนเส้น กดลูกศรซ้ายขวา หรือใช้ปุ่มถัดไปเพื่อเลื่อนถึงตำแหน่งที่ถูกต้อง โลโก้กลับต้นทาง บนมือถือแนวตั้งเลื่อนศูนย์ดาวไป x=50%, y=32% เริ่มระยะ 4.75 วางเนื้อหาเหนือขอบล่าง 16% หัวเรื่อง 19vw ให้เส้นทางเต็มความกว้าง ซ่อนตัวนับเมื่อที่แคบ จำกัด pixel ratio ที่ 1.6 และความกว้างเรนเดอร์ประมาณ 2000px วาดเฉพาะเมื่อเปลี่ยนมุมหรือขนาด เตรียมฉาก Canvas 2D ที่ยังเปลี่ยนบทได้เมื่อ WebGL ใช้งานไม่ได้""",

    'turbofan-xray': """สร้าง AEROLAB เป็นเว็บไซต์นิทรรศการวิศวกรรมแบบโต้ตอบเต็มหนึ่งหน้าจอสำหรับสำรวจเครื่องยนต์ Turbofan Engine ใช้ Three.js, GLSL และ GSAP สร้างชิ้นส่วนสามมิติที่หมุนและแยกออกได้จริง ผู้ชมควบคุมการหมุน ซูม ผ่าดูภายใน และเลือกขั้นการทำงานได้จากมุมเดียว

จอหลัก
ใช้พื้นสีน้ำเงินเกือบดำ #050c15 มีกริดเทคนิคจาง ๆ เส้นแบ่ง #203649 ข้อความ #d5e6f4 รอง #8ca4bb สีสถานะ #57e5ff อักษร Barlow น้ำหนัก 400–600 โลโก้ตัวหนาเอียง 800 และ IBM Plex Mono สำหรับป้ายและเลข ใช้ขอบแนวนอน clamp(24px,3.5vw,82px) จัดเป็นสามแถวในความสูง 100svh
แถวบนสูงประมาณ 9vh วางสัญลักษณ์ใบพัดและ AEROLAB ทางซ้าย ตัวเลือก Assembled, Cutaway, Exploded กลางจอ ให้ Cutaway ทำงานตั้งแต่เปิด ขวาบนเป็นสวิตช์ Airflow เปิด และ X-ray ปิด
พื้นที่หลักด้านซ้ายบนมีขีดฟ้าและ FIG. 01 / HIGH-BYPASS เหนือ Turbofan Engine ตัวหนาขาว ด้านขวาบนวาง AIR TEMPERATURE ไล่สีจาก COLD ฟ้าไป HOT ส้มขาว ด้านขวาล่างจัดกลุ่มปุ่ม +, −, คืนมุมมอง, ป้ายชิ้นส่วน, เต็มจอ ด้านล่างกลางมีคำแนะนำ Drag to orbit และ Scroll to zoom

โมเดลและแสง
วางแกนเครื่องยนต์ตามแนวนอน กินความกว้างราว 75% ของจอ หันปากพัดลมฝั่งซ้ายเข้าหาผู้ชมเล็กน้อยจนเห็นใบพัดเป็นวงรี ปลายไอพ่นชี้ขวา สร้างขอบปากท่ออะลูมิเนียมหนา โคนกลางทรงกรวย ใบพัดบิดเรียงรัศมี ปลอกนอก ช่องบายพาส แกนร่วม คอมเพรสเซอร์หลายแถวที่เล็กลง ห้องเผาไหม้วงแหวน กังหันและหัวฉีด ให้แต่ละกลุ่มมีความลึก ช่องว่าง การสะท้อนแบบโลหะขัด และเงาสัมผัส ใช้ไฟขอบฟ้าเย็นด้านหน้า แสงส้มจากแกนร้อนด้านหลัง ให้โรเตอร์หมุนรอบแกนตามยาว ส่วนสเตเตอร์อยู่นิ่ง
สร้างอนุภาคลากเส้นสั้นไหลจากซ้ายไปขวา เส้นฟ้าจำนวนมากไหลอ้อมแกนกลาง เส้นที่ผ่านคอมเพรสเซอร์บีบเข้าหากัน เปลี่ยนเป็นเหลืองส้มในห้องเผาไหม้ แล้วพุ่งจากหัวฉีด มี bloom บาง ๆ รักษารายละเอียดใบพัด ป้าย Fan, Compressor, Combustor, Turbine, Nozzle ยึดกับจุดฉายจริงของวัตถุ

โหมดสำรวจ
Cutaway ตัดเปลือกด้านผู้ชมให้เห็นชิ้นส่วนภายใน Assembled ปิดเปลือกกลับเป็นเครื่องสมบูรณ์ Exploded เลื่อนห้ากลุ่มแยกตามแนวแกน ปรับระยะกล้องให้เห็นครบทุกกลุ่ม ใช้ easing ราว 0.6–0.9 วินาที เมื่อเปลี่ยนโหมดขณะกำลังเคลื่อนให้เริ่มจากค่าปัจจุบัน เส้นอากาศและป้ายตามไปด้วย
ลากเพื่อ orbit และใช้ล้อหรือสองนิ้วซูม เมื่อเปิด X-ray ให้แสดงเลนส์กลมขอบเรืองแสงติดตำแหน่งเมาส์หรือนิ้ว เห็นภายในเฉพาะวงเลนส์ ระงับการหมุนระหว่างส่อง ปิดแล้วกลับมาหมุนได้

แผงล่าง
วางห้าปุ่มกว้างเท่ากันพร้อมหมายเลข ไอคอน และแถบเวลา เรียง 01 Suck, 02 Squeeze, 03 Bang, 04 Blow, 05 Exhaust ใต้ปุ่มมี Play ทรงกลมทางซ้าย หัวเรื่องและคำอธิบายสั้นกลางแถว ขวามีปุ่มก่อนหน้า 01 / 05 และถัดไป
เมื่อเลือกขั้น ให้เน้นกลุ่มชิ้นส่วนและเปลี่ยนข้อความพร้อมกัน อธิบาย Air intake ว่าพัดลมแบ่งลมเข้าบายพาสและแกน, Compression ว่าใบพัดเพิ่มความดัน, Combustion ว่าการเผาไหม้ต่อเนื่องทำให้ก๊าซขยายตัว, Power extraction ว่ากังหันขับเพลา, Jet thrust ว่าการเร่งก๊าซสร้างแรงขับ ระบุว่าเป็นภาพอธิบายเชิงการศึกษา
Play เปลี่ยนขั้นทุก 7 วินาที กด Space หยุดหรือเล่น เลข 1–5 และลูกศรเปลี่ยนขั้น A เปิดลม X เปิดเลนส์ L แสดงป้าย R คืนกล้อง F เต็มจอ บนมือถือย่อแถบเครื่องมือและชื่อขั้นให้พอดี เก็บโมเดลทั้งชิ้นและปุ่มเลือกขั้นไว้ในจอ ลดจำนวนอนุภาคเมื่อเฟรมเรตตก""",
}

# Extra prompts can be added independently from template releases.
media = [
    dict(id='apex-design',project='supercar',name='Runway reveal',kind='Video',cover='runway.webp',
         prep='ใช้ film-public/frames/000.webp เป็นภาพอ้างอิงสีและทรงรถ ส่งออก H.264 16:9 ที่ 24 fps ความยาว 8 วินาที',
         prompt='Create one photorealistic 8-second automotive shot at 24 fps, 16:9. Match the reference red supercar, wheels and headlights exactly across the take. The car remains stationary on an empty desert runway at sunset. Begin on the front wheel and reflections along the fender. Dolly backward in a shallow arc to reveal a front three-quarter view. Keep the lower left asphalt clear for type. Let the camera settle for the final second. No cuts, people, lettering, logos, spinning wheels or morphing.',
         output='แทน src/feature.mp4 และใช้เฟรมแรกเป็น src/feature.webp แล้ว build ใหม่ ส่วนนี้ไม่เปลี่ยน 384 เฟรมของทัวร์'),
    dict(id='mori-pour',project='mori',name='The matcha pour',kind='Video',cover='matcha-pour.webp',
         prep='ใช้ภาพแก้วและฉากจากช่วงท้าย flow-flight.mp4 เป็นภาพอ้างอิง เตรียมช็อต 16:9 ที่ 24 fps สำหรับตัดต่อช่วงวินาที 32–35',
         prompt='Film a single three-second close-up at 24 fps, 16:9. Match the reference tea-house counter, the camera angle and the glass of iced milk. At the start a thin ribbon of vivid matcha flows into the glass from above. Delicate green currents swirl between the ice cubes. Keep the camera steady, the rim sharp and the lighting soft. Settle into a layered iced latte by the final frame. No cuts, extra vessels, titles or overlays.',
         output='ตัดต่อช็อตเข้าท้ายคลิปหลัก แล้วส่งออก flow-flight.mp4 เต็ม 35 วินาที คง flowStops ไว้หากเวลาของแต่ละบทไม่เปลี่ยน ห้ามใช้ช็อตสั้นแทนทั้งไฟล์'),
]
