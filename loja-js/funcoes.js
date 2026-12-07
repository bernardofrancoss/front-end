// 1. Função anônima
const dobro = function (n) {
  return n * 2;
};

// 2. Arrow function
const triplo = (n) => n * 3;

console.log(dobro(5));  // 10
console.log(triplo(5)); // 15

// 3. Função como argumento (usando new Array para não dar erro de colchetes)
const precos = new Array(10, 20, 30);
precos.forEach((p) => console.log(p * 2)); // 20, 40, 60

// 4. Escopo de função
function teste() {
  let local = 1;
  return local;
}

console.log(teste()); // 1
