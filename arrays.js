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
const cheap = products.filter(p=> p.price < 10000).map(p => p.name).reduce((acc, p)=> acc +p.price, 0)
console.log()