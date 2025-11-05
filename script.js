const form = document.querySelector("form");
const result = document.getElementById("results");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);

  if (!height || !weight) {
    result.innerHTML = "Please enter valid values!";
    return;
  }

  const bmi = (weight / ((height * height) / 10000)).toFixed(2);
 
 let category = "";
if (bmi < 18.6) {
  category = "Under Weight";
} else if (bmi >= 18.6 && bmi <= 24.9) {
  category = "Normal Range";
} else {
  category = "Overweight";
}
result.innerHTML = `${bmi} <small>(${category})</small>`;
});
