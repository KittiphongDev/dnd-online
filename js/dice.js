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

document.addEventListener('DOMContentLoaded', () => {
    const diceChips = document.querySelectorAll('.dice-chip');
    const resultDisplay = document.getElementById('dice-result');
    const typeLabel = document.getElementById('dice-type-label');
    const diceVisual = document.getElementById('dice-visual');
    const centerNum = document.getElementById('dice-center-num');
    const btnRoll = document.getElementById('btn-roll');

    let selectedSides = 20;
    let isRolling = false;

    diceChips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (isRolling) return;
            diceChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedSides = parseInt(chip.getAttribute('data-sides'));
            typeLabel.textContent = 'd' + selectedSides;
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
});
