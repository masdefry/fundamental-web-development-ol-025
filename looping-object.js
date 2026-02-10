const person = {
    name: 'Frengky', 
    age: 24
};

for(let key in person){
    console.log(key); // name -> age
    console.log(person[key]); // person['name'] -> person['age']
}

console.log(Object.entries(person))
for(let item of Object.entries(person)){
    console.log(item[0]);
    console.log(item[1]);
}