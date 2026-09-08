if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(e => console.log('SW fail:', e));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // === NAVIGATION ===
    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view');

    function showView(viewId) {
        navBtns.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-target') === viewId);
        });
        views.forEach(v => v.classList.toggle('active', v.id === viewId));
    }

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => showView(btn.getAttribute('data-target')));
    });

    // === i18n ===
    i18n.updateDOM();

    // === LOAD CHARACTER ===
    function loadCharToUI() {
        document.getElementById('char-name').value = character.data.name;
        document.getElementById('char-class').value = character.data.class;
        document.getElementById('char-level').value = character.data.level;
        document.getElementById('char-hp').value = character.data.hp;
        document.getElementById('stat-str').value = character.data.stats.str;
        document.getElementById('stat-dex').value = character.data.stats.dex;
        document.getElementById('stat-con').value = character.data.stats.con;
        document.getElementById('stat-int').value = character.data.stats.int;
        document.getElementById('stat-wis').value = character.data.stats.wis;
        document.getElementById('stat-cha').value = character.data.stats.cha;
        updateModifiers();
        updateHPBar();
        updateHomeScreen();
    }

    // === STAT MODIFIERS ===
    function calcMod(val) {
        const m = Math.floor((val - 10) / 2);
        return m >= 0 ? '+' + m : '' + m;
    }
    function updateModifiers() {
        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(s => {
            const val = parseInt(document.getElementById('stat-' + s).value) || 10;
            document.getElementById('mod-' + s).textContent = calcMod(val);
        });
    }
    document.querySelectorAll('.stat-box input').forEach(input => {
        input.addEventListener('input', updateModifiers);
    });

    // === HP BAR ===
    function updateHPBar() {
        const hp = parseInt(document.getElementById('char-hp').value) || 0;
        const fill = document.getElementById('hp-fill');
        if (hp > 20) { fill.style.width = '100%'; fill.style.background = 'linear-gradient(90deg,#27ae60,#2ecc71)'; }
        else if (hp > 10) { fill.style.width = '75%'; fill.style.background = 'linear-gradient(90deg,#f39c12,#f1c40f)'; }
        else if (hp > 0) { fill.style.width = '35%'; fill.style.background = 'linear-gradient(90deg,#e74c3c,#c0392b)'; }
        else { fill.style.width = '0%'; }
    }
    document.getElementById('char-hp').addEventListener('input', updateHPBar);

    // === HOME SCREEN ===
    function updateHomeScreen() {
        const charName = document.getElementById('home-char-name');
        if (character.data.name) {
            charName.textContent = `${character.data.name} — ${character.data.class || '?'} Lv.${character.data.level}`;
        } else {
            charName.textContent = i18n.get('home-no-char');
        }

        const advCard = document.getElementById('home-adventure-card');
        const continueBtn = document.getElementById('btn-continue-adventure');
        if (ai.adventureActive && ai.history.length > 0) {
            advCard.style.display = 'flex';
            continueBtn.style.display = 'flex';
            document.getElementById('home-adventure-name').textContent =
                i18n.currentLang === 'en' ? `${ai.history.length} messages` : `${ai.history.length} ข้อความ`;
        } else {
            advCard.style.display = 'none';
            continueBtn.style.display = 'none';
        }
    }

    // === SETTINGS ===
    document.getElementById('lang-select').value = i18n.currentLang;
    document.getElementById('api-key-input').value = ai.apiKey;

    // === CHAT RENDER HELPER ===
    function renderMessage(log, role, text) {
        const div = document.createElement('div');
        div.className = `chat-message ${role === 'user' ? 'user' : 'ai'}`;
        if (role === 'ai' && typeof marked !== 'undefined') {
            div.innerHTML = marked.parse(text);
        } else {
            div.innerText = text;
        }
        log.appendChild(div);
        log.parentElement.scrollTop = log.parentElement.scrollHeight;
    }

    function showTyping(log) {
        const div = document.createElement('div');
        div.className = 'chat-message ai';
        div.id = 'typing-' + log.id;
        div.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
        log.appendChild(div);
        log.parentElement.scrollTop = log.parentElement.scrollHeight;
    }

    function hideTyping(log) {
        const el = document.getElementById('typing-' + log.id);
        if (el) el.remove();
    }

    // === STORY CHAT ===
    const chatLog = document.getElementById('chat-log');
    const userInput = document.getElementById('user-input');
    const btnSend = document.getElementById('btn-send');

    // Load existing history
    ai.history.forEach(msg => {
        if (msg.role === 'user' && msg.parts[0].text === 'Begin the adventure.') return; // skip internal
        renderMessage(chatLog, msg.role === 'model' ? 'ai' : 'user', msg.parts[0].text);
    });

    async function sendStoryMessage() {
        const text = userInput.value.trim();
        if (!text) return;
        renderMessage(chatLog, 'user', text);
        userInput.value = '';
        showTyping(chatLog);
        const response = await ai.sendMessage(text);
        hideTyping(chatLog);
        renderMessage(chatLog, 'ai', response);
    }

    btnSend.addEventListener('click', sendStoryMessage);
    userInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendStoryMessage(); });

    // === CHARACTER SETUP CHAT ===
    const setupChatLog = document.getElementById('setup-chat-log');
    const setupInput = document.getElementById('setup-chat-input');
    const btnSetupSend = document.getElementById('btn-setup-chat-send');

    async function sendSetupMessage() {
        const text = setupInput.value.trim();
        if (!text) return;
        renderMessage(setupChatLog, 'user', text);
        setupInput.value = '';
        showTyping(setupChatLog);
        const response = await ai.sendSetupMessage(text);
        hideTyping(setupChatLog);
        renderMessage(setupChatLog, 'ai', response);

        // Try to detect JSON character data in the response
        tryParseCharacter(response);
    }

    btnSetupSend.addEventListener('click', sendSetupMessage);
    setupInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendSetupMessage(); });

    function tryParseCharacter(text) {
        const jsonMatch = text.match(/\{[\s\S]*?"name"[\s\S]*?"stats"[\s\S]*?\}/);
        if (jsonMatch) {
            try {
                const data = JSON.parse(jsonMatch[0]);
                if (data.name && data.stats) {
                    character.save(data);
                    loadCharToUI();
                    showToast(i18n.currentLang === 'en' ? 'Character created!' : 'สร้างตัวละครแล้ว!');
                }
            } catch (e) {
                console.log('JSON parse failed, not a character yet');
            }
        }
    }

    // === RANDOM CHARACTER GENERATION ===
    function generateRandomCharacter() {
        const classes = ['Fighter', 'Wizard', 'Rogue', 'Cleric', 'Ranger', 'Paladin', 'Bard', 'Barbarian', 'Sorcerer', 'Warlock', 'Druid', 'Monk'];
        const names = ['Theron', 'Lyra', 'Kael', 'Mira', 'Dorn', 'Elara', 'Vex', 'Sable', 'Rowan', 'Nyx', 'Grim', 'Fae', 'Orin', 'Sera', 'Brin', 'Zara'];
        const races = ['Human', 'Elf', 'Dwarf', 'Halfling', 'Dragonborn', 'Tiefling', 'Half-Orc', 'Gnome'];

        const name = names[Math.floor(Math.random() * names.length)];
        const cls = classes[Math.floor(Math.random() * classes.length)];
        const race = races[Math.floor(Math.random() * races.length)];

        const stats = {
            str: Dice.rollStat(), dex: Dice.rollStat(), con: Dice.rollStat(),
            int: Dice.rollStat(), wis: Dice.rollStat(), cha: Dice.rollStat()
        };

        const conMod = Math.floor((stats.con - 10) / 2);
        let hp;
        switch (cls) {
            case 'Barbarian': hp = 12 + conMod; break;
            case 'Fighter': case 'Paladin': case 'Ranger': hp = 10 + conMod; break;
            case 'Wizard': case 'Sorcerer': hp = 6 + conMod; break;
            default: hp = 8 + conMod;
        }
        hp = Math.max(hp, 1);

        const data = { name: `${name} (${race})`, class: cls, level: 1, hp, stats };
        character.save(data);
        loadCharToUI();
        showToast(i18n.currentLang === 'en'
            ? `Created ${data.name} the ${cls}!`
            : `สร้าง ${data.name} คลาส ${cls} แล้ว!`);
        showView('view-home');
    }

    // === HOME SCREEN BUTTONS ===
    document.getElementById('btn-start-adventure').addEventListener('click', async () => {
        if (!character.data.name) {
            // Need character first
            showView('view-setup');
            return;
        }
        // Clear old adventure and generate new one
        ai.clearHistory();
        chatLog.innerHTML = '';
        showView('view-story');
        showTyping(chatLog);

        const result = await ai.generateAdventure();
        hideTyping(chatLog);
        if (result.ok) {
            renderMessage(chatLog, 'ai', result.text);
            updateHomeScreen();
        } else {
            renderMessage(chatLog, 'ai', result.text);
        }
    });

    document.getElementById('btn-continue-adventure').addEventListener('click', () => {
        showView('view-story');
    });

    document.getElementById('home-char-card').addEventListener('click', () => {
        showView('view-character');
    });

    document.getElementById('home-adventure-card').addEventListener('click', () => {
        showView('view-story');
    });

    // === SETUP SCREEN BUTTONS ===
    document.getElementById('btn-setup-chat').addEventListener('click', () => {
        ai.setupHistory = [];
        setupChatLog.innerHTML = '';
        showView('view-setup-chat');
        // Send initial greeting
        showTyping(setupChatLog);
        ai.sendSetupMessage(i18n.currentLang === 'en'
            ? 'Help me create a D&D character.'
            : 'ช่วยฉันสร้างตัวละคร D&D หน่อย'
        ).then(response => {
            hideTyping(setupChatLog);
            renderMessage(setupChatLog, 'ai', response);
        });
    });

    document.getElementById('btn-setup-random').addEventListener('click', generateRandomCharacter);
    document.getElementById('btn-setup-back').addEventListener('click', () => showView('view-home'));

    // === CHARACTER SAVE ===
    document.getElementById('btn-save-char').addEventListener('click', () => {
        character.save({
            name: document.getElementById('char-name').value,
            class: document.getElementById('char-class').value,
            level: parseInt(document.getElementById('char-level').value) || 1,
            hp: parseInt(document.getElementById('char-hp').value) || 10,
            stats: {
                str: parseInt(document.getElementById('stat-str').value) || 10,
                dex: parseInt(document.getElementById('stat-dex').value) || 10,
                con: parseInt(document.getElementById('stat-con').value) || 10,
                int: parseInt(document.getElementById('stat-int').value) || 10,
                wis: parseInt(document.getElementById('stat-wis').value) || 10,
                cha: parseInt(document.getElementById('stat-cha').value) || 10
            }
        });
        updateHomeScreen();
        showToast(i18n.currentLang === 'en' ? 'Character saved!' : 'บันทึกตัวละครแล้ว!');
    });

    // === SETTINGS ===
    document.getElementById('btn-save-settings').addEventListener('click', () => {
        const newLang = document.getElementById('lang-select').value;
        const newApiKey = document.getElementById('api-key-input').value.trim();
        i18n.setLanguage(newLang);
        if (newApiKey) ai.setApiKey(newApiKey);
        location.reload();
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        const msg = i18n.currentLang === 'en'
            ? 'Delete ALL data and start fresh?'
            : 'ลบข้อมูลทั้งหมดและเริ่มต้นใหม่?';
        if (confirm(msg)) {
            Storage.clearAll();
            location.reload();
        }
    });

    // === TOAST ===
    function showToast(message) {
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.style.cssText = `
                position:fixed; top:60px; left:50%; transform:translateX(-50%) translateY(-20px);
                background:#27ae60; color:white; padding:10px 24px; border-radius:20px;
                font-size:0.85rem; font-weight:600; z-index:999; opacity:0;
                transition:opacity 0.3s,transform 0.3s; pointer-events:none;
            `;
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-20px)';
        }, 2500);
    }

    // === INIT ===
    loadCharToUI();
    showView('view-home');
});
