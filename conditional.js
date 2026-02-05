let age = 20;
if (age >= 17) {
  console.log('Now you can create an identity card');
}

let examScore = 75;
if (examScore > 75) {
  // false
  console.log('Exam score is passed');
} else {
  console.log('Exam score is not passed');
}
examScore > 75
  ? console.log('Exam score is passed')
  : console.log('Exam score is not passed');

let examPoint = 85;
let grade;
if (examPoint >= 90) {
  // false
  grade = 'A';
} else if (examPoint >= 85) {
  // true
  grade = 'B';
} else if (examPoint >= 70) {
  grade = 'C';
} else {
  grade = 'D';
}

examPoint >= 90
  ? (grade = 'A')
  : examPoint >= 85
    ? (grade = 'B')
    : examPoint >= 70
      ? (grade = 'C')
      : (grade = 'D');

switch (grade) {
  case 'A':
    console.log('Excellent');
    break;
  case 'B':
    console.log('Good');
    break;
  default:
    console.log('Ok');
    break;
}
