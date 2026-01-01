const numbers = [12, 21, 38, 5, 45, 37, 6];

function sumNumbers(numberList) {
    let sum = 0;
    for(const n of numberList)
        sum += n;
    return sum;
}

function average(numberList) {
    if(!numberList || numberList.length === 0)
        return 0;
    return sumNumbers(numberList) / numberList.length;
}

console.log(average(numbers));