const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    if(!list || list.length === 0)
        return 0;
    let total = 0;
    for(const item of list) {
        if(typeof item === "number")
            total += item;
        else if (typeof item === "string")
            total += item.length;
    }
    return total / list.length;
}
console.log(averageWord(mixedElements));