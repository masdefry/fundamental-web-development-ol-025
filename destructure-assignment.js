/* Destructure Array */
const examScore = [90, 85];

const [scoreModule1, scoreModule2] = examScore; // [90, 85]
console.log(scoreModule1)
console.log(scoreModule2)

/* Destructure Object */
const profile = {
    username: 'mdefryan', 
    address: 'Jabodetabek', 
    age: 10
};

const {age, address, username} = profile; 
console.log(username)
console.log(address)
console.log(age)