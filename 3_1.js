let year = 2028;
const prompt = require("prompt-sync")();
if((year%4==0 & year%100!=0) | year%400==0){
    console.log("This year is even!");
}
for(let i=1; i<11; i++){
    for(let j=1; j<11; j++){
        process.stdout.write(i*j + " ");
    }
    console.log();
}
for(let z=0;z<8; z++){
    for(let p=0;p<=z;p++){
        process.stdout.write("*")
    }
    console.log();
}
for(let l=2; l<=30; l++){
    let isPrime = true;
    for(let m=2; m*m<=l; m++){
        if(l%m===0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        console.log(l);
    
    }
}
console.log();
let r = 0;
let howMany=0;
do {
    let min = 1;
    let max = 100;
    r = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(r);
    howMany++;
}
while(r<90);
console.log(howMany);
console.log();
min = 1;
max = 10;
let output = "";
r = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(r);
do{
    output = prompt("Give number ");
    output = parseInt(output);
}
while(output!==r);