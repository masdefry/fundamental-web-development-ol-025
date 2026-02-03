// .toString    : Konversi dari number menjadi string
let price = 15000;
console.log(price);
console.log(price.toString());

// .toFixed     : Membulatkan sesuai aturan matematika
let discount = 3.1;
console.log(discount.toFixed());

// Number       : Konversi dari string menjadi number (STRICT)
let randomString = '315a223';
console.log(Number(randomString));

// parseInt     : Konversi dari string menjadi number
console.log(parseInt(randomString));

// parseFloat   : Koversi dari string menjadi float
let phi = '3.14';
console.log(parseFloat(phi));
