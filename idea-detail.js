const currentUser = getCurrentUser();
const detailContainer = document.getElementById("detailContainer");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getIdeas() {
  return JSON.parse(localStorage.getItem("ideas")) || [];
}

function getIdeaIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function saveFavorite(ideaId) {
  let favorites = JSON.parse(localStorage.getItem("favorites_" + currentUser.id)) || [];

  if (favorites.includes(ideaId)) {
    alert("Idea already saved!");
    return;
  }

  favorites.push(ideaId);
  localStorage.setItem("favorites_" + currentUser.id, JSON.stringify(favorites));
  alert("Idea saved!");
}

function contactFounder(founderName) {
  alert("Contact request sent to " + founderName + "!");
}

function displayIdeaDetail() {
  const ideaId = getIdeaIdFromURL();
  const ideas = getIdeas();

  const idea = ideas.find(function (item) {
    return item.id === ideaId;
  });

  if (!idea) {
    detailContainer.innerHTML = `
      <div class="empty-msg">
        <h3>Idea not found</h3>
        <p>This idea may have been deleted or does not exist.</p>
      </div>
    `;
    return;
  }

  detailContainer.innerHTML = `
    <div class="detail-card">
      <span class="badge">${idea.category}</span>

      <h2>${idea.title}</h2>

      <div class="detail-grid">
      <div class="info-box">
  <h4>Founder</h4>
  <p>
    <a href="user-profile.html?id=${idea.founderId}">
      ${idea.founderName}
    </a>
  </p>
</div>

        <div class="info-box">
          <h4>Founder Role</h4>
          <p>${idea.founderRole}</p>
        </div>

        <div class="info-box">
          <h4>Looking For</h4>
          <p>${idea.lookingFor}</p>
        </div>

        <div class="info-box">
          <h4>Startup Stage</h4>
          <p>${idea.stage}</p>
        </div>

        <div class="info-box">
          <h4>Required Skills</h4>
          <p>${idea.skills || "Not mentioned"}</p>
        </div>

        <div class="info-box">
          <h4>Equity / Payment</h4>
          <p>${idea.equity || "Not mentioned"}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3>Problem It Solves</h3>
        <p>${idea.problem}</p>
      </div>

      <div class="detail-section">
        <h3>Startup Description</h3>
        <p>${idea.description}</p>
      </div>

      <div class="detail-section">
        <h3>Posted Date</h3>
        <p>${idea.createdAt}</p>
      </div>

      <div class="detail-buttons">
        <button class="save-btn" onclick="saveFavorite(${idea.id})">Save Idea</button>
        <button class="contact-btn" onclick="contactFounder('${idea.founderName}')">Contact Founder</button>
      </div>
    </div>
  `;
}

displayIdeaDetail();

const notifications = JSON.parse(localStorage.getItem("notifications")) || [];

notifications.push({
  id: Date.now(),
  toUserId: idea.founderId,
  title: "New Contact Request",
  message: currentUser.fullName + " contacted you about " + idea.title,
  date: new Date().toLocaleDateString()
});

localStorage.setItem("notifications", JSON.stringify(notifications));