const sentence = "  javascript — это просто!  ";
const trimm = sentence.trim();
const cap = trimm[0].toLocaleUpperCase()+trimm.slice(1);
console.log("1", cap)

const lastname = "Иванов";
const Firstname = "иван";
const group = "ИСР-21";
const gpa = 4.75;
console.log("2" ,`студент ${lastname} ${Firstname}, группа ${group}, средний балл: ${gpa}`);

const datestr = "2025-03-15";
// const [year, month, day] = datestr.split("-")
const newDateStr = datestr.split("-").reverse().join(".");
console.log("3", newDateStr);


const role = "Node.js разработчик";
console.log("4", role.startsWith("Node"))
console.log("4.1", role.endsWith("разработчик"))

const numb = 42
console.log("5", String(numb).padStart(8, "0"))