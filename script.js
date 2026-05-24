const countdown = document.getElementById("countdown");

const birthdayDate = new Date("May 24, 2026 12:35:00").getTime();

const timer = setInterval(function(){

  const now = new Date().getTime();

  const distance = birthdayDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdown.innerHTML =
  days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";

  if(distance < 0){

    clearInterval(timer);

    countdown.style.display = "none";

    document.getElementById("birthdayContent")
    .classList.remove("hidden");

  }

},1000);

function showSecret(){

  document.getElementById("secretMessage")
  .classList.toggle("hidden");

}

function cutCake(){

  document.getElementById("cake")
  .classList.add("cut");

  alert("Cake Cut Successfully 🎂💖");

}

function blowCandle(){

  document.getElementById("candle")
  .innerHTML = "💨";

  alert("Wish Made Successfully ✨");

}