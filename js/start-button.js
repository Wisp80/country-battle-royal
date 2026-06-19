import {
    defineActionByChance,
    randomCountryFromCurrentCountriesList
} from './helper.js';
import {moveState} from './data.js';
import {handleAction} from './action-handle.js';

export function startButton() {
    document.getElementById('roll-action').style.display = 'none'

    moveState.currentCountry = randomCountryFromCurrentCountriesList()

    const divShowActionChance = document.createElement('div')
    const divShowRandomCountry = document.createElement('div')

    divShowActionChance.innerText = `${defineActionByChance()}`;
    divShowRandomCountry.innerText = `${moveState.currentCountry}`;

    divShowActionChance.classList.add('roll-action');
    divShowRandomCountry.classList.add('roll-action');

    divShowActionChance.id = 'div-show-action-chance'
    divShowRandomCountry.id = 'div-show-random-country'

    divShowActionChance.addEventListener('click', () => {
        divShowActionChance.style.display = 'none'
        divShowRandomCountry.style.display = 'none'

        handleAction()
    })

    document.getElementById('current-move').appendChild(divShowActionChance);
    document.getElementById('current-move').appendChild(divShowRandomCountry);
}
