function login(userName, password) {
  if (userName === "admin" && password === "1234") {
    alert("login Successful");
  } else {
    alert("Access Denied");
  }
}

userName = prompt("Enter user name : ");
password = prompt("Enter password : ");
login(userName, password);
