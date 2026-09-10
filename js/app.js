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

        // Update dice banner when entering dice view
        if (viewId === 'view-dice' && window.DiceUI) {
            window.DiceUI.updateBanner();
        }
    }

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => showView(btn.getAttribute('data-target')));
    });

    // === i18n ===
    i18n.updateDOM();

    // === SYNC GAMESTATE FROM CHARACTER ===
    gameState.syncFromCharacter(character.data);

    // === POPULATE DROPDOWNS ===
    function populateDropdowns() {
        const raceSelects = [document.getElementById('wiz-race'), document.getElementById('char-race')];
        const classSelects = [document.getElementById('wiz-class'), document.getElementById('char-class')];
        const bgSelects = [document.getElementById('wiz-bg'), document.getElementById('char-bg')];
        const alignSelects = [document.getElementById('wiz-align'), document.getElementById('char-align')];

        Object.keys(DND_DATA.races).forEach(key => {
            const r = DND_DATA.races[key];
            raceSelects.forEach(s => s?.add(new Option(i18n.currentLang === 'th' ? r.nameTh : r.name, key)));
        });
        Object.keys(DND_DATA.classes).forEach(key => {
            const c = DND_DATA.classes[key];
            classSelects.forEach(s => s?.add(new Option(i18n.currentLang === 'th' ? c.nameTh : c.name, key)));
        });
        Object.keys(DND_DATA.backgrounds).forEach(key => {
            const b = DND_DATA.backgrounds[key];
            bgSelects.forEach(s => s?.add(new Option(i18n.currentLang === 'th' ? b.nameTh : b.name, key)));
        });
        DND_DATA.alignments.forEach(a => {
            alignSelects.forEach(s => s?.add(new Option(i18n.currentLang === 'th' ? a.nameTh : a.name, a.id)));
        });
    }
    populateDropdowns();

    // === LOAD CHARACTER ===
    function loadCharToUI() {
        if (!character.data.name) return;
        document.getElementById('char-name').value = character.data.name || '';
        if (character.data.race) document.getElementById('char-race').value = character.data.race;
        if (character.data.class) document.getElementById('char-class').value = character.data.class;
        if (character.data.background) document.getElementById('char-bg').value = character.data.background;
        if (character.data.alignment) document.getElementById('char-align').value = character.data.alignment;
        document.getElementById('char-level').value = character.data.level || 1;
        document.getElementById('char-hp').value = character.data.hp || 10;
        
        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
            document.getElementById(`stat-${stat}`).value = character.data.stats[stat] || 10;
        });

        document.getElementById('char-skills').value = character.data.skills || '';
        document.getElementById('char-inventory').value = character.data.inventory || '';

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
        const maxHp = gameState.data.character.maxHp || 20;
        const pct = Math.min(100, Math.max(0, (hp / maxHp) * 100));

        fill.style.width = pct + '%';
        if (pct > 60) { fill.style.background = 'linear-gradient(90deg,#27ae60,#2ecc71)'; }
        else if (pct > 30) { fill.style.background = 'linear-gradient(90deg,#f39c12,#f1c40f)'; }
        else if (pct > 0) { fill.style.background = 'linear-gradient(90deg,#e74c3c,#c0392b)'; }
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

        // Clean hidden tags from display text
        let displayText = text;
        displayText = displayText.replace(/<!--ROLL_INFO:.*?-->/gs, '');
        displayText = displayText.replace(/<!--STATE_UPDATE:.*?-->/gs, '');

        if (role === 'ai' && typeof marked !== 'undefined') {
            div.innerHTML = marked.parse(displayText.trim());
        } else {
            div.innerText = displayText.trim();
        }

        // If AI message, check for dice roll request and inject button
        if (role === 'ai') {
            const rollMatch = text.match(/<!--ROLL_INFO:(.*?)-->/s);
            if (rollMatch) {
                try {
                    const rollInfo = JSON.parse(rollMatch[1]);
                    const diceBtn = createDiceButton(rollInfo);
                    div.appendChild(diceBtn);
                } catch (e) {
                    console.warn('Failed to parse ROLL_INFO:', e);
                }
            }
        }

        log.appendChild(div);
        log.parentElement.scrollTop = log.parentElement.scrollHeight;
    }

    // === DICE BUTTON IN CHAT ===
    function createDiceButton(rollInfo) {
        const btn = document.createElement('button');
        btn.className = 'chat-dice-btn';

        const dieType = rollInfo.die || 'd20';
        const sides = parseInt(dieType.replace('d', '')) || 20;
        const context = rollInfo.context || '';
        const lang = i18n.currentLang;

        btn.innerHTML = `<span class="dice-btn-icon">🎲</span> <span class="dice-btn-text">${lang === 'en' ? 'Roll' : 'ทอย'} ${dieType}</span>`;

        btn.addEventListener('click', () => {
            // Store the pending roll info
            gameState.setPendingRoll(
                sides,
                rollInfo.skill || '',
                rollInfo.dc || 0,
                context
            );

            // Navigate to dice page and pre-select the die
            showView('view-dice');
            if (window.DiceUI) {
                window.DiceUI.selectDie(sides);
                window.DiceUI.updateBanner();
            }

            // Disable the button after clicking
            btn.disabled = true;
            btn.classList.add('used');
            btn.innerHTML = `<span class="dice-btn-icon">🎲</span> <span class="dice-btn-text">${lang === 'en' ? 'Rolling...' : 'กำลังทอย...'}</span>`;
        });

        return btn;
    }

    // === PROCESS AI RESPONSE (STATE UPDATES) ===
    function processAIResponse(responseText) {
        // Extract and apply state updates
        const stateMatch = responseText.match(/<!--STATE_UPDATE:(.*?)-->/s);
        if (stateMatch) {
            try {
                const delta = JSON.parse(stateMatch[1]);
                const changes = gameState.applyUpdate(delta);

                // Sync character data back to Character class and UI
                if (changes.length > 0) {
                    syncStateToCharacter();
                    loadCharToUI();

                    // Show state change notifications
                    changes.forEach(change => {
                        const label = change.path.split('.').pop();
                        showStateToast(label, change.oldValue, change.newValue);
                    });
                }
            } catch (e) {
                console.warn('Failed to parse STATE_UPDATE:', e);
            }
        }
    }

    function syncStateToCharacter() {
        const gs = gameState.data.character;
        character.save({
            name: gs.name,
            race: gs.race || character.data.race,
            class: gs.class,
            background: gs.background || character.data.background,
            alignment: gs.alignment || character.data.alignment,
            level: gs.level,
            hp: gs.hp,
            stats: { ...gs.stats }
        });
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

    async function sendStoryMessage(textOverride) {
        const text = textOverride || userInput.value.trim();
        if (!text) return;
        renderMessage(chatLog, 'user', text);
        if (!textOverride) userInput.value = '';
        showTyping(chatLog);
        const response = await ai.sendMessage(text);
        hideTyping(chatLog);
        renderMessage(chatLog, 'ai', response);
        processAIResponse(response);
    }

    btnSend.addEventListener('click', () => sendStoryMessage());
    userInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendStoryMessage(); });

    // === DICE RESULT LISTENER ===
    document.addEventListener('dice-result', async (e) => {
        const { result, sides } = e.detail;
        const pending = gameState.consumePendingRoll();

        // Navigate back to story
        setTimeout(() => {
            showView('view-story');
        }, 1500);

        if (!pending) return;

        // Calculate modifier
        const modifier = pending.skill ? gameState.getModifier(pending.skill) : 0;
        const total = result + modifier;

        // Auto-send result to AI
        setTimeout(async () => {
            showTyping(chatLog);
            const response = await ai.sendDiceResult(
                pending.dieType,
                result,
                modifier,
                pending.skill || '',
                total,
                pending.dc,
                pending.context
            );
            hideTyping(chatLog);

            // Render the player's dice result message
            const lang = i18n.currentLang;
            let diceMsg;
            if (lang === 'en') {
                diceMsg = `🎲 Rolled d${pending.dieType}: ${result}`;
                if (modifier !== 0) diceMsg += ` (${modifier >= 0 ? '+' : ''}${modifier} ${(pending.skill || '').toUpperCase()} = ${total})`;
                if (pending.dc) diceMsg += ` vs DC ${pending.dc}`;
            } else {
                diceMsg = `🎲 ทอย d${pending.dieType}: ${result}`;
                if (modifier !== 0) diceMsg += ` (${modifier >= 0 ? '+' : ''}${modifier} ${(pending.skill || '').toUpperCase()} = ${total})`;
                if (pending.dc) diceMsg += ` เทียบ DC ${pending.dc}`;
            }
            // The message was already added to history by sendDiceResult, just render
            renderMessage(chatLog, 'ai', response);
            processAIResponse(response);
        }, 1800);
    });

    // === WIZARD STATE & LOGIC ===
    let wizardState = {
        step: 1,
        stats: { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 },
        pointBuyPool: 27
    };

    function updateWizardUI() {
        document.querySelectorAll('.wizard-step').forEach(el => {
            const step = parseInt(el.getAttribute('data-step'));
            el.classList.toggle('active', step === wizardState.step);
            el.classList.toggle('completed', step < wizardState.step);
        });
        document.querySelectorAll('.wizard-panel').forEach(el => {
            el.classList.toggle('active', el.id === `wizard-step-${wizardState.step}`);
        });

        if (wizardState.step === 1) {
            updateWizInfo('race'); updateWizInfo('class');
        } else if (wizardState.step === 2) {
            updateWizInfo('bg');
        } else if (wizardState.step === 3) {
            renderStatGenUI();
        } else if (wizardState.step === 4) {
            updateWizSummary();
        }
    }

    function updateWizInfo(type) {
        const id = document.getElementById(`wiz-${type}`).value;
        const box = document.getElementById(`wiz-${type}-info`);
        if (!box || !id) return;
        
        let data, desc;
        if (type === 'race') { data = DND_DATA.races[id]; desc = i18n.currentLang === 'th' ? data.descTh : data.desc; }
        if (type === 'class') { data = DND_DATA.classes[id]; desc = i18n.currentLang === 'th' ? data.descTh : data.desc; }
        if (type === 'bg') { data = DND_DATA.backgrounds[id]; desc = i18n.currentLang === 'th' ? data.descTh : data.desc; }
        
        if (data) box.innerHTML = `<strong>${i18n.currentLang === 'th' ? data.nameTh : data.name}</strong><br>${desc}`;
    }

    ['race', 'class', 'bg'].forEach(t => {
        document.getElementById(`wiz-${t}`)?.addEventListener('change', () => updateWizInfo(t));
    });

    [1, 2, 3].forEach(s => {
        document.getElementById(`btn-wiz-next-${s}`)?.addEventListener('click', () => { wizardState.step++; updateWizardUI(); });
    });
    [2, 3, 4].forEach(s => {
        document.getElementById(`btn-wiz-prev-${s}`)?.addEventListener('click', () => { wizardState.step--; updateWizardUI(); });
    });

    document.getElementById('btn-setup-back')?.addEventListener('click', () => {
        wizardState.step = 1;
        updateWizardUI();
        showView('view-home');
    });

    // --- Stat Generation ---
    const wizStatMethod = document.getElementById('wiz-stat-method');
    wizStatMethod?.addEventListener('change', () => {
        wizardState.stats = { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
        wizardState.pointBuyPool = 27;
        
        if (wizStatMethod.value === 'standard') {
            wizardState.stats = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 };
        } else if (wizStatMethod.value === 'roll') {
            rollAllStats();
        }
        renderStatGenUI();
    });

    function rollAllStats() {
        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(s => {
            const rolls = [Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1];
            rolls.sort((a,b)=>a-b);
            wizardState.stats[s] = rolls[1] + rolls[2] + rolls[3];
        });
    }

    function renderStatGenUI() {
        const container = document.getElementById('wiz-stat-container');
        if (!container) return;
        const method = wizStatMethod.value;
        let html = '';

        if (method === 'pointbuy') {
            html += `<div class="points-remaining">Points: ${wizardState.pointBuyPool}</div>`;
        } else if (method === 'roll') {
            html += `<div style="margin-bottom:10px;text-align:center"><button id="btn-re-roll" class="btn-secondary">${i18n.currentLang === 'en' ? 'Re-roll All' : 'ทอยใหม่ทั้งหมด'}</button></div>`;
        }

        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(s => {
            const val = wizardState.stats[s];
            const mod = Math.floor((val - 10) / 2);
            const modStr = mod >= 0 ? `+${mod}` : mod;
            
            html += `<div class="stat-gen-row">
                <span class="stat-gen-label">${s.toUpperCase()}</span>
                <span class="stat-gen-val">${val} (${modStr})</span>`;
                
            if (method === 'pointbuy') {
                const costs = DND_DATA.pointBuy.costs;
                const canUp = val < 15 && wizardState.pointBuyPool >= (costs[val + 1] - costs[val]);
                const canDown = val > 8;
                html += `<div class="stat-gen-controls">
                    <button class="stat-gen-btn btn-pb-down" data-stat="${s}" ${!canDown ? 'disabled' : ''}>-</button>
                    <button class="stat-gen-btn btn-pb-up" data-stat="${s}" ${!canUp ? 'disabled' : ''}>+</button>
                </div>`;
            }
            html += `</div>`;
        });
        
        container.innerHTML = html;

        if (method === 'pointbuy') {
            container.querySelectorAll('.btn-pb-up').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const stat = e.target.getAttribute('data-stat');
                    const currentVal = wizardState.stats[stat];
                    if (currentVal < 15) {
                        const costDiff = DND_DATA.pointBuy.costs[currentVal + 1] - DND_DATA.pointBuy.costs[currentVal];
                        if (wizardState.pointBuyPool >= costDiff) {
                            wizardState.stats[stat]++;
                            wizardState.pointBuyPool -= costDiff;
                            renderStatGenUI();
                        }
                    }
                });
            });
            container.querySelectorAll('.btn-pb-down').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const stat = e.target.getAttribute('data-stat');
                    const currentVal = wizardState.stats[stat];
                    if (currentVal > 8) {
                        const costDiff = DND_DATA.pointBuy.costs[currentVal] - DND_DATA.pointBuy.costs[currentVal - 1];
                        wizardState.stats[stat]--;
                        wizardState.pointBuyPool += costDiff;
                        renderStatGenUI();
                    }
                });
            });
        } else if (method === 'roll') {
            document.getElementById('btn-re-roll')?.addEventListener('click', () => {
                rollAllStats();
                renderStatGenUI();
            });
        }
    }

    function updateWizSummary() {
        const summaryBox = document.getElementById('wiz-summary');
        if (!summaryBox) return;
        const raceId = document.getElementById('wiz-race').value;
        const clsId = document.getElementById('wiz-class').value;
        const race = DND_DATA.races[raceId];
        const cls = DND_DATA.classes[clsId];
        const conMod = Math.floor((wizardState.stats.con - 10) / 2);
        const hp = Math.max(1, cls.hitDie + conMod);
        
        const rName = i18n.currentLang === 'th' ? race.nameTh : race.name;
        const cName = i18n.currentLang === 'th' ? cls.nameTh : cls.name;
        
        summaryBox.innerHTML = `
            <p><strong>Race:</strong> ${rName}</p>
            <p><strong>Class:</strong> ${cName}</p>
            <p><strong>Max HP:</strong> ${hp}</p>
            <p><strong>Stats:</strong> STR ${wizardState.stats.str}, DEX ${wizardState.stats.dex}, CON ${wizardState.stats.con}, INT ${wizardState.stats.int}, WIS ${wizardState.stats.wis}, CHA ${wizardState.stats.cha}</p>
        `;
    }

    document.getElementById('btn-wiz-finish')?.addEventListener('click', () => {
        const raceId = document.getElementById('wiz-race').value;
        const clsId = document.getElementById('wiz-class').value;
        let name = document.getElementById('wiz-name').value.trim();
        if (!name) name = "Unknown Adventurer";
        
        const cls = DND_DATA.classes[clsId];
        const conMod = Math.floor((wizardState.stats.con - 10) / 2);
        const hp = Math.max(1, cls.hitDie + conMod);

        const data = {
            name: name,
            race: raceId,
            class: clsId,
            background: document.getElementById('wiz-bg').value,
            alignment: document.getElementById('wiz-align').value,
            level: 1,
            hp: hp,
            stats: { ...wizardState.stats }
        };
        
        character.save(data);
        gameState.syncFromCharacter(data);
        loadCharToUI();
        showToast(i18n.currentLang === 'en' ? 'Character Created!' : 'สร้างตัวละครสำเร็จ!');
        showView('view-home');
        
        // Reset wizard
        wizardState.step = 1;
        document.getElementById('wiz-name').value = '';
        updateWizardUI();
    });

    // Initialize wizard
    updateWizardUI();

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
            processAIResponse(result.text);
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

    // === AI OPTIMIZER ===
    const aiModal = document.getElementById('ai-modal');
    const aiContent = document.getElementById('ai-opt-content');
    const btnCloseAi = document.getElementById('btn-close-ai');

    async function openAiOptimizer(charData) {
        aiModal.classList.add('active');
        aiContent.innerHTML = '<div class="typing-indicator" style="display:flex;justify-content:center;margin:40px 0;"><span></span><span></span><span></span></div>';
        
        const response = await ai.optimizeCharacter(charData);
        if (response.ok) {
            aiContent.innerHTML = typeof marked !== 'undefined' ? marked.parse(response.text) : response.text;
        } else {
            aiContent.innerHTML = `<div style="color:#e74c3c">Failed to get optimization: ${response.text}</div>`;
        }
    }

    btnCloseAi?.addEventListener('click', () => aiModal.classList.remove('active'));
    
    document.getElementById('btn-wiz-ai-opt')?.addEventListener('click', () => {
        const r = DND_DATA.races[document.getElementById('wiz-race').value];
        const c = DND_DATA.classes[document.getElementById('wiz-class').value];
        const b = DND_DATA.backgrounds[document.getElementById('wiz-bg').value];
        const tempChar = {
            race: r ? r.name : 'Unknown',
            class: c ? c.name : 'Unknown',
            background: b ? b.name : 'Unknown',
            stats: wizardState.stats
        };
        openAiOptimizer(tempChar);
    });

    document.getElementById('btn-char-ai-opt')?.addEventListener('click', () => {
        openAiOptimizer(character.data);
    });

    // === DEBUG MODAL ===
    const debugModal = document.getElementById('debug-modal');
    const debugContent = document.getElementById('debug-content');
    
    function updateDebugInfo() {
        const div = document.createElement('div');
        div.style.padding = 'env(safe-area-inset-top) 0 env(safe-area-inset-bottom) 0';
        div.style.position = 'absolute';
        div.style.visibility = 'hidden';
        document.body.appendChild(div);
        const style = getComputedStyle(div);
        const sat = style.paddingTop;
        const sab = style.paddingBottom;
        document.body.removeChild(div);

        const info = [
            `window.innerHeight: ${window.innerHeight}`,
            `window.innerWidth: ${window.innerWidth}`,
            `document.documentElement.clientHeight: ${document.documentElement.clientHeight}`,
            `screen.height: ${screen.height}`,
            `safe-area-inset-top: ${sat}`,
            `safe-area-inset-bottom: ${sab}`,
            `navigator.userAgent: ${navigator.userAgent}`
        ].join('\n');
        if(debugContent) debugContent.textContent = info;
    }

    document.getElementById('btn-open-debug')?.addEventListener('click', () => {
        updateDebugInfo();
        debugModal?.classList.add('active');
    });

    document.getElementById('btn-close-debug')?.addEventListener('click', () => {
        debugModal?.classList.remove('active');
    });

    document.getElementById('btn-refresh-debug')?.addEventListener('click', () => {
        updateDebugInfo();
    });

    // === EXPORT / IMPORT ===
    document.getElementById('btn-export-save')?.addEventListener('click', () => {
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('dnd_')) {
                data[key] = localStorage.getItem(key);
            }
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dnd_save_${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast(i18n.currentLang === 'en' ? 'Data exported successfully!' : 'ส่งออกข้อมูลสำเร็จ!');
    });

    const inputImport = document.getElementById('input-import-file');
    document.getElementById('btn-import-save')?.addEventListener('click', () => {
        inputImport?.click();
    });

    inputImport?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                let imported = 0;
                for (const key in data) {
                    if (key.startsWith('dnd_')) {
                        localStorage.setItem(key, data[key]);
                        imported++;
                    }
                }
                if (imported > 0) {
                    showToast(i18n.currentLang === 'en' ? 'Data imported! Reloading...' : 'นำเข้าข้อมูลสำเร็จ! กำลังโหลดใหม่...');
                    setTimeout(() => location.reload(), 1500);
                } else {
                    showToast(i18n.currentLang === 'en' ? 'No valid save data found.' : 'ไม่พบข้อมูลที่ถูกต้อง');
                }
            } catch (err) {
                console.error(err);
                showToast(i18n.currentLang === 'en' ? 'Error parsing save file.' : 'เกิดข้อผิดพลาดในการอ่านไฟล์');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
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
            gameState.reset();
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

    // === STATE CHANGE TOAST ===
    function showStateToast(label, oldVal, newVal) {
        const text = `${label}: ${oldVal} → ${newVal}`;
        let toast = document.getElementById('state-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'state-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // === INIT ===
    loadCharToUI();
    showView('view-home');
});
