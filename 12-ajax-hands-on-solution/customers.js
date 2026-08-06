document.addEventListener("DOMContentLoaded", async function(){
    const response = await axios.get("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/refs/heads/master/users.json");
    console.log(response.data);

    const userList = document.querySelector("#users-list");
    for (let user of response.data.users) {
        const liElement = document.createElement("li");
        liElement.innerHTML = `${user.firstName} ${user.lastName} - ${user.emailAddress} (${user.phoneNumber})`
        userList.appendChild(liElement);
    }
})