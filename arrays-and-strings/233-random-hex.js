// function randomHex() {
//     const r = randomInt(0, 255);
//     const g = randomInt(0, 255);
//     const b = randomInt(0, 255);

//     return "#" + [r,g,b]
//     .map((num) => num.toString(16).padStart(2, "0"))
//     .join("")
// }

// // [a; b] обе гораницы включительно
// function randomInt(a, b) {
//   return Math.floor((Math.random() * (b - a + 1)) + a)
// }

// console.log(randomHex());

function randomHex() {
  const num = Math.floor(Math.random() * 0x1000000);
  return "#" + num.toString(16).padStart(6, "0");
}

const o = new Set();
for (let i = 0; i < 1e6; i++) {
  o.add(randomHex());
}

console.log(Array.from(o).sort().join(" "));
