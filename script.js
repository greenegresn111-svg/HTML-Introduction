function toggleSocials() {
    const socials = document.getElementById("socials");
    const button = document.getElementById("toggle_socials_button");
    
    // Toggle the display of the socials section and change button text
    if (socials.style.display === "none") {
        socials.style.display = "block";
        button.textContent = "Hide Socials";
    } else {
        socials.style.display = "none";
        button.textContent = "Show Socials";
    }
}