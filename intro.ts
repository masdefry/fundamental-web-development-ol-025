/* VARIABLE */
let fullname: string = 'Muhammad Defryan';
let score: number = 100; 
let isGraduated: boolean = true; 
isGraduated = false; 

let phoneNumber: string | number = '081114143999';
phoneNumber = 6281215184000;

/* ARRAY */
const products: string[] = ['Indomie', 'Pop Mie', 'Mie Gelas']
// products[3] = true; // error
console.log(products);

/* FUNCTION */
function Multiply(num1: number, num2: number){
    return num1 * num2;
};
console.log(Multiply(10, 3));

function PrintOutDataUser(username: string, address?: string){
    return `${username}, ${address}`
};
PrintOutDataUser('mdefryan'); 
PrintOutDataUser('mdefryan', 'Jabodetabek'); 

/* OBJECT */
// Type
type Student = {
    fullName: string; 
    score: number; 
    isGraduated: boolean;
}

const student: Student = {
    fullName: 'Muhammad Defryan', 
    score: 90, 
    isGraduated: true
}

// student.fullName = 100 error
// student.address = 'Jabodetabek'

// Interface
interface User{
    username: string; 
    password: string; 
    point: number;
}

const user: User = {
    username: 'mdefryan', 
    password: 'abc12345', 
    point: 0
};

// user.username = 120; error 
// user.address = 'Jabodetabek'; error



//                              Type vs Interface
//  Object                  :    OK         OK
//  Merge                   :    x          OK
interface Song{
    title: string; 
    releaseYear: number; 
}

interface Song{
    artistName: string; 
}

const artist: Song = {
    title: '', 
    releaseYear: 2000, 
    artistName: ''
}

//  Intersection & Union    :    OK         x
type Product = {
    id: string; 
    name: string; 
    stock: number; 
}

type NewProduct = {
    id: string; 
    name: string; 
    description: string; 
    imageUrl: string; 
}

const product: Product & NewProduct = {
    id: '1', 
    name: 'Indomie', 
    stock: 1000, 
    description: 'Indomie', 
    imageUrl: 'indomie.jpg'
}

const product1: Product | NewProduct = {
    id: '1', 
    name: 'Indomie', 
    stock: 10
}

//  Extend                  :    x          OK
interface User01{
    id: string; 
    username: string; 
    password: string; 
}; 

interface NewUser01 extends User01{
    birthDate: string; 
}

const user01: NewUser01 = {
    id: '1', 
    username: 'ryan', 
    password: 'abc12345', 
    birthDate: '2000-01-01'
}


