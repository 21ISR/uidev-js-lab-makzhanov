const grades = [4, 5, 3, 5, 2, 4, 5, 3]
const avg = grades.reduce((acc, n) => acc + n, 0) / grades.length
console.log("1", avg.toFixed(2))

const above3 = grades.filter(g => g > 3).map(g => `оценка: ${g}`)
console.log("2" ,above3)


const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"].sort().join(", ")
console.log(fruits)

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const cheap = products.filter(p=> p.price < 10000);
// .map(p => p.name).reduce((acc, p)=> acc +p.price, 0)
console.log("4.1 дешевле 10000", cheap);

const names = products.map(p => p.name);
console.log("4.2 nzvaniye", names);

const total = products.reduce((acc, p)=> acc +p.price, 0);
console.log("4.3 itogo", total);


const nums = [12, 45, 7, 33, 18];
console.log("5.1 hotabi odno > 40",nums.some(n => n>40));
console.log("5.2 vse > 5", nums.every(n => n >5));