
/*const apiURL = "https://jsonplaceholder.typicode.com/users";

fetch(apiURL)
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error);
    });
*/




const apiURL = "https://jsonplaceholder.typicode.com/users";
let allUsers = [];
//await new Promise(resolve => setTimeout(resolve, 2000));
//const response = await fetch(apiURL);
//const apiURL = "https://jsonplaceholder.typicode.com/user";
// Fetch users from API
async function fetchUsers() {

    const statusMessage = document.getElementById("status-message");
    const userContainer = document.getElementById("user-container");

    try {

        // Display loading message
        statusMessage.textContent = "Loading users...";
        statusMessage.className = "loading";

        const response = await fetch(apiURL);

        // Check HTTP response
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert response into JSON
        const users = await response.json();

        allUsers = users;

        // Display users
        displayUsers(allUsers);

        // Populate city dropdown
        populateCityFilter(allUsers);

        // Clear status message
        statusMessage.textContent = "";
        statusMessage.className = "";

    }

    catch (error) {

        // Display error message
        statusMessage.textContent =
            "Unable to load users. Please try again.";

        statusMessage.className = "error";

        console.log("Error:", error.message);

    }

    finally {

        // Loading process has finished
        console.log("API request completed.");

    }

}


// Display users
function displayUsers(users) {

    const userContainer = document.getElementById("user-container");

    userContainer.innerHTML = "";

    // Handle empty search results
    if (users.length === 0) {

        userContainer.innerHTML =
            "<p class='no-users'>No users found.</p>";

        return;
    }

    users.forEach(user => {

        const userCard = document.createElement("div");

        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <h3>${user.name}</h3>

            <p><strong>Username:</strong> ${user.username}</p>

            <p><strong>Email:</strong> ${user.email}</p>

            <p><strong>City:</strong> ${user.address.city}</p>

            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        const selectButton = document.createElement("button");
        selectButton.textContent = "Select User";
        selectButton.classList.add("select-button");
        selectButton.addEventListener("click", () => {selectUser(user);});
        userCard.appendChild(selectButton);

        userContainer.appendChild(userCard);

    });

}

// Save selected user
function selectUser(user) {

    localStorage.setItem(
        "selectedUser",
        JSON.stringify(user)
    );

    displaySelectedUser();

}


// Retrieve and display selected user
function displaySelectedUser() {

    const selectedUserData =
        localStorage.getItem("selectedUser");

    const selectedUserContainer =
        document.getElementById("selected-user-container");

    if (selectedUserData === null) {

        selectedUserContainer.innerHTML =
            "<p>No user selected yet.</p>";

        return;
    }

    const selectedUser = JSON.parse(selectedUserData);

    selectedUserContainer.innerHTML = `
        <div class="selected-user-card">

            <h3>${selectedUser.name}</h3>

            <p><strong>Username:</strong> ${selectedUser.username}</p>

            <p><strong>Email:</strong> ${selectedUser.email}</p>

            <p><strong>City:</strong> ${selectedUser.address.city}</p>

            <p><strong>Company:</strong> ${selectedUser.company.name}</p>

        </div>
    `;

}


// Populate city dropdown
function populateCityFilter(users) {

    const cityFilter = document.getElementById("city-filter");

    const cities = [...new Set(
        users.map(user => user.address.city)
    )];

    cities.forEach(city => {

        const option = document.createElement("option");

        option.value = city;
        option.textContent = city;

        cityFilter.appendChild(option);

    });

}


// Search and filter users
function searchAndFilterUsers() {

    const searchValue = document
        .getElementById("search-input")
        .value.toLowerCase();

    const selectedCity = document
        .getElementById("city-filter")
        .value;

    const filteredUsers = allUsers.filter(user => {

        const matchesName = user.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCity =
            selectedCity === "all" ||
            user.address.city === selectedCity;

        return matchesName && matchesCity;

    });

    displayUsers(filteredUsers);

}


// Search event
document
    .getElementById("search-input")
    .addEventListener("input", searchAndFilterUsers);


// Filter event
document
    .getElementById("city-filter")
    .addEventListener("change", searchAndFilterUsers);


// Start application
fetchUsers();

displaySelectedUser();