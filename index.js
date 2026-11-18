let allUsers = [];

async function getUsers() {
  
    let loading = document.getElementById("loading");
    let errorMessage = document.getElementById("errorMessage");
    let userCount = document.getElementById("userCount");
    let userList = document.getElementById("userList");


    userList.style.display = "none";
    loading.style.display = "block";
   
    try {

          let response = await fetch("https://jsonplaceholder.typicode.com/users?utm_source=chatgpt.com")

            
            if(!response.ok){
              
              throw new Error ("Something went wrong!")
            }

          

          allUsers = await response.json();


            userList.style.display = "grid";
            // loading.style.display = "none";

            userList.innerHTML = "";

            allUsers.forEach(function(user){
                let div = document.createElement("div");
                div.className = "user-card";

                div.innerHTML = `
                    <h3>${user.name}</h3>
                    <p>${user.email}</p>
                `;

              userList.appendChild(div);
            });

            userCount.textContent = `${allUsers.length} Users`;

        }

      catch (error) {

        errorMessage.style.display = "block";
        errorMessage.textContent = "Unable to load users.";
      }

      finally {
          loading.style.display = "none";
      }
}

getUsers();

function searchUsers() {

    let searchInput = document.getElementById("searchInput");
    let searchValue = searchInput.value.toLowerCase();

    let userList = document.getElementById("userList");
    let userCount = document.getElementById("userCount");

    let filteredUsers = allUsers.filter(function(user) {
        return user.name.toLowerCase().includes(searchValue);
    });

    userList.innerHTML = "";

    filteredUsers.forEach(function(user) {

        let div = document.createElement("div");
        div.className = "user-card";

        div.innerHTML = `
            <h3>${user.name}</h3>
            <p>${user.email}</p>
        `;

        userList.appendChild(div);

    });

    userCount.textContent = `${filteredUsers.length} Users`;
}

document.getElementById("searchInput").addEventListener("input", searchUsers);