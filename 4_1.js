let car={
    year:2014,
    price:22222,
}
function aboutCar(car){
    console.log("Price "+car.price);
    console.log("Year "+car.year)
}
function carAge(car){
    let date = now.date();
    return date-car.year
}
let cars = [
    {year: 2013, price: 2222},
    {year: 2012, price: 222},
    {year: 2011, price: 22}
]
for(let cary in cars){
    aboutCar(cars[cary]);
}