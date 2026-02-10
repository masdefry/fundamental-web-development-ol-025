const user = {
    username: 'mdefryan', 
    password: 'abc12345', 
    email: 'mdefryan@email.com'
};

const profile = new Object(); 
profile.firstName = 'Muhammad';
profile.lastName = 'Defryan';
profile.address = 'Jabodetabek';

console.log(user);
console.log(profile); 

/* CRUD (Create, Read, Update, Delete) */
const product = {
    name: 'Indomie', 
    price: 2950
}; 

console.log(product?.name)
console.log(`Rp. ${product['price']?.toLocaleString('id-ID')}`)

product.name = 'Indomie Soto Lamongan'; 
product['price'] = 3500;
console.log(product)

delete product?.price;
delete product['name'];
console.log(product);



/* Method */
const userData = {
    username: 'ryandefryan', 
    printOut(){
        console.log(`Hello, ${this?.username}`)
    }
};

userData.printOut();

/* Optional Chaining    : Syntax to safe accessing nested property */
const userProfile = {}
console.log(userProfile?.address?.detail)

/* Method to accessing key */
const fruits = {
    name: 'Apel', 
    from: 'Malang'
};

console.log(Object.keys(fruits));
console.log(Object.keys(fruits)[0]) // key: name
console.log(fruits[Object.keys(fruits)[0]]) // value: Apel
console.log(fruits[Object.keys(fruits)[1]]) // value: Malang