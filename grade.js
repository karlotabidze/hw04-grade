const score = Number(process.argv[2] || "87");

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

const result = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "შესანიშნავია!";
    break;
  case "B":
    message = "ძალიან კარგია!";
    break;
  case "C":
    message = "კარგია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელია.";
    break;
  case "E":
    message = "ძლივს ჩააბარე.";
    break;
  default:
    message = "ვერ ჩააბარე, სცადე თავიდან.";
    break;
}

console.log("ქულა: " + score + ", შეფასება: " + grade + ", " + result + ", " + message);
