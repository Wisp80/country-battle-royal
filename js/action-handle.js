import {
    createDirectionChoosingArrow,
    randomIntFromInterval,
    updateCurrentCountryList,
    randomCountryFromCurrentCountriesList, defineAttackBonusBasedOnAlliesCount
} from './helper.js';
import {alliances, countries, moveState} from './data.js';
import {
    updatePastMoveAlly,
    updatePastMoveAttack,
    updatePastMoveCivilWar,
    updatePastMoveUnification
} from './past-move.js';
import {startButton} from "./start-button.js";
import {save} from "./memory/save.js";

export function handleAction() {
    if (moveState.currentAction === 'Attack') {
        handleAttack()
    } else if (moveState.currentAction === 'Alliance') {
        handleAlly()
    } else if (moveState.currentAction === 'Civil War') {
        handleCivilWar()
    } else if (moveState.currentAction === 'Unification') {
        handleUnification()
    }
}

const OUTER_nextButton = document.createElement('button');

OUTER_nextButton.innerText = 'Next move';
OUTER_nextButton.classList.add('roll-action');
OUTER_nextButton.addEventListener('click', () => {
    OUTER_nextButton.style.display = 'none'
    startButton()
})

function handleAttack() {
    const canvas1 = document.createElement('canvas');
    canvas1.classList.add('spinner-canvas')
    canvas1.width = 300
    canvas1.height = 300
    const ctx = canvas1.getContext('2d');

    createDirectionChoosingArrow(canvas1, ctx)

    document.getElementById('current-move').appendChild(canvas1)

    let attackPower = randomIntFromInterval(1, 5)
    attackPower += defineAttackBonusBasedOnAlliesCount(countries[moveState.currentCountry].alliesCount)

    const attackMessage1 = document.createElement('div')
    attackMessage1.innerText = `${moveState.currentCountry} attacks `

    const attackMessage2 = document.createElement('div')
    attackMessage2.innerText = `with attack power of ${attackPower}!`

    const input = document.createElement('input');
    input.setAttribute('list', 'dynamic-list');

    let attackedCountry = '';

    input.addEventListener('input', (e) => {
        attackedCountry = e.target.value
    });

    const datalist = document.createElement('datalist');
    datalist.id = 'dynamic-list';

    input.classList.add('attack-unification-input')
    datalist.classList.add('attack-unification-input')

    const options = Object.keys(countries)
    options.forEach(i => {
        const option = document.createElement('option');
        option.value = i;
        datalist.appendChild(option);
    });

    const attackMessage = document.createElement('div')
    attackMessage.classList.add('attack-unification-message');

    const confirmButton = document.createElement('button');
    confirmButton.innerText = 'Confirm';
    confirmButton.classList.add('attack-cw-unification-confirm-button');

    confirmButton.addEventListener('click', () => {
        attackPower -= defineAttackBonusBasedOnAlliesCount(countries[attackedCountry].alliesCount);
        const receivedDamage = attackPower

        for (const country in countries) {
            if (attackedCountry === country) {
                countries[country].receivedDamage += receivedDamage;
            }
        }

        canvas1.style.display = 'none'
        attackMessage.style.display = 'none'
        confirmButton.style.display = 'none'
        document.getElementById('current-move').appendChild(OUTER_nextButton)
        OUTER_nextButton.style.display = 'block'

        updatePastMoveAttack(moveState.currentCountry, attackedCountry, attackPower)

        save();
        updateCurrentCountryList();
    });

    document.getElementById('current-move').appendChild(attackMessage)
    attackMessage.appendChild(attackMessage1)
    attackMessage.appendChild(input)
    attackMessage.appendChild(datalist)
    attackMessage.appendChild(attackMessage2)
    document.getElementById('current-move').appendChild(confirmButton)
}

function handleAlly() {
    let countryToAlly;

    function generateRandomCountryThatsNotTheSame() {
        countryToAlly = randomCountryFromCurrentCountriesList()

        while (countryToAlly === moveState.currentCountry) {
            countryToAlly = randomCountryFromCurrentCountriesList()
            if (countryToAlly !== moveState.currentCountry) {
                break
            }
        }

        return countryToAlly;
    }

    generateRandomCountryThatsNotTheSame()

    const allyMessage = document.createElement('div')
    allyMessage.classList.add('basic-current-move-box');

    let allyMessageText = ''

    function allianceLogic(countryToAlly) {
        if (countries[moveState.currentCountry].isAllied) {
            if (countries[countryToAlly].isAllied) {
                allyMessageText = `${moveState.currentCountry}'s alliance and ${countryToAlly}'s alliance have merged`

                let firstAlliance;
                let secondAlliance;

                for (const alliance in alliances) {
                    for (let i = 0; i < alliances[alliance].members.length; i++) {
                        if (moveState.currentCountry === alliances[alliance].members[i]) {
                            firstAlliance = alliances[alliance]
                        } else if (countryToAlly === alliances[alliance].members[i]) {
                            secondAlliance = alliances[alliance]
                        }
                    }
                }

                if (firstAlliance.name === secondAlliance.name) {
                    console.log('SAME')
                    allianceLogic(generateRandomCountryThatsNotTheSame())
                }

                const mergedAlliance = {
                    name: firstAlliance.name + secondAlliance.name,
                    members: firstAlliance.members.concat(secondAlliance.members),
                }

                delete alliances[firstAlliance.name]
                delete alliances[secondAlliance.name]

                for (let i = 0; i < mergedAlliance.members.length; i++) {
                    countries[mergedAlliance.members[i]].alliesCount = mergedAlliance.members.length - 1
                }

                alliances[mergedAlliance.name] = mergedAlliance

            } else if (!countries[countryToAlly].isAllied) {
                allyMessageText = `${countryToAlly} joins ${moveState.currentCountry}'s alliance`

                countries[countryToAlly].isAllied = true

                let allianceToJoin;

                for (const alliance in alliances) {
                    for (let i = 0; i < alliances[alliance].members.length; i++) {
                        if (moveState.currentCountry === alliances[alliance].members[i]) {
                            allianceToJoin = alliances[alliance]
                        }
                    }
                }

                allianceToJoin.members.push(countryToAlly)

                for (let i = 0; i < allianceToJoin.members.length; i++) {
                    countries[allianceToJoin.members[i]].alliesCount = allianceToJoin.members.length - 1
                }
            }
        } else if (!countries[moveState.currentCountry].isAllied) {
            if (countries[countryToAlly].isAllied) {
                allyMessageText = `${moveState.currentCountry} joins ${countryToAlly}'s alliance`

                countries[moveState.currentCountry].isAllied = true

                let allianceToJoin;

                for (const alliance in alliances) {
                    for (let i = 0; i < alliances[alliance].members.length; i++) {
                        if (countryToAlly === alliances[alliance].members[i]) {
                            allianceToJoin = alliances[alliance]
                        }
                    }
                }

                allianceToJoin.members.push(moveState.currentCountry)

                for (let i = 0; i < allianceToJoin.members.length; i++) {
                    countries[allianceToJoin.members[i]].alliesCount = allianceToJoin.members.length - 1
                }
            } else if (!countries[countryToAlly].isAllied) {
                allyMessageText = `${moveState.currentCountry} and ${countryToAlly} create an alliance`

                const newAlliance = {
                    name: moveState.currentCountry[0] + countryToAlly[0] + randomIntFromInterval(1, 100).toString(),
                    members: []
                }

                newAlliance.members.push(moveState.currentCountry, countryToAlly)

                alliances[newAlliance.name] = newAlliance

                countries[moveState.currentCountry].isAllied = true
                countries[countryToAlly].isAllied = true

                countries[moveState.currentCountry].alliesCount = newAlliance.members.length - 1
                countries[countryToAlly].alliesCount = newAlliance.members.length - 1
            }
        }
    }

    allianceLogic(countryToAlly);

    allyMessage.innerText = allyMessageText
    document.getElementById('current-move').appendChild(allyMessage)

    allyMessage.addEventListener('click', (e) => {
        allyMessage.style.display = 'none'
        document.getElementById('current-move').appendChild(OUTER_nextButton)
        OUTER_nextButton.style.display = 'block'

        updatePastMoveAlly(allyMessageText)
    })
}

function handleCivilWar() {
    countries[moveState.currentCountry].civilWarCount++;
    const currentCountryCivilWarCount = countries[moveState.currentCountry].civilWarCount;
    const divisionPercentage = randomIntFromInterval(1, 75)
    let isThirdCW = false

    const civilWarMessage = document.createElement('div')
    civilWarMessage.classList.add('basic-current-move-box');

    let civilWarMessageText = ''

    const divNewCountryContainer = document.createElement('div')
    divNewCountryContainer.classList.add('civil-war-new-country-container')

    const divNewCountry = document.createElement('div')
    divNewCountry.innerText = 'New country name:'

    const input = document.createElement('input')
    input.classList.add('civil-war-new-country-input')

    if (currentCountryCivilWarCount < 3) {
        civilWarMessageText = `Civil war happened in ${moveState.currentCountry} \nSeparatists took away ${divisionPercentage}% of the land`

        document.getElementById('current-move').appendChild(divNewCountryContainer)
        divNewCountryContainer.appendChild(divNewCountry)
        divNewCountryContainer.appendChild(input)

    } else if (currentCountryCivilWarCount === 3) {
        isThirdCW = true
        civilWarMessageText = `${moveState.currentCountry} collapsed under separatists' movements!`

        delete countries[moveState.currentCountry]
        updateCurrentCountryList()
    }

    civilWarMessage.innerText = civilWarMessageText
    document.getElementById('current-move').appendChild(civilWarMessage)

    const confirmButton = document.createElement('button');
    confirmButton.innerText = 'Confirm';
    confirmButton.classList.add('attack-cw-unification-confirm-button');
    document.getElementById('current-move').appendChild(confirmButton)

    confirmButton.addEventListener('click', () => {
        civilWarMessage.style.display = 'none'
        divNewCountryContainer.style.display = 'none'
        confirmButton.style.display = 'none'

        let newCountryName = input.value

        if (currentCountryCivilWarCount < 3) {
            countries[newCountryName] = {
                receivedDamage: 0,
                alliesCount: 0,
                isAllied: false,
                civilWarCount: 0
            }

            updateCurrentCountryList()
        }

        document.getElementById('current-move').appendChild(OUTER_nextButton)
        OUTER_nextButton.style.display = 'block'

        updatePastMoveCivilWar(civilWarMessageText, isThirdCW, newCountryName)
    })
}

function handleUnification() {
    const canvas2 = document.createElement('canvas');
    canvas2.classList.add('spinner-canvas')
    canvas2.width = 300
    canvas2.height = 300
    const ctx = canvas2.getContext('2d');

    createDirectionChoosingArrow(canvas2, ctx)

    document.getElementById('current-move').appendChild(canvas2)

    const divUnificationContainer = document.createElement('div')
    divUnificationContainer.classList.add('attack-unification-message')
    document.getElementById('current-move').appendChild(divUnificationContainer)

    const unificationMessage1 = document.createElement('div')
    unificationMessage1.innerText = `${moveState.currentCountry} unites with`
    divUnificationContainer.appendChild(unificationMessage1)

    const unificationInput = document.createElement('input')
    unificationInput.setAttribute('list', 'dynamic-list');

    const unificationDatalist = document.createElement('datalist');
    unificationDatalist.id = 'dynamic-list';

    unificationInput.classList.add('attack-unification-input')
    unificationDatalist.classList.add('attack-unification-input')

    divUnificationContainer.appendChild(unificationInput)
    divUnificationContainer.appendChild(unificationDatalist)

    const options = Object.keys(countries)
    options.forEach(i => {
        const option = document.createElement('option');
        option.value = i;
        unificationDatalist.appendChild(option);
    });

    const unificationMessage2 = document.createElement('div')
    unificationMessage2.innerText = `forming`
    divUnificationContainer.appendChild(unificationMessage2)

    const unificationNewCountryInput = document.createElement('input')
    unificationNewCountryInput.classList.add('unification-new-country-input')
    divUnificationContainer.appendChild(unificationNewCountryInput)

    let finalMessage = ''

    const unificationConfirmButton = document.createElement('button');
    unificationConfirmButton.innerText = 'Confirm';
    unificationConfirmButton.classList.add('attack-cw-unification-confirm-button');
    unificationConfirmButton.addEventListener('click', () => {
        divUnificationContainer.style.display = 'none';
        unificationConfirmButton.style.display = 'none';
        canvas2.style.display = 'none';

        finalMessage = `${unificationMessage1.innerText} ${unificationInput.value} ${unificationMessage2.innerText} ${unificationNewCountryInput.value}`

        let isNewCountryAllied;
        let newCountryAlliesCount;
        let newCountryReceivedDamage;

        if (countries[moveState.currentCountry].isAllied || countries[unificationInput.value].isAllied) {
            isNewCountryAllied = true
            newCountryAlliesCount = countries[moveState.currentCountry].alliesCount + countries[unificationInput.value].alliesCount
        }

        if (countries[moveState.currentCountry].receivedDamage <= countries[unificationInput.value].receivedDamage) {
            newCountryReceivedDamage = countries[moveState.currentCountry].receivedDamage
        } else if (countries[moveState.currentCountry].receivedDamage > countries[unificationInput.value].receivedDamage) {
            newCountryReceivedDamage = countries[unificationInput.value].receivedDamage
        }

        delete countries[moveState.currentCountry]
        delete countries[unificationInput.value]

        const newCountryName = unificationNewCountryInput.value

        countries[newCountryName] = {
            receivedDamage: newCountryReceivedDamage,
            alliesCount: newCountryAlliesCount,
            isAllied: isNewCountryAllied,
            civilWarCount: 0
        }

        updateCurrentCountryList()

        document.getElementById('current-move').appendChild(OUTER_nextButton)
        OUTER_nextButton.style.display = 'block'

        updatePastMoveUnification(finalMessage)
    });

    document.getElementById('current-move').appendChild(unificationConfirmButton)
}