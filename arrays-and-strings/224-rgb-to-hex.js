function rgb2hex(r, g, b) {
  const hex = "0123456789abcdef";

  const redQuotient = Math.floor(r / 16);
  const redRest = r % 16;
  const red = hex[redQuotient] + hex[redRest];

  const greenQuotient = Math.floor(g / 16);
  const greenRest = g % 16;
  const green = hex[greenQuotient] + hex[greenRest];

  const blueQuotient = Math.floor(b / 16);
  const blueRest = b % 16;
  const blue = hex[blueQuotient] + hex[blueRest];

  return "#" + red + green + blue;
}

console.log(rgb2hex(105, 55, 203));  // "#6937cb"

// Чёрный и белый
console.log(rgb2hex(0, 0, 0));      // "#000000"
console.log(rgb2hex(255, 255, 255));// "#ffffff"




// function rgb2hex(r, g, b) {
//   return "#" + [r, g, b]
//     .map(val => val.toString(16).padStart(2, "0"))
//     .join("");
// }