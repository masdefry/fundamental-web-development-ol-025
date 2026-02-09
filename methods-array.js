const products = ['Indomie', 'Tango'];

// .push    : Menambahkan item baru di index paling akhir
products.push('Khong Guan');

// .unshift : Menambahkan item baru di index paling awal
products.unshift('Sarimi');

console.log(products);

const fruits = ['Anggur', 'Jeruk', 'Nanas'];
// .pop     : Menghapus item di index paling akhir
fruits.pop();

// .shift   : Menghapus item di index paling awal
fruits.shift();
console.log(fruits);

// .length  : Menghitung total item suatu array
const alphabets = ['a', 'b', 'c', 'd', 'e'];
console.log(alphabets.length);

// .splice(startIndex, totalDelete, newItem, newItem, newItem, ...)
const foods = ['Ayam Geprek', 'Sate', 'Nasi Padang'];
foods.splice(0, 2);
console.log(foods);

const colors = ['Kuning', 'Merah', 'Hijau', 'Biru', 'Coklat'];
colors.splice(2, 1, 'Putih', 'Hitam');
console.log(colors);

const city = ['Jakarta', 'Bandung', 'Bogor', 'Bekasi', 'Bandung'];
// .indexOf
console.log(city.indexOf('Bandung'));

// .lastIndexOf
console.log(city.lastIndexOf('Bandung'));

// .includes    : Pengecekan item didalam array (menghasilkan output boolean)
const animals = ['Cat', 'Dog', 'Elephant'];
console.log(animals.includes('Cat'));
console.log(animals.includes('Fish'));
