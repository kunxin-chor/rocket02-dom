document.querySelector("#calculateBtn")
    .addEventListener("click", function(){
        const selectedServiceCheckboxes = document.querySelectorAll(
            `input[name="services"]:checked`
        );
        // known as array mapping
        const selectedServices = [];
        for (let checkbox of selectedServiceCheckboxes) {
            selectedServices.push(checkbox.value);
        }

        // const selectedServices = [];
        // selectedServiceCheckboxes.forEach(function(checkbox){
        //     selectedServices.push(checkbox.value);
        // })

        // selectedServices = Array.from(selectedServiceCheckboxes).map(function(checkbox){
        //     return checkbox.value;
        // })

        const country = document.querySelector("#countrySelect").value;

        console.log(selectedServices, country);
    })