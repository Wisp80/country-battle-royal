import {countries} from "./data.js";
import {updateCurrentCountryList} from "./helper.js";
import {save} from "./memory/save.js";

export function showModal() {
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function copyCountryList() {
    document.getElementById('modal-copy-button').disabled = true;

    const copyScreen = document.createElement('div');
    copyScreen.classList.add('modal-content');
    document.getElementById('modal').appendChild(copyScreen);

    const copyScreenText = document.createElement('h1');
    copyScreenText.innerText = 'Paste your country list here!';
    copyScreen.appendChild(copyScreenText);
    copyScreen.appendChild(document.createElement('br'));

    const listTextarea = document.createElement('textarea');
    listTextarea.classList.add('copy-screen-textarea');
    listTextarea.placeholder = 'e. g.\nEstonia\nLatvia\nLithuania\netc...';
    copyScreen.appendChild(listTextarea);

    const submitListButton = document.createElement('button');
    submitListButton.classList.add('copy-screen-submit-button');
    submitListButton.innerText = 'Submit';

    submitListButton.addEventListener('click', () => {
        const textAreaTakeaway = listTextarea.value.split("\n")
        const list = []

        for (let i = 0; i < textAreaTakeaway.length; i++) {
            list.push(textAreaTakeaway[i]);
        }

        Object.keys(countries).forEach(key => {
            delete countries[key]
        })

        for (let i = 0; i < list.length; i++) {
            countries[list[i]] = {
                receivedDamage: 0,
                alliesCount: 0,
                isAllied: false,
                civilWarCount: 0
            }
        }

        updateCurrentCountryList();
        save();
        closeModal();
    });

    copyScreen.appendChild(submitListButton);
}

document.getElementById('close-modal').addEventListener('click', closeModal);
document.getElementById('modal-copy-button').addEventListener('click', copyCountryList);