import {moveState} from "./data.js";

export function appendMoveToHistory(message, isLoaded) {
    const gameHistory = document.getElementById('game-history')
    const newMove = document.createElement('div')
    newMove.classList.add('new-move')

    if (!isLoaded) {
        const newMoveMessageArray = []
        moveState.moves.push(newMoveMessageArray)

        newMoveMessageArray.push(`Turn ${moveState.currentMove}. `)
        newMoveMessageArray.push(message)

        newMove.innerText = `${moveState.moves[moveState.currentMove - 1][0]}${moveState.moves[moveState.currentMove - 1][1]}`
    } else {
        newMove.innerText = message
    }

    gameHistory.insertBefore(newMove, gameHistory.firstChild)

    let cumulativeHeight = 0
    const existingMoves = gameHistory.querySelectorAll('.new-move')
    existingMoves.forEach((move) => {
        move.style.transform = `translateY(${cumulativeHeight}px)`;
        cumulativeHeight += move.offsetHeight + 20
    });
}
