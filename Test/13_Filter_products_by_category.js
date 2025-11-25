let products = [
    { name: "Shirt", category: "Clothes" },
    { name: "Pants", category: "Clothes" },
    { name: "Apple", category: "Food" }
]

let filtered = products.filter((product) => product.category === "Clothes");

console.log(filtered);