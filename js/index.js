import {startButton} from "./start-button.js";
import {load} from "./memory/load.js";
import {updateCurrentCountryList} from "./helper.js";

window.onload = () => {
    load();

    updateCurrentCountryList();

    document.getElementById('roll-action').onclick = () => {
        startButton();
    }
}