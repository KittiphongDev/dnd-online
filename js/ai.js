class AI {
    constructor() {
        this.apiKey = Storage.load('dnd_api_key', '');
        this.history = Storage.load('dnd_chat_history', []);
        this.setupHistory = []; // separate history for char creation chat
        this.adventureActive = Storage.load('dnd_adventure_active', false);
        this.baseApiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/';
    }

    setApiKey(key) {
        this.apiKey = key;
        Storage.save('dnd_api_key', key);
    }

    async _call(systemPrompt, history, config = {}) {
        if (!this.apiKey) {
            return { ok: false, text: 'API Key is missing. Please set it in Settings.' };
        }
        const payload = {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: history,
            generationConfig: {
                temperature: config.temperature || 0.8,
                maxOutputTokens: config.maxOutputTokens || 1200
            }
        };
        const tryModel = async (modelName) => {
            const url = `${this.baseApiUrl}${modelName}:generateContent?key=${this.apiKey}`;
            return await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        };

        try {
            let res = await tryModel('gemini-3.5-flash-lite');
            
            if (res.status === 429) {
                console.log('Limit reached for 3.5, falling back to 3.1 flash lite');
                res = await tryModel('gemini-3.1-flash-lite');
            }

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

    // Build the full system prompt with game state
    _buildSystemPrompt() {
        const basePrompt = i18n.get('system-prompt-base');
        const langPrompt = i18n.get('system-prompt-lang');
        const stateSnapshot = gameState.getPromptSnapshot();
        return `${basePrompt}\n\n${stateSnapshot}\n\n${langPrompt}`;
    }

    // Main adventure chat
    async sendMessage(userInput) {
        this.history.push({ role: 'user', parts: [{ text: userInput }] });
        gameState.incrementTurn();

        const sysPrompt = this._buildSystemPrompt();
        const result = await this._call(sysPrompt, this.history);

        if (result.ok) {
            this.history.push({ role: 'model', parts: [{ text: result.text }] });
            Storage.save('dnd_chat_history', this.history);
        } else {
            this.history.pop();
        }
        return result.text;
    }

    // Send dice result back to the AI
    async sendDiceResult(dieType, result, modifier, modifierName, totalResult, dc, context) {
        const lang = i18n.currentLang;
        let message;
        if (lang === 'en') {
            message = `🎲 I rolled a d${dieType} and got ${result}`;
            if (modifier !== 0) {
                message += ` (${modifier >= 0 ? '+' : ''}${modifier} ${modifierName.toUpperCase()} = ${totalResult})`;
            }
            if (dc) {
                message += ` vs DC ${dc}`;
            }
            if (context) {
                message += ` for ${context}`;
            }
        } else {
            message = `🎲 ทอย d${dieType} ได้ ${result}`;
            if (modifier !== 0) {
                message += ` (${modifier >= 0 ? '+' : ''}${modifier} ${modifierName.toUpperCase()} = ${totalResult})`;
            }
            if (dc) {
                message += ` เทียบ DC ${dc}`;
            }
            if (context) {
                message += ` สำหรับ ${context}`;
            }
        }
        return await this.sendMessage(message);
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
        const stateSnapshot = gameState.getPromptSnapshot();
        const sysPrompt = i18n.get('system-prompt-adventure') + '\n' + stateSnapshot + '\n' + i18n.get('system-prompt-lang');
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

    // Optimize Character Chat
    async optimizeCharacter(characterData) {
        const sysPrompt = i18n.get('system-prompt-optimize') + '\n' + i18n.get('system-prompt-lang');
        const prompt = `Here is my character build:\n` + JSON.stringify(characterData, null, 2);
        const tempHistory = [{ role: 'user', parts: [{ text: prompt }] }];
        
        return await this._call(sysPrompt, tempHistory);
    }
}

const ai = new AI();
