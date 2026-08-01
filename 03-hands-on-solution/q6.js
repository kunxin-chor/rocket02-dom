// Student's solution
  function studentSolution() {
    // Select and return the <p> element with class 'special'
    // let specialParagraph = document.querySelector("p.special");

    let paragraphs = document.getElementsByTagName("p");
    let specialParagraph = null;
    for (let p of paragraphs) {
      if (p.classList.contains("special")) {
        specialParagraph = p;
        break;
      }
     }


    return specialParagraph;
  }
  
  // Call the student's solution
  studentSolution();