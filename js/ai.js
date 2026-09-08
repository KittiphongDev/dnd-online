class AI {
    constructor() {
        this.apiKey = Storage.load('dnd_api_key', '');
        this.history = Storage.load('dnd_chat_history', []);
        this.setupHistory = []; // separate history for char creation chat
        this.adventureActive = Storage.load('dnd_adventure_active', false);
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=';
    }

    setApiKey(key) {
        this.apiKey = key;
        Storage.save('dnd_api_key', key);
    }

    async _call(systemPrompt, history) {
        if (!this.apiKey) {
            return { ok: false, text: 'API Key is missing. Please set it in Settings.' };
        }
        const payload = {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: history,
            generationConfig: { temperature: 0.8, maxOutputTokens: 800 }
        };
        try {
            const res = await fetch(this.apiUrl + this.apiKey, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error?.message || 'Unknown API error');
            }
            const data = await res.json();
            return { ok: true, text: data.candidates[0].content.parts[0].text };
        } catch (e) {
            console.error(e);
            return { ok: false, text: `Error: ${e.message}` };
        }
    }

    // Main adventure chat
    async sendMessage(userInput) {
        this.history.push({ role: 'user', parts: [{ text: userInput }] });

        const charData = Storage.load('dnd_character', null);
        let charContext = '';
        if (charData && charData.name) {
            charContext = `\nThe player's character: Name=${charData.name}, Class=${charData.class}, Level=${charData.level}, HP=${charData.hp}, STR=${charData.stats.str}, DEX=${charData.stats.dex}, CON=${charData.stats.con}, INT=${charData.stats.int}, WIS=${charData.stats.wis}, CHA=${charData.stats.cha}.\n`;
        }

        const sysPrompt = i18n.get('system-prompt-base') + '\n' + charContext + '\n' + i18n.get('system-prompt-lang');
        const result = await this._call(sysPrompt, this.history);

        if (result.ok) {
            this.history.push({ role: 'model', parts: [{ text: result.text }] });
            Storage.save('dnd_chat_history', this.history);
        } else {
            this.history.pop();
        }
        return result.text;
    }

    // Character setup chat
    async sendSetupMessage(userInput) {
        this.setupHistory.push({ role: 'user', parts: [{ text: userInput }] });
        const sysPrompt = i18n.get('system-prompt-char-setup') + '\n' + i18n.get('system-prompt-lang');
        const result = await this._call(sysPrompt, this.setupHistory);
        if (result.ok) {
            this.setupHistory.push({ role: 'model', parts: [{ text: result.text }] });
        } else {
            this.setupHistory.pop();
        }
        return result.text;
    }

    // Generate adventure hook
    async generateAdventure() {
        const charData = Storage.load('dnd_character', null);
        let charContext = '';
        if (charData && charData.name) {
            charContext = `\nThe player's character: Name=${charData.name}, Class=${charData.class}, Level=${charData.level}.\n`;
        }
        const sysPrompt = i18n.get('system-prompt-adventure') + '\n' + charContext + '\n' + i18n.get('system-prompt-lang');
        const tempHistory = [{ role: 'user', parts: [{ text: 'Begin the adventure.' }] }];
        const result = await this._call(sysPrompt, tempHistory);

        if (result.ok) {
            // Start fresh adventure history with the hook
            this.history = [
                { role: 'user', parts: [{ text: 'Begin the adventure.' }] },
                { role: 'model', parts: [{ text: result.text }] }
            ];
            this.adventureActive = true;
            Storage.save('dnd_chat_history', this.history);
            Storage.save('dnd_adventure_active', true);
        }
        return result;
    }

    clearHistory() {
        this.history = [];
        this.setupHistory = [];
        this.adventureActive = false;
        Storage.remove('dnd_chat_history');
        Storage.save('dnd_adventure_active', false);
    }

    endAdventure() {
        this.adventureActive = false;
        Storage.save('dnd_adventure_active', false);
    }
}

const ai = new AI();
