// Nested loops
for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log (`${i} X ${j} = ${i * j}`);
    }
}

// While loop
let i =1
while (i <= 10) {
    let j = 1;
    while (j <= 10) {
    console.log(`${i} x ${j} = ${i * j}`);
    j++;
}
i++;
}



const students = [
    {name: `Josh`, score: 90 },
    {name: `Sam`, score: 80 },
    {name: `Tolu`, score: 70 },
    {name: `Alice`, score: 85},
];

// Filter: Get students with score > 80
const topStudents = students.filter(student => student.score> 80);
console.log(topStudents);

// Map: Get student names
const names = students.map(student => student.name);
console.log(names);

// Reduce: Calculate average score
const averageScore = students.reduce((sum, student) => sum + student.score, 0) / students.length;
console.log(averageScore);

// Sort: Sort by Score
const sortedStudents = students.sort((a,b) => b.score - a.score);
console.log(sortedStudents);

// Some: Check if any student scored > 90
const hasTopScorer = students.some(student => student.score > 90);
console.log (hasTopScorer);

// Every: Check if all students scored > 80
const allTopScorers = students.every(student => student.score > 80);
console.log(allTopScorers);




function isPalindrome(str) {
    return str.toLowerCase() === str.toLowerCase().split('').reverse().join('');
}
console.log(isPalindrome(`madam`)); // true
console.log(isPalindrome(`hello`)); // false
