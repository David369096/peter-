document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const body = document.body;
    const icon = themeToggleBtn.querySelector("i");

    // Check for saved theme preference in the browser's local storage
    const currentTheme = localStorage.getItem("theme");
    
    // Apply light mode if that was the user's last saved preference
    if (currentTheme === "light") {
        body.classList.add("light-mode");
        icon.classList.replace("fa-moon", "fa-sun");
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener("click", () => {
        body.classList.toggle("light-mode");
        
        // Update icon and save preference
        if (body.classList.contains("light-mode")) {
            localStorage.setItem("theme", "light");
            icon.classList.replace("fa-moon", "fa-sun");
        } else {
            localStorage.setItem("theme", "dark");
            icon.classList.replace("fa-sun", "fa-moon");
        }
    });
});