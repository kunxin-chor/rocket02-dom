document.querySelector("#buyBtn").addEventListener("click", function () {
    //    const ticketInput = document.querySelector("#ticketInput");
    //    const ticketCount = ticketInput.value;
    // alternaively:
    const adultTicketCount = document.querySelector("#adultTicketInput").value;
    const childrenTicketCount = document.querySelector("#childrenTicketInput").value;
   
   
    // const dayRadios = document.querySelectorAll(`[name="day"]`);
    const dayRadios = document.querySelector(".day-radio:checked");
    const day = dayRadios.value;
    let total = 0;
    if (day === "weekday") {
        total = adultTicketCount * 10 + childrenTicketCount * 6
    } 
    if (day === "weekend") {
        total = adultTicketCount * 15 + childrenTicketCount * 12;
    }
    if (day === "public-holiday") {
        total = adultTicketCount * 20 + childrenTicketCount * 14;
    }

    const outputDiv = document.querySelector("#output")

    outputDiv.innerHTML = "$" + total;
    outputDiv.style.display="block";
})
