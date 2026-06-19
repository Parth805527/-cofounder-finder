const themeButton = document.querySelector(".theme-btn");

function applyTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");

    if (themeButton) {
      themeButton.textContent = "☀️ Light Mode";
    }
  } else {
    document.body.classList.remove("dark-mode");

    if (themeButton) {
      themeButton.textContent = "🌙 Dark Mode";
    }
  }
}

function toggleTheme() {
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }

  applyTheme();
}

applyTheme();