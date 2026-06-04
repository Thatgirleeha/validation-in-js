//Timer
var seconds = 0;
setInterval(function  ()  {
    seconds = seconds + 1;
    document.getElementById("timer").textContent ="ypu have been here for " + seconds + "seconds!";
}, 1000);

//form validation and lucky draw
function checkForm() {
    var name=document.getElementById("name").value;
    var guess = document.getElementById("guess").value;
    var ok = true;
    //name validation
    if (name === "") {
        document.getElementById("msg-name").textContent = "Please enter your  name!";
         document.getElementById("msg-name").style.color = "red";
         ok = false;
    } else {
         document.getElementById("msg-name").textContent = "Great name!";
          document.getElementById("msg-name").style.color = "green";
    }
    //Guess validation
    if (guess === "") {
        document.getElementById("msg-guess").textContent = "Please enter your  guess!";
         document.getElementById("msg-guess").style.color = "red";
         ok = false;
    } else {
         document.getElementById("msg-guess").textContent = "Guess served!";
          document.getElementById("msg-guess").style.color = "green";
    }
    //logic
    if (ok === true) {
        var lucky = Math.floor(Math.random() *5 ) +1;
        if (parseInt(guess) === lucky) {
            document.getElementById("result").textContent = "You Win,  " + name + "! The lucky number was " + lucky + "!";
            document.getElementById("result").style.color = "green";
        } else {
            document.getElementById("result").textContent = "So close,  " + name + "! The lucky number was " + lucky + "try again";
            document.getElementById("result").style.color = "aquamarine"
        }
    }
}