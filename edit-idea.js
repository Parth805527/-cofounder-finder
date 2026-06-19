const currentUser = getCurrentUser();
const editForm = document.querySelector(".edit-form");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getIdeas() {
  return JSON.parse(localStorage.getItem("ideas")) || [];
}

function saveIdeas(ideas) {
  localStorage.setItem("ideas", JSON.stringify(ideas));
}

function getIdeaIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

const ideaId = getIdeaIdFromURL();
let ideas = getIdeas();

let idea = ideas.find(function (item) {
  return item.id === ideaId;
});

if (!idea) {
  alert("Idea not found!");
  window.location.href = "my-ideas.html";
}

if (idea.founderId !== currentUser.id) {
  alert("You can edit only your own ideas!");
  window.location.href = "my-ideas.html";
}

document.getElementById("title").value = idea.title;
document.getElementById("category").value = idea.category;
document.getElementById("problem").value = idea.problem;
document.getElementById("description").value = idea.description;
document.getElementById("lookingFor").value = idea.lookingFor;
document.getElementById("stage").value = idea.stage;
document.getElementById("skills").value = idea.skills || "";
document.getElementById("equity").value = idea.equity || "";

editForm.addEventListener("submit", function (e) {
  e.preventDefault();

  idea.title = document.getElementById("title").value.trim();
  idea.category = document.getElementById("category").value;
  idea.problem = document.getElementById("problem").value.trim();
  idea.description = document.getElementById("description").value.trim();
  idea.lookingFor = document.getElementById("lookingFor").value;
  idea.stage = document.getElementById("stage").value;
  idea.skills = document.getElementById("skills").value.trim();
  idea.equity = document.getElementById("equity").value.trim();
  idea.updatedAt = new Date().toLocaleDateString();

  saveIdeas(ideas);

  alert("Idea updated successfully!");
  window.location.href = "my-ideas.html";
});