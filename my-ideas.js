const currentUser = getCurrentUser();
const myIdeasContainer = document.getElementById("myIdeasContainer");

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

function displayMyIdeas() {
  const ideas = getIdeas();

  const myIdeas = ideas.filter(function (idea) {
    return idea.founderId === currentUser.id;
  });

  myIdeasContainer.innerHTML = "";

  if (myIdeas.length === 0) {
    myIdeasContainer.innerHTML = `
      <div class="empty-msg">
        <h3>You have not posted any idea yet</h3>
        <p>Click on Post Idea to share your startup idea.</p>
      </div>
    `;
    return;
  }

  myIdeas.forEach(function (idea) {
    const card = document.createElement("div");
    card.className = "idea-card";

    card.innerHTML = `
      <span class="badge">${idea.category}</span>
      <h3>${idea.title}</h3>
      <p><strong>Looking For:</strong> ${idea.lookingFor}</p>
      <p><strong>Stage:</strong> ${idea.stage}</p>
      <p><strong>Skills:</strong> ${idea.skills || "Not mentioned"}</p>

      <div class="card-buttons">
        <a href="idea-detail.html?id=${idea.id}" class="view-btn">View</a>
        <a href="edit-idea.html?id=${idea.id}" class="edit-btn">Edit</a>
        <button class="delete-btn" onclick="deleteIdea(${idea.id})">Delete</button>
      </div>
    `;

    myIdeasContainer.appendChild(card);
  });
}

function deleteIdea(ideaId) {
  const confirmDelete = confirm("Are you sure you want to delete this idea?");

  if (!confirmDelete) return;

  let ideas = getIdeas();

  ideas = ideas.filter(function (idea) {
    return idea.id !== ideaId;
  });

  saveIdeas(ideas);

  alert("Idea deleted successfully!");
  displayMyIdeas();
}

displayMyIdeas();