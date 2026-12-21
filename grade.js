// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

console.log("ქულა: " + score + ", შეფასება: " + grade + ", " + status);

switch (grade) {
  case "A":
    console.log("შესანიშნავია!");
    break;
  case "B":
    console.log("ძალიან კარგია!");
    break;
  case "C":
    console.log("კარგია.");
    break;
  case "D":
    console.log("დამაკმაყოფილებელია.");
    break;
  case "E":
    console.log("ძლივს ჩააბარე.");
    break;
  default:
    console.log("ვერ ჩააბარე, სცადე თავიდან.");
    break;
}
