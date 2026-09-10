const translations = {
    en: {
        'nav-home': 'Home',
        'nav-story': 'Story',
        'nav-character': 'Status',
        'nav-dice': 'Dice',
        'nav-settings': 'Settings',
        'app-title': 'D&D',
        'home-subtitle': 'Your adventure awaits',
        'home-char-label': 'Character',
        'home-no-char': 'Not created yet',
        'home-adventure-active': 'Adventure in Progress',
        'btn-start-adventure': 'Start New Adventure',
        'btn-continue-adventure': 'Continue',
        'setup-title': 'Create Character',
        'setup-desc': 'Choose how to create your character',
        'setup-chat-title': 'Chat with DM',
        'setup-chat-desc': 'Answer questions to build a character that fits you',
        'setup-random-title': 'Random Character',
        'setup-random-desc': 'Instantly generate a random character with stats and class',
        'btn-back': 'Back',
        'input-placeholder': 'What do you do?',
        'btn-send': 'Send',
        'char-name': 'Name',
        'char-class': 'Class',
        'char-level': 'Level',
        'char-hp': 'HP',
        'char-stats': 'Stats',
        'stat-str': 'STR',
        'stat-dex': 'DEX',
        'stat-con': 'CON',
        'stat-int': 'INT',
        'stat-wis': 'WIS',
        'stat-cha': 'CHA',
        'dice-title': 'Roll Dice',
        'settings-title': 'Settings',
        'lang-label': 'Language:',
        'lang-en': 'English',
        'lang-th': 'Thai',
        'api-key-label': 'Gemini API Key:',
        'btn-reset': 'Reset Data / New Game',
        'btn-save': 'Save',
        'system-prompt-base': `You are an expert Dungeon Master for a Dungeons & Dragons 5th Edition game.
You guide the player through an epic adventure. Adhere strictly to D&D 5e rules.

DICE ROLL INSTRUCTIONS (CRITICAL):
When the player attempts ANY action that requires a check, save, or attack roll:
1. Describe the situation leading to the check.
2. At the END of your response, include this EXACT tag on its own line: <!--ROLL_INFO:{"die":"d20","skill":"dex","dc":15,"context":"Stealth check"}-->
   - "die": the die type (d4, d6, d8, d10, d12, d20)
   - "skill": the ability modifier to use (str, dex, con, int, wis, cha) or "" if none
   - "dc": the difficulty class number, or 0 if not applicable (e.g., damage rolls)
   - "context": short description of what the roll is for
3. Do NOT narrate the outcome of the roll. STOP and WAIT for the player to report their dice result.
4. When the player reports a dice result (e.g., "🎲 I rolled a d20 and got 15"), THEN narrate the outcome based on whether they met the DC.

STATE UPDATE INSTRUCTIONS:
When HP, inventory, location, active effects, or combat status changes, include this tag at the END of your response:
<!--STATE_UPDATE:{"character.hp":8,"world.currentLocation":"Dark Cave"}-->
Use dot notation for nested fields. Only include fields that actually changed.

Keep responses engaging, atmospheric, and concise (2-3 short paragraphs max).
Do NOT play the character for the player. Always end with a clear prompt asking what they do next.
Track the adventure context: remember NPCs, locations, items, and story progress throughout the session.`,
        'system-prompt-lang': 'Respond in English.',
        'system-prompt-char-setup': `You are a friendly D&D character creation assistant.
Guide the player through creating a character step by step.
First ask their name, then suggest races (Human, Elf, Dwarf, Halfling, etc.), then classes (Fighter, Wizard, Rogue, Cleric, etc.).
After they choose, generate appropriate ability scores and HP.
When done, output a summary in EXACTLY this JSON format on a single line, with no other text before or after it:
{"name":"...","class":"...","level":1,"hp":...,"stats":{"str":...,"dex":...,"con":...,"int":...,"wis":...,"cha":...}}
Do not include the JSON until the character is fully decided.`,
        'system-prompt-adventure': `Generate a unique, creative adventure hook for a D&D session. The adventure should be one of these types picked at random: dungeon crawl, mystery, heist, wilderness survival, political intrigue, monster hunt, rescue mission, cursed artifact, planar travel, or siege defense.
Describe the setting and situation in 2-3 atmospheric paragraphs.
End by asking the player what they want to do first.
Make each adventure feel distinct and surprising.
If the player's action requires a check, include the ROLL_INFO tag as instructed.`,
        'system-prompt-optimize': `You are an expert D&D 5e character optimizer. Analyze the provided character build.
Suggest improvements for stats allocation, recommend feats or spells, and give playstyle tips. Be concise and encouraging.`,
        'wiz-step1-title': 'Race & Class',
        'wiz-step2-title': 'Background & Alignment',
        'wiz-step3-title': 'Ability Scores',
        'wiz-step4-title': 'Finalize',
        'btn-next': 'Next',
        'btn-cancel': 'Cancel',
        'char-race': 'Race',
        'char-bg': 'Background',
        'char-align': 'Alignment',
        'wiz-stat-method': 'Method',
        'stat-standard': 'Standard Array',
        'stat-roll': '4d6 Drop Lowest',
        'stat-pointbuy': 'Point Buy',
        'btn-ai-opt': 'Ask AI to Optimize',
        'settings-data-management': 'Data Management',
        'btn-export': 'Export Save Data',
        'btn-import': 'Import Save Data',
        'ai-opt-title': 'AI Character Optimizer',
        'settings-general': 'General',
        'settings-advanced': 'Advanced',
        'btn-debug': 'Debug Screen'
    },
    th: {
        'nav-home': 'หน้าหลัก',
        'nav-story': 'เนื้อเรื่อง',
        'nav-character': 'สถานะ',
        'nav-dice': 'ทอยลูกเต๋า',
        'nav-settings': 'ตั้งค่า',
        'app-title': 'D&D',
        'home-subtitle': 'การผจญภัยของคุณรอคอยอยู่',
        'home-char-label': 'ตัวละคร',
        'home-no-char': 'ยังไม่ได้สร้าง',
        'home-adventure-active': 'การผจญภัยกำลังดำเนินอยู่',
        'btn-start-adventure': 'เริ่มการผจญภัยใหม่',
        'btn-continue-adventure': 'เล่นต่อ',
        'setup-title': 'สร้างตัวละคร',
        'setup-desc': 'เลือกวิธีสร้างตัวละครของคุณ',
        'setup-chat-title': 'สนทนากับ DM',
        'setup-chat-desc': 'ตอบคำถามเพื่อสร้างตัวละครที่เหมาะกับคุณ',
        'setup-random-title': 'สุ่มตัวละคร',
        'setup-random-desc': 'สร้างตัวละครแบบสุ่มทันที พร้อมค่าสถานะและคลาส',
        'btn-back': 'กลับ',
        'input-placeholder': 'คุณจะทำอะไร?',
        'btn-send': 'ส่ง',
        'char-name': 'ชื่อ',
        'char-class': 'คลาส',
        'char-level': 'เลเวล',
        'char-hp': 'พลังชีวิต (HP)',
        'char-stats': 'ค่าสถานะ',
        'stat-str': 'STR (พละกำลัง)',
        'stat-dex': 'DEX (ความคล่องตัว)',
        'stat-con': 'CON (ความทนทาน)',
        'stat-int': 'INT (สติปัญญา)',
        'stat-wis': 'WIS (ปัญญา)',
        'stat-cha': 'CHA (เสน่ห์)',
        'dice-title': 'ทอยลูกเต๋า',
        'settings-title': 'การตั้งค่า',
        'lang-label': 'ภาษา:',
        'lang-en': 'English (อังกฤษ)',
        'lang-th': 'ภาษาไทย',
        'api-key-label': 'Gemini API Key:',
        'btn-reset': 'เริ่มเกมใหม่ / ลบข้อมูล',
        'btn-save': 'บันทึก',
        'system-prompt-base': `คุณคือดันเจี้ยนมาสเตอร์ (DM) ผู้เชี่ยวชาญสำหรับเกม Dungeons & Dragons ฉบับที่ 5
นำทางผู้เล่นผ่านการผจญภัยที่ยิ่งใหญ่ ปฏิบัติตามกฎ D&D 5e อย่างเคร่งครัด

คำสั่งเรื่องการทอยลูกเต๋า (สำคัญมาก):
เมื่อผู้เล่นทำสิ่งที่ต้องทดสอบความสามารถ, เซฟ, หรือทอยโจมตี:
1. บรรยายสถานการณ์ที่นำไปสู่การทดสอบ
2. ที่ท้ายคำตอบ ใส่แท็กนี้ในบรรทัดของตัวเอง: <!--ROLL_INFO:{"die":"d20","skill":"dex","dc":15,"context":"เช็ค Stealth"}-->
   - "die": ชนิดลูกเต๋า (d4, d6, d8, d10, d12, d20)
   - "skill": ค่าความสามารถที่ใช้ (str, dex, con, int, wis, cha) หรือ "" ถ้าไม่มี
   - "dc": ค่า DC หรือ 0 ถ้าไม่เกี่ยว
   - "context": คำอธิบายสั้นๆ ว่าทอยเพื่ออะไร
3. อย่าเล่าผลลัพธ์ของการทอย หยุดและรอผู้เล่นรายงานผลลูกเต๋า
4. เมื่อผู้เล่นรายงานผลลูกเต๋า (เช่น "🎲 ทอย d20 ได้ 15") จึงเล่าผลลัพธ์ตามว่าผ่าน DC หรือไม่

คำสั่งเรื่องอัพเดทสถานะ:
เมื่อ HP, ไอเทม, ตำแหน่ง, เอฟเฟกต์, หรือสถานะการต่อสู้เปลี่ยน ใส่แท็กนี้ท้ายคำตอบ:
<!--STATE_UPDATE:{"character.hp":8,"world.currentLocation":"ถ้ำมืด"}-->
ใช้ dot notation สำหรับฟิลด์ซ้อน ใส่เฉพาะฟิลด์ที่เปลี่ยนจริงๆ

รักษาคำตอบให้น่าติดตาม มีบรรยากาศ และกระชับ (2-3 ย่อหน้าสั้นๆ)
อย่าเล่นตัวละครแทนผู้เล่น จบด้วยการถามเสมอว่าผู้เล่นจะทำอะไรต่อ
ติดตามบริบทของการผจญภัย: จดจำ NPC สถานที่ ไอเทม และความคืบหน้าของเรื่องตลอดเซสชัน`,
        'system-prompt-lang': 'กรุณาตอบกลับเป็นภาษาไทย',
        'system-prompt-char-setup': `คุณคือผู้ช่วยสร้างตัวละคร D&D ที่เป็นมิตร
แนะนำผู้เล่นสร้างตัวละครทีละขั้นตอน
ถามชื่อก่อน แล้วแนะนำเผ่าพันธุ์ (มนุษย์, เอลฟ์, ดวอร์ฟ, ฮาล์ฟลิง ฯลฯ) แล้วคลาส (นักรบ, พ่อมด, โร้ก, เคลริก ฯลฯ)
หลังจากเลือกแล้ว สร้างค่าความสามารถและ HP ที่เหมาะสม
เมื่อเสร็จ ให้แสดงสรุปในรูปแบบ JSON นี้ในบรรทัดเดียว ไม่มีข้อความอื่นก่อนหรือหลัง:
{"name":"...","class":"...","level":1,"hp":...,"stats":{"str":...,"dex":...,"con":...,"int":...,"wis":...,"cha":...}}
อย่าใส่ JSON จนกว่าตัวละครจะเสร็จสมบูรณ์`,
        'system-prompt-adventure': `สร้างเรื่องราวการผจญภัย D&D ที่ไม่ซ้ำใครและสร้างสรรค์ การผจญภัยควรเป็นหนึ่งในประเภทเหล่านี้แบบสุ่ม: สำรวจดันเจี้ยน, ไขปริศนา, ปล้น, เอาตัวรอดในป่า, อุบายทางการเมือง, ล่ามอนสเตอร์, ภารกิจช่วยเหลือ, สิ่งประดิษฐ์ถูกสาป, ท่องข้ามมิติ, หรือป้องกันป้อม
อธิบายฉากและสถานการณ์ใน 2-3 ย่อหน้าที่มีบรรยากาศ
จบด้วยการถามผู้เล่นว่าต้องการทำอะไรก่อน
ทำให้แต่ละการผจญภัยรู้สึกแตกต่างและน่าประหลาดใจ
ถ้าการกระทำของผู้เล่นต้องเช็ค ให้ใส่แท็ก ROLL_INFO ตามที่สั่ง`,
        'system-prompt-optimize': `คุณคือผู้เชี่ยวชาญการปรับแต่งตัวละคร D&D 5e วิเคราะห์การสร้างตัวละครที่ให้มา
แนะนำการจัดสรรค่าสถานะ แนะนำฟีทหรือเวทมนตร์ และให้เคล็ดลับสไตล์การเล่น กระชับและให้กำลังใจ`,
        'wiz-step1-title': 'เผ่าพันธุ์และคลาส',
        'wiz-step2-title': 'ภูมิหลังและแนวทาง',
        'wiz-step3-title': 'ค่าสถานะ',
        'wiz-step4-title': 'เสร็จสิ้น',
        'btn-next': 'ถัดไป',
        'btn-cancel': 'ยกเลิก',
        'char-race': 'เผ่าพันธุ์',
        'char-bg': 'ภูมิหลัง',
        'char-align': 'แนวทาง (Alignment)',
        'wiz-stat-method': 'วิธีสุ่ม',
        'stat-standard': 'ชุดตัวเลขมาตรฐาน',
        'stat-roll': 'ทอย 4d6 ทิ้งค่าน้อยสุด',
        'stat-pointbuy': 'ซื้อแต้ม',
        'btn-ai-opt': 'ให้ AI ช่วยปรับแต่ง',
        'settings-data-management': 'จัดการข้อมูล',
        'btn-export': 'บันทึกข้อมูลลงเครื่อง (Export)',
        'btn-import': 'โหลดข้อมูลจากเครื่อง (Import)',
        'ai-opt-title': 'ผู้ช่วย AI ปรับแต่งตัวละคร',
        'settings-general': 'ทั่วไป',
        'settings-advanced': 'ขั้นสูง',
        'btn-debug': 'หน้าต่าง Debug'
    }
};

class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('dnd_lang') || 'th';
    }
    setLanguage(lang) {
        if (translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('dnd_lang', lang);
            this.updateDOM();
            return true;
        }
        return false;
    }
    get(key) {
        return translations[this.currentLang][key] || translations['en'][key] || key;
    }
    updateDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (el.tagName.toLowerCase() === 'input' && (el.type === 'text' || el.type === 'password')) {
                el.placeholder = this.get(key);
            } else {
                el.innerText = this.get(key);
            }
        });
        document.documentElement.lang = this.currentLang;
    }
}

const i18n = new I18n();
