function renderTodos(todos) {
    const todoList = document.querySelector("#todoList");
    todoList.innerHTML = ""; // remove all existing elements
    for (let t of todos) {
        const newLi = document.createElement("li");
        newLi.className = "d-flex justify-content-between list-group-item";

        newLi.innerHTML = `
            <span>${t.name}</span>
            <div>
                <span class="badge text-bg-primary">${t.urgency}</span>
                
                <button class="updateBtn btn btn-primary btn-sm">Update</button>

                <button class="deleteBtn btn btn-danger btn-sm">Delete</button>

            </div>
        `

        // the function in the second parameter is also known as a closure
        newLi.querySelector(".deleteBtn").addEventListener("click", function(){
            // a closure is when an annoymous function remember the value of non-local variables
            // and is able to refer to it when it is called
            deleteTodo(todos, t.id);
            renderTodos(todos);
        });

        newLi.querySelector(".updateBtn").addEventListener("click", function(){
            const newName = prompt("New Name", t.name);
            const newUrgency = prompt("New Urgency", t.urgency);
            modifyTodo(todos, t.id, newName, newUrgency );
            renderTodos(todos);
        })

        todoList.appendChild(newLi);
    }
}
// todos is a global variable from `data.js`
renderTodos(todos);

// implement the create button
document.querySelector("#createBtn")
    .addEventListener("click", function(){
        const name = document.querySelector("#name").value;
        const urgency = document.querySelector("#urgency").value;

        addTodo(todos, name, urgency);
        renderTodos(todos);
    })