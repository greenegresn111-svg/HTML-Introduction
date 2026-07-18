function hideSocials() {
    const socials = document.getElementById("socials");
    const button = document.getElementById("toggle_socials_button");
    
    if (socials.style.display === "none") {
        socials.style.display = "block";
        button.textContent = "Hide Socials";
    } else {
        socials.style.display = "none";
        button.textContent = "Show Socials";
    }
}