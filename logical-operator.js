/*
    LOGICAL OPERATOR 

    && AND
        - Salah 1 kondisi bernilai false, hasil akhir akan false
    
    || OR
        - Salah 1 kondisi bernilai true, hasil akhir akan true

    ! NOT
        - Negasi (kebalikan)
*/

console.log(10 >= 5 && 5 === 5); // true && true -> true
console.log(10 >= 5 && 5 === '5'); // true && false -> false
console.log(3 === 3 && 3 == '3' && 'abc' === 'ABC'); // true && true && false -> false

console.log(3 == '3' || 123 === parseInt('123abc')); // true || true -> true
console.log(Boolean('-1') === false || 3 === '3'); // false || false -> false

console.log(!('abc' === 'ABC'.toLowerCase())); // !(true) -> false
