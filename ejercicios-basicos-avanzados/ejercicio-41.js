function rollDice(faces) {
    return Math.floor(Math.random() * faces) + 1;
}

console.log(rollDice(6));
console.log(rollDice(12));
console.log(rollDice(20));