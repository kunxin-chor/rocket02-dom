const workouts = [
    // we use the example to define the "shape" of the data
    {
        "id": 1,
        "exercise": "bench press",
        "duration": 10,
        "intensity": "medium"
    },
    {
        "id": 2,
        "exercise": "inclined walk",
        "duration": 45,
        "intensity": "low"
    },
    {
        "id": 3,
        "exercise": "chin up",
        "duration": 10,
        "intensity": "high"
    }
]

// create a function that can add a new
// workout to the workous array
function addWorkout(workouts, exercise, duration, intensity) {

    // validation
    if (duration <= 0) {
        // tells NodeJS has been error
        throw new Error("Duration must be at least 1");
    }

    if (intensity !== "low" && intensity !== "medium" && intensity !== "high") {
        throw new Error("Wrong value for intensity");
    }

    // empty string is a falsly value, if ("") --> if (false)
    if (!exercise) {
        throw new Error("Execrcise is not defined");
    }

    const newWorkout = {
        "id": Math.floor(Math.random() * 100000) + 1,
        "exercise": exercise,
        "duration": duration,
        "intensity": intensity

    }
    workouts.push(newWorkout);
}

function deleteWorkout(workouts, id) {

    // we are using the splice function -- needs index
    const indexToDelete = workouts.findIndex(function (workout) {
        return workout.id === id
    });

    workouts.splice(indexToDelete, 1);
}


function updateWorkout(workouts, id, exercise, duration, intensity) {

    // validation
    if (duration <= 0) {
        // tells NodeJS has been error
        throw new Error("Duration must be at least 1");
    }

    if (intensity !== "low" && intensity !== "medium" && intensity !== "high") {
        throw new Error("Wrong value for intensity");
    }

    // empty string is a falsly value, if ("") --> if (false)
    if (!exercise) {
        throw new Error("Execrcise is not defined");
    }

    // two ways to do an update - PATCH and REPLACE ("PUT")
    // usually, we assume REPLACE
    const modifiedWorkout = {
        "id": id, // keep id the same
        "exercise": exercise,
        "duration": duration,
        "intensity": intensity
    }

    const existingIndex = workouts.findIndex(function (workout) {
        return workout.id === id;
    })

    // check if the id really exists in the workouts array first
    if (existingIndex !== -1) {
        workouts[existingIndex] = modifiedWorkout;
    }

}