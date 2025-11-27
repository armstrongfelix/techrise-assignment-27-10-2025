function trafficLight(color) {
  if (color == "red") {
    alert("STOP");
  } else if (color == "yellow") {
    alert("READY");
  } else if (color == "green") {
    alert("GO");
  } else {
    alert("INVALID COLOR");
  }
}

color = prompt("Enter color  Name : ");
trafficLight(color);
