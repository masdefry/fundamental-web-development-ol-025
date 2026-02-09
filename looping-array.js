// for ... loop
const province = ['Jawa Barat', 'Banten', 'DKI Jakarta', 'Jawa Tengah'];

// for (let i = 0; i <= province.length - 1; i++) {
//   console.log(province[i]);
// }

// for ... of
for (let item of province) {
  console.log(item);
}

// forEach
province.forEach((item, index) => {
  console.log(index);
  console.log(item);
});

province.forEach(function (item, index) {
  console.log(item);
  console.log(index);
});
