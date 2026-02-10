/* 
    Mutable  : Tipe variable yang value nya bisa diubah, ketika tipe data dari value tersebut merupakan non-primitive data type
    Immutable: Tipe variable yang value nya tidak bisa diubah, ketika tipe data dari value tersebut merupakan primitive data type
*/


/* Immutable */
let name = 'Defryan'; // -> Defryin; 
name = 'Defryin';
console.log(name); 

let score = 100.5; 
score = 101.5;

/* Mutable */
const arrAlphabets = ['a', 'b', 'c']; 
arrAlphabets[1] = 'B';



/* Copy by Value        : Primitive Data Types */
let myName = 'Muhammad Defryan'; 
let newName = myName; 
newName = 'MDTI'; 
console.log(myName);
console.log(newName);

/* Copy by reference    : Array & Object */
let arrRandom = [1, 2, 3, 4, 5];
let newArrRandom = arrRandom; 
newArrRandom[0] = 111; 
console.log(arrRandom)
console.log(newArrRandom)




/* Spread Operator */
let fruits = ['Apel', 'Rambutan', 'Durian']; 
let newFruits = [...fruits];
newFruits[1] = 'Anggur';
console.log(fruits)
console.log(newFruits)

let objStudent = {
    name: 'Defryan', 
    program: 'JCWD'
};

let newObjStudent = {...objStudent};
newObjStudent.program = 'AI Fullstack Web Development';
console.log(objStudent)
console.log(newObjStudent)