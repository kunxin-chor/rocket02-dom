// Student's solution
  function studentSolution() {
    // Perform operation based on selected radio button
    const number1 = Number(document.querySelector("#num1").value);
    const number2 = Number(document.querySelector("#num2").value);
    const selectedOperation = document.querySelector("[name='operation']:checked");
    if (selectedOperation.value === "add") {
        return number1 + number2;
    } else if (selectedOperation.value === "multipy") {
        return number1 * number2;
    } else {
        return null;
    }
  }
  
document.querySelector("#calculateBtn")
  .addEventListener("click", function(){
    const result =  studentSolution();
    document.querySelector("#answer").innerText = `<h3>${result}</h3>`
  })

  // Call the student's solution
//   studentSolution();