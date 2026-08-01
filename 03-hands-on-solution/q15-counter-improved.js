// Student's solution
function studentSolution() {

    let number = 0;
    const display = document.querySelector("#countDisplay");
    function updateDisplay() {
        display.innerHTML = number;
    }

    document.querySelector("#incrementBtn")
        .addEventListener("click", function () {
            number++;
            updateDisplay();
        })

    document.querySelector("#decrementBtn")
        .addEventListener("click", function () {
            number--;
            updateDisplay();
        })
}

// Call the student's solution
studentSolution();