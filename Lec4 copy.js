 const prompt = require("prompt-sync")();

let item = []
console.log("Choose an option: \n\t1. Add item\n\t2. Search item\n\t3. Remove item\n\t4. Print the list\n\t5. Exit")
while(true){
    let input = Number(prompt("Choose an option:"))
    if(input === 1){
        let userInput = prompt("Item name:").toLowerCase()
        if(item.indexOf(userInput) === -1){
            item.push(userInput)
            console.log("Item has been added!")
        }
        else {
            console.log("Item already exist!")
        }
    }
    else if(input === 2){
        let userInput = prompt("Item name:").toLowerCase()
        if(item.indexOf(userInput) === -1){
            console.log("Item not found!")
        }
        else {
            console.log("Item found!")
        }
    }
    else if(input === 3){
        let userInput = prompt("Item name to delete:").toLowerCase()
        let index = item.indexOf(userInput)
        if(item.indexOf(userInput) === -1){
            console.log("Item not found!")
        }
        else {
            item.splice(index, 1)
            console.log("Item has been removed!")
        }
    }
    else if(input === 4){
        for (let i = 0; i < item.length; i++) {
let obj = item[i]
let initialChar = obj.slice(0, 1).toUpperCase
let remChar = obj.slice(1).toLowerCase
let fullChar = initialChar+remChar
console.log(`${i + 1}. ${fullChar}`)
}
    }
    else if(input === 5){
        console.log("Exit")
        break
    }
    else {
        console.log("Not a valid input!")
    }
}

// let input = Number(prompt("nth place: "))
// function fibonacciIterative(n) {
//   if (input <= 1) {
//     return input;
//   }

//   let a = 0, b = 1;
//   for (let i = 2; i <= n; i++) {
//     const temp = a + b;
//     a = b;
//     b = temp;
    

//   }
// return b
// }
// console.log(fibonacciIterative(input))

