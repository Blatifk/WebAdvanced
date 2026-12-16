var programingLanguage = ['Java Script', 'Python', 'PHP'];

console.log(programingLanguage);

console.log(programingLanguage[0]);

programingLanguage.push('Java');
console.log(programingLanguage);

programingLanguage.pop();
console.log(programingLanguage);

programingLanguage.unshift('c#');
console.log(programingLanguage);

programingLanguage.shift();
console.log(programingLanguage);

programingLanguage.splice(0, 2, 'Ruby');
console.log(programingLanguage);

console.log(Math.random()*5);

console.log(Math.floor(Math.random()*5));

var students = ["Amin", "Latif"];

var [s1, s2] = students;

console.log(s1);
console.log(s2);

var places = ["New York", "Berlin", "Memphis", "London"];

var [firstPlace, , secondPlace] = places;

console.log(secondPlace);

var numbers = [1,2,3,4,5,6,7,8,9,10];

var [first, second, ...otherNumbers] = numbers;

console.log(first);
console.log(second);
console.log(otherNumbers.toString());