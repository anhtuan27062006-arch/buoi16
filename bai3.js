const students = [
  { name: "An", score: 8 },
  { name: "Bình", score: 5.5 },
  { name: "Chi", score: 9 },
  { name: "Dũng", score: 4 },
];

function printAll(students) {
  students.forEach((student) => {
    console.log(`${student.name} - ${student.score} điểm`);
  });
}

function getPassed(students) {
  return students.filter((student) => student.score >= 5);
}

function findByName(students, name) {
  return students.find((student) => student.name === name) ?? null;
}

printAll(students);
console.log(getPassed(students)); // An, Bình, Chi
console.log(findByName(students, "Chi")); // { name: 'Chi', score: 9 }
console.log(findByName(students, "Lan")); // null