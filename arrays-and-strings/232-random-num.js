function randomInt(a, b) {
  return Math.floor((Math.random() * (b - a)) + a)
}


console.log(randomInt(5, 10)); 
// равновероятно вернет случайное число 5, 6, 7, 8 или 9
