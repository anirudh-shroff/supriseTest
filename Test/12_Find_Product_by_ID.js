let products = [
    { id: 1, name: "Pen" },
    { id: 2, name: "Book" },
    { id: 3, name: "Bag" }
]

let filtered = products.filter(product => product.id === 2)

console.log(filtered);