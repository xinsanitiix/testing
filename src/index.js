function areYouReady() {
  let name = prompt("What is your name?");
  let age = prompt("How old are you?");
  if (age >= 18) {
    alert(name + ", Get Started with Breathe. Black. Belong.🧘🏾‍♀️");
  } else {
    alert("Sorry, " + name + ". We are unable to proceed due to your age.😕");
  }
}

let applyButton = document.querySelector("button");

applyButton.addEventListener("click", areYouReady);
