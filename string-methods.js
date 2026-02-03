/*
    METHOD
    Fungsi bawaan yang berguna untuk manipulasi data
*/

// .slice(startIndex, endIndex) : Memotong karakter tertentu di suatu string
let schoolName = 'PurwadhikaSchool';
let sliceSchoolName = schoolName.slice(0, 10);
console.log(schoolName.slice(0, 10));
console.log(sliceSchoolName);

// .indexOf     : Mencari index suatu karakter (menampilkan index paling awal)
// .lastIndexOf : Mencari index suatu karakter (menampilkan index paling terakhir)
let carBrand = 'Toyotoa';
console.log(carBrand.indexOf('o'));
console.log(carBrand.lastIndexOf('o'));

// .replace     : Me-replace suatu karakter
let text = 'Terjadi pembunuhan berantai';
console.log(text.replace('pembunuhan', 'p*mb*n*h*n'));

// .toUpperCase : Merubah menjadi huruf kapital
// .toLowerCase : Merubah menjadi huruf kecil
let description = 'HeLLooo WORLddd!!!';
console.log(description.toLowerCase());
console.log(description.toUpperCase());

// .concat
let firstName = 'Muhammad';
let lastName = 'Defryan';
console.log(firstName.concat(' ', lastName));
