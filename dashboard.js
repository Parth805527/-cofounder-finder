const currentUser = getCurrentUser();

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
} else {
  document.getElementById("userName").textContent = currentUser.fullName;
  document.getElementById("sideUserName").textContent = currentUser.fullName;
  document.getElementById("sideUserRole").textContent = currentUser.role;

  const dashboardPhoto = document.getElementById("dashboardPhoto");

  if (currentUser.photo) {
    dashboardPhoto.src = currentUser.photo;
  }
}