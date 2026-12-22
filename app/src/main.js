import "./style.css";


function swap(){
  if (document.querySelector("body").classList.contains("casual")) {
    document.querySelector("body").classList.remove("casual");
    document.querySelector("body").classList.add("winter");
    
  } else {
    document.querySelector("body").classList.remove("winter");
    document.querySelector("body").classList.add("casual");
  }
}
swap();

let soundNum = 1;
function swapSound() {
  if (soundNum == 1){ 
  let audio = new Audio("./assets/clicked.mp3");
  audio.play();
  }
  else if (soundNum == 2){
    //dnd
  } 
  else if (soundNum == 3){ 
  let audio = new Audio("./assets/squeak.mp3");
  audio.play();
  }
}

document.querySelector(".swapper").addEventListener("click", swap);
document.querySelector(".swapper").addEventListener("click", swapSound);



const buttonSwapSound = document.querySelector(".swapperMode");
function ButtonSwap(){
  if (document.querySelector(".swapperMode").classList.contains("firTick")) {
    document.querySelector(".swapperMode").classList.remove("firTick");
    document.querySelector(".swapperMode").classList.add("secTick");
    soundNum += 1;
    buttonSwapSound.textContent = "DND";
  }
  else if (document.querySelector(".swapperMode").classList.contains("secTick")) {
    document.querySelector(".swapperMode").classList.remove("secTick");
    document.querySelector(".swapperMode").classList.add("thirTick");
    soundNum += 1;
    buttonSwapSound.textContent = "Squeak";
  }
  else {
    document.querySelector(".swapperMode").classList.remove("thirTick");
    document.querySelector(".swapperMode").classList.add("firTick");
    soundNum -= 2;
    buttonSwapSound.textContent = "Click";
  } 
}

document.querySelector(".swapperMode").addEventListener("click", ButtonSwap);
