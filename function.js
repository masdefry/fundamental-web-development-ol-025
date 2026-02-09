/*
    FUNCTION
    Wadah/scope untuk menampung baris code

    - Function Declaration
    - Function Expression
*/

// Function Declaration
function greeting() {
  const fruits = ['Mangga', 'Jeruk', 'Nanas'];

  for (let item of fruits) {
    console.log(item);
  }
}

greeting();
greeting();

// Function Expression
const printOut = function () {
  console.log('Hello, user!');
};
printOut();

// Function Hoisting    : Bisa dipanggil sebelum di declare
printToTerminal();
function printToTerminal() {
  console.log('Hello, world!');
}

/* Function with Params */
function printWelcome(username, address, birthDate) {
  // username disebut dengan parameter
  console.log(`Hello, ${username}! ${address}. ${birthDate}`);
}

printWelcome('ryandefryan', 'BSD', '2000-01-01'); // Data yang dikirim saat pemanggilan fn, disebut argument
printWelcome('immanuel', 'BSD', '2000-01-01');

/* Function with Default Param */
function greetingUsername(username = 'anonymous') {
  console.log(`Hello, ${username}`);
}

greetingUsername();

/* Rest Parameter */
function myFunction(param1, param2, param3, ...params) {
  console.log(param1);
  console.log(param2);
  console.log(param3);
  console.log(params);
}

myFunction(
  'Apel',
  'Anggur',
  'Jeruk',
  'Nanas',
  'Durian',
  'Salak',
  'Melon',
  'Semangka',
);



/* Arrow Function */
const printText = (text1, text2, text3) => {
  console.log('Lorem ipsum');
}