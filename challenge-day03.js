// isPrime
let number = 2;
let isPrime = true;
for (let i = 2; i < number; i++) {
  if (number % i === 0) {
    isPrime = false;
    break;
  }
}

if (isPrime === true) {
  console.log(`${number} is Prime`);
} else {
  console.log(`${number} is not Prime`);
}

{
  let number = 5;
  let total = 0;
  for (let i = 1; i <= number; i++) {
    console.log(i);
    total += i; //
  }
  console.log(total);
}
