/*
    WHILE 

    declare start
    while(condition){
        action 
        exitWay
    }
*/

let start = 1; // 1 -> 2 -> 3 -> 4
while (start <= 10) {
  // 11 <= 10? FALSE
  console.log('Looping running');
  start = start + 1;
}

/*
    DO WHILE
    declare start 
    do{
        action 
        exitWay
    }while(condition)
*/
let s = 1;
do {
  console.log(s);
  s += 2;
} while (s < 5);

/*
    FOR LOOP
    for(declare start; condition; exitWay){
        action 
    }
*/
for (let i = 1; i <= 5; i++) {
  console.log(`Hello ${i}`);
}
