let arr1 = [2, 4, 5, 7, 9, 11];
let arr2 = [];

for (let i = 0; i < arr1.length; i++) {
    if ((!(arr1[i] % 2 === 0)) && !(arr1[i] % arr1[i])) {
        arr2.push(arr1[i])
    }
}
console.log(arr2);