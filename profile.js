const currentUser = getCurrentUser();
const profileForm = document.querySelector(".profile-form");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

const profilePreview = document.getElementById("profilePreview");
const profilePhoto = document.getElementById("profilePhoto");

const fullName = document.getElementById("fullName");
const role = document.getElementById("role");
const locationInput = document.getElementById("location");
const experience = document.getElementById("experience");
const skills = document.getElementById("skills");
const bio = document.getElementById("bio");
const linkedin = document.getElementById("linkedin");
const github = document.getElementById("github");
const portfolio = document.getElementById("portfolio");

fullName.value = currentUser.fullName || "";
role.value = currentUser.role || "Founder";

let profilePhotoData = "";

const savedProfile = JSON.parse(localStorage.getItem("profile_" + currentUser.id));

if (savedProfile) {
  locationInput.value = savedProfile.location || "";
  experience.value = savedProfile.experience || "";
  skills.value = savedProfile.skills || "";
  bio.value = savedProfile.bio || "";
  linkedin.value = savedProfile.linkedin || "";
  github.value = savedProfile.github || "";
  portfolio.value = savedProfile.portfolio || "";

  if (savedProfile.photo) {
    profilePreview.src = savedProfile.photo;
    profilePhotoData = savedProfile.photo;
  }
}

profilePhoto.addEventListener("change", function () {
  const file = profilePhoto.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function () {
    profilePhotoData = reader.result;
    profilePreview.src = profilePhotoData;
  };

  reader.readAsDataURL(file);
});

profileForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const profileData = {
    fullName: fullName.value.trim(),
    role: role.value,
    location: locationInput.value.trim(),
    experience: experience.value.trim(),
    skills: skills.value.trim(),
    bio: bio.value.trim(),
    linkedin: linkedin.value.trim(),
    github: github.value.trim(),
    portfolio: portfolio.value.trim(),
    photo: profilePhotoData
  };

  localStorage.setItem("profile_" + currentUser.id, JSON.stringify(profileData));

  currentUser.fullName = profileData.fullName;
  currentUser.role = profileData.role;
  currentUser.photo = profileData.photo;

  saveCurrentUser(currentUser);

  alert("Profile saved successfully!");
});