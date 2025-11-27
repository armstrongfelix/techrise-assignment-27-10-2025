function checkResult(score) {
  if (score > 100) {
    alert("Invalid");
  } else if (score >= 80) {
    alert("Excellent");
  } else if (score >= 60) {
    alert("Good");
  } else if (score >= 40) {
    alert("Pass");
  } else if (score >= 0) {
    alert("Fail");
  } else if (score < 0) {
    alert("Invalid");
  } else {
    alert("Invalid");
  }
}

score = prompt("Enter Score : ");
checkResult(score);
