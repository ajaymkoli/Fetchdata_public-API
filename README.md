# Dynamic User Data Dashboard

This project is a modern, responsive web application that fetches and displays user data from a public API. It's a great demonstration of using the **Fetch API** in JavaScript to handle asynchronous data, as well as creating an interactive and user-friendly interface with HTML and CSS.

### 🎯 Objective

The main goal of this task is to showcase proficiency in front-end development by building a dynamic webpage that can:
1. Fetch data from an external source.
2. Process and display that data in a structured, readable format.
3. Provide interactive features like searching and view toggling.
4. Handle potential network or API errors gracefully.

---

### ✨ Features

- **Dynamic Data Fetching**: Uses the JavaScript `Fetch API` to asynchronously retrieve a list of users from `https://jsonplaceholder.typicode.com/users`.
- **Responsive & Modern Design**: The interface features a sleek, professional dark theme and is optimized for both desktop and mobile screens.
- **Enhanced User Cards**: Each user card has a clean layout with prominent user details, including a username and contact info with dedicated icons for better readability.
- **Interactive Search**: Users can filter the displayed data in real-time by searching for a user's name or email.
- **View Toggling**: A toggle button allows users to switch between a clean card-based grid view and a more condensed list view.
- **Loading State**: An animated spinner provides visual feedback while the data is being loaded.
- **Error Handling**: A clear error message is displayed if the API call fails (e.g., due to a network error).
- **Reload Button**: A dedicated button allows users to easily re-fetch the data.

---

### ⚙️ Getting Started

To run this project locally, simply clone the repository and open the `index.html` file in your web browser. All the logic is handled on the client side with HTML, CSS, and vanilla JavaScript, so no server is required.

---

### 📂 File Structure

- `index.html`: The main HTML file containing the structure of the dashboard, including the search bar, view toggles, and data container.
- `style.css`: The CSS file that provides a modern dark theme and styles for all the new features.
- `script.js`: The JavaScript file containing all the logic for fetching data, filtering, toggling views, and handling errors.

### OUTPUT

#### Dashboard
![Dashboard](output/dashboard.png);

#### Toggle view
![List View](output/listView.png);

#### Search functionality
![Search](output/search.png);
