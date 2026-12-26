// function shuffleArray(array) {
//     const lengthArr = array.length;
//     let predIndex = 0;
//     for (let i = 0; i < lengthArr; i++){
//         let randomIndex = Math.floor(Math.random() * lengthArr);
//         if(randomIndex !== predIndex){
//             array.push(array[randomIndex])
//         }
//         predIndex = randomIndex;
//     }
//     array.splice(0, 4);
//     return array
// }

function shuffleArray(array) {
    
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    console.log(array[i], array[randomIndex]);
  }
  return array;
}

const array = ["A", "B", "C", "D"];

console.log(shuffleArray(array));
// ["D", "B", "A", "C"] или любая другая из 24 возможных комбинаций
