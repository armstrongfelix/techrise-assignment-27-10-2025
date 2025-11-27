const calculateFare = (age) => {
  if (age >= 18) {
    alert("N300");
  } else if (age >= 12) {
    alert("N200");
  } else if (age > 0) {
    alert("N100");
  } else {
    alert("Invalid");
  }
};

age = prompt("Enter your Age : ");
calculateFare(age);
