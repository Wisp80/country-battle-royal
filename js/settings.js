import {showModal} from "./modal.js";
import {reset} from "./memory/reset.js";
import {moveState} from "./data.js";

export let OUTER_isSumErrored = false
export function changeOUTER_isSumErrored(newOUTER_isSumErrored) {
    OUTER_isSumErrored = newOUTER_isSumErrored
}

export function checkSetChances() {
    const attackChance = +document.getElementById('settings-attack-chance').value
    const allianceChance = +document.getElementById('settings-alliance-chance').value
    const civilWarChance = +document.getElementById('settings-civil-war-chance').value
    const unificationChance = +document.getElementById('settings-unification-chance').value

    if (attackChance + allianceChance + civilWarChance + unificationChance === 100) {
        if (OUTER_isSumErrored) {
            OUTER_isSumErrored = false
            document.getElementById('settings-chances-error-message').remove()
        }

        moveState.actionChances["Attack"] = attackChance
        moveState.actionChances["Alliance"] = allianceChance
        moveState.actionChances["Civil War"] = civilWarChance
        moveState.actionChances["Unification"] = unificationChance

        console.log(moveState.actionChances)
    } else if (!OUTER_isSumErrored) {
        OUTER_isSumErrored = true

        const errMessage = document.createElement('div')
        errMessage.id = 'settings-chances-error-message'
        errMessage.classList.add('settings-chances-error-message')
        errMessage.innerText = 'The sum must equal 100'

        const settingsChances = document.getElementById('settings-chances')

        settingsChances.insertBefore(errMessage, document.getElementById('settings-chances-confirm-button'))
    }
}

document.getElementById('settings-chances-confirm-button').addEventListener('click', checkSetChances);
document.getElementById('settings-help').addEventListener('click', showModal);
document.getElementById('settings-reset').addEventListener('click', reset);