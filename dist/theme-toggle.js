// Get the toggle button and the HTML element
const toggleButton = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

// Load the saved theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  htmlElement.classList.toggle("dark", savedTheme === "dark");
}

// Add event listener to toggle the theme
toggleButton.addEventListener("click", () => {
  const isDarkMode = htmlElement.classList.toggle("dark");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
});