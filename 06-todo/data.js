
const todos = [
    {
        "id": 1,
        "name": "Feed the dog",
        "urgency": 3
    },
    {
        "id": 2,
        "name": "Clean the car",
        "urgency": 4
    },
    {
        "id": 3,
        "name": "Mow the lawn",
        "urgency": 4
    }
];

/**
 * Create a new todo
 * @param {[{
 *  id: Number,
 *  name: String,
 *  urgency: Number
 * }]} todos Array of all the todo
 * @param {String} name Name of the new todo
 * @param {Number} urgency How urgent from 1 to 5
 */
function addTodo(todos, name, urgency) {
    const newTodo = {
        "id": Math.floor(Math.random() * 100000) + 1,
        "name": name,
        "urgency": parseInt(urgency)
    }
    todos.push(newTodo);
}

function deleteTodo(todos, id) {

    // 1. find the index
    let wantedIndex = -1;
    for (let i = 0; i < todos.length; ++i) {
        if (todos[i].id === id) {
            wantedIndex = i;
            // since all Ids are uniques, there can't be more one todo with the same ID
            // if we found the index, we can just break
            break;
        }
    }

    // null, undefined, false, 0, "", NaN are also falsfy -- they are same as logical false
    if (wantedIndex !== -1) {
        // 2. perform the delete
        todos.splice(wantedIndex, 1);
    } else {
        throw new Error(`Todo with ID ${id} does not exist.`);
    }
}

function modifyTodo(todos, id, newName, newUrgency) {
    const modifedTodo = {
        "id": id,
        "name": newName,
        "urgency": newUrgency
    }

    let indexToReplace = todos.findIndex(function(t){
        return t.id === id;
    });

    todos[indexToReplace] = modifedTodo;
}