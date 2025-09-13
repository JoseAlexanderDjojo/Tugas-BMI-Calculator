var age = document.getElementById("age");
var height = document.getElementById("height");
var weight = document.getElementById("weight");
var male = document.getElementById("m");
var female = document.getElementById("f");
let resultArea = document.querySelector(".comment");

var modal = document.getElementById("myModal");
var modalText = document.getElementById("modalText");
var span = document.getElementsByClassName("close")[0];

function calculate() {
  if (age.value=='' || height.value=='' || weight.value=='' || (!male.checked && !female.checked)) {
    modal.style.display = "flex";
    modalText.innerHTML = `⚠️ All fields are required!`;
  } else {
    countBmi();
  }
}

function countBmi(){
  var bmi = Number(weight.value) / ((Number(height.value)/100) ** 2);
  var result = '';

  if(bmi < 18.5){
    result = 'Underweight';
  } else if(bmi <= 24.9){
    result = 'Healthy';
  } else if(bmi <= 29.9){
    result = 'Overweight';
  } else if(bmi <= 34.9){
    result = 'Obese';
  } else {
    result = 'Extremely Obese';
  }

  resultArea.style.display = "block";
  document.querySelector(".comment").innerHTML = `You are <span id="comment">${result}</span>`;
  document.querySelector("#result").innerHTML = bmi.toFixed(2);
}

span.onclick = function() {
  modal.style.display = "none";
}
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
