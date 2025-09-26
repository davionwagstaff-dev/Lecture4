const prompt = require("prompt-sync")();
//let input = Number(prompt("Enter number: "))

// function max(...numbers)
// {
//     let result = -Infinity;
//     for (let number of numbers)
//     {
//         if (number > result) result = number;   
//     }
//     return result;
// }
// console.log(max(4, 1, 9, -2))


// let input = prompt("Give a number to reverse: ")
// const reversedString = input.split('').reverse().join('');
// if (input.startsWith("-")) {
//     let newString = reversedString.slice(0,-1);
//     console.log("-" + newString)
// }
let input = prompt("Enter a word: ")
var convertString = function (str) {
    var s = '';
    var i = 0;
    while (i < str.length) {
        var n = str.charAt(i);
        if (n == n.toUpperCase()) {
            // *Call* toLowerCase
            n = n.toLowerCase();
        } else {
            // *Call* toUpperCase
            n = n.toUpperCase();
        }

        i += 1;
        s += n; 
    }
    return input;
};

convertString("lower UPPER");