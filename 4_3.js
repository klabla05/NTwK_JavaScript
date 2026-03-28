let students = [
    {name:"Klaudia", surname:"Blacha", age:20, GPA:4.0},
    {name:"Hubert", surname:"Olczyk", age:23, GPA:4.7},
    {name:"Maria", surname:"Stozek", age:19, GPA:4.3},
    {name:"Rozalia", surname:"Mitkowska", age:18, GPA:4.0}
]
let studentsOnlyNames = students.map(student => ({
    name: student.name,
    surname: student.name
}));
students.forEach(student => console.log(student));
console.log(studentsOnlyNames);
let studentsAboveFor = students.filter(student=>student.GPA>4.0);
console.log(studentsAboveFor);
let minAge=Math.min(...students.map(student=>student.age));
let studentTheJoungest = students.find(student => student.age ===minAge);
console.log(studentTheJoungest);
let studentAverageAll = students.reduce((acc, student)=>acc+student.GPA, 0);
console.log(studentAverageAll/4);
let studentSortedByAge = students.sort((a, b) => a.age - b.age);
console.log(studentSortedByAge);
