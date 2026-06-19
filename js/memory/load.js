import {changeCountries, changeState, countries} from "../data.js";
import {showModal} from "../modal.js";
import {appendMoveToHistory} from "../history.js";

export function load() {
    const savedState = localStorage.getItem('moveState');
    const savedCountries = localStorage.getItem('countries');
    // localStorage.clear()

    if (savedState && savedCountries) {
        const parsedMoveState = JSON.parse(savedState);
        const parsedCountries = JSON.parse(savedCountries);

        Object.keys(countries).forEach(key => {
            delete countries[key]
        })

        // console.log(parsedMoveState);
        // console.log(parsedCountries);

        changeState(parsedMoveState);
        changeCountries(parsedCountries);

        for (let i = 0; i < parsedMoveState.moves.length; i++) {
            appendMoveToHistory(parsedMoveState.moves[i][0] + parsedMoveState.moves[i][1], true);
        }

        document.getElementById('settings-attack-chance').value = parsedMoveState.actionChances["Attack"]
        document.getElementById('settings-alliance-chance').value = parsedMoveState.actionChances["Alliance"]
        document.getElementById('settings-civil-war-chance').value = parsedMoveState.actionChances["Civil War"]
        document.getElementById('settings-unification-chance').value = parsedMoveState.actionChances["Unification"]

        document.getElementById('past-move-info').innerText = parsedMoveState.moves[parsedMoveState.moves.length - 1][1]
    } else {
        setTimeout(showModal, 500);
    }
}