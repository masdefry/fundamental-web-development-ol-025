console.log(Boolean(0));
console.log(Boolean(''));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean(1));
console.log(Boolean(-1));
console.log(Boolean(' '));
console.log(Boolean([]));
console.log(Boolean({}));

/*
    Lakukan validasi untuk variable data. 
    Apabila value dari variable tsb bernilai kosong, tampilkan console.log("Value tidak valid")
    Apabila value dari variable tsb ada nilainya, tampilkan console.log("Value valid")
*/

let data = ' ';

if (data) {
  console.log('Value valid');
} else {
  console.log('Value tidak valid');
}
