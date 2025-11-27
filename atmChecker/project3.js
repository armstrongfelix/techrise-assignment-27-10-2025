let balance = 5000;
function withdraw(amount) {
  if (amount > balance) {
    alert("Insuffficient Fund");
  } else {
    alert("Take your cash");
  }
}

amount = Number(prompt("Enter Amount : "));
withdraw(amount);
