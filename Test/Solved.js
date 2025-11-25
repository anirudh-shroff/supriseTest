// //Ques 1 find sum of all integers in an array

// let arr1 = [10, 20, 30, 40]

// let sum = 0;

// for(let i = 0; i < arr1.length; i++){

//     sum+= arr1[i];

// }
// console.log(sum);

// //Ques 4 reverse an array

// let arr1 = [1, 2, 3, 4, 5];

// let arr2 = arr1.sort((a, b) => b - a)
// console.log(arr2);

// // Ques 5 Odd - even
// let arr1 = [1, 2, 3, 4, 5, 6];

// let totalOddCount = 0;
// let totalEvenCount = 0;

// for (let i = 0; i < arr1.length; i++) {
//     if (arr1[i] % 2) {
//         // console.log(`${arr1[i]} is an odd number`);
//         totalOddCount++;
//     } else if (!(arr1[i] % 2)) {
//         // console.log(`${arr1[i]} is an even number`);
//         totalEvenCount++;
//     }
// }
// console.log(`Number of even number ${totalOddCount}`);
// console.log(`Number of even number ${totalEvenCount}`);

// //Ques 6
// let arr1 = [2, 4, 5, 7, 9, 11];
// let arr2 = [];

// for (let i = 0; i < arr1.length; i++) {
//     if ((!(arr1[i] % 2 === 0)) && !(arr1[i] % arr1[i])) {
//         arr2.push(arr1[i])
//     }
// }
// console.log(arr2);

// //Ques 7

// // Ques 7 Merge two arrays.

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let newArr = arr1.concat(arr2);
// console.log(newArr);

// //Ques 11

// let students = [
//     { name: "Amit", marks: 30 },
//     { name: "Riya", marks: 55 },
//     { name: "Sam", marks: 40 }
// ];

// let passed = students.filter(student => student.marks >= 35);
// console.log(passed);

// //Ques 12
// let products = [
//     { id: 1, name: "Pen" },
//     { id: 2, name: "Book" },
//     { id: 3, name: "Bag" }
// ]

// let filtered = products.filter(product => product.id === 2)

// console.log(filtered);

// //Que13

// let products = [
//     { name: "Shirt", category: "Clothes" },
//     { name: "Pants", category: "Clothes" },
//     { name: "Apple", category: "Food" }
// ]

// let filtered = products.filter((product) => product.category === "Clothes");

// console.log(filtered);

// //Ques 14

// let employees = [{ name: "John", salary: 25000 }, { name: "Ravi", salary: 40000 }, { name: "Neha", salary: 32000 }];

//             // let highSalary = employees.filter(employee => employee.salary >32000);
//             // console.log(highSalary);

// let sortedEmployees = employees.sort((a, b) => b.salary - a.salary)
//             // console.log(sortedEmployees);c

// for (let i = 0; i < sortedEmployees.length; i++) {
//         sortedEmployees.pop();
// }
// console.log(sortedEmployees);

// //Ques 15

// //Ques 15 sort by price

// let arrElectronics = [{ name: "Mouse", price: 500 }, { name: "Keyboard", price: 800 }, { name: "Monitor", price: 6000 }];

// let arr = arrElectronics.sort((a, b) => a.sort - b.sort);

// console.log(arr);