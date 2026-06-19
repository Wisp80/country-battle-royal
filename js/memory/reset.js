import {showModal} from "../modal.js";
import {changeAlliances, changeCountries, changeState} from "../data.js";
import {updateCurrentCountryList} from "../helper.js";
import {changeOUTER_isSumErrored, OUTER_isSumErrored} from "../settings.js";

export function reset() {
    localStorage.clear()

    changeState({
        moves: [],
        currentMove: 1,
        currentCountry: '',
        currentAction: '',
        actionChances: {
            "Attack": 60,
            "Alliance": 25,
            "Civil War": 10,
            "Unification": 5
        }
    });
    changeCountries({
        "Afghanistan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Albania": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Algeria": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Andorra": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Angola": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Antigua and Barbuda": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Argentina": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Armenia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Australia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Austria": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Azerbaijan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bahamas": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bahrain": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bangladesh": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Barbados": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Belarus": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Belgium": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Belize": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Benin": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bhutan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bolivia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bosnia and Herzegovina": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Botswana": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Brazil": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Brunei": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Bulgaria": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Burkina Faso": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Burundi": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cabo Verde": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cambodia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cameroon": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Canada": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Central African Republic": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Chad": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Chile": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "China": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Colombia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Comoros": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Congo": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Costa Rica": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cote d'Ivoire": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Croatia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cuba": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Cyprus": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Czechia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Denmark": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Djibouti": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Dominica": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Dominican Republic": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Ecuador": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Egypt": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "El Salvador": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Equatorial Guinea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Eritrea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Estonia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Eswatini": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Ethiopia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Fiji": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Finland": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "France": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Gabon": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Gambia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Georgia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Germany": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Ghana": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Greece": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Grenada": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Guatemala": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Guinea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Guinea-Bissau": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Guyana": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Haiti": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Honduras": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Hungary": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Iceland": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "India": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Indonesia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Iran": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Iraq": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Ireland": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Israel": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Italy": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Jamaica": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Japan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Jordan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Kazakhstan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Kenya": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Kiribati": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "North Korea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "South Korea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Kuwait": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Kyrgyzstan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Laos": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Latvia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Lebanon": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Lesotho": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Liberia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Libya": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Liechtenstein": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Lithuania": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Luxembourg": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Madagascar": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Malawi": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Malaysia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Maldives": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mali": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Malta": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Marshall Islands": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mauritania": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mauritius": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mexico": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Micronesia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Moldova": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Monaco": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mongolia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Montenegro": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Morocco": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Mozambique": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Myanmar": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Namibia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Nauru": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Nepal": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Netherlands": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "New Zealand": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Nicaragua": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Niger": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Nigeria": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "North Macedonia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Norway": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Oman": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Pakistan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Palau": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Panama": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Papua New Guinea": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Paraguay": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Peru": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Philippines": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Poland": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Portugal": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Qatar": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Romania": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Russia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Rwanda": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Saint Kitts and Nevis": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Saint Lucia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Saint Vincent and the Grenadines": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Samoa": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "San Marino": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Sao Tome and Principe": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Saudi Arabia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Senegal": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Serbia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Seychelles": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Sierra Leone": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Singapore": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Slovakia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Slovenia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Solomon Islands": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Somalia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "South Africa": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "South Sudan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Spain": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Sri Lanka": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Sudan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Suriname": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Sweden": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Switzerland": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Syria": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Tajikistan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Tanzania": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Thailand": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Timor-Leste": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Togo": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Tonga": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Trinidad and Tobago": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Tunisia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Turkey": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Turkmenistan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Tuvalu": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Uganda": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Ukraine": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "United Arab Emirates": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "United Kingdom": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "United States": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Uruguay": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Uzbekistan": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Vanuatu": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Vatican City": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Venezuela": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Vietnam": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Yemen": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Zambia": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        },
        "Zimbabwe": {
            receivedDamage: 0,
            alliesCount: 0,
            isAllied: false,
            civilWarCount: 0
        }
    });
    changeAlliances({});
    updateCurrentCountryList();

    document.getElementById('settings-attack-chance').value = 60
    document.getElementById('settings-alliance-chance').value = 25
    document.getElementById('settings-civil-war-chance').value = 10
    document.getElementById('settings-unification-chance').value = 5

    if (OUTER_isSumErrored) {
        changeOUTER_isSumErrored(false)
        document.getElementById('settings-chances-error-message').remove()
    }

    document.getElementById('past-move-info').innerText = ''
    document.getElementById('game-history').replaceChildren()

    showModal()
}