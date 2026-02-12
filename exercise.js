const arrNumbers = [1, 2, 2, 2, 3, 3, 4, 5, 5, 100, 1000, 1001, 100];
const duplicateNumbers = [];

for(let item of arrNumbers){
    if(arrNumbers?.indexOf(item) !== arrNumbers?.lastIndexOf(item)){
        // if(duplicateNumbers?.includes(item)){
        //     // Ketika item number sudah ada di variable duplicateNumbers
        // }else{
        //     // Ketika item number belum ada di variable duplicateNumbers
        //     duplicateNumbers.push(item);
        // }

        if(duplicateNumbers?.includes(item) === false) duplicateNumbers.push(item);
    }
}
console.log(duplicateNumbers)