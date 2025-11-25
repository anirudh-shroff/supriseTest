let students = [
    { name: "Amit", marks: 30 },
    { name: "Riya", marks: 55 },
    { name: "Sam", marks: 40 }
];

let passed = students.filter(student => student.marks >= 35);
console.log(passed);
