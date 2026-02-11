/* CONSTANT TIME */
// Mendapatkan harga product paling murah/paling mahal 
const products = [
    {
        name: 'Indomie', 
        price: 3000
    }, 
    {
        name: 'Mie Samyang', 
        price: 7000
    },
    {
        name: 'Mie Lawson', 
        price: 15000
    }
]

products[0]?.price; // Murah
products[products?.length-1]?.price // Mahal

/* LINEAR TIME */
const fruits = ['Apel', 'Semangka', 'Jeruk', 'Durian', 'Mangga']

/* BINARY SEARCH */
const numbers = [1, 5, 9, 100, 105, 300, 500, 501, 600]

/* SELECTION SORT */
const arrNumbers = [42, 27, 8, 31, 5]