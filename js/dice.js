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
        { points: "100,20 30,140 170,140", fill: "url(#dg1)" },
        { points: "100,20 100,100 30,140", fill: "url(#dg2)" },
        { points: "100,20 170,140 100,100", fill: "url(#dg1)" },
        { points: "30,140 170,140 100,100", fill: "url(#dg2)" }
    ],
    6: [ // Cube (square)
        { points: "50,50 150,50 150,150 50,150", fill: "url(#dg1)" },
        { points: "50,50 100,20 150,50", fill: "url(#dg2)" }, // top edge illusion
        { points: "50,50 50,150 20,100 20,20", fill: "url(#dg2)" } // left edge illusion
    ],
    8: [ // Octahedron (diamond)
        { points: "100,10 40,100 100,190 160,100", fill: "url(#dg1)" }, // base shape
        { points: "100,10 40,100 100,100", fill: "url(#dg2)" },
        { points: "100,10 160,100 100,100", fill: "url(#dg1)" },
        { points: "100,190 40,100 100,100", fill: "url(#dg1)" },
        { points: "100,190 160,100 100,100", fill: "url(#dg2)" }
    ],
    10: [ // Pentagonal trapezohedron (kite shape)
        { points: "100,10 40,80 100,190 160,80", fill: "url(#dg1)" }, // base
        { points: "100,10 40,80 100,100", fill: "url(#dg2)" },
        { points: "100,10 160,80 100,100", fill: "url(#dg1)" },
        { points: "100,190 40,80 100,100", fill: "url(#dg1)" },
        { points: "100,190 160,80 100,100", fill: "url(#dg2)" }
    ],
    12: [ // Dodecahedron (pentagon)
        { points: "100,30 35,75 60,155 140,155 165,75", fill: "url(#dg1)" }, // outer
        { points: "100,60 65,85 80,125 120,125 135,85", fill: "url(#dg2)" }, // inner
        { points: "100,30 100,60 65,85 35,75", fill: "url(#dg1)" },
        { points: "35,75 65,85 80,125 60,155", fill: "url(#dg2)" },
        { points: "60,155 80,125 120,125 140,155", fill: "url(#dg1)" },
        { points: "140,155 120,125 135,85 165,75", fill: "url(#dg2)" },
        { points: "165,75 135,85 100,60 100,30", fill: "url(#dg1)" }
    ],
    20: [ // Icosahedron (hexagon-like)
        { points: "100,10 170,55 130,55", fill: "url(#dg1)" },
        { points: "100,10 70,55 130,55", fill: "url(#dg2)" },
        { points: "100,10 30,55 70,55", fill: "url(#dg1)" },
        { points: "30,55 70,55 50,100", fill: "url(#dg2)" },
        { points: "70,55 130,55 100,100", fill: "url(#dg1)" },
        { points: "130,55 170,55 150,100", fill: "url(#dg2)" },
        { points: "50,100 70,55 100,100", fill: "url(#dg2)" },
        { points: "150,100 130,55 100,100", fill: "url(#dg1)" },
        { points: "30,55 50,100 30,100", fill: "url(#dg1)" },
        { points: "170,55 150,100 170,100", fill: "url(#dg2)" },
        { points: "30,100 50,100 50,145", fill: "url(#dg2)" },
        { points: "50,100 100,100 70,145", fill: "url(#dg1)" },
        { points: "100,100 150,100 130,145", fill: "url(#dg2)" },
        { points: "150,100 170,100 150,145", fill: "url(#dg1)" },
        { points: "50,145 70,145 50,100", fill: "url(#dg1)" },
        { points: "70,145 130,145 100,100", fill: "url(#dg2)" },
        { points: "130,145 150,145 150,100", fill: "url(#dg1)" },
        { points: "50,145 100,190 70,145", fill: "url(#dg2)" },
        { points: "70,145 130,145 100,190", fill: "url(#dg1)" },
        { points: "130,145 150,145 100,190", fill: "url(#dg2)" }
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
        // Adjust center number position for certain shapes if needed
        if (sides === 4) {
            centerNum.setAttribute('y', '115'); // lower a bit for d4 triangle
        } else {
            centerNum.setAttribute('y', '108'); // default center
        }
        centerNum.textContent = sides; // Show max number as default
    }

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
        }, 1100);
    }

    btnRoll.addEventListener('click', rollDice);

    // Initial render
    renderDiceShape(selectedSides);
});
