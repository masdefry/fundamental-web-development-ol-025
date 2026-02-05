/*
    BREAK
    Digunakan untuk menghentikan looping 

    CONTINUE
    Digunakan untuk men-skip 1x looping
*/

for (let i = 1; i < 11; i++) {
  if (i === 5) {
    break;
  }

  console.log(i);
}

let text = 'hello, world!';
for (let i = 0; i < text.length; i++) {
  // string.length = 13
  if (text[i] === 'o') {
    continue;
  }
  console.log(text[i]);
}
