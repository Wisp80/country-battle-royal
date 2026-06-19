import {updateCurrentCountryList} from "./helper.js";
import {countries, moveState} from "./data.js";
import {save} from "./memory/save.js";
import {appendMoveToHistory} from "./history.js";

function generalPastMove() {
    moveState.currentMove += 1

    save();

    console.log(`CURRENT MOVE: ${moveState.currentMove}`)
    console.log(`CURRENT ACTION: ${moveState.currentAction}`)
    console.log(countries)
    console.log('-------------------------------------------------')
}

export function updatePastMoveAttack(attackingCountry, attackedCountry, attackPower) {
    let message = ''

    if (countries[attackedCountry].receivedDamage < 10 && attackPower < 5) {
        message = `${attackingCountry} attacked ${attackedCountry} with attack power of ${attackPower}\n ${attackedCountry} has received ${countries[attackedCountry].receivedDamage} damage total`

        document.getElementById('past-move-info').innerText = message
    } else if (countries[attackedCountry].receivedDamage >= 10 || attackPower >= 5) {
        message = `${attackedCountry} was eliminated by ${attackingCountry}!`

        document.getElementById('past-move-info').innerText = message

        delete countries[attackedCountry]
        updateCurrentCountryList()
    }

    appendMoveToHistory(message, false)

    generalPastMove()
}

export function updatePastMoveAlly(message) {
    document.getElementById('past-move-info').innerText = message

    appendMoveToHistory(message, false)

    generalPastMove()
}

export function updatePastMoveCivilWar(message, isThirdCW, newCountryName) {
    if (isThirdCW) {
        document.getElementById('past-move-info').innerText = message
        appendMoveToHistory(message, false)
    } else {
        const fullMessage = message + `\n${newCountryName} has joined the board!`
        document.getElementById('past-move-info').innerText = fullMessage
        appendMoveToHistory(fullMessage, false)
    }

    generalPastMove()
}

export function updatePastMoveUnification(message) {
    document.getElementById('past-move-info').innerText = message

    appendMoveToHistory(message, false)

    generalPastMove()
}