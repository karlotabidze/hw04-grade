// grade.js - ქულის (0-100) მიხედვით ბეჭდავს შეფასებას, ჩააბარა თუ არა და მოკლე შეტყობინებას
// გაშვება: node grade.js 87  (ქულა ბრძანებაში გადაეცემა; თუ არ მიუთითე, აიღებს 87-ს)

const score = Number(process.argv[2] || "87");

// 1) შეფასება: if / else if / else ჯაჭვი, უმაღლესიდან (ვიწრო პირობიდან) ქვემოთ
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

// 2) ჩააბარა თუ არა: ternary, გამსვლელი ქულა 51
const result = score >= 51 ? "passed" : "not passed";

// 3) მოკლე შეტყობინება შეფასების ასოზე: switch, ყველა case-ში break და default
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
