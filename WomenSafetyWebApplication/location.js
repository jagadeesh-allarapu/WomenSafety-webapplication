document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".message-form");
    const submitButton = document.querySelector("input[type='submit']");
    const shareLocationButton = document.getElementById("shareLocationBtn");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Prevent the form from submitting normally
        
        // Display success message
        const successMessage = document.createElement("p");
        successMessage.textContent = "Location shared successfully!";
        successMessage.style.color = "green";
        document.querySelector(".container").appendChild(successMessage);

        // Disable form elements
        Array.from(form.elements).forEach((element) => {
            element.disabled = true;
        });

        // Disable the "Share Location" button
        shareLocationButton.disabled = true;

        // Optional: If you want to reset the form after a delay
        // setTimeout(() => {
        //     form.reset();
        //     Array.from(form.elements).forEach((element) => {
        //         element.disabled = false;
        //     });
        //     shareLocationButton.disabled = false;
        //     successMessage.remove();
        // }, 5000); // Reset after 5 seconds
    });
});
