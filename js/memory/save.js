import {countries, moveState} from "../data.js";

export function save() {
    localStorage.setItem('moveState', JSON.stringify(moveState))
    localStorage.setItem('countries', JSON.stringify(countries))
}