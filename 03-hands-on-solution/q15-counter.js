// Student's solution
  function studentSolution() {
     
      const display =  document.querySelector("#countDisplay");
    document.querySelector("#incrementBtn")
        .addEventListener("click", function() {
           display.innerHTML = parseInt(display.innerHTML) + 1;
        })

    document.querySelector("#decrementBtn")
        .addEventListener("click", function() {
           display.innerHTML = parseInt(display.innerHTML) - 1;
        })
  }
  
  // Call the student's solution
  studentSolution();