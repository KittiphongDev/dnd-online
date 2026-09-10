// ============================================================
// D&D 5e Basic Rules (2014) — Game Data Module
// Source: https://www.dndbeyond.com/sources/dnd/basic-rules-2014
// ============================================================

const DND_DATA = {

    // ============================================================
    // RACES (Basic Rules 2014: Dwarf, Elf, Halfling, Human)
    // + Popular SRD races: Half-Elf, Half-Orc, Dragonborn, Gnome, Tiefling
    // ============================================================
    races: {
        'human': {
            name: 'Human', nameTh: 'มนุษย์',
            abilityBonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
            speed: 30, size: 'Medium',
            traits: ['Extra Language'],
            traitsTh: ['ภาษาเพิ่ม'],
            desc: 'Versatile and ambitious, humans are the most adaptable of all races.',
            descTh: 'หลากหลายและทะเยอทะยาน มนุษย์เป็นเผ่าพันธุ์ที่ปรับตัวได้ดีที่สุด',
            subraces: {}
        },
        'dwarf': {
            name: 'Dwarf', nameTh: 'ดวอร์ฟ',
            abilityBonuses: { con: 2 },
            speed: 25, size: 'Medium',
            traits: ['Darkvision', 'Dwarven Resilience', 'Stonecunning'],
            traitsTh: ['สายตามืด', 'ความทนทานดวอร์ฟ', 'ความรู้หิน'],
            desc: 'Bold and hardy, dwarves are known for their skill in warfare and crafting.',
            descTh: 'กล้าหาญและแข็งแกร่ง ดวอร์ฟเป็นที่รู้จักในเรื่องความสามารถในการรบและงานฝีมือ',
            subraces: {
                'hill': {
                    name: 'Hill Dwarf', nameTh: 'ดวอร์ฟเนินเขา',
                    abilityBonuses: { wis: 1 },
                    traits: ['Dwarven Toughness (+1 HP/level)'],
                    traitsTh: ['ความเหนียวแน่นดวอร์ฟ (+1 HP/เลเวล)']
                },
                'mountain': {
                    name: 'Mountain Dwarf', nameTh: 'ดวอร์ฟภูเขา',
                    abilityBonuses: { str: 2 },
                    traits: ['Dwarven Armor Training'],
                    traitsTh: ['การฝึกเกราะดวอร์ฟ']
                }
            }
        },
        'elf': {
            name: 'Elf', nameTh: 'เอลฟ์',
            abilityBonuses: { dex: 2 },
            speed: 30, size: 'Medium',
            traits: ['Darkvision', 'Keen Senses', 'Fey Ancestry', 'Trance'],
            traitsTh: ['สายตามืด', 'ประสาทสัมผัสเฉียบคม', 'สายเลือดเฟย์', 'ภวังค์'],
            desc: 'Graceful and long-lived, elves are a magical people of otherworldly grace.',
            descTh: 'สง่างามและอายุยืน เอลฟ์เป็นผู้คนที่เปี่ยมเวทมนตร์',
            subraces: {
                'high': {
                    name: 'High Elf', nameTh: 'ไฮเอลฟ์',
                    abilityBonuses: { int: 1 },
                    traits: ['Elf Weapon Training', 'Cantrip', 'Extra Language'],
                    traitsTh: ['การฝึกอาวุธเอลฟ์', 'เวทเบื้องต้น', 'ภาษาเพิ่ม']
                },
                'wood': {
                    name: 'Wood Elf', nameTh: 'วูดเอลฟ์',
                    abilityBonuses: { wis: 1 },
                    traits: ['Elf Weapon Training', 'Fleet of Foot (35 ft)', 'Mask of the Wild'],
                    traitsTh: ['การฝึกอาวุธเอลฟ์', 'เท้าไว (35 ฟุต)', 'หน้ากากแห่งป่า']
                }
            }
        },
        'halfling': {
            name: 'Halfling', nameTh: 'ฮาล์ฟลิง',
            abilityBonuses: { dex: 2 },
            speed: 25, size: 'Small',
            traits: ['Lucky', 'Brave', 'Halfling Nimbleness'],
            traitsTh: ['โชคดี', 'กล้าหาญ', 'ความว่องไวฮาล์ฟลิง'],
            desc: 'The diminutive halflings survive in a world full of larger creatures by avoiding notice.',
            descTh: 'ฮาล์ฟลิงตัวเล็กอยู่รอดในโลกที่เต็มไปด้วยสิ่งมีชีวิตขนาดใหญ่ด้วยการหลบเลี่ยง',
            subraces: {
                'lightfoot': {
                    name: 'Lightfoot', nameTh: 'ไลท์ฟุต',
                    abilityBonuses: { cha: 1 },
                    traits: ['Naturally Stealthy'],
                    traitsTh: ['แอบซ่อนเก่ง']
                },
                'stout': {
                    name: 'Stout', nameTh: 'สเตาท์',
                    abilityBonuses: { con: 1 },
                    traits: ['Stout Resilience'],
                    traitsTh: ['ความทนทานสเตาท์']
                }
            }
        },
        'dragonborn': {
            name: 'Dragonborn', nameTh: 'ดราก้อนบอร์น',
            abilityBonuses: { str: 2, cha: 1 },
            speed: 30, size: 'Medium',
            traits: ['Breath Weapon', 'Damage Resistance'],
            traitsTh: ['ลมหายใจมังกร', 'ต้านทานความเสียหาย'],
            desc: 'Proud dragon-blooded warriors who carry the legacy of dragons.',
            descTh: 'นักรบสายเลือดมังกรผู้ภาคภูมิที่สืบทอดมรดกแห่งมังกร',
            subraces: {}
        },
        'gnome': {
            name: 'Gnome', nameTh: 'โนม',
            abilityBonuses: { int: 2 },
            speed: 25, size: 'Small',
            traits: ['Darkvision', 'Gnome Cunning'],
            traitsTh: ['สายตามืด', 'ความเฉลียวฉลาดโนม'],
            desc: 'Curious and inventive, gnomes delight in discovery and creation.',
            descTh: 'อยากรู้อยากเห็นและช่างประดิษฐ์ โนมเพลิดเพลินกับการค้นพบและการสร้างสรรค์',
            subraces: {
                'rock': {
                    name: 'Rock Gnome', nameTh: 'ร็อคโนม',
                    abilityBonuses: { con: 1 },
                    traits: ["Artificer's Lore", 'Tinker'],
                    traitsTh: ['ตำนานช่าง', 'ช่างซ่อม']
                }
            }
        },
        'half-elf': {
            name: 'Half-Elf', nameTh: 'ครึ่งเอลฟ์',
            abilityBonuses: { cha: 2 }, // +1 to two other abilities (player choice)
            speed: 30, size: 'Medium',
            traits: ['Darkvision', 'Fey Ancestry', 'Skill Versatility (+2 skills)'],
            traitsTh: ['สายตามืด', 'สายเลือดเฟย์', 'ทักษะหลากหลาย (+2 ทักษะ)'],
            desc: 'Half-elves combine the best qualities of their elf and human parents.',
            descTh: 'ครึ่งเอลฟ์ผสมผสานคุณสมบัติที่ดีที่สุดของเอลฟ์และมนุษย์',
            flexBonuses: 2, // 2 extra +1 to any stats (not CHA)
            subraces: {}
        },
        'half-orc': {
            name: 'Half-Orc', nameTh: 'ครึ่งออร์ค',
            abilityBonuses: { str: 2, con: 1 },
            speed: 30, size: 'Medium',
            traits: ['Darkvision', 'Menacing', 'Relentless Endurance', 'Savage Attacks'],
            traitsTh: ['สายตามืด', 'น่ากลัว', 'ความอดทนไม่ลดละ', 'การโจมตีป่าเถื่อน'],
            desc: 'Half-orcs combine human adaptability with orcish fury.',
            descTh: 'ครึ่งออร์คผสมผสานความสามารถในการปรับตัวของมนุษย์กับความดุร้ายของออร์ค',
            subraces: {}
        },
        'tiefling': {
            name: 'Tiefling', nameTh: 'ทีฟลิง',
            abilityBonuses: { int: 1, cha: 2 },
            speed: 30, size: 'Medium',
            traits: ['Darkvision', 'Hellish Resistance (Fire)', 'Infernal Legacy'],
            traitsTh: ['สายตามืด', 'ต้านทานนรก (ไฟ)', 'มรดกนรก'],
            desc: 'Tieflings bear the mark of their infernal heritage in their appearance.',
            descTh: 'ทีฟลิงแบกรอยแห่งมรดกนรกไว้ในรูปลักษณ์',
            subraces: {}
        }
    },

    // ============================================================
    // CLASSES (Basic Rules 2014: Cleric, Fighter, Rogue, Wizard)
    // + Popular SRD classes
    // ============================================================
    classes: {
        'fighter': {
            name: 'Fighter', nameTh: 'นักรบ',
            hitDie: 10,
            primaryAbility: ['str', 'dex'],
            savingThrows: ['str', 'con'],
            armorProf: 'All armor, shields',
            weaponProf: 'Simple and martial weapons',
            desc: 'Masters of martial combat, skilled with a variety of weapons and armor.',
            descTh: 'ผู้เชี่ยวชาญการต่อสู้ ชำนาญอาวุธและเกราะหลากชนิด',
            recommendedStats: ['str', 'con', 'dex', 'wis', 'cha', 'int'],
            features: ['Fighting Style', 'Second Wind'],
            featuresTh: ['แบบการต่อสู้', 'ลมหายใจที่สอง']
        },
        'wizard': {
            name: 'Wizard', nameTh: 'พ่อมด',
            hitDie: 6,
            primaryAbility: ['int'],
            savingThrows: ['int', 'wis'],
            armorProf: 'None',
            weaponProf: 'Daggers, darts, slings, quarterstaffs, light crossbows',
            desc: 'Scholarly magic-users who harness arcane power through study and intellect.',
            descTh: 'นักเวทย์ผู้ใช้เวทมนตร์ผ่านการศึกษาและสติปัญญา',
            recommendedStats: ['int', 'con', 'dex', 'wis', 'cha', 'str'],
            features: ['Arcane Recovery', 'Spellcasting'],
            featuresTh: ['ฟื้นพลังอาร์เคน', 'การใช้เวทมนตร์']
        },
        'rogue': {
            name: 'Rogue', nameTh: 'โร้ก',
            hitDie: 8,
            primaryAbility: ['dex'],
            savingThrows: ['dex', 'int'],
            armorProf: 'Light armor',
            weaponProf: 'Simple weapons, hand crossbows, longswords, rapiers, shortswords',
            desc: 'Cunning and stealthy adventurers skilled in deception and sneak attacks.',
            descTh: 'นักผจญภัยเจ้าเล่ห์ ชำนาญในการหลอกลวงและโจมตีแอบ',
            recommendedStats: ['dex', 'con', 'int', 'wis', 'cha', 'str'],
            features: ['Expertise', 'Sneak Attack', "Thieves' Cant"],
            featuresTh: ['ความเชี่ยวชาญ', 'โจมตีแอบ', 'ภาษาโจร']
        },
        'cleric': {
            name: 'Cleric', nameTh: 'เคลริก',
            hitDie: 8,
            primaryAbility: ['wis'],
            savingThrows: ['wis', 'cha'],
            armorProf: 'Light armor, medium armor, shields',
            weaponProf: 'Simple weapons',
            desc: 'Divine spellcasters who serve a deity and channel sacred magic.',
            descTh: 'นักเวทย์ศักดิ์สิทธิ์ที่รับใช้เทพเจ้าและใช้เวทมนตร์ศักดิ์สิทธิ์',
            recommendedStats: ['wis', 'con', 'str', 'cha', 'dex', 'int'],
            features: ['Spellcasting', 'Divine Domain'],
            featuresTh: ['การใช้เวทมนตร์', 'โดเมนศักดิ์สิทธิ์']
        },
        'barbarian': {
            name: 'Barbarian', nameTh: 'บาร์บาเรียน',
            hitDie: 12,
            primaryAbility: ['str'],
            savingThrows: ['str', 'con'],
            armorProf: 'Light armor, medium armor, shields',
            weaponProf: 'Simple and martial weapons',
            desc: 'Fierce warriors who channel primal rage to devastate their foes.',
            descTh: 'นักรบดุร้ายที่ใช้ความโกรธดิบเพื่อทำลายศัตรู',
            recommendedStats: ['str', 'con', 'dex', 'wis', 'cha', 'int'],
            features: ['Rage', 'Unarmored Defense'],
            featuresTh: ['โกรธเกรี้ยว', 'ป้องกันไร้เกราะ']
        },
        'bard': {
            name: 'Bard', nameTh: 'บาร์ด',
            hitDie: 8,
            primaryAbility: ['cha'],
            savingThrows: ['dex', 'cha'],
            armorProf: 'Light armor',
            weaponProf: 'Simple weapons, hand crossbows, longswords, rapiers, shortswords',
            desc: 'Magical performers whose music and stories weave arcane power.',
            descTh: 'นักแสดงเวทมนตร์ที่ใช้ดนตรีและเรื่องเล่าถักทอพลังอาร์เคน',
            recommendedStats: ['cha', 'dex', 'con', 'wis', 'int', 'str'],
            features: ['Bardic Inspiration', 'Spellcasting'],
            featuresTh: ['แรงบันดาลใจบาร์ด', 'การใช้เวทมนตร์']
        },
        'druid': {
            name: 'Druid', nameTh: 'ดรูอิด',
            hitDie: 8,
            primaryAbility: ['wis'],
            savingThrows: ['int', 'wis'],
            armorProf: 'Light armor, medium armor, shields (non-metal)',
            weaponProf: 'Clubs, daggers, darts, javelins, maces, quarterstaffs, scimitars, sickles, slings, spears',
            desc: 'Guardians of nature who draw power from the natural world and can shapeshift.',
            descTh: 'ผู้พิทักษ์ธรรมชาติที่ดึงพลังจากโลกธรรมชาติและแปลงร่างได้',
            recommendedStats: ['wis', 'con', 'dex', 'int', 'cha', 'str'],
            features: ['Druidic', 'Spellcasting'],
            featuresTh: ['ภาษาดรูอิด', 'การใช้เวทมนตร์']
        },
        'monk': {
            name: 'Monk', nameTh: 'พระ',
            hitDie: 8,
            primaryAbility: ['dex', 'wis'],
            savingThrows: ['str', 'dex'],
            armorProf: 'None',
            weaponProf: 'Simple weapons, shortswords',
            desc: 'Martial artists who harness the power of body and mind.',
            descTh: 'ศิลปินการต่อสู้ที่ใช้พลังกายและจิต',
            recommendedStats: ['dex', 'wis', 'con', 'str', 'cha', 'int'],
            features: ['Unarmored Defense', 'Martial Arts'],
            featuresTh: ['ป้องกันไร้เกราะ', 'ศิลปะการต่อสู้']
        },
        'paladin': {
            name: 'Paladin', nameTh: 'พาลาดิน',
            hitDie: 10,
            primaryAbility: ['str', 'cha'],
            savingThrows: ['wis', 'cha'],
            armorProf: 'All armor, shields',
            weaponProf: 'Simple and martial weapons',
            desc: 'Holy warriors bound by sacred oaths to uphold justice and smite evil.',
            descTh: 'นักรบศักดิ์สิทธิ์ที่ผูกพันด้วยคำสาบานเพื่อผดุงความยุติธรรม',
            recommendedStats: ['str', 'cha', 'con', 'wis', 'dex', 'int'],
            features: ['Divine Sense', 'Lay on Hands'],
            featuresTh: ['สัมผัสศักดิ์สิทธิ์', 'วางมือรักษา']
        },
        'ranger': {
            name: 'Ranger', nameTh: 'เรนเจอร์',
            hitDie: 10,
            primaryAbility: ['dex', 'wis'],
            savingThrows: ['str', 'dex'],
            armorProf: 'Light armor, medium armor, shields',
            weaponProf: 'Simple and martial weapons',
            desc: 'Skilled hunters and trackers who protect the borderlands.',
            descTh: 'นักล่าและนักติดตามผู้ชำนาญที่ปกป้องดินแดนชายขอบ',
            recommendedStats: ['dex', 'wis', 'con', 'str', 'int', 'cha'],
            features: ['Favored Enemy', 'Natural Explorer'],
            featuresTh: ['ศัตรูคู่อาฆาต', 'นักสำรวจธรรมชาติ']
        },
        'sorcerer': {
            name: 'Sorcerer', nameTh: 'ซอร์เซอเรอร์',
            hitDie: 6,
            primaryAbility: ['cha'],
            savingThrows: ['con', 'cha'],
            armorProf: 'None',
            weaponProf: 'Daggers, darts, slings, quarterstaffs, light crossbows',
            desc: 'Innate spellcasters whose magic comes from within, born with arcane power.',
            descTh: 'ผู้ใช้เวทมนตร์โดยกำเนิดที่มีพลังอาร์เคนอยู่ในตัว',
            recommendedStats: ['cha', 'con', 'dex', 'wis', 'int', 'str'],
            features: ['Sorcerous Origin', 'Spellcasting'],
            featuresTh: ['ต้นกำเนิดเวทมนตร์', 'การใช้เวทมนตร์']
        },
        'warlock': {
            name: 'Warlock', nameTh: 'วอร์ล็อค',
            hitDie: 8,
            primaryAbility: ['cha'],
            savingThrows: ['wis', 'cha'],
            armorProf: 'Light armor',
            weaponProf: 'Simple weapons',
            desc: 'Wielders of eldritch power granted by a pact with an otherworldly patron.',
            descTh: 'ผู้ใช้พลังโบราณที่ได้รับจากสัญญากับอำนาจเหนือธรรมชาติ',
            recommendedStats: ['cha', 'con', 'dex', 'wis', 'int', 'str'],
            features: ['Otherworldly Patron', 'Pact Magic'],
            featuresTh: ['ผู้อุปถัมภ์เหนือโลก', 'เวทมนตร์สัญญา']
        }
    },

    // ============================================================
    // BACKGROUNDS (Basic Rules 2014)
    // ============================================================
    backgrounds: {
        'acolyte': {
            name: 'Acolyte', nameTh: 'ผู้รับใช้ศาสนา',
            skills: ['Insight', 'Religion'],
            desc: 'You have spent your life in service of a temple.',
            descTh: 'คุณใช้ชีวิตรับใช้ในวิหาร'
        },
        'criminal': {
            name: 'Criminal', nameTh: 'อาชญากร',
            skills: ['Deception', 'Stealth'],
            desc: 'You have a history of breaking the law.',
            descTh: 'คุณมีประวัติการละเมิดกฎหมาย'
        },
        'folk-hero': {
            name: 'Folk Hero', nameTh: 'วีรบุรุษชาวบ้าน',
            skills: ['Animal Handling', 'Survival'],
            desc: 'You come from a humble background but are destined for greatness.',
            descTh: 'คุณมาจากพื้นฐานสามัญแต่ถูกกำหนดให้ยิ่งใหญ่'
        },
        'noble': {
            name: 'Noble', nameTh: 'ขุนนาง',
            skills: ['History', 'Persuasion'],
            desc: 'You were born into wealth, power, and privilege.',
            descTh: 'คุณเกิดมาในความร่ำรวย อำนาจ และอภิสิทธิ์'
        },
        'sage': {
            name: 'Sage', nameTh: 'นักปราชญ์',
            skills: ['Arcana', 'History'],
            desc: 'You spent years learning the lore of the multiverse.',
            descTh: 'คุณใช้เวลาหลายปีศึกษาตำนานแห่งจักรวาล'
        },
        'soldier': {
            name: 'Soldier', nameTh: 'ทหาร',
            skills: ['Athletics', 'Intimidation'],
            desc: 'You served in a military force, fighting on the front lines.',
            descTh: 'คุณรับใช้ในกองทัพ ต่อสู้ในแนวหน้า'
        },
        'charlatan': {
            name: 'Charlatan', nameTh: 'นักต้มตุ๋น',
            skills: ['Deception', 'Sleight of Hand'],
            desc: 'You have always had a way with people and a talent for deception.',
            descTh: 'คุณเก่งในเรื่องคน และมีพรสวรรค์ในการหลอกลวง'
        },
        'hermit': {
            name: 'Hermit', nameTh: 'ฤาษี',
            skills: ['Medicine', 'Religion'],
            desc: 'You lived in seclusion, seeking spiritual enlightenment.',
            descTh: 'คุณใช้ชีวิตสันโดษ แสวงหาการตรัสรู้ทางจิตวิญญาณ'
        },
        'outlander': {
            name: 'Outlander', nameTh: 'คนป่า',
            skills: ['Athletics', 'Survival'],
            desc: 'You grew up in the wilds, far from civilization.',
            descTh: 'คุณเติบโตในป่า ห่างไกลอารยธรรม'
        },
        'entertainer': {
            name: 'Entertainer', nameTh: 'นักแสดง',
            skills: ['Acrobatics', 'Performance'],
            desc: 'You thrive in front of an audience, performing arts and spectacles.',
            descTh: 'คุณเก่งในการแสดงต่อหน้าผู้ชม'
        }
    },

    // ============================================================
    // ALIGNMENTS
    // ============================================================
    alignments: [
        { id: 'lg', name: 'Lawful Good', nameTh: 'ถูกกฎหมาย ดี' },
        { id: 'ng', name: 'Neutral Good', nameTh: 'กลาง ดี' },
        { id: 'cg', name: 'Chaotic Good', nameTh: 'วุ่นวาย ดี' },
        { id: 'ln', name: 'Lawful Neutral', nameTh: 'ถูกกฎหมาย กลาง' },
        { id: 'tn', name: 'True Neutral', nameTh: 'กลางแท้' },
        { id: 'cn', name: 'Chaotic Neutral', nameTh: 'วุ่นวาย กลาง' },
        { id: 'le', name: 'Lawful Evil', nameTh: 'ถูกกฎหมาย ชั่ว' },
        { id: 'ne', name: 'Neutral Evil', nameTh: 'กลาง ชั่ว' },
        { id: 'ce', name: 'Chaotic Evil', nameTh: 'วุ่นวาย ชั่ว' }
    ],

    // ============================================================
    // STANDARD ARRAY
    // ============================================================
    standardArray: [15, 14, 13, 12, 10, 8],

    // ============================================================
    // POINT BUY
    // ============================================================
    pointBuy: {
        totalPoints: 27,
        minScore: 8,
        maxScore: 15,
        costs: { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }
    },

    // ============================================================
    // HELPER: Calculate total ability bonuses (race + subrace)
    // ============================================================
    getRaceBonuses(raceId, subraceId) {
        const race = this.races[raceId];
        if (!race) return {};
        const bonuses = { ...race.abilityBonuses };
        if (subraceId && race.subraces[subraceId]) {
            const sub = race.subraces[subraceId];
            for (const [stat, val] of Object.entries(sub.abilityBonuses)) {
                bonuses[stat] = (bonuses[stat] || 0) + val;
            }
        }
        return bonuses;
    },

    // ============================================================
    // HELPER: Calculate starting HP
    // ============================================================
    getStartingHP(classId, conScore) {
        const cls = this.classes[classId];
        if (!cls) return 10;
        const conMod = Math.floor((conScore - 10) / 2);
        return Math.max(1, cls.hitDie + conMod);
    },

    // ============================================================
    // HELPER: Get recommended stat allocation for a class
    // ============================================================
    getOptimalStatAllocation(classId, scores) {
        const cls = this.classes[classId];
        if (!cls) return { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
        const sorted = [...scores].sort((a, b) => b - a);
        const allocation = {};
        cls.recommendedStats.forEach((stat, i) => {
            allocation[stat] = sorted[i];
        });
        return allocation;
    },

    // ============================================================
    // STAT GENERATION: 4d6 Drop Lowest
    // ============================================================
    roll4d6DropLowest() {
        const rolls = [];
        for (let i = 0; i < 6; i++) {
            const d = [
                Math.floor(Math.random() * 6) + 1,
                Math.floor(Math.random() * 6) + 1,
                Math.floor(Math.random() * 6) + 1,
                Math.floor(Math.random() * 6) + 1
            ];
            d.sort((a, b) => a - b);
            rolls.push({
                dice: [...d],
                dropped: d[0],
                total: d[1] + d[2] + d[3]
            });
        }
        return rolls;
    },

    // ============================================================
    // HELPER: Get name in language
    // ============================================================
    getName(obj, lang) {
        if (lang === 'th' && obj.nameTh) return obj.nameTh;
        return obj.name;
    },

    getDesc(obj, lang) {
        if (lang === 'th' && obj.descTh) return obj.descTh;
        return obj.desc;
    },

    getTraits(obj, lang) {
        if (lang === 'th' && obj.traitsTh) return obj.traitsTh;
        return obj.traits || [];
    },

    getFeatures(obj, lang) {
        if (lang === 'th' && obj.featuresTh) return obj.featuresTh;
        return obj.features || [];
    }
};
