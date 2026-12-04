/* ============================================================
   Hybrid BL Network & Creator Lab — ไฟล์ข้อความ (TH/EN)
   แก้ข้อความทั้งหมดของหน้าได้ที่ไฟล์นี้ไฟล์เดียว
   ทุกจุดที่อยู่ในวงเล็บเหลี่ยม [ ... ] คือ placeholder ที่รอธอร์เติม
   ============================================================ */
window.BL_CONTENT = {

  /* ---------- ตั้งค่า ---------- */
  settings: {
    defaultLang: "th",
    palette: "a",        // "a" = Linen & Wine (สว่าง) · "b" = Night Retreat (โทนเดียวกับ Persona Network)
    tagline: 0,          // 0, 1, 2 = tagline ตัวเลือกที่ 1–3
    reviewBar: false     // แถบรีวิวด้านล่าง (สลับ palette/tagline) · true = เปิดดูตัวเลือก
  },

  /* ---------- ลิงก์ ("" = ยังเป็น placeholder ปุ่มจะขึ้น "รอลิงก์") ---------- */
  links: {
    thbho: "https://thbho.com",
    creators: "https://creators.thbho.com",
    hybridAI: "https://thbho.com/AIGymmateXFactory.html",
    x: "https://x.com/widerooms",
    persona: "https://creators.thbho.com/HybridAIPersonaNetwork.html",
    gymmatex: "",        // [รอลิงก์]
    venue: "",           // [รอลิงก์]
    logoDark: "bl-media/thho-logo-dark.png",   // โลโก้ th.ho สีเข้ม (จากโฟลเดอร์ 07 โลโก้ th.ho)
    logoLight: "bl-media/thho-logo-light.png", // โลโก้ th.ho สีอ่อน สำหรับพื้นเข้ม
    identity: "bl-media/thor-identity.jpg"     // ภาพ 4 คน วงแดงคือธอร์ (ห้ามเอาวงแดงออก)
  },

  /* ---------- สื่อ ("" = แสดงกรอบ placeholder) ---------- */
  media: {
    heroPoster: "bl-media/hero.jpg",   // Level 1 · AI Clip Catalog › Higgsfield 13103e16 (รอธอร์ยืนยัน)
    heroVideo: "bl-media/hero.mp4",    // 5 วิ วนลูป ไม่มีเสียง
    ogImage: "https://creators.thbho.com/creator-img/og-hybrid-bl.jpg"
  },

  /* ---------- ตัวละคร (สีประจำตัว: Three ฟ้าอ่อน · B. ม่วง · Hour ส้ม) ---------- */
  cast: [
    { id: "three", name: "Three", mbti: "INFP", color: "#8FC3E8", image: "creator-img/persona-three-v2.jpg" },
    { id: "b",     name: "B.",    mbti: "INFJ", color: "#9B6FD0", image: "creator-img/persona-b-v2.jpg" },
    { id: "hour",  name: "Hour",  mbti: "ESTP", color: "#E8822E", image: "creator-img/persona-hour-v2.jpg" }
  ],

  /* ---------- เรื่อง flagship (เพิ่ม/ลดรายการได้ การ์ดจะเรียงเอง) ---------- */
  flagship: [
    { id: "quiet-hours", title: "Quiet Hours", pair: "three-hour", trailer: "bl-media/fl-quiet-hours.mp4", poster: "bl-media/fl-quiet-hours.jpg", sample: true, from: "When We're Far Apart", x: "1968694767367127115" },
    { id: "30-days",     title: "30 Days, Same Roof", pair: "three-b", trailer: "bl-media/fl-30-days.mp4", poster: "bl-media/fl-30-days.jpg", sample: true, from: "Exploring Together", x: "1959629176081907886" },
    { id: "orange-guard", title: "The Orange Guard", pair: "", trailer: "bl-media/fl-orange-guard.mp4", poster: "bl-media/fl-orange-guard.jpg", sample: true, from: "The Secret Agents · teaser", x: "2064692207236649126" }
  ],

  /* ---------- เครื่องมือ (แสดงเป็นชื่อข้อความ ไม่ใช้โลโก้) ---------- */
  tools: ["Seedance", "Kling", "Higgsfield", "Claude", "ElevenLabs", "Suno", "Topaz Labs"],

  /* ---------- มินิควิซ: ตัวเลือกแต่ละข้อให้คะแนนคู่ตามลำดับนี้ ---------- */
  quizMap: ["three-b", "three-hour", "b-hour"],

  /* ============================================================
     ภาษาไทย
     ============================================================ */
  th: {
    meta: {
      title: "Hybrid BL Network & Creator Lab",
      description: "Real-life BL ความสัมพันธ์ชายรักชายในชีวิตจริงที่เล่าด้วยสไตล์โรแมนติกแบบ BL ผ่านตัวละครที่คิดและทำตาม MBTI และเป็นพื้นที่ให้แฟน BL ทุกเพศมาเรียนและทำหนังของตัวเองด้วย AI"
    },
    nav: { what: "Real-life BL", cast: "ตัวละคร", pairs: "จับคู่ MBTI", lab: "Creator Lab", charter: "กติกา", creators: "Creators →", join: "ร่วมเป็นผู้สร้าง" },
    preview: "หน้าตัวอย่าง · เตรียมเปิดตัวเร็ว ๆ นี้",
    hero: {
      eyebrow: "Real-life BL · Hybrid AI by ThB.Ho",
      title: "Hybrid BL Network & Creator Lab",
      taglines: [
        "เรื่องรัก ๆ (ลับ) ของผู้ชาย ที่คุณเป็นคนสร้างเอง",
        "รักที่จับต้องได้ เล่าโดยคนดูที่กลายมาเป็นผู้สร้าง",
        "ทุกคนมีเรื่องรักของตัวเอง มาทำให้เป็นหนังกัน"
      ],
      lead: "ที่นี่คือพื้นที่ของแฟน BL ทุกเพศ มาเรียน แลกเปลี่ยนความรู้ และทำหนังหรือซีรีส์ของตัวเองด้วยเครื่องมือ AI โดยมีงานของธอร์เป็นตัวอย่างให้ดูก่อนลงมือ",
      cta1: "ร่วมเป็นผู้สร้าง",
      cta2: "ดูผลงานตัวอย่าง",
      media: "[รอภาพ/วิดีโอ hero จากธอร์ · 16:9]",
      credit: "A HYBRID AI BY ThB.Ho PRODUCTION"
    },
    what: {
      eyebrow: "แนวคิด",
      title: "Real-life BL คืออะไร",
      lead: "ความสัมพันธ์ชายรักชายในชีวิตจริง ที่ถูกมองหรือนำเสนอในสไตล์โรแมนติกแบบ BL อยู่ตรงกลางระหว่าง BL ที่เป็นเรื่องแต่งล้วน ๆ กับความสัมพันธ์จริงของเกย์ ได้ความสมดุลแบบไฮบริด ไม่เวอร์เกินไป ไม่เครียดเกินไป และใครก็สร้างได้",
      spectrum: {
        left: "BL", leftSub: "เรื่องแต่ง",
        mid: "Real-life BL", midSub: "สมดุลแบบไฮบริด",
        right: "ชีวิตเกย์จริง", rightSub: "เรื่องจริง",
        label: "Real-life BL อยู่ตรงกลางระหว่าง BL ที่เป็นเรื่องแต่ง กับความสัมพันธ์จริงของเกย์"
      },
      compare: {
        caption: "ความต่างระหว่าง BL, Real-life BL และชีวิตจริง",
        head: ["ด้าน", "BL (ซีรีส์/นิยาย)", "Real-life BL", "ชีวิตจริง"],
        rows: [
          ["จุดประสงค์", "แฟนตาซี ความบันเทิง", "สนุกแบบ BL และยังสะท้อนชีวิตจริง", "สะท้อนประสบการณ์จริง"],
          ["บรรยากาศ", "โรแมนติกสูง โลกสวย อุปสรรคน้อย", "โรแมนติกพอดี มีปัญหาจริงแต่ไม่หนักจนเครียด", "ซับซ้อน มีแรงกดดันทางสังคม"],
          ["บทบาท", "มักแบ่งบทชัดเจน (seme/uke)", "บทบาทมาจากบุคลิก MBTI ของแต่ละคน", "ยืดหยุ่นกว่า ไม่ตายตัว"],
          ["ผู้สร้างหลัก", "ผู้หญิงเพื่อผู้หญิง", "ใครก็สร้างได้ สาววาย เกย์ หนุ่มวาย หรือใครก็ตาม", "คนในชุมชนเกย์และเควียร์เอง"]
        ]
      },
      cards: [
        { t: "สมดุลแบบไฮบริด", d: "หวานแบบ BL แต่จริงแบบชีวิต ไม่เวอร์เกินไป และไม่เครียดเกินไป ดูสนุกและเชื่อได้ในเวลาเดียวกัน" },
        { t: "ตัวละครจริง สถานที่จริง", d: "ตัวละครคิดและทำตามบุคลิก MBTI ที่ไม่เปลี่ยนไปมา และเรื่องเกิดในรีทรีต เวลเนส ฟิตเนส และสถานที่ที่คุณไปได้จริง" },
        { t: "ใครก็สร้างได้", d: "จะเป็นสาววาย เกย์ หนุ่มวาย หรือใครก็ตาม ก็เข้าถึงได้ และมาสร้างเรื่องของตัวเองได้ทุกคน" }
      ]
    },
    cast: {
      eyebrow: "Starter Cast",
      title: "Meet the Cast",
      lead: "ตัวละครตั้งต้นทั้ง 3 คนเป็น Hybrid AI สร้างจากตัวธอร์จริงราว 70% และ AI อีก 30% แตะที่การ์ดเพื่อดู MBTI และบทบาทของแต่ละคน",
      identity: {
        eyebrow: "คนจริงเบื้องหลังตัวละคร",
        title: "THOR × Hybrid AI",
        text: "คนในวงแดงคือธอร์ตัวจริง อีก 3 คนคือ Three, B. และ Hour ที่สร้างจากหน้าตา รูปร่าง และบุคลิกของเขาราว 70% แล้วให้ AI เติมอีก 30% ตัวละครทุกตัวในเครือ ThB.Ho เริ่มต้นจากคนจริง",
        motto: "Merging Myself with AI · คนจริง 70% · AI 30%",
        alt: "ภาพพอร์ตเทรต 4 ภาพ คนในวงแดงคือธอร์ตัวจริง อีกสามภาพคือตัวละคร Hybrid AI"
      },
      flip: "แตะการ์ดเพื่อพลิกดูด้านหลัง",
      imageAlt: "ภาพตัวละคร",
      image: "[รอภาพจากธอร์]",
      mbtiText: "[รอข้อความ MBTI จากธอร์]",
      roles: { three: "นักเล่าเรื่อง", b: "นักวางกลยุทธ์", hour: "สายลุย" },
      alias: { hour: "อาวว์ / @HO" }
    },
    pairs: {
      eyebrow: "Interactive",
      title: "MBTI Pair Explorer",
      lead: "ลองจับคู่ตัวละคร 2 คน แล้วดูว่าคู่นี้มีเคมีแบบไหน และเรื่องจะเริ่มจากตรงไหนได้บ้าง",
      pick: "เลือกตัวละคร 2 คน",
      dynamicLabel: "เคมีของคู่นี้",
      dynamic: "[รอข้อความ MBTI จากธอร์]",
      seedLabel: "จุดเริ่มเรื่อง",
      seeds: {
        "three-b": "(เสนอ) คนคิดเยอะสองคนต้องมาอยู่ใต้หลังคาเดียวกัน 30 วัน",
        "three-hour": "(เสนอ) ทริปรีทรีต 3 วัน 2 คืน คนที่ชอบความเงียบได้ห้องติดกับคนที่อยู่นิ่งไม่เป็น",
        "b-hour": "[รอจุดเริ่มเรื่องจากธอร์]"
      },
      cta: "ใช้คู่นี้เริ่มเรื่องของคุณ",
      needTwo: "เลือกเพิ่มอีก 1 คนเพื่อดูคู่",
      quiz: {
        title: "ควิซสั้น ๆ: คุณเหมาะกับคู่ไหน",
        note: "คำถามด้านล่างเป็นโครงร่าง ธอร์จะใส่คำถามจริงภายหลัง",
        questions: [
          { q: "[คำถามข้อ 1 — รอธอร์]", a: ["[ตัวเลือก A]", "[ตัวเลือก B]", "[ตัวเลือก C]"] },
          { q: "[คำถามข้อ 2 — รอธอร์]", a: ["[ตัวเลือก A]", "[ตัวเลือก B]", "[ตัวเลือก C]"] },
          { q: "[คำถามข้อ 3 — รอธอร์]", a: ["[ตัวเลือก A]", "[ตัวเลือก B]", "[ตัวเลือก C]"] },
          { q: "[คำถามข้อ 4 — รอธอร์]", a: ["[ตัวเลือก A]", "[ตัวเลือก B]", "[ตัวเลือก C]"] },
          { q: "[คำถามข้อ 5 — รอธอร์]", a: ["[ตัวเลือก A]", "[ตัวเลือก B]", "[ตัวเลือก C]"] }
        ],
        submit: "ดูผล",
        incomplete: "ตอบให้ครบทุกข้อก่อนนะ",
        result: "คู่ที่เหมาะกับคุณ",
        resultNote: "ผลนี้เป็นตัวอย่าง วิธีคิดคะแนนยังรอธอร์ยืนยัน",
        use: "ดูคู่นี้ด้านบน"
      }
    },
    flagship: {
      eyebrow: "Flagship Preview",
      title: "ผลงานตัวอย่าง",
      lead: "เรื่องที่กำลังพัฒนาอยู่ตอนนี้ เรื่องแรกที่จะได้ทำจริงคือ [ชื่อเรื่อง flagship — รอธอร์เลือก]",
      option: "กำลังพัฒนา",
      bts: "เบื้องหลังโปรดักชัน",
      trailer: "[รอ trailer จากธอร์]",
      soon: "ตัวอย่างหนังเร็ว ๆ นี้",
      sample: "ตัดจากผลงานจริง",
      watch: "ดูเต็มบน X",
      pairTbd: "[คู่ตัวละคร — รอธอร์]",
      items: {
        "quiet-hours": { sub: "ชั่วโมงเงียบ", d: "ทริปรีทรีตเวลเนส 3 วัน 2 คืน" },
        "30-days": { sub: "", d: "[เรื่องย่อ — รอธอร์]" },
        "orange-guard": { sub: "", d: "[เรื่องย่อ — รอธอร์]" }
      }
    },
    lab: {
      eyebrow: "Creator Lab",
      title: "จากคนดูสู่ผู้สร้าง",
      lead: "ทุกวันนี้เครื่องมือ AI ถูกลงและใช้ง่ายขึ้นเรื่อย ๆ ใครก็ทำหนังของตัวเองได้ เริ่มจากฉากเดียวก่อนก็พอ",
      chosen: "คู่ที่คุณเลือก",
      steps: [
        { t: "ดู", d: "ดูผลงานตัวอย่าง และดูเบื้องหลังว่าทำกันอย่างไร" },
        { t: "เรียน", d: "เรียนวิธีทำ และแลกเปลี่ยนความรู้กับเพื่อนในแล็บ" },
        { t: "ทำฉากแรกของคุณ 60 วินาที", d: "เลือกคู่ตัวละคร แล้วลงมือทำฉากเปิดเรื่องของคุณเอง" },
        { t: "ทำซีรีส์กับคนที่ชอบแนวเดียวกัน", d: "รวมทีมกับคนที่ชอบเรื่องแบบเดียวกัน แล้วต่อยอดเป็นซีรีส์ด้วยกัน" }
      ],
      toolsLabel: "เครื่องมือที่ใช้",
      toolsMore: "",
      toolsNote: "ชื่อเครื่องมือเป็นของเจ้าของแต่ละราย ยกมาเป็นตัวอย่างเท่านั้น"
    },
    rooms: {
      eyebrow: "Co-create Rooms",
      title: "ห้องสร้างร่วม",
      lead: "หน้าตาห้องที่ทีมผู้สร้างใช้ทำงานด้วยกัน ลองกดเล่นได้",
      mock: "หน้าจำลอง ไม่ใช่ข้อมูลจริง",
      vote: { t: "โหวตพล็อต", d: "ลองโหวตว่าเรื่องควรไปทางไหนต่อ", options: ["[ตัวเลือกพล็อต A]", "[ตัวเลือกพล็อต B]", "[ตัวเลือกพล็อต C]"], picked: "คุณโหวตข้อนี้ (จำลอง)" },
      roles: { t: "แบ่งงาน", d: "ลองจองตำแหน่งในทีม", list: ["เขียนบท", "ภาพ", "เสียง", "ตัดต่อ"], open: "ว่าง", taken: "คุณจองแล้ว (จำลอง)" },
      challenge: { t: "ชาเลนจ์ฉากเดียว 60 วิ", d: "ทุกคนได้โจทย์เดียวกัน แล้วทำออกมาเป็นฉากเดียวยาว 60 วินาที", prompt: "[โจทย์ชาเลนจ์ — รอธอร์]", unit: "วินาที" }
    },
    showcase: {
      eyebrow: "Showcase",
      title: "ผลงานจากแฟน ๆ",
      empty: "พื้นที่โชว์งานของคุณ เร็ว ๆ นี้",
      slot: "ที่ว่างสำหรับผลงานของคุณ"
    },
    membership: {
      eyebrow: "Membership",
      title: "ระดับสมาชิก",
      lead: "สิทธิประโยชน์และราคาจะประกาศเร็ว ๆ นี้",
      tiers: [
        { name: "Silver B", perks: ["[สิทธิประโยชน์ข้อ 1 — รอธอร์]", "[สิทธิประโยชน์ข้อ 2 — รอธอร์]", "[สิทธิประโยชน์ข้อ 3 — รอธอร์]"] },
        { name: "Gold T", perks: ["[สิทธิประโยชน์ข้อ 1 — รอธอร์]", "[สิทธิประโยชน์ข้อ 2 — รอธอร์]", "[สิทธิประโยชน์ข้อ 3 — รอธอร์]"] },
        { name: "Platinum V", perks: ["[สิทธิประโยชน์ข้อ 1 — รอธอร์]", "[สิทธิประโยชน์ข้อ 2 — รอธอร์]", "[สิทธิประโยชน์ข้อ 3 — รอธอร์]"] }
      ],
      priceLabel: "ราคา",
      price: "[รอยืนยัน]"
    },
    ecosystem: {
      eyebrow: "Ecosystem",
      title: "ส่วนหนึ่งของเครือ ThB.Ho",
      lead: "แตะหรือชี้ที่แต่ละจุดเพื่ออ่านรายละเอียด",
      center: { name: "Hybrid BL Network & Creator Lab", d: "ชุมชนและแล็บสำหรับทำ Real-life BL ใช้ระบบ Hybrid AI ชุดเดียวกับธุรกิจอื่นในเครือ ThB.Ho" },
      nodes: [
        { id: "gymmatex", name: "GYMMATEX", d: "ฟิตเนส เวลเนส และรีทรีต ที่ที่เรื่องราวในจอออกมาเกิดขึ้นจริงได้" },
        { id: "venue", name: "Hybrid AI Venue Network", d: "เครือข่ายสถานที่จริง ใช้ถ่ายทำ จัดอีเวนต์ และให้แฟน ๆ ได้เจอกันนอกจอ" },
        { id: "x", name: "WIDEROOMS X ThB.Ho", d: "บัญชี X หลัก ที่ลงผลงานและความเคลื่อนไหวของตัวละคร" },
        { id: "persona", name: "Hybrid AI Persona Network", d: "เครือข่ายตัวละคร Hybrid AI และบริการสร้าง persona ในแบบของคุณเอง" }
      ],
      open: "ไปที่หน้านี้",
      pending: "รอลิงก์",
      hub: "ดูภาพรวมทั้งหมดได้ที่"
    },
    charter: {
      eyebrow: "Creator Charter ฉบับย่อ",
      title: "กติกาชุมชน",
      note: "ฉบับเต็มกำลังร่างและจะให้ทนายตรวจก่อนใช้ ตอนนี้ยังไม่เปิดรับสมัคร",
      rules: [
        "ผู้ร่วมสร้างต้องอายุ 20 ปีขึ้นไป",
        "ใช้เฉพาะตัวละครที่คิดเองหรือได้รับอนุญาตแล้ว และห้ามใช้หน้าคนจริงที่เจ้าตัวไม่ได้ยินยอม",
        "ห้ามใช้ตัวละครของค่ายหรือเจ้าของลิขสิทธิ์รายอื่น",
        "บอกทุกครั้งว่างานนี้ใช้ AI",
        "งานที่ลงในพื้นที่สาธารณะต้องดูได้ทุกคน ไม่มีเนื้อหาโจ่งแจ้ง"
      ]
    },
    join: {
      eyebrow: "Waitlist · Open Call",
      title: "ลงชื่อรอเป็นผู้สร้างรุ่นแรก",
      lead: "ขอแค่ชื่อเล่น อีเมล และบอกเราว่าคุณเป็นแบบไหน ไม่ขอข้อมูลอื่นเพิ่ม",
      nick: "ชื่อเล่น",
      email: "อีเมล",
      type: "คุณเป็นแบบไหน",
      types: ["เป็นคนดู", "อยากลองสร้างเอง", "มีทักษะโปรดักชันอยู่แล้ว"],
      age: "ยืนยันว่าอายุ 20 ปีขึ้นไป",
      accept: "ยอมรับกติกาชุมชน",
      submit: "ลงชื่อ",
      errors: { nick: "กรุณาใส่ชื่อเล่น", email: "อีเมลยังไม่ถูกต้อง ตัวอย่าง name@example.com", type: "กรุณาเลือก 1 ข้อ", age: "กรุณายืนยันว่าอายุ 20 ปีขึ้นไป", accept: "กรุณากดยอมรับกติกาชุมชน" },
      doneTitle: "ฟอร์มใช้งานได้ (โหมดทดลอง)",
      done: "ตอนนี้หน้านี้ยังไม่ได้เชื่อมระบบหลังบ้าน ข้อมูลที่กรอกจึงยังไม่ถูกส่งหรือบันทึกไว้ที่ไหน เมื่อเปิดรับจริงจะประกาศทาง X @widerooms",
      again: "กรอกอีกครั้ง"
    },
    footer: {
      note: "ตัวละครเป็น Hybrid AI (คนจริง 70% · AI 30%)",
      ai: "ภาพและวิดีโอในหน้านี้สร้างด้วย AI",
      copy: "© 2026 Hybrid Creator Labs · ThB.Ho",
      links: { hybridAI: "Hybrid AI by ThB.Ho", x: "WIDEROOMS X ThB.Ho", thbho: "thbho.com", creators: "Creators", persona: "Persona Network" }
    },
    review: { label: "โหมดรีวิวสำหรับธอร์", palette: "Palette", tagline: "Tagline", a: "A · Linen & Wine", b: "B · Night Retreat" }
  },

  /* ============================================================
     ENGLISH
     ============================================================ */
  en: {
    meta: {
      title: "Hybrid BL Network & Creator Lab",
      description: "Real-life BL: real relationships between men, told in BL's romantic style through MBTI-driven characters, and a lab where fans of every gender learn to make their own films with AI."
    },
    nav: { what: "Real-life BL", cast: "Cast", pairs: "MBTI pairs", lab: "Creator Lab", charter: "Rules", creators: "Creators →", join: "Become a creator" },
    preview: "Preview page · launching soon",
    hero: {
      eyebrow: "Real-life BL · Hybrid AI by ThB.Ho",
      title: "Hybrid BL Network & Creator Lab",
      taglines: [
        "Men's (secret) love stories, and you're the one who makes them",
        "Love you can touch, told by viewers who became makers",
        "Everyone has a love story. Come make yours a film"
      ],
      lead: "A place for BL fans of every gender to learn, share what they know, and make their own films or series with AI tools. Thor's work is here as a quality example to watch before you start.",
      cta1: "Become a creator",
      cta2: "See sample work",
      media: "[Hero image/video pending from Thor · 16:9]",
      credit: "A HYBRID AI BY ThB.Ho PRODUCTION"
    },
    what: {
      eyebrow: "The idea",
      title: "What is Real-life BL?",
      lead: "Real-life relationships between men, seen or told in the romantic style of BL. It sits in the middle, between BL as pure fiction and the real relationships of gay men: a balanced hybrid, never too over-the-top and never too heavy, that anyone can create.",
      spectrum: {
        left: "BL", leftSub: "Fiction",
        mid: "Real-life BL", midSub: "A balanced hybrid",
        right: "Real gay life", rightSub: "Reality",
        label: "Real-life BL sits between fictional BL and real gay relationships"
      },
      compare: {
        caption: "How BL, Real-life BL and real life differ",
        head: ["", "BL (series/novels)", "Real-life BL", "Real life"],
        rows: [
          ["Purpose", "Fantasy and entertainment", "BL-style fun that still reflects real life", "Reflects lived experience"],
          ["Mood", "Very romantic, idealised, few obstacles", "Romantic but grounded, real problems without the weight", "Complex, with social pressure"],
          ["Roles", "Often fixed (seme/uke)", "Roles come from each character's MBTI type", "More flexible, not fixed"],
          ["Main creators", "Women, for women", "Anyone: BL fans, gay men, fanboys, everyone", "Gay and queer people themselves"]
        ]
      },
      cards: [
        { t: "A balanced hybrid", d: "Sweet like BL, true like life. Never too over-the-top, never too heavy: fun and believable at once." },
        { t: "Real characters, real places", d: "Characters think and act from a fixed MBTI type, and stories happen at retreats, wellness spaces, gyms and places you can really go." },
        { t: "Anyone can create", d: "BL fans, gay men, fanboys or anyone else can get in and make a story of their own." }
      ]
    },
    cast: {
      eyebrow: "Starter Cast",
      title: "Meet the Cast",
      lead: "Three starter characters, each a Hybrid AI built about 70% from Thor himself and 30% AI. Tap a card to see MBTI and role.",
      identity: {
        eyebrow: "The real person behind the cast",
        title: "THOR × Hybrid AI",
        text: "The man in the red circle is the real Thor. The other three are Three, B. and Hour, built about 70% from his face, body and personality, with AI adding the other 30%. Every ThB.Ho character starts from a real person like this.",
        motto: "Merging Myself with AI · 70% real · 30% AI",
        alt: "Four portraits. The man in the red circle is the real Thor; the other three are Hybrid AI characters"
      },
      flip: "Tap to flip the card",
      imageAlt: "Character portrait",
      image: "[Image pending from Thor]",
      mbtiText: "[MBTI copy pending from Thor]",
      roles: { three: "The storyteller", b: "The strategist", hour: "The go-getter" },
      alias: { hour: "@HO" }
    },
    pairs: {
      eyebrow: "Interactive",
      title: "MBTI Pair Explorer",
      lead: "Pick two characters to see the pairing that anchors a story template.",
      pick: "Pick two characters",
      dynamicLabel: "Pair dynamic",
      dynamic: "[MBTI copy pending from Thor]",
      seedLabel: "Starter plot",
      seeds: {
        "three-b": "(Proposed) Two over-thinkers have to share one roof for 30 days.",
        "three-hour": "(Proposed) A 3-day, 2-night wellness retreat puts the quiet one next door to the one who never sits still.",
        "b-hour": "[Starter plot pending from Thor]"
      },
      cta: "Build your story with this pair",
      needTwo: "Pick one more to see the pair",
      quiz: {
        title: "Mini quiz: which pair fits you?",
        note: "Question outline is a placeholder. Thor will add the real questions later.",
        questions: [
          { q: "[Question 1 — pending]", a: ["[Option A]", "[Option B]", "[Option C]"] },
          { q: "[Question 2 — pending]", a: ["[Option A]", "[Option B]", "[Option C]"] },
          { q: "[Question 3 — pending]", a: ["[Option A]", "[Option B]", "[Option C]"] },
          { q: "[Question 4 — pending]", a: ["[Option A]", "[Option B]", "[Option C]"] },
          { q: "[Question 5 — pending]", a: ["[Option A]", "[Option B]", "[Option C]"] }
        ],
        submit: "See result",
        incomplete: "Answer every question to see your result",
        result: "Your pair",
        resultNote: "Sample result. Scoring logic pending Thor's confirmation.",
        use: "View this pair in the explorer"
      }
    },
    flagship: {
      eyebrow: "Flagship Preview",
      title: "Sample work",
      lead: "[Flagship title — pending Thor's pick] Current options below.",
      option: "In development",
      bts: "Behind the production",
      trailer: "[Trailer pending from Thor]",
      soon: "Trailer coming soon",
      sample: "Cut from released work",
      watch: "Watch in full on X",
      pairTbd: "[Pair — pending]",
      items: {
        "quiet-hours": { sub: "ชั่วโมงเงียบ", d: "A 3-day, 2-night wellness retreat" },
        "30-days": { sub: "", d: "[Synopsis — pending]" },
        "orange-guard": { sub: "", d: "[Synopsis — pending]" }
      }
    },
    lab: {
      eyebrow: "Creator Lab",
      title: "From viewer to creator",
      lead: "AI tools get cheaper and easier every day. Ordinary people can make their own films, starting with one scene.",
      chosen: "Your pair",
      steps: [
        { t: "Watch", d: "Watch sample work and how it was made." },
        { t: "Learn", d: "Learn the method and trade knowledge with others in the lab." },
        { t: "Make your first 60-second scene", d: "Choose a pair and make your own opening scene." },
        { t: "Make a series together", d: "Team up with people who like the same style and build a series." }
      ],
      toolsLabel: "Tools used",
      toolsMore: "",
      toolsNote: "Tool names belong to their owners and are shown as examples only."
    },
    rooms: {
      eyebrow: "Co-create Rooms",
      title: "Co-create rooms",
      lead: "A sample of how a room looks when a creator team works together.",
      mock: "Sample (mock), not real data",
      vote: { t: "Plot vote", d: "Try picking where the story goes", options: ["[Plot option A]", "[Plot option B]", "[Plot option C]"], picked: "Your pick (sample)" },
      roles: { t: "Split the work", d: "Try claiming a role on the team", list: ["Script", "Visuals", "Sound", "Edit"], open: "Open", taken: "Claimed by you (sample)" },
      challenge: { t: "One-scene, 60-second challenge", d: "Everyone gets the same brief and makes one 60-second scene.", prompt: "[Challenge brief — pending]", unit: "seconds" }
    },
    showcase: {
      eyebrow: "Showcase",
      title: "Fan creator showcase",
      empty: "Your work goes here. Coming soon.",
      slot: "Empty slot for your work"
    },
    membership: {
      eyebrow: "Membership",
      title: "Membership tiers",
      lead: "Benefits and prices are not confirmed yet.",
      tiers: [
        { name: "Silver B", perks: ["[Benefit 1 — pending]", "[Benefit 2 — pending]", "[Benefit 3 — pending]"] },
        { name: "Gold T", perks: ["[Benefit 1 — pending]", "[Benefit 2 — pending]", "[Benefit 3 — pending]"] },
        { name: "Platinum V", perks: ["[Benefit 1 — pending]", "[Benefit 2 — pending]", "[Benefit 3 — pending]"] }
      ],
      priceLabel: "Price",
      price: "[To be confirmed]"
    },
    ecosystem: {
      eyebrow: "Ecosystem",
      title: "Connected to the rest of ThB.Ho",
      lead: "Hover or tap a point to read about it.",
      center: { name: "Hybrid BL Network & Creator Lab", d: "A community and lab for making Real-life BL, on the same Hybrid AI system as ThB.Ho's other lines of work." },
      nodes: [
        { id: "gymmatex", name: "GYMMATEX", d: "Fitness, wellness and retreats: real places and activities where stories can happen." },
        { id: "venue", name: "Hybrid AI Venue Network", d: "A network of real venues for shoots, events and meeting off-screen." },
        { id: "x", name: "WIDEROOMS X ThB.Ho", d: "The main X channel where work and character updates are posted." },
        { id: "persona", name: "Hybrid AI Persona Network", d: "The Hybrid AI character network, and a service for building your own persona." }
      ],
      open: "Open page",
      pending: "Link pending",
      hub: "All under"
    },
    charter: {
      eyebrow: "Creator Charter, short version",
      title: "Community rules",
      note: "The full charter is still a draft awaiting legal review. Applications are not open until announced.",
      rules: [
        "Co-creators must be 20 or older.",
        "Use only original characters or characters you have permission for. No real faces without consent.",
        "No characters owned by other studios.",
        "Always disclose that the work uses AI.",
        "Anything in public spaces must be public-safe."
      ]
    },
    join: {
      eyebrow: "Waitlist · Open Call",
      title: "Join the waitlist for the first creator intake",
      lead: "We collect only a nickname, an email and your role. Nothing else.",
      nick: "Nickname",
      email: "Email",
      type: "Which one are you?",
      types: ["Viewer", "Want to try creating", "Have production skills"],
      age: "I am 20 or older",
      accept: "I accept the community rules",
      submit: "Join",
      errors: { nick: "Enter a nickname", email: "Enter a valid email, e.g. name@example.com", type: "Choose one", age: "You must confirm you are 20 or older", accept: "You must accept the community rules" },
      doneTitle: "The form works (sample mode)",
      done: "This page is not connected to a back end yet. Your details were not sent or stored anywhere. The real intake will be announced on X @widerooms.",
      again: "Fill in again"
    },
    footer: {
      note: "Characters are Hybrid AI (70% real person · 30% AI)",
      ai: "Images and video on this page are made with AI.",
      copy: "© 2026 Hybrid Creator Labs · ThB.Ho",
      links: { hybridAI: "Hybrid AI by ThB.Ho", x: "WIDEROOMS X ThB.Ho", thbho: "thbho.com", creators: "Creators", persona: "Persona Network" }
    },
    review: { label: "Review mode for Thor", palette: "Palette", tagline: "Tagline", a: "A · Linen & Wine", b: "B · Night Retreat" }
  }
};
