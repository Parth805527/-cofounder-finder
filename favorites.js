const currentUser = getCurrentUser();
const favoritesContainer = document.getElementById("favoritesContainer");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getIdeas() {
  return JSON.parse(localStorage.getItem("ideas")) || [];
}

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites_" + currentUser.id)) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem("favorites_" + currentUser.id, JSON.stringify(favorites));
}

function displayFavorites() {
  const ideas = getIdeas();
  const favorites = getFavorites();

  const savedIdeas = ideas.filter(function (idea) {
    return favorites.includes(idea.id);
  });

  favoritesContainer.innerHTML = "";

  if (savedIdeas.length === 0) {
    favoritesContainer.innerHTML = `
      <div class="empty-msg">
        <h3>No saved ideas yet</h3>
        <p>Go to Browse Ideas and save interesting startup ideas.</p>
      </div>
    `;
    return;
  }

  savedIdeas.forEach(function (idea) {
    const card = document.createElement("div");
    card.className = "idea-card";

    card.innerHTML = `
      <span class="badge">${idea.category}</span>
      <h3>${idea.title}</h3>
      <p><strong>Founder:</strong> ${idea.founderName}</p>
      <p><strong>Looking For:</strong> ${idea.lookingFor}</p>
      <p><strong>Stage:</strong> ${idea.stage}</p>

      <div class="card-buttons">
        <a href="idea-detail.html?id=${idea.id}" class="view-btn">View</a>
        <button class="remove-btn" onclick="removeFavorite(${idea.id})">Remove</button>
      </div>
    `;

    favoritesContainer.appendChild(card);
  });
}

function removeFavorite(ideaId) {
  let favorites = getFavorites();

  favorites = favorites.filter(function (id) {
    return id !== ideaId;
  });

  saveFavorites(favorites);
  displayFavorites();
}

displayFavorites();