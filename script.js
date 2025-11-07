const buttonEl = document.getElementById("button-el");
const buttonClearEl = document.getElementById("button-clear-el");
const inputValueEl = document.getElementById("input-value-el");

const showInputValue = document.getElementById("length-input-value");
const showInputValue2 = document.getElementById("length-input-value-2");
const showInputValue3 = document.getElementById("length-input-value-3");
const showInputValue4 = document.getElementById("length-input-value-4");
const showInputValue5 = document.getElementById("length-input-value-5");
const showInputValue6 = document.getElementById("length-input-value-6");

const metersToFeetEl = document.getElementById("meters-to-feet");
const feetToMetersEl = document.getElementById("feet-to-meters");
const litersToGallonsEl = document.getElementById("liters-to-gallons");
const gallonsToLitersEl = document.getElementById("gallons-to-liters");
const kilosToPoundsEl = document.getElementById("kilos-to-pounds");
const poundsToKilosEl = document.getElementById("pounds-to-kilos");

buttonEl.addEventListener("click", function () {
  let baseValue = Number(inputValueEl.value);

  let meterstoFeet = (baseValue * 3.28084).toFixed(2); // meters -> feet
  let feetToMeters = (baseValue * 0.3048).toFixed(2); // feet -> meters
  let litersToGallons = (baseValue * 0.264172).toFixed(2); // liters -> gallons
  let gallonsToLiters = (baseValue * 3.78541).toFixed(2); // gallons -> liters
  let kilosToPounds = (baseValue * 2.20462).toFixed(2); // kilograms -> pounds
  let poundsToKilos = (baseValue * 0.453592).toFixed(2); // pounds -> kilograms

  metersToFeetEl.textContent = meterstoFeet;
  feetToMetersEl.textContent = feetToMeters;

  litersToGallonsEl.textContent = litersToGallons;
  gallonsToLitersEl.textContent = gallonsToLiters;

  kilosToPoundsEl.textContent = kilosToPounds;
  poundsToKilosEl.textContent = poundsToKilos;

  showInputValue.textContent = baseValue;
  showInputValue2.textContent = baseValue;
  showInputValue3.textContent = baseValue;
  showInputValue4.textContent = baseValue;
  showInputValue5.textContent = baseValue;
  showInputValue6.textContent = baseValue;
});

buttonClearEl.addEventListener("click", function () {
  inputValueEl.value = "";

  metersToFeetEl.textContent = "";
  feetToMetersEl.textContent = "";
  litersToGallonsEl.textContent = "";
  gallonsToLitersEl.textContent = "";
  kilosToPoundsEl.textContent = "";
  poundsToKilosEl.textContent = "";

  showInputValue.textContent = "";
  showInputValue2.textContent = "";
  showInputValue3.textContent = "";
  showInputValue4.textContent = "";
  showInputValue5.textContent = "";
  showInputValue6.textContent = "";
});
