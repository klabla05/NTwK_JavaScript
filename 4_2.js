let tab = [10];
let sum = 0;
let even = 0;
let neven = 0;
for (p=0; p<10; p++){
    let min = 1;
    let max = 100;
    tab[p] = Math.floor(Math.random() * (max - min + 1)) + min;
}
let max = tab[0];
let min = tab[0];
for (i in tab){
    if(max<tab[i]){
        max = tab[i];
    }
}
for (i in tab){
    if(min>tab[i]){
        min = tab[i];
    }
}
for (i in tab){
    sum += tab[i];
}
let average = sum/10;
for (i in tab){
    if(i%2==0){
        even++;
    }
    else{
        neven++;
    }
}
tab.sort();
for(i in tab){
    console.log(tab[i]);
}
console.log();
console.log(max);
console.log(min);
console.log(average);
console.log(even);
console.log(neven);