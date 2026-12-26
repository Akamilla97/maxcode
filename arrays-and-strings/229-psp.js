// function isValidParentheses(str) {
//     const arrays = str.split("")
//     // console.log(arrays)
//     for(let i = 0; i < arrays.length; i++){
//         if(arrays[i] === "("){
//             for(let j = 1; j < arrays.length; j++){
//                 if(arrays[j] === ')'){
//                     return true
//                 }
//             } return false
//         }
//         return false
//     }
// }


// O(1) space
// O(n) time
function isValidParentheses(str) {
    let count = 0;

    for(let i = 0; i < str.length; i++){
        if(str[i] === "("){
            count++;
        } else {
            count--;
        }

        if(count < 0){
            return false;
        }
    }

    return count === 0;
}


console.log(isValidParentheses("")); // true
console.log(isValidParentheses("()")); // true
console.log(isValidParentheses("()(()())")); // true 

console.log(isValidParentheses("(")); // false
console.log(isValidParentheses(")")); // false
console.log(isValidParentheses("((())")); // false
console.log(isValidParentheses("()))")); // false


