function changeText() {
  document.getElementById("text").innerHTML = "You clicked the button";
}

function sayHello() {
  document.getElementById("text").innerHTML = "Hello, Greetings!";
}

function showInfo() {
  document.getElementById("info").style.display = "block";
  document.getElementById("profilePic").style.display = "none"; // hide image
}

function showPicture() {
  document.getElementById("profilePic").style.display = "block";
}