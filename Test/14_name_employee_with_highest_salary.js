let employees = [{ name: "John", salary: 25000 }, { name: "Ravi", salary: 40000 }, { name: "Neha", salary: 32000 }];

// let highSalary = employees.filter(employee => employee.salary >32000);
// console.log(highSalary);

let sortedEmployees = employees.sort((a, b) => b.salary - a.salary)
// console.log(sortedEmployees);c

for (let i = 0; i < sortedEmployees.length; i++) {
        sortedEmployees.pop();
}
console.log(sortedEmployees);