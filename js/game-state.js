class GameState {
    constructor() {
        this.data = Storage.load('dnd_game_state', this.getDefaults());
    }

    getDefaults() {
        return {
            character: {
                name: '', class: '', level: 1,
                hp: 10, maxHp: 10,
                stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
                inventory: [],
                activeEffects: []
            },
            world: {
                currentLocation: '',
                npcsPresent: [],
                questLog: []
            },
            combat: {
                active: false,
                enemies: [],
                round: 0
            },
            session: {
                turnCount: 0
            },
            pendingRoll: null
            // pendingRoll shape: { dieType: 20, skill: "dex", dc: 15, context: "lockpicking" }
        };
    }

    save() {
        Storage.save('dnd_game_state', this.data);
    }

    // Sync character data from the Character class into GameState
    syncFromCharacter(charData) {
        if (!charData || !charData.name) return;
        this.data.character.name = charData.name;
        this.data.character.class = charData.class;
        this.data.character.level = charData.level;
        this.data.character.hp = charData.hp;
        this.data.character.maxHp = charData.hp; // set maxHp on first sync
        this.data.character.stats = { ...charData.stats };
        this.save();
    }

    // Get a snapshot string to inject into system prompts
    getPromptSnapshot() {
        const c = this.data.character;
        const w = this.data.world;
        const cb = this.data.combat;

        let snapshot = `CURRENT_STATE:
Character: ${c.name || 'Unknown'} | ${c.class || '?'} Lv.${c.level} | HP: ${c.hp}/${c.maxHp}
Stats: STR=${c.stats.str} DEX=${c.stats.dex} CON=${c.stats.con} INT=${c.stats.int} WIS=${c.stats.wis} CHA=${c.stats.cha}`;

        if (c.inventory.length > 0) {
            snapshot += `\nInventory: ${c.inventory.join(', ')}`;
        }
        if (c.activeEffects.length > 0) {
            snapshot += `\nActive Effects: ${c.activeEffects.join(', ')}`;
        }
        if (w.currentLocation) {
            snapshot += `\nLocation: ${w.currentLocation}`;
        }
        if (w.npcsPresent.length > 0) {
            snapshot += `\nNPCs Present: ${w.npcsPresent.join(', ')}`;
        }
        if (cb.active) {
            snapshot += `\nCOMBAT ACTIVE — Round ${cb.round}, Enemies: ${cb.enemies.join(', ')}`;
        }

        return snapshot;
    }

    // Apply a delta update from AI response
    // delta can be: { "character.hp": 8, "world.currentLocation": "Dark Cave", "combat.active": true }
    applyUpdate(delta) {
        if (!delta || typeof delta !== 'object') return [];

        const changes = [];

        for (const [path, value] of Object.entries(delta)) {
            const keys = path.split('.');
            let target = this.data;
            for (let i = 0; i < keys.length - 1; i++) {
                if (target[keys[i]] === undefined) break;
                target = target[keys[i]];
            }
            const lastKey = keys[keys.length - 1];
            if (target !== undefined && lastKey) {
                const oldValue = target[lastKey];
                target[lastKey] = value;
                changes.push({ path, oldValue, newValue: value });
            }
        }

        this.save();
        return changes; // for UI notifications
    }

    // Set a pending dice roll request
    setPendingRoll(dieType, skill, dc, context) {
        this.data.pendingRoll = { dieType, skill, dc, context };
        this.save();
    }

    // Get and clear pending roll
    consumePendingRoll() {
        const roll = this.data.pendingRoll;
        this.data.pendingRoll = null;
        this.save();
        return roll;
    }

    hasPendingRoll() {
        return this.data.pendingRoll !== null;
    }

    // Get stat modifier for a given skill abbreviation
    getModifier(skill) {
        const statValue = this.data.character.stats[skill];
        if (statValue === undefined) return 0;
        return Math.floor((statValue - 10) / 2);
    }

    incrementTurn() {
        this.data.session.turnCount++;
        this.save();
    }

    reset() {
        this.data = this.getDefaults();
        this.save();
    }
}

const gameState = new GameState();
