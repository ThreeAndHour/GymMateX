/* ============================================================
   Hybrid BL Network & Creator Lab — ไฟล์ข้อความ (TH/EN)
   แก้ข้อความทั้งหมดของหน้าได้ที่ไฟล์นี้ไฟล์เดียว
   ทุกจุดที่อยู่ในวงเล็บเหลี่ยม [ ... ] คือ placeholder ที่รอธอร์เติม
   ============================================================ */
window.BL_CONTENT = {

  /* ---------- ตั้งค่า ---------- */
  settings: {
    defaultLang: "th",   // ภาษาเริ่มต้นถ้าเบราว์เซอร์ไม่ได้ตั้งเป็น 1 ใน 7 ภาษา (th en zh ru ko ja es)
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
      forwho: "สำหรับครีเอเตอร์ทุกแบบ รวมถึง introvert สายอาร์ตที่อยากสร้างผลงาน แต่ไม่อยากเปิดหน้า",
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
      forwho: "For every kind of creator, including art-minded introverts who want to create without showing their face.",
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

/* ============================================================
   中文 · Русский · 한국어 · 日本語 · Español
   โครงเดียวกับ en ทุกคีย์ · แก้ภาษาไทย/อังกฤษด้านบนแล้วต้องแก้ 5 ภาษานี้ตามด้วย
   คีย์ไหนไม่มีในภาษานี้ หน้าเว็บจะใช้ข้อความภาษาอังกฤษแทน
   ============================================================ */
Object.assign(window.BL_CONTENT, {
  zh: {
   "meta": {
    "title": "Hybrid BL Network & Creator Lab",
    "description": "Real-life BL：以 BL 浪漫风格讲述的男性真实感情，角色依 MBTI 思考与行动；也是一个让各性别粉丝学习用 AI 拍摄自己作品的实验室。"
   },
   "nav": {
    "what": "Real-life BL",
    "cast": "角色",
    "pairs": "MBTI 配对",
    "lab": "Creator Lab",
    "charter": "规则",
    "creators": "Creators →",
    "join": "成为创作者"
   },
   "preview": "预览页面 · 即将上线",
   "hero": {
    "eyebrow": "Real-life BL · Hybrid AI by ThB.Ho",
    "title": "Hybrid BL Network & Creator Lab",
    "taglines": [
     "男人之间的（秘密）恋爱故事，由你亲手创作",
     "触手可及的爱情，由从观众变成创作者的人讲述",
     "每个人都有自己的爱情故事，来把它拍成电影吧"
    ],
    "lead": "这里是各性别 BL 粉丝的空间：一起学习、交流知识，用 AI 工具拍出自己的电影或剧集。Thor 的作品就在这里，开始之前先看看范例。",
    "forwho": "写给每一种创作者，也包括想创作却不想露脸的内向艺术型的人。",
    "cta1": "成为创作者",
    "cta2": "观看作品范例",
    "media": "[Hero 图片/视频待 Thor 提供 · 16:9]",
    "credit": "A HYBRID AI BY ThB.Ho PRODUCTION"
   },
   "what": {
    "eyebrow": "理念",
    "title": "什么是 Real-life BL？",
    "lead": "以 BL 浪漫风格去看待或讲述的男性之间的真实感情。它位于纯虚构的 BL 与同志真实感情之间：平衡的混合体，不过分夸张，也不过分沉重，人人都能创作。",
    "spectrum": {
     "left": "BL",
     "leftSub": "虚构",
     "mid": "Real-life BL",
     "midSub": "平衡的混合",
     "right": "真实同志生活",
     "rightSub": "现实",
     "label": "Real-life BL 位于虚构 BL 与真实同志感情之间"
    },
    "compare": {
     "caption": "BL、Real-life BL 与现实生活的区别",
     "head": [
      "",
      "BL（剧集/小说）",
      "Real-life BL",
      "现实生活"
     ],
     "rows": [
      [
       "目的",
       "幻想与娱乐",
       "有 BL 的乐趣，也反映真实生活",
       "反映真实经历"
      ],
      [
       "氛围",
       "高度浪漫，理想化，阻碍少",
       "浪漫适度，有真实问题但不沉重",
       "复杂，有社会压力"
      ],
      [
       "角色",
       "常有固定分工（攻/受）",
       "角色来自每个人的 MBTI 性格",
       "更灵活，不固定"
      ],
      [
       "主要创作者",
       "女性为女性创作",
       "人人都能创作：腐女、同志、腐男，任何人",
       "同志与酷儿群体自己"
      ]
     ]
    },
    "cards": [
     {
      "t": "平衡的混合",
      "d": "像 BL 一样甜，像生活一样真。不过分夸张，也不过分沉重，好看又可信。"
     },
     {
      "t": "真实的角色，真实的地方",
      "d": "角色依固定的 MBTI 性格思考与行动，故事发生在静修营、健康会所、健身房等你真的能去的地方。"
     },
     {
      "t": "人人都能创作",
      "d": "腐女、同志、腐男或任何人，都能加入并创作自己的故事。"
     }
    ]
   },
   "cast": {
    "eyebrow": "Starter Cast",
    "title": "Meet the Cast",
    "lead": "三位初始角色，都是 Hybrid AI：约 70% 来自 Thor 本人，30% 由 AI 完成。点击卡片查看 MBTI 与角色定位。",
    "identity": {
     "eyebrow": "角色背后的真人",
     "title": "THOR × Hybrid AI",
     "text": "红圈里的人就是真正的 Thor。另外三位是 Three、B. 和 Hour，约 70% 来自他的长相、身材和性格，再由 AI 补上另外 30%。ThB.Ho 的每个角色都从真人开始。",
     "motto": "Merging Myself with AI · 真人 70% · AI 30%",
     "alt": "四张肖像，红圈里的是真正的 Thor，另外三张是 Hybrid AI 角色"
    },
    "flip": "点击卡片翻面",
    "imageAlt": "角色肖像",
    "image": "[图片待 Thor 提供]",
    "mbtiText": "[MBTI 文案待 Thor 提供]",
    "roles": {
     "three": "讲故事的人",
     "b": "策略家",
     "hour": "行动派"
    },
    "alias": {
     "hour": "@HO"
    }
   },
   "pairs": {
    "eyebrow": "Interactive",
    "title": "MBTI Pair Explorer",
    "lead": "选两个角色，看看这对的化学反应，以及故事可以从哪里开始。",
    "pick": "选择两个角色",
    "dynamicLabel": "这对的化学反应",
    "dynamic": "[MBTI 文案待 Thor 提供]",
    "seedLabel": "故事起点",
    "seeds": {
     "three-b": "（提案）两个想太多的人，要在同一个屋檐下住 30 天。",
     "three-hour": "（提案）三天两夜的健康静修营，爱安静的人住在一刻也停不下来的人隔壁。",
     "b-hour": "[故事起点待 Thor 提供]"
    },
    "cta": "用这对开始你的故事",
    "needTwo": "再选一个角色来查看配对",
    "quiz": {
     "title": "小测验：你适合哪一对？",
     "note": "下面的题目只是框架，Thor 之后会填入正式题目。",
     "questions": [
      {
       "q": "[第 1 题 — 待定]",
       "a": [
        "[选项 A]",
        "[选项 B]",
        "[选项 C]"
       ]
      },
      {
       "q": "[第 2 题 — 待定]",
       "a": [
        "[选项 A]",
        "[选项 B]",
        "[选项 C]"
       ]
      },
      {
       "q": "[第 3 题 — 待定]",
       "a": [
        "[选项 A]",
        "[选项 B]",
        "[选项 C]"
       ]
      },
      {
       "q": "[第 4 题 — 待定]",
       "a": [
        "[选项 A]",
        "[选项 B]",
        "[选项 C]"
       ]
      },
      {
       "q": "[第 5 题 — 待定]",
       "a": [
        "[选项 A]",
        "[选项 B]",
        "[选项 C]"
       ]
      }
     ],
     "submit": "查看结果",
     "incomplete": "请先回答所有题目",
     "result": "适合你的一对",
     "resultNote": "结果仅为示例，计分方式待 Thor 确认。",
     "use": "在上方查看这对"
    }
   },
   "flagship": {
    "eyebrow": "Flagship Preview",
    "title": "作品范例",
    "lead": "目前正在开发的故事。第一部正式作品是 [Flagship 片名 — 待 Thor 选定]",
    "option": "开发中",
    "bts": "幕后制作",
    "trailer": "[预告片待 Thor 提供]",
    "soon": "预告片即将推出",
    "sample": "剪自已发布作品",
    "watch": "在 X 上看完整版",
    "pairTbd": "[角色配对 — 待定]",
    "items": {
     "quiet-hours": {
      "sub": "ชั่วโมงเงียบ",
      "d": "三天两夜的健康静修营"
     },
     "30-days": {
      "sub": "",
      "d": "[剧情简介 — 待定]"
     },
     "orange-guard": {
      "sub": "",
      "d": "[剧情简介 — 待定]"
     }
    }
   },
   "lab": {
    "eyebrow": "Creator Lab",
    "title": "从观众到创作者",
    "lead": "AI 工具越来越便宜、越来越好用，任何人都能拍出自己的电影，从一个场景开始就够了。",
    "chosen": "你选的一对",
    "steps": [
     {
      "t": "看",
      "d": "观看作品范例，看看是怎么做出来的。"
     },
     {
      "t": "学",
      "d": "学习做法，和实验室里的伙伴交流知识。"
     },
     {
      "t": "拍出你的第一个 60 秒场景",
      "d": "选一对角色，动手做你自己的开场戏。"
     },
     {
      "t": "和同好一起做剧集",
      "d": "和喜欢同类故事的人组队，一起发展成剧集。"
     }
    ],
    "toolsLabel": "使用的工具",
    "toolsMore": "",
    "toolsNote": "工具名称归各自所有者，仅作示例。"
   },
   "rooms": {
    "eyebrow": "Co-create Rooms",
    "title": "共创房间",
    "lead": "创作者团队一起工作的房间示意，可以试着点点看。",
    "mock": "模拟页面，并非真实数据",
    "vote": {
     "t": "剧情投票",
     "d": "投票决定故事接下来怎么走",
     "options": [
      "[剧情选项 A]",
      "[剧情选项 B]",
      "[剧情选项 C]"
     ],
     "picked": "你投了这个（模拟）"
    },
    "roles": {
     "t": "分工",
     "d": "试着认领团队里的位置",
     "list": [
      "编剧",
      "画面",
      "声音",
      "剪辑"
     ],
     "open": "空缺",
     "taken": "你已认领（模拟）"
    },
    "challenge": {
     "t": "单场景 60 秒挑战",
     "d": "每个人拿到同一个题目，做出一个 60 秒的场景。",
     "prompt": "[挑战题目 — 待定]",
     "unit": "秒"
    }
   },
   "showcase": {
    "eyebrow": "Showcase",
    "title": "粉丝作品",
    "empty": "你的作品展示区，即将开放",
    "slot": "留给你作品的空位"
   },
   "membership": {
    "eyebrow": "Membership",
    "title": "会员等级",
    "lead": "会员权益与价格即将公布。",
    "tiers": [
     {
      "name": "Silver B",
      "perks": [
       "[权益 1 — 待定]",
       "[权益 2 — 待定]",
       "[权益 3 — 待定]"
      ]
     },
     {
      "name": "Gold T",
      "perks": [
       "[权益 1 — 待定]",
       "[权益 2 — 待定]",
       "[权益 3 — 待定]"
      ]
     },
     {
      "name": "Platinum V",
      "perks": [
       "[权益 1 — 待定]",
       "[权益 2 — 待定]",
       "[权益 3 — 待定]"
      ]
     }
    ],
    "priceLabel": "价格",
    "price": "[待确认]"
   },
   "ecosystem": {
    "eyebrow": "Ecosystem",
    "title": "ThB.Ho 旗下的一员",
    "lead": "点击或指向每个点查看说明。",
    "center": {
     "name": "Hybrid BL Network & Creator Lab",
     "d": "制作 Real-life BL 的社区与实验室，与 ThB.Ho 其他业务使用同一套 Hybrid AI 系统。"
    },
    "nodes": [
     {
      "id": "gymmatex",
      "name": "GYMMATEX",
      "d": "健身、健康与静修：让屏幕里的故事在现实中发生。"
     },
     {
      "id": "venue",
      "name": "Hybrid AI Venue Network",
      "d": "真实场所网络，用于拍摄、办活动，也让粉丝在屏幕外见面。"
     },
     {
      "id": "x",
      "name": "WIDEROOMS X ThB.Ho",
      "d": "主要的 X 账号，发布作品与角色动态。"
     },
     {
      "id": "persona",
      "name": "Hybrid AI Persona Network",
      "d": "Hybrid AI 角色网络，以及打造你专属 persona 的服务。"
     }
    ],
    "open": "前往页面",
    "pending": "链接待定",
    "hub": "全部内容请见"
   },
   "charter": {
    "eyebrow": "Creator Charter 精简版",
    "title": "社区规则",
    "note": "完整版仍在起草中，使用前会交由律师审阅，目前尚未开放报名。",
    "rules": [
     "共同创作者须年满 20 岁。",
     "只使用原创角色或已获授权的角色，未经本人同意不得使用真人面孔。",
     "不得使用其他公司或版权方的角色。",
     "每次都要说明作品使用了 AI。",
     "公开区域的作品必须适合所有人观看，不含露骨内容。"
    ]
   },
   "join": {
    "eyebrow": "Waitlist · Open Call",
    "title": "登记成为第一批创作者",
    "lead": "只需要昵称、电子邮件，以及告诉我们你是哪一类，不需要其他资料。",
    "nick": "昵称",
    "email": "电子邮件",
    "type": "你是哪一类？",
    "types": [
     "观众",
     "想试着创作",
     "已有制作技能"
    ],
    "age": "确认我已年满 20 岁",
    "accept": "同意社区规则",
    "submit": "登记",
    "errors": {
     "nick": "请填写昵称",
     "email": "电子邮件格式不正确，例如 name@example.com",
     "type": "请选择一项",
     "age": "请确认你已年满 20 岁",
     "accept": "请同意社区规则"
    },
    "doneTitle": "表单可正常使用（测试模式）",
    "done": "此页面尚未连接后台，你填写的资料没有被发送或保存。正式开放时会在 X @widerooms 公布。",
    "again": "重新填写"
   },
   "footer": {
    "note": "角色为 Hybrid AI（真人 70% · AI 30%）",
    "ai": "本页图片与视频由 AI 制作。",
    "copy": "© 2026 Hybrid Creator Labs · ThB.Ho",
    "links": {
     "hybridAI": "Hybrid AI by ThB.Ho",
     "x": "WIDEROOMS X ThB.Ho",
     "thbho": "thbho.com",
     "creators": "Creators",
     "persona": "Persona Network"
    }
   }
  },
  ru: {
   "meta": {
    "title": "Hybrid BL Network & Creator Lab",
    "description": "Real-life BL: настоящие отношения между мужчинами в романтическом стиле BL, герои с MBTI-характерами и лаборатория, где фанаты любого пола учатся снимать свои фильмы с помощью AI."
   },
   "nav": {
    "what": "Real-life BL",
    "cast": "Герои",
    "pairs": "MBTI-пары",
    "lab": "Creator Lab",
    "charter": "Правила",
    "creators": "Creators →",
    "join": "Стать автором"
   },
   "preview": "Предварительная версия · скоро запуск",
   "hero": {
    "eyebrow": "Real-life BL · Hybrid AI by ThB.Ho",
    "title": "Hybrid BL Network & Creator Lab",
    "taglines": [
     "(Тайные) истории любви между мужчинами, и создаёшь их ты",
     "Любовь, которую можно почувствовать, глазами зрителей, ставших авторами",
     "У каждого есть своя история любви. Сними о ней фильм"
    ],
    "lead": "Место для фанатов BL любого пола: учиться, делиться знаниями и снимать свои фильмы и сериалы с помощью AI. Работы Thor здесь как пример качества, который стоит посмотреть перед стартом.",
    "forwho": "Для любых криэйторов, включая творческих интровертов, которые хотят создавать работы, не показывая лицо.",
    "cta1": "Стать автором",
    "cta2": "Смотреть примеры",
    "media": "[Изображение/видео для Hero от Thor · 16:9]",
    "credit": "A HYBRID AI BY ThB.Ho PRODUCTION"
   },
   "what": {
    "eyebrow": "Идея",
    "title": "Что такое Real-life BL?",
    "lead": "Настоящие отношения между мужчинами, увиденные или рассказанные в романтическом стиле BL. Это золотая середина между BL как чистой фантазией и реальными отношениями геев: сбалансированный гибрид, без перебора и без тяжести, который может создать каждый.",
    "spectrum": {
     "left": "BL",
     "leftSub": "Вымысел",
     "mid": "Real-life BL",
     "midSub": "Сбалансированный гибрид",
     "right": "Реальная жизнь геев",
     "rightSub": "Реальность",
     "label": "Real-life BL находится между вымышленным BL и реальными отношениями геев"
    },
    "compare": {
     "caption": "Чем отличаются BL, Real-life BL и реальная жизнь",
     "head": [
      "",
      "BL (сериалы/романы)",
      "Real-life BL",
      "Реальная жизнь"
     ],
     "rows": [
      [
       "Цель",
       "Фантазия и развлечение",
       "Удовольствие от BL, но с отражением реальной жизни",
       "Отражение реального опыта"
      ],
      [
       "Атмосфера",
       "Очень романтично, идеально, мало препятствий",
       "Романтично в меру, реальные проблемы без тяжести",
       "Сложно, есть давление общества"
      ],
      [
       "Роли",
       "Часто закреплены (семе/укэ)",
       "Роли рождаются из MBTI каждого героя",
       "Гибче, не закреплены"
      ],
      [
       "Кто создаёт",
       "Женщины для женщин",
       "Кто угодно: фанатки BL, геи, фанаты-парни, все",
       "Сами геи и квир-люди"
      ]
     ]
    },
    "cards": [
     {
      "t": "Сбалансированный гибрид",
      "d": "Сладко, как BL, правдиво, как жизнь. Без перебора и без тяжести: интересно и веришь."
     },
     {
      "t": "Настоящие герои, настоящие места",
      "d": "Герои думают и действуют по своему неизменному MBTI, а истории происходят в ретритах, велнес-пространствах, спортзалах и других местах, куда можно приехать."
     },
     {
      "t": "Создавать может каждый",
      "d": "Фанатки BL, геи, фанаты-парни или кто угодно могут присоединиться и создать свою историю."
     }
    ]
   },
   "cast": {
    "eyebrow": "Starter Cast",
    "title": "Meet the Cast",
    "lead": "Три стартовых героя, каждый из них Hybrid AI: примерно 70% от самого Thor и 30% от AI. Нажмите на карточку, чтобы увидеть MBTI и роль.",
    "identity": {
     "eyebrow": "Реальный человек за героями",
     "title": "THOR × Hybrid AI",
     "text": "Человек в красном круге — настоящий Thor. Остальные трое — Three, B. и Hour: около 70% взято от его лица, тела и характера, а остальные 30% добавил AI. Каждый герой ThB.Ho начинается с реального человека.",
     "motto": "Merging Myself with AI · 70% человек · 30% AI",
     "alt": "Четыре портрета. В красном круге настоящий Thor, остальные три — герои Hybrid AI"
    },
    "flip": "Нажмите, чтобы перевернуть карточку",
    "imageAlt": "Портрет героя",
    "image": "[Изображение от Thor]",
    "mbtiText": "[Описание MBTI от Thor]",
    "roles": {
     "three": "Рассказчик",
     "b": "Стратег",
     "hour": "Человек действия"
    },
    "alias": {
     "hour": "@HO"
    }
   },
   "pairs": {
    "eyebrow": "Interactive",
    "title": "MBTI Pair Explorer",
    "lead": "Выберите двух героев и посмотрите, какая у этой пары химия и с чего может начаться история.",
    "pick": "Выберите двух героев",
    "dynamicLabel": "Химия пары",
    "dynamic": "[Описание MBTI от Thor]",
    "seedLabel": "Завязка",
    "seeds": {
     "three-b": "(Предложение) Двое, которые слишком много думают, должны 30 дней прожить под одной крышей.",
     "three-hour": "(Предложение) Велнес-ретрит на 3 дня и 2 ночи: тихоня оказывается в соседнем номере с тем, кто не может усидеть на месте.",
     "b-hour": "[Завязка от Thor]"
    },
    "cta": "Начать историю с этой парой",
    "needTwo": "Выберите ещё одного героя, чтобы увидеть пару",
    "quiz": {
     "title": "Мини-тест: какая пара вам подходит?",
     "note": "Вопросы ниже — заготовка. Настоящие вопросы Thor добавит позже.",
     "questions": [
      {
       "q": "[Вопрос 1 — позже]",
       "a": [
        "[Вариант A]",
        "[Вариант B]",
        "[Вариант C]"
       ]
      },
      {
       "q": "[Вопрос 2 — позже]",
       "a": [
        "[Вариант A]",
        "[Вариант B]",
        "[Вариант C]"
       ]
      },
      {
       "q": "[Вопрос 3 — позже]",
       "a": [
        "[Вариант A]",
        "[Вариант B]",
        "[Вариант C]"
       ]
      },
      {
       "q": "[Вопрос 4 — позже]",
       "a": [
        "[Вариант A]",
        "[Вариант B]",
        "[Вариант C]"
       ]
      },
      {
       "q": "[Вопрос 5 — позже]",
       "a": [
        "[Вариант A]",
        "[Вариант B]",
        "[Вариант C]"
       ]
      }
     ],
     "submit": "Узнать результат",
     "incomplete": "Ответьте на все вопросы",
     "result": "Ваша пара",
     "resultNote": "Это пример результата. Способ подсчёта ещё уточняет Thor.",
     "use": "Посмотреть эту пару выше"
    }
   },
   "flagship": {
    "eyebrow": "Flagship Preview",
    "title": "Примеры работ",
    "lead": "Истории, над которыми мы сейчас работаем. Первым в производство пойдёт [Название flagship — выберет Thor]",
    "option": "В разработке",
    "bts": "За кадром",
    "trailer": "[Трейлер от Thor]",
    "soon": "Трейлер скоро",
    "sample": "Фрагмент вышедшей работы",
    "watch": "Смотреть полностью в X",
    "pairTbd": "[Пара — позже]",
    "items": {
     "quiet-hours": {
      "sub": "ชั่วโมงเงียบ",
      "d": "Велнес-ретрит на 3 дня и 2 ночи"
     },
     "30-days": {
      "sub": "",
      "d": "[Синопсис — позже]"
     },
     "orange-guard": {
      "sub": "",
      "d": "[Синопсис — позже]"
     }
    }
   },
   "lab": {
    "eyebrow": "Creator Lab",
    "title": "От зрителя к автору",
    "lead": "AI-инструменты дешевеют и становятся проще с каждым днём. Снять свой фильм может каждый, и начать можно с одной сцены.",
    "chosen": "Ваша пара",
    "steps": [
     {
      "t": "Смотреть",
      "d": "Смотрите примеры работ и как они сделаны."
     },
     {
      "t": "Учиться",
      "d": "Осваивайте метод и делитесь знаниями с другими в лаборатории."
     },
     {
      "t": "Снять свою первую 60-секундную сцену",
      "d": "Выберите пару и сделайте собственную открывающую сцену."
     },
     {
      "t": "Сделать сериал вместе",
      "d": "Соберите команду с теми, кто любит тот же жанр, и вырастите сериал."
     }
    ],
    "toolsLabel": "Инструменты",
    "toolsMore": "",
    "toolsNote": "Названия инструментов принадлежат их владельцам и приведены только как пример."
   },
   "rooms": {
    "eyebrow": "Co-create Rooms",
    "title": "Комнаты совместного творчества",
    "lead": "Так выглядит комната, где команда авторов работает вместе. Можно понажимать.",
    "mock": "Макет, не реальные данные",
    "vote": {
     "t": "Голосование за сюжет",
     "d": "Проголосуйте, куда пойдёт история",
     "options": [
      "[Вариант сюжета A]",
      "[Вариант сюжета B]",
      "[Вариант сюжета C]"
     ],
     "picked": "Ваш голос (макет)"
    },
    "roles": {
     "t": "Распределение ролей",
     "d": "Займите место в команде",
     "list": [
      "Сценарий",
      "Изображение",
      "Звук",
      "Монтаж"
     ],
     "open": "Свободно",
     "taken": "Занято вами (макет)"
    },
    "challenge": {
     "t": "Челлендж: одна сцена за 60 секунд",
     "d": "Все получают одно задание и снимают одну 60-секундную сцену.",
     "prompt": "[Задание челленджа — позже]",
     "unit": "сек"
    }
   },
   "showcase": {
    "eyebrow": "Showcase",
    "title": "Работы фанатов",
    "empty": "Место для ваших работ, скоро открытие",
    "slot": "Свободное место для вашей работы"
   },
   "membership": {
    "eyebrow": "Membership",
    "title": "Уровни участия",
    "lead": "Привилегии и цены объявим совсем скоро.",
    "tiers": [
     {
      "name": "Silver B",
      "perks": [
       "[Привилегия 1 — позже]",
       "[Привилегия 2 — позже]",
       "[Привилегия 3 — позже]"
      ]
     },
     {
      "name": "Gold T",
      "perks": [
       "[Привилегия 1 — позже]",
       "[Привилегия 2 — позже]",
       "[Привилегия 3 — позже]"
      ]
     },
     {
      "name": "Platinum V",
      "perks": [
       "[Привилегия 1 — позже]",
       "[Привилегия 2 — позже]",
       "[Привилегия 3 — позже]"
      ]
     }
    ],
    "priceLabel": "Цена",
    "price": "[Уточняется]"
   },
   "ecosystem": {
    "eyebrow": "Ecosystem",
    "title": "Часть группы ThB.Ho",
    "lead": "Нажмите или наведите на точку, чтобы прочитать описание.",
    "center": {
     "name": "Hybrid BL Network & Creator Lab",
     "d": "Сообщество и лаборатория Real-life BL на той же системе Hybrid AI, что и другие направления ThB.Ho."
    },
    "nodes": [
     {
      "id": "gymmatex",
      "name": "GYMMATEX",
      "d": "Фитнес, велнес и ретриты: места, где история с экрана может произойти на самом деле."
     },
     {
      "id": "venue",
      "name": "Hybrid AI Venue Network",
      "d": "Сеть реальных площадок для съёмок, событий и встреч фанатов вне экрана."
     },
     {
      "id": "x",
      "name": "WIDEROOMS X ThB.Ho",
      "d": "Главный аккаунт в X с работами и новостями героев."
     },
     {
      "id": "persona",
      "name": "Hybrid AI Persona Network",
      "d": "Сеть героев Hybrid AI и сервис, который создаст вашу собственную persona."
     }
    ],
    "open": "Открыть страницу",
    "pending": "Ссылка скоро",
    "hub": "Всё вместе на"
   },
   "charter": {
    "eyebrow": "Creator Charter, кратко",
    "title": "Правила сообщества",
    "note": "Полная версия ещё в работе и перед использованием пройдёт проверку юриста. Набор пока не открыт.",
    "rules": [
     "Соавторам должно быть 20 лет или больше.",
     "Используйте только своих героев или тех, на кого есть разрешение. Никаких лиц реальных людей без их согласия.",
     "Нельзя использовать героев других студий и правообладателей.",
     "Всегда указывайте, что в работе использован AI.",
     "Всё, что публикуется в открытом доступе, должно подходить для всех, без откровенного контента."
    ]
   },
   "join": {
    "eyebrow": "Waitlist · Open Call",
    "title": "Запишитесь в лист ожидания первого набора авторов",
    "lead": "Нужны только никнейм, email и кто вы. Больше ничего.",
    "nick": "Никнейм",
    "email": "Email",
    "type": "Кто вы?",
    "types": [
     "Зритель",
     "Хочу попробовать создавать",
     "Есть навыки продакшна"
    ],
    "age": "Подтверждаю, что мне 20 лет или больше",
    "accept": "Принимаю правила сообщества",
    "submit": "Записаться",
    "errors": {
     "nick": "Введите никнейм",
     "email": "Неверный email, например name@example.com",
     "type": "Выберите один вариант",
     "age": "Подтвердите, что вам 20 лет или больше",
     "accept": "Примите правила сообщества"
    },
    "doneTitle": "Форма работает (тестовый режим)",
    "done": "Страница пока не подключена к серверу, поэтому ваши данные никуда не отправлены и нигде не сохранены. О настоящем наборе объявим в X @widerooms.",
    "again": "Заполнить снова"
   },
   "footer": {
    "note": "Герои — Hybrid AI (70% реальный человек · 30% AI)",
    "ai": "Изображения и видео на этой странице созданы с помощью AI.",
    "copy": "© 2026 Hybrid Creator Labs · ThB.Ho",
    "links": {
     "hybridAI": "Hybrid AI by ThB.Ho",
     "x": "WIDEROOMS X ThB.Ho",
     "thbho": "thbho.com",
     "creators": "Creators",
     "persona": "Persona Network"
    }
   }
  },
  ko: {
   "meta": {
    "title": "Hybrid BL Network & Creator Lab",
    "description": "Real-life BL: BL의 로맨틱한 스타일로 그리는 남자들의 실제 관계. MBTI대로 생각하고 움직이는 캐릭터, 그리고 모든 성별의 팬이 AI로 자기 작품을 만드는 랩."
   },
   "nav": {
    "what": "Real-life BL",
    "cast": "캐릭터",
    "pairs": "MBTI 페어",
    "lab": "Creator Lab",
    "charter": "규칙",
    "creators": "Creators →",
    "join": "크리에이터 되기"
   },
   "preview": "미리보기 페이지 · 곧 오픈",
   "hero": {
    "eyebrow": "Real-life BL · Hybrid AI by ThB.Ho",
    "title": "Hybrid BL Network & Creator Lab",
    "taglines": [
     "남자들의 (비밀) 연애 이야기, 만드는 사람은 바로 당신",
     "손에 잡히는 사랑, 관객에서 창작자가 된 사람들이 들려주는 이야기",
     "누구에게나 사랑 이야기가 있어요. 영화로 만들어 봐요"
    ],
    "lead": "모든 성별의 BL 팬이 모여 배우고, 지식을 나누고, AI 도구로 자기만의 영화나 시리즈를 만드는 곳입니다. 시작하기 전에 Thor의 작품을 예시로 먼저 보세요.",
    "forwho": "모든 크리에이터를 위해, 얼굴을 드러내지 않고 작품을 만들고 싶은 예술 감성의 내향인까지.",
    "cta1": "크리에이터 되기",
    "cta2": "작품 예시 보기",
    "media": "[Hero 이미지/영상 Thor 제공 예정 · 16:9]",
    "credit": "A HYBRID AI BY ThB.Ho PRODUCTION"
   },
   "what": {
    "eyebrow": "콘셉트",
    "title": "Real-life BL이란?",
    "lead": "남자들 사이의 실제 관계를 BL의 로맨틱한 스타일로 바라보고 그리는 것. 완전한 허구인 BL과 게이의 실제 관계 사이 한가운데에 있습니다. 과하지도 무겁지도 않은 균형 잡힌 하이브리드라서 누구나 만들 수 있어요.",
    "spectrum": {
     "left": "BL",
     "leftSub": "허구",
     "mid": "Real-life BL",
     "midSub": "균형 잡힌 하이브리드",
     "right": "게이의 실제 삶",
     "rightSub": "현실",
     "label": "Real-life BL은 허구의 BL과 게이의 실제 관계 사이에 있다"
    },
    "compare": {
     "caption": "BL, Real-life BL, 현실의 차이",
     "head": [
      "",
      "BL (드라마/소설)",
      "Real-life BL",
      "현실"
     ],
     "rows": [
      [
       "목적",
       "판타지와 오락",
       "BL의 재미가 있으면서 현실도 비춤",
       "실제 경험을 비춤"
      ],
      [
       "분위기",
       "아주 로맨틱, 이상적, 장애물이 적음",
       "적당히 로맨틱, 현실의 문제는 있지만 무겁지 않음",
       "복잡하고 사회적 압박이 있음"
      ],
      [
       "역할",
       "공·수가 정해진 경우가 많음",
       "역할은 각 캐릭터의 MBTI에서 나옴",
       "더 유연하고 고정되지 않음"
      ],
      [
       "주요 창작자",
       "여성이 여성을 위해",
       "누구나: 부녀자, 게이, 부남자, 누구든",
       "게이와 퀴어 당사자"
      ]
     ]
    },
    "cards": [
     {
      "t": "균형 잡힌 하이브리드",
      "d": "BL처럼 달콤하고 삶처럼 진짜. 과하지도 무겁지도 않아서 재밌고 믿을 수 있어요."
     },
     {
      "t": "진짜 캐릭터, 진짜 장소",
      "d": "캐릭터는 변하지 않는 MBTI대로 생각하고 움직이며, 이야기는 리트리트, 웰니스 공간, 헬스장처럼 실제로 갈 수 있는 곳에서 펼쳐져요."
     },
     {
      "t": "누구나 만들 수 있어요",
      "d": "부녀자, 게이, 부남자 누구든 들어와서 자기 이야기를 만들 수 있어요."
     }
    ]
   },
   "cast": {
    "eyebrow": "Starter Cast",
    "title": "Meet the Cast",
    "lead": "세 명의 스타터 캐릭터는 모두 Hybrid AI입니다. 약 70%는 Thor 본인, 30%는 AI로 만들었어요. 카드를 탭하면 MBTI와 역할을 볼 수 있어요.",
    "identity": {
     "eyebrow": "캐릭터 뒤의 실제 인물",
     "title": "THOR × Hybrid AI",
     "text": "빨간 동그라미 안의 사람이 진짜 Thor입니다. 나머지 세 명은 Three, B., Hour로, 그의 얼굴과 몸, 성격에서 약 70%를 가져오고 나머지 30%를 AI가 채웠어요. ThB.Ho의 모든 캐릭터는 이렇게 실제 사람에서 시작합니다.",
     "motto": "Merging Myself with AI · 실제 70% · AI 30%",
     "alt": "네 장의 인물 사진. 빨간 동그라미 안이 진짜 Thor, 나머지 세 장은 Hybrid AI 캐릭터"
    },
    "flip": "카드를 탭해서 뒤집기",
    "imageAlt": "캐릭터 인물 사진",
    "image": "[이미지 Thor 제공 예정]",
    "mbtiText": "[MBTI 설명 Thor 제공 예정]",
    "roles": {
     "three": "이야기꾼",
     "b": "전략가",
     "hour": "행동파"
    },
    "alias": {
     "hour": "@HO"
    }
   },
   "pairs": {
    "eyebrow": "Interactive",
    "title": "MBTI Pair Explorer",
    "lead": "캐릭터 두 명을 골라 이 페어의 케미와 이야기가 어디서 시작될 수 있는지 확인해 보세요.",
    "pick": "캐릭터 두 명 고르기",
    "dynamicLabel": "이 페어의 케미",
    "dynamic": "[MBTI 설명 Thor 제공 예정]",
    "seedLabel": "이야기의 시작",
    "seeds": {
     "three-b": "(제안) 생각 많은 두 사람이 30일 동안 한 지붕 아래 살게 된다.",
     "three-hour": "(제안) 2박 3일 웰니스 리트리트, 조용한 걸 좋아하는 사람의 옆방에 가만히 있지 못하는 사람이 묵는다.",
     "b-hour": "[이야기의 시작 Thor 제공 예정]"
    },
    "cta": "이 페어로 이야기 시작하기",
    "needTwo": "한 명 더 고르면 페어가 보여요",
    "quiz": {
     "title": "미니 퀴즈: 나에게 맞는 페어는?",
     "note": "아래 질문은 틀만 잡아 둔 것으로, 실제 질문은 Thor가 나중에 넣습니다.",
     "questions": [
      {
       "q": "[질문 1 — 미정]",
       "a": [
        "[선택지 A]",
        "[선택지 B]",
        "[선택지 C]"
       ]
      },
      {
       "q": "[질문 2 — 미정]",
       "a": [
        "[선택지 A]",
        "[선택지 B]",
        "[선택지 C]"
       ]
      },
      {
       "q": "[질문 3 — 미정]",
       "a": [
        "[선택지 A]",
        "[선택지 B]",
        "[선택지 C]"
       ]
      },
      {
       "q": "[질문 4 — 미정]",
       "a": [
        "[선택지 A]",
        "[선택지 B]",
        "[선택지 C]"
       ]
      },
      {
       "q": "[질문 5 — 미정]",
       "a": [
        "[선택지 A]",
        "[선택지 B]",
        "[선택지 C]"
       ]
      }
     ],
     "submit": "결과 보기",
     "incomplete": "모든 질문에 답해 주세요",
     "result": "나에게 맞는 페어",
     "resultNote": "예시 결과입니다. 점수 계산 방식은 Thor가 확인 중이에요.",
     "use": "위에서 이 페어 보기"
    }
   },
   "flagship": {
    "eyebrow": "Flagship Preview",
    "title": "작품 예시",
    "lead": "지금 개발 중인 이야기들. 처음으로 정식 제작할 작품은 [Flagship 제목 — Thor 선정 예정]",
    "option": "개발 중",
    "bts": "제작 비하인드",
    "trailer": "[예고편 Thor 제공 예정]",
    "soon": "예고편 곧 공개",
    "sample": "공개 작품에서 발췌",
    "watch": "X에서 전체 보기",
    "pairTbd": "[캐릭터 페어 — 미정]",
    "items": {
     "quiet-hours": {
      "sub": "ชั่วโมงเงียบ",
      "d": "2박 3일 웰니스 리트리트"
     },
     "30-days": {
      "sub": "",
      "d": "[줄거리 — 미정]"
     },
     "orange-guard": {
      "sub": "",
      "d": "[줄거리 — 미정]"
     }
    }
   },
   "lab": {
    "eyebrow": "Creator Lab",
    "title": "관객에서 크리에이터로",
    "lead": "AI 도구는 점점 싸지고 쉬워지고 있어요. 누구나 자기 영화를 만들 수 있어요. 한 장면부터 시작하면 충분해요.",
    "chosen": "내가 고른 페어",
    "steps": [
     {
      "t": "보기",
      "d": "작품 예시와 만드는 과정을 봐요."
     },
     {
      "t": "배우기",
      "d": "만드는 법을 배우고 랩의 친구들과 지식을 나눠요."
     },
     {
      "t": "나의 첫 60초 장면 만들기",
      "d": "페어를 골라 나만의 오프닝 장면을 직접 만들어요."
     },
     {
      "t": "취향이 같은 사람들과 시리즈 만들기",
      "d": "같은 장르를 좋아하는 사람들과 팀을 꾸려 시리즈로 키워요."
     }
    ],
    "toolsLabel": "사용하는 도구",
    "toolsMore": "",
    "toolsNote": "도구 이름은 각 소유자의 것이며 예시로만 소개합니다."
   },
   "rooms": {
    "eyebrow": "Co-create Rooms",
    "title": "공동 창작 룸",
    "lead": "크리에이터 팀이 함께 작업하는 룸의 모습이에요. 직접 눌러 볼 수 있어요.",
    "mock": "목업 화면, 실제 데이터가 아님",
    "vote": {
     "t": "플롯 투표",
     "d": "이야기가 어디로 갈지 투표해 보세요",
     "options": [
      "[플롯 선택지 A]",
      "[플롯 선택지 B]",
      "[플롯 선택지 C]"
     ],
     "picked": "내가 투표함 (목업)"
    },
    "roles": {
     "t": "역할 분담",
     "d": "팀에서 맡을 자리를 골라 보세요",
     "list": [
      "각본",
      "영상",
      "사운드",
      "편집"
     ],
     "open": "비어 있음",
     "taken": "내가 맡음 (목업)"
    },
    "challenge": {
     "t": "원신 60초 챌린지",
     "d": "모두 같은 주제로 60초짜리 한 장면을 만들어요.",
     "prompt": "[챌린지 주제 — 미정]",
     "unit": "초"
    }
   },
   "showcase": {
    "eyebrow": "Showcase",
    "title": "팬 크리에이터 작품",
    "empty": "당신의 작품을 보여 줄 공간, 곧 오픈",
    "slot": "당신의 작품을 위한 빈자리"
   },
   "membership": {
    "eyebrow": "Membership",
    "title": "멤버십 등급",
    "lead": "혜택과 가격은 곧 발표합니다.",
    "tiers": [
     {
      "name": "Silver B",
      "perks": [
       "[혜택 1 — 미정]",
       "[혜택 2 — 미정]",
       "[혜택 3 — 미정]"
      ]
     },
     {
      "name": "Gold T",
      "perks": [
       "[혜택 1 — 미정]",
       "[혜택 2 — 미정]",
       "[혜택 3 — 미정]"
      ]
     },
     {
      "name": "Platinum V",
      "perks": [
       "[혜택 1 — 미정]",
       "[혜택 2 — 미정]",
       "[혜택 3 — 미정]"
      ]
     }
    ],
    "priceLabel": "가격",
    "price": "[확인 중]"
   },
   "ecosystem": {
    "eyebrow": "Ecosystem",
    "title": "ThB.Ho 그룹의 일원",
    "lead": "각 지점을 탭하거나 마우스를 올리면 설명이 나와요.",
    "center": {
     "name": "Hybrid BL Network & Creator Lab",
     "d": "Real-life BL을 만드는 커뮤니티이자 랩. ThB.Ho의 다른 사업과 같은 Hybrid AI 시스템을 써요."
    },
    "nodes": [
     {
      "id": "gymmatex",
      "name": "GYMMATEX",
      "d": "피트니스, 웰니스, 리트리트. 화면 속 이야기가 현실에서 일어나는 곳."
     },
     {
      "id": "venue",
      "name": "Hybrid AI Venue Network",
      "d": "촬영과 이벤트, 화면 밖에서 팬들이 만나는 실제 장소 네트워크."
     },
     {
      "id": "x",
      "name": "WIDEROOMS X ThB.Ho",
      "d": "작품과 캐릭터 소식을 올리는 메인 X 계정."
     },
     {
      "id": "persona",
      "name": "Hybrid AI Persona Network",
      "d": "Hybrid AI 캐릭터 네트워크, 그리고 나만의 persona를 만드는 서비스."
     }
    ],
    "open": "페이지 열기",
    "pending": "링크 준비 중",
    "hub": "전체 보기"
   },
   "charter": {
    "eyebrow": "Creator Charter 요약판",
    "title": "커뮤니티 규칙",
    "note": "전체 규칙은 아직 초안이며 사용 전에 변호사 검토를 받습니다. 지금은 모집하지 않아요.",
    "rules": [
     "공동 크리에이터는 만 20세 이상이어야 합니다.",
     "직접 만든 캐릭터나 허락받은 캐릭터만 쓰고, 본인 동의 없이 실제 사람의 얼굴을 쓰지 않습니다.",
     "다른 회사나 저작권자의 캐릭터를 쓰지 않습니다.",
     "작품에 AI를 썼다는 사실을 매번 밝힙니다.",
     "공개 공간의 작품은 누구나 볼 수 있어야 하며 노골적인 내용은 넣지 않습니다."
    ]
   },
   "join": {
    "eyebrow": "Waitlist · Open Call",
    "title": "1기 크리에이터 대기 명단에 등록하기",
    "lead": "닉네임, 이메일, 그리고 어떤 유형인지만 알려 주세요. 다른 정보는 받지 않아요.",
    "nick": "닉네임",
    "email": "이메일",
    "type": "어떤 유형인가요?",
    "types": [
     "보는 사람",
     "직접 만들어 보고 싶음",
     "제작 기술이 있음"
    ],
    "age": "만 20세 이상임을 확인합니다",
    "accept": "커뮤니티 규칙에 동의합니다",
    "submit": "등록하기",
    "errors": {
     "nick": "닉네임을 입력해 주세요",
     "email": "이메일 형식이 올바르지 않아요 (예: name@example.com)",
     "type": "하나를 골라 주세요",
     "age": "만 20세 이상임을 확인해 주세요",
     "accept": "커뮤니티 규칙에 동의해 주세요"
    },
    "doneTitle": "폼이 작동해요 (테스트 모드)",
    "done": "이 페이지는 아직 백엔드에 연결되지 않아서 입력한 정보는 전송되거나 저장되지 않았어요. 정식 모집은 X @widerooms에서 알려 드릴게요.",
    "again": "다시 입력하기"
   },
   "footer": {
    "note": "캐릭터는 Hybrid AI (실제 인물 70% · AI 30%)",
    "ai": "이 페이지의 이미지와 영상은 AI로 만들었습니다.",
    "copy": "© 2026 Hybrid Creator Labs · ThB.Ho",
    "links": {
     "hybridAI": "Hybrid AI by ThB.Ho",
     "x": "WIDEROOMS X ThB.Ho",
     "thbho": "thbho.com",
     "creators": "Creators",
     "persona": "Persona Network"
    }
   }
  },
  ja: {
   "meta": {
    "title": "Hybrid BL Network & Creator Lab",
    "description": "Real-life BL：BL のロマンチックなスタイルで描く、男性同士のリアルな関係。MBTI で考えて動くキャラクターと、あらゆる性別のファンが AI で自分の作品をつくれるラボ。"
   },
   "nav": {
    "what": "Real-life BL",
    "cast": "キャラクター",
    "pairs": "MBTI ペア",
    "lab": "Creator Lab",
    "charter": "ルール",
    "creators": "Creators →",
    "join": "クリエイターになる"
   },
   "preview": "プレビューページ · まもなく公開",
   "hero": {
    "eyebrow": "Real-life BL · Hybrid AI by ThB.Ho",
    "title": "Hybrid BL Network & Creator Lab",
    "taglines": [
     "男たちの（ひみつの）恋の物語、つくるのはあなた",
     "手でふれられる恋を、観る側から作り手になった人が語る",
     "誰にでも恋の物語がある。それを映画にしよう"
    ],
    "lead": "あらゆる性別の BL ファンが集まって学び、知識を分け合い、AI ツールで自分の映画やシリーズをつくる場所です。始める前に、お手本として Thor の作品を見てみてください。",
    "forwho": "あらゆるクリエイターのために。顔を出さずに作品をつくりたい、アート好きな内向型の人も。",
    "cta1": "クリエイターになる",
    "cta2": "作品サンプルを見る",
    "media": "[Hero 画像/動画は Thor から提供予定 · 16:9]",
    "credit": "A HYBRID AI BY ThB.Ho PRODUCTION"
   },
   "what": {
    "eyebrow": "コンセプト",
    "title": "Real-life BL とは？",
    "lead": "男性同士のリアルな関係を、BL のロマンチックなスタイルで見つめ、描くもの。完全なフィクションの BL と、ゲイの実際の関係のちょうど真ん中にあります。やりすぎず、重すぎない、バランスのとれたハイブリッドで、誰でもつくれます。",
    "spectrum": {
     "left": "BL",
     "leftSub": "フィクション",
     "mid": "Real-life BL",
     "midSub": "バランスのとれたハイブリッド",
     "right": "ゲイのリアルな生活",
     "rightSub": "現実",
     "label": "Real-life BL はフィクションの BL とゲイのリアルな関係の間にある"
    },
    "compare": {
     "caption": "BL、Real-life BL、現実のちがい",
     "head": [
      "",
      "BL（ドラマ/小説）",
      "Real-life BL",
      "現実"
     ],
     "rows": [
      [
       "目的",
       "ファンタジーと娯楽",
       "BL の楽しさがありつつ、現実も映す",
       "実際の体験を映す"
      ],
      [
       "雰囲気",
       "とてもロマンチック、理想的、障害が少ない",
       "ほどよくロマンチック、現実の問題はあるが重すぎない",
       "複雑で、社会的なプレッシャーがある"
      ],
      [
       "役割",
       "攻め・受けが決まっていることが多い",
       "役割は各キャラの MBTI から生まれる",
       "より柔軟で、固定されない"
      ],
      [
       "主なつくり手",
       "女性が女性のためにつくる",
       "誰でも：腐女子、ゲイ、腐男子、誰でも",
       "ゲイやクィアの当事者"
      ]
     ]
    },
    "cards": [
     {
      "t": "バランスのとれたハイブリッド",
      "d": "BL のように甘く、人生のようにリアル。やりすぎず、重すぎず、楽しくて信じられる。"
     },
     {
      "t": "リアルなキャラ、リアルな場所",
      "d": "キャラクターは変わらない MBTI で考えて動き、物語はリトリート、ウェルネス施設、ジムなど、本当に行ける場所で起こります。"
     },
     {
      "t": "誰でもつくれる",
      "d": "腐女子、ゲイ、腐男子、誰でも参加して、自分の物語をつくれます。"
     }
    ]
   },
   "cast": {
    "eyebrow": "Starter Cast",
    "title": "Meet the Cast",
    "lead": "3 人のスターターキャラクターはすべて Hybrid AI。約 70% は Thor 本人から、30% は AI でつくられています。カードをタップすると MBTI と役割が見られます。",
    "identity": {
     "eyebrow": "キャラクターの裏にいる本人",
     "title": "THOR × Hybrid AI",
     "text": "赤い丸の中の人が本物の Thor です。ほかの 3 人は Three、B.、Hour。顔、体、性格の約 70% は彼から、残り 30% を AI が加えています。ThB.Ho のキャラクターはみな、こうして実在の人から生まれます。",
     "motto": "Merging Myself with AI · 本人 70% · AI 30%",
     "alt": "4 枚のポートレート。赤い丸の中が本物の Thor、ほかの 3 枚は Hybrid AI キャラクター"
    },
    "flip": "カードをタップして裏返す",
    "imageAlt": "キャラクターのポートレート",
    "image": "[画像は Thor から提供予定]",
    "mbtiText": "[MBTI の説明は Thor から提供予定]",
    "roles": {
     "three": "語り手",
     "b": "戦略家",
     "hour": "行動派"
    },
    "alias": {
     "hour": "@HO"
    }
   },
   "pairs": {
    "eyebrow": "Interactive",
    "title": "MBTI Pair Explorer",
    "lead": "キャラクターを 2 人選んで、そのペアの相性と、物語がどこから始まるかを見てみましょう。",
    "pick": "キャラクターを 2 人選ぶ",
    "dynamicLabel": "このペアの相性",
    "dynamic": "[MBTI の説明は Thor から提供予定]",
    "seedLabel": "物語の始まり",
    "seeds": {
     "three-b": "（案）考えすぎる 2 人が、30 日間ひとつ屋根の下で暮らすことに。",
     "three-hour": "（案）2 泊 3 日のウェルネス・リトリート。静かな人の隣の部屋は、じっとしていられない人だった。",
     "b-hour": "[物語の始まりは Thor から提供予定]"
    },
    "cta": "このペアで物語を始める",
    "needTwo": "もう 1 人選ぶとペアが表示されます",
    "quiz": {
     "title": "ミニクイズ：あなたに合うペアは？",
     "note": "下の質問は枠組みです。正式な質問は Thor があとで入れます。",
     "questions": [
      {
       "q": "[質問 1 — 未定]",
       "a": [
        "[選択肢 A]",
        "[選択肢 B]",
        "[選択肢 C]"
       ]
      },
      {
       "q": "[質問 2 — 未定]",
       "a": [
        "[選択肢 A]",
        "[選択肢 B]",
        "[選択肢 C]"
       ]
      },
      {
       "q": "[質問 3 — 未定]",
       "a": [
        "[選択肢 A]",
        "[選択肢 B]",
        "[選択肢 C]"
       ]
      },
      {
       "q": "[質問 4 — 未定]",
       "a": [
        "[選択肢 A]",
        "[選択肢 B]",
        "[選択肢 C]"
       ]
      },
      {
       "q": "[質問 5 — 未定]",
       "a": [
        "[選択肢 A]",
        "[選択肢 B]",
        "[選択肢 C]"
       ]
      }
     ],
     "submit": "結果を見る",
     "incomplete": "すべての質問に答えてください",
     "result": "あなたに合うペア",
     "resultNote": "これはサンプルの結果です。採点方法は Thor が確認中です。",
     "use": "上でこのペアを見る"
    }
   },
   "flagship": {
    "eyebrow": "Flagship Preview",
    "title": "作品サンプル",
    "lead": "いま開発中の物語。最初に本制作する作品は [Flagship タイトル — Thor が選定予定]",
    "option": "開発中",
    "bts": "制作の舞台裏",
    "trailer": "[予告編は Thor から提供予定]",
    "soon": "予告編はまもなく",
    "sample": "公開作品から抜粋",
    "watch": "X で全編を見る",
    "pairTbd": "[ペア — 未定]",
    "items": {
     "quiet-hours": {
      "sub": "ชั่วโมงเงียบ",
      "d": "2 泊 3 日のウェルネス・リトリート"
     },
     "30-days": {
      "sub": "",
      "d": "[あらすじ — 未定]"
     },
     "orange-guard": {
      "sub": "",
      "d": "[あらすじ — 未定]"
     }
    }
   },
   "lab": {
    "eyebrow": "Creator Lab",
    "title": "観る人から、つくる人へ",
    "lead": "AI ツールはどんどん安く、使いやすくなっています。誰でも自分の映画がつくれます。まずはワンシーンから。",
    "chosen": "あなたが選んだペア",
    "steps": [
     {
      "t": "観る",
      "d": "作品サンプルと、そのつくり方を見る。"
     },
     {
      "t": "学ぶ",
      "d": "つくり方を学び、ラボの仲間と知識を分け合う。"
     },
     {
      "t": "最初の 60 秒シーンをつくる",
      "d": "ペアを選んで、自分のオープニングシーンをつくる。"
     },
     {
      "t": "同じ好みの仲間とシリーズをつくる",
      "d": "同じジャンルが好きな人とチームを組み、シリーズに育てる。"
     }
    ],
    "toolsLabel": "使用ツール",
    "toolsMore": "",
    "toolsNote": "ツール名は各社のもので、例として挙げています。"
   },
   "rooms": {
    "eyebrow": "Co-create Rooms",
    "title": "共同制作ルーム",
    "lead": "クリエイターチームが一緒に作業するルームのイメージ。触って試せます。",
    "mock": "モック画面、実データではありません",
    "vote": {
     "t": "プロット投票",
     "d": "物語の行き先に投票してみよう",
     "options": [
      "[プロット案 A]",
      "[プロット案 B]",
      "[プロット案 C]"
     ],
     "picked": "あなたの投票（モック）"
    },
    "roles": {
     "t": "役割分担",
     "d": "チームのポジションを取ってみよう",
     "list": [
      "脚本",
      "映像",
      "音",
      "編集"
     ],
     "open": "空き",
     "taken": "あなたが担当（モック）"
    },
    "challenge": {
     "t": "ワンシーン 60 秒チャレンジ",
     "d": "全員が同じお題で、60 秒のワンシーンをつくります。",
     "prompt": "[チャレンジのお題 — 未定]",
     "unit": "秒"
    }
   },
   "showcase": {
    "eyebrow": "Showcase",
    "title": "ファンの作品",
    "empty": "あなたの作品の展示スペース、まもなく公開",
    "slot": "あなたの作品のための空き枠"
   },
   "membership": {
    "eyebrow": "Membership",
    "title": "メンバーシップ",
    "lead": "特典と価格はまもなく発表します。",
    "tiers": [
     {
      "name": "Silver B",
      "perks": [
       "[特典 1 — 未定]",
       "[特典 2 — 未定]",
       "[特典 3 — 未定]"
      ]
     },
     {
      "name": "Gold T",
      "perks": [
       "[特典 1 — 未定]",
       "[特典 2 — 未定]",
       "[特典 3 — 未定]"
      ]
     },
     {
      "name": "Platinum V",
      "perks": [
       "[特典 1 — 未定]",
       "[特典 2 — 未定]",
       "[特典 3 — 未定]"
      ]
     }
    ],
    "priceLabel": "価格",
    "price": "[確認中]"
   },
   "ecosystem": {
    "eyebrow": "Ecosystem",
    "title": "ThB.Ho グループの一員",
    "lead": "各ポイントをタップするか、カーソルを合わせると説明が出ます。",
    "center": {
     "name": "Hybrid BL Network & Creator Lab",
     "d": "Real-life BL をつくるコミュニティとラボ。ThB.Ho のほかの事業と同じ Hybrid AI システムを使っています。"
    },
    "nodes": [
     {
      "id": "gymmatex",
      "name": "GYMMATEX",
      "d": "フィットネス、ウェルネス、リトリート。画面の中の物語が現実に起こる場所。"
     },
     {
      "id": "venue",
      "name": "Hybrid AI Venue Network",
      "d": "撮影やイベント、画面の外でファンが会うためのリアルな場所のネットワーク。"
     },
     {
      "id": "x",
      "name": "WIDEROOMS X ThB.Ho",
      "d": "作品やキャラクターの近況を投稿するメインの X アカウント。"
     },
     {
      "id": "persona",
      "name": "Hybrid AI Persona Network",
      "d": "Hybrid AI キャラクターのネットワークと、あなただけの persona をつくるサービス。"
     }
    ],
    "open": "ページを開く",
    "pending": "リンク準備中",
    "hub": "すべてはこちら"
   },
   "charter": {
    "eyebrow": "Creator Charter 簡易版",
    "title": "コミュニティのルール",
    "note": "完全版は作成中で、使用前に弁護士の確認を受けます。現在はまだ募集していません。",
    "rules": [
     "共同クリエイターは 20 歳以上であること。",
     "使うのはオリジナルか、許可を得たキャラクターのみ。本人の同意なく実在の人の顔を使わないこと。",
     "ほかのスタジオや権利者のキャラクターを使わないこと。",
     "作品に AI を使っていることを毎回明記すること。",
     "公開スペースの作品は誰でも見られる内容にし、露骨な表現を含めないこと。"
    ]
   },
   "join": {
    "eyebrow": "Waitlist · Open Call",
    "title": "第 1 期クリエイターのウェイトリストに登録",
    "lead": "必要なのはニックネーム、メールアドレス、あなたのタイプだけ。それ以外は聞きません。",
    "nick": "ニックネーム",
    "email": "メールアドレス",
    "type": "あなたはどのタイプ？",
    "types": [
     "観る派",
     "つくってみたい",
     "制作スキルがある"
    ],
    "age": "20 歳以上であることを確認します",
    "accept": "コミュニティのルールに同意します",
    "submit": "登録する",
    "errors": {
     "nick": "ニックネームを入力してください",
     "email": "メールアドレスが正しくありません（例：name@example.com）",
     "type": "1 つ選んでください",
     "age": "20 歳以上であることを確認してください",
     "accept": "コミュニティのルールに同意してください"
    },
    "doneTitle": "フォームは動作しています（テストモード）",
    "done": "このページはまだバックエンドにつながっていないため、入力した内容は送信も保存もされていません。正式な募集は X @widerooms でお知らせします。",
    "again": "もう一度入力する"
   },
   "footer": {
    "note": "キャラクターは Hybrid AI（本人 70% · AI 30%）",
    "ai": "このページの画像と動画は AI で制作しています。",
    "copy": "© 2026 Hybrid Creator Labs · ThB.Ho",
    "links": {
     "hybridAI": "Hybrid AI by ThB.Ho",
     "x": "WIDEROOMS X ThB.Ho",
     "thbho": "thbho.com",
     "creators": "Creators",
     "persona": "Persona Network"
    }
   }
  },
  es: {
   "meta": {
    "title": "Hybrid BL Network & Creator Lab",
    "description": "Real-life BL: relaciones reales entre hombres contadas con el estilo romántico del BL, personajes que piensan y actúan según su MBTI, y un laboratorio donde fans de cualquier género aprenden a hacer sus propias películas con IA."
   },
   "nav": {
    "what": "Real-life BL",
    "cast": "Personajes",
    "pairs": "Parejas MBTI",
    "lab": "Creator Lab",
    "charter": "Reglas",
    "creators": "Creators →",
    "join": "Hazte creador"
   },
   "preview": "Página de vista previa · lanzamiento pronto",
   "hero": {
    "eyebrow": "Real-life BL · Hybrid AI by ThB.Ho",
    "title": "Hybrid BL Network & Creator Lab",
    "taglines": [
     "Historias de amor (secretas) entre hombres, y tú eres quien las crea",
     "Un amor que se puede tocar, contado por espectadores que se volvieron creadores",
     "Todos tenemos una historia de amor. Ven y conviértela en película"
    ],
    "lead": "Un lugar para fans del BL de cualquier género: aprender, compartir lo que saben y hacer sus propias películas o series con herramientas de IA. Aquí está el trabajo de Thor como ejemplo para ver antes de empezar.",
    "forwho": "Para todo tipo de creadores, incluidos los introvertidos con alma artística que quieren crear sin mostrar su cara.",
    "cta1": "Hazte creador",
    "cta2": "Ver trabajos de ejemplo",
    "media": "[Imagen/video del Hero pendiente de Thor · 16:9]",
    "credit": "A HYBRID AI BY ThB.Ho PRODUCTION"
   },
   "what": {
    "eyebrow": "La idea",
    "title": "¿Qué es Real-life BL?",
    "lead": "Relaciones reales entre hombres, vistas o contadas con el estilo romántico del BL. Está justo en medio, entre el BL como pura ficción y las relaciones reales de los hombres gays: un híbrido equilibrado, ni exagerado ni demasiado pesado, que cualquiera puede crear.",
    "spectrum": {
     "left": "BL",
     "leftSub": "Ficción",
     "mid": "Real-life BL",
     "midSub": "Un híbrido equilibrado",
     "right": "Vida gay real",
     "rightSub": "Realidad",
     "label": "Real-life BL está entre el BL de ficción y las relaciones gays reales"
    },
    "compare": {
     "caption": "En qué se diferencian el BL, Real-life BL y la vida real",
     "head": [
      "",
      "BL (series/novelas)",
      "Real-life BL",
      "Vida real"
     ],
     "rows": [
      [
       "Propósito",
       "Fantasía y entretenimiento",
       "Diversión al estilo BL que también refleja la vida real",
       "Refleja experiencias vividas"
      ],
      [
       "Ambiente",
       "Muy romántico, idealizado, pocos obstáculos",
       "Romántico pero con los pies en la tierra, problemas reales sin agobiar",
       "Complejo, con presión social"
      ],
      [
       "Roles",
       "Suelen ser fijos (seme/uke)",
       "Los roles nacen del MBTI de cada personaje",
       "Más flexibles, no fijos"
      ],
      [
       "Creadores principales",
       "Mujeres, para mujeres",
       "Cualquiera: fans del BL, hombres gays, fanboys, todos",
       "Las propias personas gays y queer"
      ]
     ]
    },
    "cards": [
     {
      "t": "Un híbrido equilibrado",
      "d": "Dulce como el BL, real como la vida. Ni exagerado ni pesado: divertido y creíble a la vez."
     },
     {
      "t": "Personajes reales, lugares reales",
      "d": "Los personajes piensan y actúan según un MBTI que no cambia, y las historias pasan en retiros, espacios de bienestar, gimnasios y lugares a los que de verdad puedes ir."
     },
     {
      "t": "Cualquiera puede crear",
      "d": "Fans del BL, hombres gays, fanboys o quien sea pueden entrar y crear su propia historia."
     }
    ]
   },
   "cast": {
    "eyebrow": "Starter Cast",
    "title": "Meet the Cast",
    "lead": "Tres personajes iniciales, cada uno un Hybrid AI hecho en un 70% a partir del propio Thor y en un 30% con IA. Toca una tarjeta para ver su MBTI y su papel.",
    "identity": {
     "eyebrow": "La persona real detrás de los personajes",
     "title": "THOR × Hybrid AI",
     "text": "El hombre del círculo rojo es el verdadero Thor. Los otros tres son Three, B. y Hour, creados en un 70% a partir de su cara, su cuerpo y su personalidad, con la IA aportando el otro 30%. Todos los personajes de ThB.Ho empiezan así, desde una persona real.",
     "motto": "Merging Myself with AI · 70% real · 30% IA",
     "alt": "Cuatro retratos. El del círculo rojo es el verdadero Thor; los otros tres son personajes Hybrid AI"
    },
    "flip": "Toca la tarjeta para darle la vuelta",
    "imageAlt": "Retrato del personaje",
    "image": "[Imagen pendiente de Thor]",
    "mbtiText": "[Texto MBTI pendiente de Thor]",
    "roles": {
     "three": "El narrador",
     "b": "El estratega",
     "hour": "El que va a por todas"
    },
    "alias": {
     "hour": "@HO"
    }
   },
   "pairs": {
    "eyebrow": "Interactive",
    "title": "MBTI Pair Explorer",
    "lead": "Elige dos personajes para ver qué química tiene la pareja y desde dónde puede arrancar la historia.",
    "pick": "Elige dos personajes",
    "dynamicLabel": "Química de la pareja",
    "dynamic": "[Texto MBTI pendiente de Thor]",
    "seedLabel": "Punto de partida",
    "seeds": {
     "three-b": "(Propuesta) Dos personas que piensan demasiado tienen que vivir bajo el mismo techo durante 30 días.",
     "three-hour": "(Propuesta) Un retiro de bienestar de 3 días y 2 noches: al que le gusta el silencio le toca la habitación de al lado del que no sabe estarse quieto.",
     "b-hour": "[Punto de partida pendiente de Thor]"
    },
    "cta": "Empieza tu historia con esta pareja",
    "needTwo": "Elige uno más para ver la pareja",
    "quiz": {
     "title": "Mini test: ¿qué pareja va contigo?",
     "note": "Las preguntas de abajo son un borrador. Thor añadirá las preguntas reales más adelante.",
     "questions": [
      {
       "q": "[Pregunta 1 — pendiente]",
       "a": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]"
       ]
      },
      {
       "q": "[Pregunta 2 — pendiente]",
       "a": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]"
       ]
      },
      {
       "q": "[Pregunta 3 — pendiente]",
       "a": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]"
       ]
      },
      {
       "q": "[Pregunta 4 — pendiente]",
       "a": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]"
       ]
      },
      {
       "q": "[Pregunta 5 — pendiente]",
       "a": [
        "[Opción A]",
        "[Opción B]",
        "[Opción C]"
       ]
      }
     ],
     "submit": "Ver resultado",
     "incomplete": "Responde todas las preguntas primero",
     "result": "Tu pareja",
     "resultNote": "Resultado de ejemplo. Thor todavía está confirmando cómo se calcula.",
     "use": "Ver esta pareja arriba"
    }
   },
   "flagship": {
    "eyebrow": "Flagship Preview",
    "title": "Trabajos de ejemplo",
    "lead": "Historias en desarrollo ahora mismo. La primera que se producirá es [Título flagship — pendiente de que Thor elija]",
    "option": "En desarrollo",
    "bts": "Detrás de cámaras",
    "trailer": "[Tráiler pendiente de Thor]",
    "soon": "Tráiler muy pronto",
    "sample": "Extracto de un trabajo publicado",
    "watch": "Ver completo en X",
    "pairTbd": "[Pareja — pendiente]",
    "items": {
     "quiet-hours": {
      "sub": "ชั่วโมงเงียบ",
      "d": "Un retiro de bienestar de 3 días y 2 noches"
     },
     "30-days": {
      "sub": "",
      "d": "[Sinopsis — pendiente]"
     },
     "orange-guard": {
      "sub": "",
      "d": "[Sinopsis — pendiente]"
     }
    }
   },
   "lab": {
    "eyebrow": "Creator Lab",
    "title": "De espectador a creador",
    "lead": "Las herramientas de IA son cada día más baratas y fáciles. Cualquiera puede hacer su propia película, empezando por una sola escena.",
    "chosen": "Tu pareja",
    "steps": [
     {
      "t": "Mira",
      "d": "Mira trabajos de ejemplo y cómo se hicieron."
     },
     {
      "t": "Aprende",
      "d": "Aprende el método y comparte conocimientos con otros en el laboratorio."
     },
     {
      "t": "Haz tu primera escena de 60 segundos",
      "d": "Elige una pareja y crea tu propia escena de apertura."
     },
     {
      "t": "Haz una serie con gente de tu mismo gusto",
      "d": "Forma equipo con quienes aman el mismo estilo y conviértelo en serie."
     }
    ],
    "toolsLabel": "Herramientas que usamos",
    "toolsMore": "",
    "toolsNote": "Los nombres de las herramientas pertenecen a sus dueños y se muestran solo como ejemplo."
   },
   "rooms": {
    "eyebrow": "Co-create Rooms",
    "title": "Salas de creación conjunta",
    "lead": "Así se ve una sala donde un equipo de creadores trabaja junto. Puedes probarla.",
    "mock": "Maqueta, no son datos reales",
    "vote": {
     "t": "Votación de trama",
     "d": "Vota hacia dónde va la historia",
     "options": [
      "[Opción de trama A]",
      "[Opción de trama B]",
      "[Opción de trama C]"
     ],
     "picked": "Tu voto (maqueta)"
    },
    "roles": {
     "t": "Reparto de tareas",
     "d": "Reserva un puesto en el equipo",
     "list": [
      "Guion",
      "Imagen",
      "Sonido",
      "Edición"
     ],
     "open": "Libre",
     "taken": "Reservado por ti (maqueta)"
    },
    "challenge": {
     "t": "Reto de una escena en 60 segundos",
     "d": "Todos reciben la misma consigna y hacen una sola escena de 60 segundos.",
     "prompt": "[Consigna del reto — pendiente]",
     "unit": "segundos"
    }
   },
   "showcase": {
    "eyebrow": "Showcase",
    "title": "Trabajos de los fans",
    "empty": "Tu espacio para mostrar tu trabajo, muy pronto",
    "slot": "Espacio libre para tu trabajo"
   },
   "membership": {
    "eyebrow": "Membership",
    "title": "Niveles de membresía",
    "lead": "Los beneficios y precios se anunciarán muy pronto.",
    "tiers": [
     {
      "name": "Silver B",
      "perks": [
       "[Beneficio 1 — pendiente]",
       "[Beneficio 2 — pendiente]",
       "[Beneficio 3 — pendiente]"
      ]
     },
     {
      "name": "Gold T",
      "perks": [
       "[Beneficio 1 — pendiente]",
       "[Beneficio 2 — pendiente]",
       "[Beneficio 3 — pendiente]"
      ]
     },
     {
      "name": "Platinum V",
      "perks": [
       "[Beneficio 1 — pendiente]",
       "[Beneficio 2 — pendiente]",
       "[Beneficio 3 — pendiente]"
      ]
     }
    ],
    "priceLabel": "Precio",
    "price": "[Por confirmar]"
   },
   "ecosystem": {
    "eyebrow": "Ecosystem",
    "title": "Parte del grupo ThB.Ho",
    "lead": "Toca o pasa el cursor por cada punto para leer más.",
    "center": {
     "name": "Hybrid BL Network & Creator Lab",
     "d": "Una comunidad y un laboratorio para crear Real-life BL, con el mismo sistema Hybrid AI que el resto de ThB.Ho."
    },
    "nodes": [
     {
      "id": "gymmatex",
      "name": "GYMMATEX",
      "d": "Fitness, bienestar y retiros: lugares donde la historia de la pantalla puede pasar de verdad."
     },
     {
      "id": "venue",
      "name": "Hybrid AI Venue Network",
      "d": "Una red de lugares reales para rodajes, eventos y para que los fans se encuentren fuera de la pantalla."
     },
     {
      "id": "x",
      "name": "WIDEROOMS X ThB.Ho",
      "d": "La cuenta principal de X, donde se publican los trabajos y las novedades de los personajes."
     },
     {
      "id": "persona",
      "name": "Hybrid AI Persona Network",
      "d": "La red de personajes Hybrid AI y un servicio para crear tu propia persona."
     }
    ],
    "open": "Abrir página",
    "pending": "Enlace pendiente",
    "hub": "Todo en"
   },
   "charter": {
    "eyebrow": "Creator Charter, versión corta",
    "title": "Reglas de la comunidad",
    "note": "La versión completa todavía es un borrador y la revisará un abogado antes de usarse. Las inscripciones aún no están abiertas.",
    "rules": [
     "Los co-creadores deben tener 20 años o más.",
     "Usa solo personajes propios o con permiso. Nada de caras de personas reales sin su consentimiento.",
     "No uses personajes de otros estudios o titulares de derechos.",
     "Indica siempre que el trabajo usa IA.",
     "Lo que se publique en espacios públicos debe ser apto para todos, sin contenido explícito."
    ]
   },
   "join": {
    "eyebrow": "Waitlist · Open Call",
    "title": "Apúntate a la lista de espera de la primera promoción de creadores",
    "lead": "Solo pedimos un apodo, un email y qué tipo de persona eres. Nada más.",
    "nick": "Apodo",
    "email": "Email",
    "type": "¿Qué tipo eres?",
    "types": [
     "Espectador",
     "Quiero probar a crear",
     "Tengo experiencia en producción"
    ],
    "age": "Confirmo que tengo 20 años o más",
    "accept": "Acepto las reglas de la comunidad",
    "submit": "Apuntarme",
    "errors": {
     "nick": "Escribe un apodo",
     "email": "Email no válido, por ejemplo name@example.com",
     "type": "Elige una opción",
     "age": "Confirma que tienes 20 años o más",
     "accept": "Acepta las reglas de la comunidad"
    },
    "doneTitle": "El formulario funciona (modo de prueba)",
    "done": "Esta página todavía no está conectada a un servidor, así que tus datos no se enviaron ni se guardaron en ningún sitio. Anunciaremos las inscripciones reales en X @widerooms.",
    "again": "Rellenar de nuevo"
   },
   "footer": {
    "note": "Los personajes son Hybrid AI (70% persona real · 30% IA)",
    "ai": "Las imágenes y los videos de esta página están hechos con IA.",
    "copy": "© 2026 Hybrid Creator Labs · ThB.Ho",
    "links": {
     "hybridAI": "Hybrid AI by ThB.Ho",
     "x": "WIDEROOMS X ThB.Ho",
     "thbho": "thbho.com",
     "creators": "Creators",
     "persona": "Persona Network"
    }
   }
  }
});
