function toggleEdit() {
    const formElements = document.querySelectorAll("#profileForm input, #profileForm textarea");
    const editButton = document.getElementById("editButton");
    const saveButton = document.getElementById("saveButton");

    // Toggle between enabling and disabling the input fields
    formElements.forEach(element => element.disabled = !element.disabled);

    // Toggle visibility of the buttons
    if (saveButton.style.display === "none") {
        saveButton.style.display = "block";
        editButton.style.display = "none";
    } else {
        saveButton.style.display = "none";
        editButton.style.display = "block";
    }
}

// Handle form submission for saving changes
document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    // Here you would typically send the updated profile data to the server
    alert("Profile updated successfully!");

    // Disable fields and toggle button visibility after saving
    toggleEdit();
});
