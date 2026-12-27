const content = {
  supercar: {
    th: {
      title: 'เลื่อนชมซูเปอร์คาร์จากรันเวย์ถึงห้องคนขับ', subject: 'รถยนต์',
      uses: 'เปิดตัวรถ · แกลเลอรีรถ · แคมเปญยานยนต์',
      controls: 'เลื่อนหน้าเว็บ ข้ามบท เปิดเสียง',
      prep: 'แตก ZIP แล้วเก็บภาพ 000.webp ถึง 383.webp ใน film-public/frames/ ตามลำดับ ส่วน Design ใช้ src/feature.mp4 และ src/feature.webp หากเปลี่ยนรถ ให้เตรียมเฟรมชุดใหม่ที่ขนาดเท่ากันทั้งหมด',
      prompt: `สร้าง VELOCE เว็บเปิดตัวซูเปอร์คาร์เต็มจอด้วย Vite และ Canvas 2D ใช้พื้นรันเวย์สีดำ ตัวอักษรขาวหนาเอียง และเส้นสีแดงบาง วางชื่อรุ่นกับสเปกไว้ชิดขอบ ให้เห็นรถเต็มคันตรงกลาง

ตรึงภาพระหว่างเลื่อน ใช้ภาพ WebP 384 เฟรมที่ให้มา แปลงความคืบหน้า 0–100% เป็นเฟรม 0–383 เลื่อนย้อนกลับได้ หยุดภาพทันทีเมื่อหยุดเลื่อน โหลดเฟรมใกล้เคียงล่วงหน้าและคงเฟรมล่าสุดไว้ระหว่างรอ ให้เมนู Overview, Performance, Aerodynamics และ Cockpit ข้ามไปเฟรม 0, 110, 192 และ 340

ต่อด้วยวิดีโอ Design แกลเลอรี 6 มุม และการ์ดสเปกรถที่ปรับค่าแล้วบันทึกเป็น PNG ได้ ระบุว่าสเปกเป็นข้อมูลตัวอย่าง บนมือถือให้ชื่อรุ่นอยู่ใต้รถและใช้การปัดขึ้นลงได้`
    },
    en: {
      prep: 'Extract the ZIP. Keep 000.webp through 383.webp in film-public/frames/ in order. Design uses src/feature.mp4 and src/feature.webp. Use a consistent resolution for all replacement frames.',
      prompt: `Build VELOCE, a full-screen supercar launch site with Vite and Canvas 2D. Frame the car against a black runway with bold italic white type and thin red rules. Keep the model name and specs at the edges so the car stays visible.

Pin the canvas and map scroll progress to the 384 supplied WebP frames, from 0 to 383. Scrub in either direction, hold on stop, preload nearby frames and keep the last decoded image visible while loading. Link Overview, Performance, Aerodynamics and Cockpit to frames 0, 110, 192 and 340.

Follow with a Design video, a six-angle gallery and a customizable spec card that exports as PNG. Mark specs as illustrative. On phones, place the model name below the car and support vertical swipes.`
    }
  },
  mori: {
    th: {
      title: 'เดินทางจากไร่ชาถึงมัทฉะหนึ่งแก้ว', subject: 'ร้านชา',
      uses: 'ร้านชา · เมนูคาเฟ่ · เรื่องราวแหล่งผลิต', controls: 'เลื่อนชม เปิดสูตร เปิดเสียง',
      prep: 'เก็บ flow-flight.mp4, flow-poster.webp และคลิปสำรอง flight.mp4 ไว้ข้าง index.html พร้อมไลบรารีใน ZIP ภาพ journal.png แบ่งเป็น 6 ช่อง และ drinks.webp แบ่งเป็น 3 ช่อง หากเปลี่ยนคลิป ใช้วิดีโอ 16:9 ที่ 24 fps แล้วปรับจุดเวลาของแต่ละบท',
      prompt: `สร้าง MORI เว็บไซต์ร้านชาญี่ปุ่นด้วย HTML, CSS และ GSAP ScrollTrigger ให้เหมือนเดินทางผ่านโลกจำลองในช็อตเดียว ใช้พื้นกระดาษสีข้าว ตัวพิมพ์มีเชิงสีเขียวป่า เมนูทรงแคปซูล และเว้นพื้นที่กลางภาพให้เห็นเส้นทางกล้อง

ตรึงวิดีโอเต็มจอ แสดงภาพปกจนเฟรมแรกพร้อม จับคู่การเลื่อนกับเวลาในคลิปหลักที่ Origin 0, Harvest 12, Craft 21, Café 28, Ritual 32 และ Latte 34.8 วินาที ไล่เวลาระหว่างจุดอย่างต่อเนื่องทั้งไปและกลับ ปุ่มข้ามบทต้องเปลี่ยนภาพกับข้อความพร้อมกัน หากโหลดไม่ได้ให้สลับไปคลิปสำรองตามความยาวจริง

เปิดสมุดภาพได้ทั้ง 6 บท ปิดท้ายด้วยการ์ดสูตรเครื่องดื่ม 3 ใบ บนมือถือให้เมนูและปุ่มสูตรอยู่ในระยะเอื้อมและไม่บังแก้วชา`
    },
    en: {
      prep: 'Keep flow-flight.mp4, flow-poster.webp, the backup flight.mp4 and bundled libraries beside index.html. The journal.png sheet has six panels and drinks.webp has three. For a new 16:9 film at 24 fps, retime the chapter markers.',
      prompt: `Build MORI, a Japanese tea house journey in HTML, CSS and GSAP ScrollTrigger. Use rice-paper tones, forest-green serif titles and pill navigation. Leave the center open for one continuous camera flight through a miniature landscape.

Pin the full-screen film. Hold its poster until the first frame is ready. Map scroll to Origin at 0, Harvest at 12, Craft at 21, Café at 28, Ritual at 32 and Latte at 34.8 seconds. Interpolate between stops in both directions. Chapter jumps must synchronize copy and footage. If the film fails, use the backup with timing adjusted to its duration.

Add an illustrated journal for all six stops and finish with three recipe cards that open on tap. Keep phone controls within reach and clear of the tea cup.`
    }
  },
  etale: {
    th: {
      title: 'เปิดเปลือกหอยแล้วดำดิ่งไปกับขวดน้ำหอม', subject: 'น้ำหอม',
      uses: 'เปิดตัวน้ำหอม · ผลิตภัณฑ์ความงาม · ร้านค้าต้นแบบ', controls: 'เลื่อนชม เปิดเสียง เลือกขนาด',
      prep: 'เตรียมชื่อแบรนด์ ข้อความสลัก กลิ่น และราคาของแต่ละขนาด แก้ข้อมูลใน src/content.ts ฉากทะเล เปลือกหอย และขวดสร้างด้วยโค้ดทั้งหมด ติดตั้งฟอนต์พร้อมแพ็กเกจของโปรเจกต์ได้เลย',
      prompt: `สร้าง ÉTALE N°01 เว็บน้ำหอมแบบ 3D ด้วย React, TypeScript, Three.js 0.170.0 และ Lenis ตรึงฉากไว้เต็มจอตลอดหน้า 850vh เริ่มจากผิวน้ำสีน้ำเงินเข้ม #020814 มีแสงสะท้อนเป็นริ้ว วางหอยเชลล์มุกทางขวาและข้อความ “The hush between tides.” แบบ Bodoni Moda ทางซ้าย ใช้ IBM Plex Mono กับมาตรวัดความลึก

สร้างวัตถุด้วยโค้ด ผูกกล้องกับการเลื่อนย้อนกลับได้ 6 บท เริ่มด้วยหอยปิด ที่ 10% เปิดฝาบนรอบบานพับ ที่ 28% ยกขวดแก้วทรงกลมสลักชื่อขึ้นพร้อมเผยกลิ่น ที่ 45% ลดกล้องสู่ขอบฟ้ายามเย็น ที่ 64% ตามขวดลอดผิวน้ำผ่านลำแสงและฝูงปลา ที่ 82% เปิดการ์ดกระจกฝ้า

ให้เลือก 50 ml €165 หรือ 100 ml €240 อัปเดตราคาและจำนวนใน Bag พร้อมแจ้งว่าเป็นร้านจำลอง บนมือถือวางขวดเหนือข้อความ ให้ผู้ใช้เปิดเสียงเอง`
    },
    en: {
      prep: 'Prepare the brand, engraving, scent notes and prices. Edit src/content.ts. The ocean, shell and bottle are generated in code. Fonts install with the project dependencies.',
      prompt: `Build ÉTALE N°01, a fragrance site in React, TypeScript, Three.js 0.170.0 and Lenis. Pin a full-screen scene across 850vh. Open on midnight water (#020814) with rippling caustics. Place a pearlescent scallop on the right, “The hush between tides.” in Bodoni Moda on the left and a depth gauge in IBM Plex Mono.

Model the scene in code. Drive six reversible chapters from scroll. Start with a closed shell. At 10% hinge its lid open. At 28% lift an engraved glass sphere and reveal scent notes. At 45% lower the camera to a dusk horizon. At 64% follow the bottle underwater through light shafts and fish. At 82% reveal a frosted glass product card.

Offer 50 ml at €165 and 100 ml at €240. Update the price and bag count, and disclose that checkout is unavailable. Stack the bottle above copy on phones. Start sound only on request.`
    }
  },
  'arch-residence': {
    th: {
      title: 'ทัวร์บ้านริมหน้าผาผ่าน 7 จุดชมวิว', subject: 'สถาปัตยกรรม',
      uses: 'พอร์ตสถาปนิก · โครงการที่พักอาศัย', controls: 'ข้ามจุดชม เล่นซ้ำ ติดต่อ',
      prep: 'เตรียมรายละเอียดบ้านและอีเมลผู้รับ เก็บภาพ WebP ทั้ง 5 ภาพใน public/ ตามชื่อเดิม อาคารสร้างด้วยโค้ด หากเปลี่ยนชื่อภาพให้แก้เส้นทางใน src/house.js ด้วย',
      prompt: `สร้าง ARCH เว็บไซต์ทัวร์บ้านริมหน้าผาด้วย Three.js และ Vite เปิดด้วยพื้นสีงาช้าง #f5f3ed และตัวอักษร ARCH ขนาดใหญ่แบบนิตยสาร วางโมเดลบ้านตัดขวางตรงกลาง มีซุ้มโค้ง ช่องเปิดวงกลม และสระกลมสะท้อนแสง ใช้ภาพพื้นผิวที่ให้มาประกอบฉาก

ผูกกล้องกับการเลื่อนตามเส้นทาง Arch → Oculus → Terraces → Living room → Library → Pool → Enquire ให้ลอดช่องเปิด ผ่านห้องต่าง ๆ แล้วกลับมาที่สระตอนค่ำ ไล่สีท้องฟ้าและเงาสะท้อนตามเวลา เลื่อนย้อนกลับได้ ป้ายชื่อและจุดนำทางต้องตรงกับมุมกล้องเสมอ

วางปุ่มเล่นซ้ำและปุ่มเปิดอีเมลในฉากสุดท้าย รอให้ผู้ใช้กดส่งในแอปอีเมล บนมือถือย้ายคำอธิบายไปขอบล่างเพื่อให้เห็นตัวบ้าน`
    },
    en: {
      prep: 'Prepare the property details and contact email. Keep the five WebP textures in public/. The house is generated in code. Update paths in src/house.js if you rename images.',
      prompt: `Build ARCH, a cliffside residence tour with Three.js and Vite. Open on ivory (#f5f3ed) with oversized editorial ARCH lettering. Center a cutaway house with a curved arch, an oculus and a reflective circular pool. Apply the supplied textures to the scene.

Tie camera travel to scroll through Arch → Oculus → Terraces → Living room → Library → Pool → Enquire. Fly through the roof opening and rooms, then return to the pool at dusk. Blend sky and reflections along the route. Allow reverse travel and keep captions and navigation markers in sync with each view.

End with replay and an enquiry button that opens a mail draft for the visitor to send. On phones move captions to the lower edge to preserve the architectural view.`
    }
  },
  orbita: {
    th: {
      title: 'บินชมวงแหวนดาวเสาร์แบบเรียลไทม์', subject: 'อวกาศ',
      uses: 'นิทรรศการอวกาศ · บทเรียนวิทยาศาสตร์', controls: 'เลื่อนชม ปุ่มลูกศร แผนการบิน',
      prep: 'เตรียมข้อความ 4 บทใน flight.js เก็บ inter.woff2 และใบอนุญาตไว้ข้าง index.html ตัวดาวและวงแหวนสร้างด้วย shader จึงเริ่มได้ทันทีโดยไม่ต้องเจนวิดีโอ',
      prompt: `สร้าง ORBITA เว็บสำรวจดาวเสาร์เต็มจอด้วย HTML, CSS, JavaScript และ WebGL 2 เปิดด้วยดาวเสาร์เต็มดวงบนท้องฟ้าดำ มีวงแหวนพาดทแยงและดาวเล็กไกลออกไป วางหัวเรื่องสีงาช้างกับป้ายตัวเลขสีทองอุ่นไว้ในพื้นที่ว่าง

ใช้ GLSL สร้างแถบเมฆ วงแหวนโปร่งบาง และเงาที่พาดบนผิวดาว ผูกการเลื่อนกับ 4 จุด Saturn, Clouds, Rings และ Eclipse ให้กล้องค่อย ๆ เข้าใกล้กลุ่มเมฆ ข้ามระนาบวงแหวน แล้วเข้าสู่เงาคราส เลื่อนถอยหลังผ่านเส้นทางเดิมได้

ทำเมนู Flight plan ให้เลือกจุดหมาย รองรับปุ่มลูกศรซ้ายขวาและปุ่มกลับจุดเริ่มต้น ปรับกรอบดาวตามสัดส่วนจอ จำกัดความละเอียดบนมือถือ และแสดงภาพสำรองที่ยังอ่านบทได้เมื่อใช้ WebGL 2 ไม่ได้`
    },
    en: {
      prep: 'Write four chapter captions in flight.js. Keep inter.woff2 and its license beside index.html. The planet and rings are generated by shaders, so no video is needed.',
      prompt: `Build ORBITA, a full-screen Saturn expedition with HTML, CSS, JavaScript and WebGL 2. Open with the entire planet in a black star field. Sweep the rings diagonally across the screen. Use ivory headings and warm gold coordinates in the negative space.

Render cloud belts, translucent ring bands and their shadows on Saturn in GLSL. Map scroll to four stops, Saturn, Clouds, Rings and Eclipse. Approach the clouds, pass the ring plane and move into eclipse. Reversing scroll should retrace the camera path.

Provide a Flight plan dialog for jumping to each stop, left and right arrow navigation and a return button. Reframe the planet for portrait screens, cap pixel density on mobile and keep chapters readable with a fallback illustration if WebGL 2 is unavailable.`
    }
  },
  'turbofan-xray': {
    th: {
      title: 'ผ่าเครื่องยนต์ไอพ่นด้วยเลนส์ X-ray', subject: 'วิศวกรรม',
      uses: 'สื่อสอนวิศวกรรม · สาธิตผลิตภัณฑ์', controls: 'หมุน ซูม เปิด X-ray เล่นอัตโนมัติ',
      prep: 'เตรียมคำอธิบาย 5 ขั้นใน src/ui.js และโลโก้ public/mark.svg เก็บ shader ใน src/ ไว้ครบ โมเดลสร้างจากโค้ด หลังรัน npm run build จะได้ dist/Turbofan.html สำหรับเปิดออฟไลน์',
      prompt: `สร้าง AEROLAB เว็บสาธิตเครื่องยนต์เทอร์โบแฟนแบบ 3D ในหนึ่งจอด้วย Three.js, GSAP และ GLSL วางเครื่องยนต์แนวนอนกลางฉากสีกราไฟต์ แสดงใบพัดโลหะและแกนเครื่องแบบผ่าซีก ใช้เส้นสีฟ้าแทนลมที่ผ่านรอบเครื่องและสีส้มแทนก๊าซร้อนในแกน

เริ่มในโหมด Cutaway ให้สลับเป็น Assembled หรือ Exploded โดยเคลื่อนชิ้นส่วนตามแนวแกนอย่างนุ่มนวล ลากเพื่อหมุน ซูม หรือสลับเป็นเลนส์ X-ray ที่เผยชิ้นส่วนใต้ตัวชี้ มีปุ่มซ่อนป้าย เส้นลม และรีเซ็ตมุมมอง

ให้เลือก Suck, Squeeze, Bang, Blow และ Exhaust ด้วยปุ่ม 1–5 หรือลูกศร เน้นชิ้นส่วนตามขั้น เล่นอัตโนมัติทุก 7 วินาทีและหยุดได้ ระบุว่าค่าเป็นตัวอย่าง จัดปุ่มใต้โมเดลบนมือถือ`
    },
    en: {
      prep: 'Prepare five stage descriptions in src/ui.js and a logo at public/mark.svg. Keep the shaders in src/. Geometry is generated in code. Run npm run build to produce dist/Turbofan.html for offline use.',
      prompt: `Build AEROLAB, a single-screen turbofan viewer with Three.js, GSAP and GLSL. Center a horizontal engine on a graphite background. Expose metallic blades and the core in cutaway. Use cyan streams for bypass air and orange streams for hot core gas.

Start in Cutaway. Animate parts along the shaft when switching to Assembled or Exploded. Support orbit dragging and zoom, plus an X-ray lens that reveals parts under the pointer. Include label and airflow toggles and a camera reset.

Highlight the active component for Suck, Squeeze, Bang, Blow and Exhaust. Allow stage selection with keys 1–5 and arrows. Add pausable autoplay advancing every seven seconds. Label values as illustrative. Place controls below the engine on phones.`
    }
  }
};
