// EIPO
// E - event: when the button is clicked
const button = document.querySelector("#calculateBtn");
button.addEventListener("click", function () {
    // I - input
    // When working with DOM - select and then manipulate
    const weightInput = document.querySelector("#weightInput");
    // use .value to extract out whatever is inside the input box
    const weight = weightInput.value;
    console.log("Weight =", weight);

    const heightInput = document.querySelector("#heightInput");
    const height = heightInput.value;

    // P - processing: formula/algo etc.
    const bmi = weight/height**2;
    // O - output
    const resultDiv = document.querySelector("#result");
    resultDiv.innerHTML="Your BMI is " + bmi;
})

