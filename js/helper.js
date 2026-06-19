import {countries, moveState} from './data.js';

export function defineActionByChance() {
    let sum = 0;
    const actionChancesEntries = Object.entries(moveState.actionChances);

    for (let i = 0; i < actionChancesEntries.length; i++) {
        sum += actionChancesEntries[i][1];
        actionChancesEntries[i].push(sum);
    }

    const random = randomIntFromInterval(0, 100)

    for (let i = 0; i < actionChancesEntries.length; i++) {
        if (random < actionChancesEntries[i][2]) {
            moveState.currentAction = actionChancesEntries[i][0];
            return actionChancesEntries[i][0];
        }
    }
}

export function randomIntFromInterval(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export function defineAttackBonusBasedOnAlliesCount(alliesCount) {
    if (alliesCount <= 0) return 0;
    if (alliesCount <= 2) return 1;
    if (alliesCount <= 4) return 2;
    if (alliesCount <= 6) return 3;
    return 4;
}

export function updateCurrentCountryList() {
    document.getElementById('country-list').replaceChildren()

    for (const country in countries) {
        const country_li = document.createElement('li');
        country_li.innerText = country;
        document.getElementById('country-list').appendChild(country_li);
    }
}

export function randomCountryFromCurrentCountriesList() {
    let countriesArray = Object.keys(countries)
    return countriesArray[randomIntFromInterval(0, countriesArray.length - 1)]
}

function drawArrow(ctx) {
    ctx.fillStyle = '#000000';

    ctx.fillRect(-90, -6, 170, 12);

    ctx.beginPath();
    ctx.moveTo(70, -12);
    ctx.lineTo(70, 12);
    ctx.lineTo(90, 0);
    ctx.fill();
}

export function createDirectionChoosingArrow(canvas, ctx) {
    ctx.translate(canvas.width / 2, canvas.height / 2);
    drawArrow(ctx)

    canvas.onclick = () => {
        const totalSteps = 50;
        const step = Math.random() * Math.PI;
        let currentStep = 0;

        function drawFrame() {
            const currentAngle = step * currentStep;

            ctx.setTransform(1, 0, 0, 1, 0, 0);

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.translate(canvas.width / 2, canvas.height / 2);

            ctx.rotate(currentAngle);

            drawArrow(ctx);

            currentStep++;

            if (currentStep < totalSteps) {
                setTimeout(() => {
                    drawFrame()
                }, 20);
            }
        }

        drawFrame()
    }
}