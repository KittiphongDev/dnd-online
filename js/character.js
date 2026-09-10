class Character {
    constructor() {
        this.data = Storage.load('dnd_character', this.getDefaults());
    }

    getDefaults() {
        return {
            name: '',
            class: '',
            level: 1,
            hp: 10,
            stats: {
                str: 10,
                dex: 10,
                con: 10,
                int: 10,
                wis: 10,
                cha: 10
            },
            skills: '',
            inventory: ''
        };
    }

    save(newData) {
        this.data = { ...this.data, ...newData };
        Storage.save('dnd_character', this.data);
    }

    getModifier(statValue) {
        return Math.floor((statValue - 10) / 2);
    }
}

const character = new Character();
