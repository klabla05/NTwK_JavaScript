function calculateAverage(a, b, c){
    return a+b+c/3
}
function isEven(number){
    if(number%2==0){
        return true
    }
    return false
}
function longestTxt(txt1, txt2, txt3){
    let txt = []
    let lng = []
    let longest = 0;
    txt.push(txt1);
    txt.push(txt2);
    txt.push(txt3);
    lng.push(txt1.length);
    lng.push(txt2.length);
    lng.push(txt3.length);
    for(let i = 0; i <=2; i++){
        if(lng[i]<lng[i+1]){
            longest = i+1;
        }
    }
    return txt[longest]
}
const multipyByTwo=(number)=>number*2;

