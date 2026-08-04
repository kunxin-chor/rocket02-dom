document.addEventListener("DOMContentLoaded", function () {

    renderWorkouts();

    function renderWorkouts() {
        const workoutList = document.querySelector("#workoutList");
        workoutList.innerHTML = "";

        for (let eachWorkout of workouts) {
            const liElement = document.createElement('li');
            liElement.className = "list-group-item d-flex justify-content-between"
            liElement.innerHTML = `
                <div>${eachWorkout.exercise}</div>
                <div>
                    <span class="badge text-bg-primary">${eachWorkout.duration} min</span>
                    <span class="badge text-bg-warning">${eachWorkout.intensity}</span>
                </div>
                <div>
                    <button class="deleteBtn btn btn-sm btn-danger">Delete</button>
                    <button class="editBtn btn btn-sm btn-warning">Edit</button>
                </div>
            
            `
            //we call querySelector on any element
            liElement.querySelector(".deleteBtn").addEventListener("click", function(){
                deleteWorkout(workouts, eachWorkout.id);
                renderWorkouts();
            })

            liElement.querySelector(".editBtn").addEventListener("click", function(){
                const newExercise = prompt("Enter new exercise", eachWorkout.exercise);
                const newDuration = prompt("Enter new duration", eachWorkout.duration);
                const newIntensity = prompt("Enter new intensity", eachWorkout.intensity);

                updateWorkout(workouts, eachWorkout.id, newExercise, newDuration, newIntensity);
                renderWorkouts();
            })

            workoutList.appendChild(liElement);
        }

    }

    document.querySelector("#createBtn")
        .addEventListener("click", function(){
            const exercise = document.querySelector("#exercise").value;
            const duration = document.querySelector("#duration").value;
            const selectedIntensityButton = document.querySelector(
                `[name="intensity"]:checked`
            )
            const intensity = selectedIntensityButton.value;

            addWorkout(workouts, exercise, duration, intensity);
            renderWorkouts();

        })

})