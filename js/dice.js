class Dice {
    static roll(sides) {
        return Math.floor(Math.random() * sides) + 1;
    }
    static rollStat() {
        // 4d6 drop lowest
        const rolls = [Dice.roll(6), Dice.roll(6), Dice.roll(6), Dice.roll(6)];
        rolls.sort((a, b) => a - b);
        return rolls[1] + rolls[2] + rolls[3];
    }
}

const diceShapes = {
    4: [ // Tetrahedron (triangle)
        { points: "20,158 180,158 100,112", fill: "url(#dg1)" },
        { points: "100,20 20,158 100,112", fill: "url(#dg2)" },
        { points: "100,20 180,158 100,112", fill: "url(#dg1)" }
    ],
    6: [ // Cube (square/hexagon)
        { points: "100,100 30.7,60 100,20 169.3,60", fill: "url(#dg1)" },
        { points: "100,100 30.7,60 30.7,140 100,180", fill: "url(#dg2)" },
        { points: "100,100 100,180 169.3,140 169.3,60", fill: "url(#dg1)" }
    ],
    8: [ // Octahedron (diamond)
        { points: "100,10 10,100 100,100", fill: "url(#dg1)" },
        { points: "100,10 190,100 100,100", fill: "url(#dg2)" },
        { points: "100,190 10,100 100,100", fill: "url(#dg2)" },
        { points: "100,190 190,100 100,100", fill: "url(#dg1)" }
    ],
    10: [ // Pentagonal trapezohedron
        { points: "100,10 30,100 100,190 170,100", fill: "url(#dg1)" },
        { points: "100,40 60,100 100,160 140,100", fill: "url(#dg2)" },
        { points: "100,10 100,40 60,100 30,100", fill: "url(#dg1)" },
        { points: "30,100 60,100 100,160 100,190", fill: "url(#dg2)" },
        { points: "100,190 100,160 140,100 170,100", fill: "url(#dg1)" },
        { points: "170,100 140,100 100,40 100,10", fill: "url(#dg2)" }
    ],
    12: [ // Dodecahedron (pentagon)
        { points: "100,55 143,86 126,136 74,136 57,86", fill: "url(#dg1)" },
        { points: "100,55 100,10 186,72 143,86", fill: "url(#dg2)" },
        { points: "143,86 186,72 153,173 126,136", fill: "url(#dg1)" },
        { points: "126,136 153,173 47,173 74,136", fill: "url(#dg2)" },
        { points: "74,136 47,173 14,72 57,86", fill: "url(#dg1)" },
        { points: "57,86 14,72 100,10 100,55", fill: "url(#dg2)" }
    ],
    20: [ // Icosahedron
        { points: "50,70 150,70 100,155", fill: "url(#dg1)" },
        { points: "100,10 150,70 50,70", fill: "url(#dg2)" },
        { points: "100,10 180,55 150,70", fill: "url(#dg1)" },
        { points: "180,55 180,145 150,70", fill: "url(#dg2)" },
        { points: "180,145 100,155 150,70", fill: "url(#dg1)" },
        { points: "180,145 100,190 100,155", fill: "url(#dg2)" },
        { points: "100,190 20,145 100,155", fill: "url(#dg1)" },
        { points: "20,145 50,70 100,155", fill: "url(#dg2)" },
        { points: "20,145 20,55 50,70", fill: "url(#dg1)" },
        { points: "20,55 100,10 50,70", fill: "url(#dg2)" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const diceChips = document.querySelectorAll('.dice-chip');
    const resultDisplay = document.getElementById('dice-result');
    const typeLabel = document.getElementById('dice-type-label');
    const diceVisual = document.getElementById('dice-visual');
    const centerNum = document.getElementById('dice-center-num');
    const btnRoll = document.getElementById('btn-roll');
    const facesContainer = document.getElementById('dice-faces-container');
    const rollBanner = document.getElementById('dice-roll-banner');

    let selectedSides = 20;
    let isRolling = false;

    function renderDiceShape(sides) {
        facesContainer.innerHTML = '';
        const shapes = diceShapes[sides] || diceShapes[20];
        shapes.forEach((shape, index) => {
            const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            poly.setAttribute('points', shape.points);
            poly.setAttribute('fill', shape.fill);
            poly.setAttribute('stroke', 'rgba(192,57,43,0.3)');
            poly.setAttribute('stroke-width', '1.5');
            poly.setAttribute('class', `dp-face f${index+1}`);
            facesContainer.appendChild(poly);
        });
        if (sides === 4) {
            centerNum.setAttribute('y', '115');
        } else {
            centerNum.setAttribute('y', '108');
        }
        centerNum.textContent = sides;
    }

    // Public method: programmatically select a die type
    window.DiceUI = {
        selectDie(sides) {
            diceChips.forEach(c => {
                const s = parseInt(c.getAttribute('data-sides'));
                c.classList.toggle('active', s === sides);
            });
            selectedSides = sides;
            typeLabel.textContent = 'd' + sides;
            renderDiceShape(sides);
            resultDisplay.textContent = '-';
        },

        updateBanner() {
            if (!rollBanner) return;
            if (gameState.hasPendingRoll()) {
                const pending = gameState.data.pendingRoll;
                const lang = i18n.currentLang;
                let text;
                if (lang === 'en') {
                    text = `Rolling for: ${pending.context || 'Check'}`;
                    if (pending.dc) text += ` (DC ${pending.dc})`;
                } else {
                    text = `ทอยสำหรับ: ${pending.context || 'เช็ค'}`;
                    if (pending.dc) text += ` (DC ${pending.dc})`;
                }
                rollBanner.textContent = text;
                rollBanner.style.display = 'block';
            } else {
                rollBanner.style.display = 'none';
            }
        }
    };

    diceChips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (isRolling) return;
            diceChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedSides = parseInt(chip.getAttribute('data-sides'));
            typeLabel.textContent = 'd' + selectedSides;
            renderDiceShape(selectedSides);
            resultDisplay.textContent = '-';
        });
    });

    function rollDice() {
        if (isRolling) return;
        isRolling = true;

        const result = Dice.roll(selectedSides);
        const hasPending = gameState.hasPendingRoll();

        // Start visual animation
        diceVisual.classList.add('rolling');

        // Rapidly cycle numbers
        let tickCount = 0;
        const tickInterval = setInterval(() => {
            const rnd = Dice.roll(selectedSides);
            centerNum.textContent = rnd;
            resultDisplay.textContent = rnd;
            resultDisplay.classList.remove('crit', 'nat1');
            tickCount++;
            if (tickCount > 18) clearInterval(tickInterval);
        }, 50);

        setTimeout(() => {
            clearInterval(tickInterval);
            diceVisual.classList.remove('rolling');

            centerNum.textContent = result;
            resultDisplay.textContent = result;

            // Crit / Nat 1 highlights
            resultDisplay.classList.remove('crit', 'nat1');
            if (result === selectedSides) {
                resultDisplay.classList.add('crit');
            } else if (result === 1) {
                resultDisplay.classList.add('nat1');
            }

            // Haptic
            if (navigator.vibrate) {
                navigator.vibrate(result === selectedSides ? [50, 30, 80] : [30]);
            }

            isRolling = false;

            // If there's a pending roll from the story, fire event and auto-return
            if (hasPending) {
                const event = new CustomEvent('dice-result', {
                    detail: { result, sides: selectedSides }
                });
                document.dispatchEvent(event);

                // Auto-return to story after a short delay
                setTimeout(() => {
                    if (rollBanner) rollBanner.style.display = 'none';
                }, 1500);
            }
        }, 1100);
    }

    btnRoll.addEventListener('click', rollDice);

    // Initial render
    renderDiceShape(selectedSides);
});
