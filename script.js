document.addEventListener('DOMContentLoaded', () => {
    // Get all relevant elements from the DOM
    const userDataContainer = document.getElementById('userDataContainer');
    const reloadBtn = document.getElementById('reloadBtn');
    const errorMessageDiv = document.getElementById('error-message');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const searchInput = document.getElementById('searchInput');
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');

    // API endpoint URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // Global variable to store the fetched users
    let allUsers = [];

    // Function to display a user-friendly error message
    const displayError = (message) => {
        userDataContainer.innerHTML = ''; // Clear previous data
        errorMessageDiv.textContent = message;
        loadingIndicator.style.display = 'none';
        reloadBtn.style.display = 'block';
    };

    // Function to render the users on the page
    const renderUsers = (usersToRender) => {
        userDataContainer.innerHTML = ''; // Clear previous data
        errorMessageDiv.textContent = ''; // Clear any previous errors

        if (usersToRender.length === 0) {
            userDataContainer.innerHTML = '<p class="no-results">No users found.</p>';
            return;
        }

        usersToRender.forEach(user => {
            const userCard = document.createElement('div');
            userCard.classList.add('user-card');

            // Build the card content with improved layout and icons
            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p class="username">@${user.username}</p>
                <div class="user-card-info">
                    <p><i class="fas fa-envelope"></i> ${user.email}</p>
                    <p><i class="fas fa-phone"></i> ${user.phone}</p>
                    <p><i class="fas fa-building"></i> ${user.company.name}</p>
                </div>
                <div class="address">
                    <p><i class="fas fa-map-marker-alt"></i> ${user.address.street}, ${user.address.suite}, ${user.address.city}</p>
                </div>
            `;

            userDataContainer.appendChild(userCard);
        });
    };

    // Main function to fetch data from the API
    const fetchUsers = async () => {
        // Show loading state
        userDataContainer.innerHTML = '';
        errorMessageDiv.textContent = '';
        loadingIndicator.style.display = 'flex';
        reloadBtn.style.display = 'none';

        try {
            // Fetch the data from the API
            const response = await fetch(apiUrl);

            // Check if the response was successful
            if (!response.ok) {
                // If not, throw an error with the status text
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Parse the JSON data
            allUsers = await response.json();

            // Render the fetched users and hide loading state
            renderUsers(allUsers);
            loadingIndicator.style.display = 'none';
            reloadBtn.style.display = 'block';

        } catch (error) {
            // Catch and handle any errors during the fetch or parsing process
            console.error('Error fetching user data:', error);
            displayError('Failed to fetch user data. Please check your internet connection and try again.');
        }
    };

    // Function to filter users based on search input
    const filterUsers = () => {
        const searchText = searchInput.value.toLowerCase();
        const filteredUsers = allUsers.filter(user => {
            return user.name.toLowerCase().includes(searchText) || user.email.toLowerCase().includes(searchText);
        });
        renderUsers(filteredUsers);
    };

    // Function to toggle between grid and list view
    const toggleView = (view) => {
        if (view === 'grid') {
            userDataContainer.classList.remove('user-list-view');
            userDataContainer.classList.add('user-cards-grid');
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
        } else {
            userDataContainer.classList.remove('user-cards-grid');
            userDataContainer.classList.add('user-list-view');
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
        }
    };

    // Add event listeners for the new features
    reloadBtn.addEventListener('click', fetchUsers);
    searchInput.addEventListener('input', filterUsers);
    gridViewBtn.addEventListener('click', () => toggleView('grid'));
    listViewBtn.addEventListener('click', () => toggleView('list'));

    // Fetch user data on initial page load
    fetchUsers();
});