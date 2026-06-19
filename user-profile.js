const currentUser = getCurrentUser();
const profileContainer = document.getElementById("profileContainer");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getUserIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function getIdeas() {
  return JSON.parse(localStorage.getItem("ideas")) || [];
}

function displayUserProfile() {
  const userId = getUserIdFromURL();
  const users = getUsers();
  const ideas = getIdeas();

  const user = users.find(function (item) {
    return item.id === userId;
  });

  const profile = JSON.parse(localStorage.getItem("profile_" + userId));

  if (!user) {
    profileContainer.innerHTML = `
      <div class="empty-msg">
        <h3>User not found</h3>
        <p>This founder profile does not exist.</p>
      </div>
    `;
    return;
  }

  const userIdeas = ideas.filter(function (idea) {
    return idea.founderId === userId;
  });

  profileContainer.innerHTML = `
    <div class="profile-card">
      <div class="profile-header">
        <img src="${profile?.photo || user.photo || 'images/default-user.png'}" alt="Profile Photo">

        <div>
          <h2>${profile?.fullName || user.fullName}</h2>
          <p>${profile?.role || user.role}</p>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-box">
          <h4>Location</h4>
          <p>${profile?.location || "Not mentioned"}</p>
        </div>

        <div class="info-box">
          <h4>Experience</h4>
          <p>${profile?.experience || "Not mentioned"}</p>
        </div>

        <div class="info-box">
          <h4>Skills</h4>
          <p>${profile?.skills || "Not mentioned"}</p>
        </div>

        <div class="info-box">
          <h4>Portfolio</h4>
          <p>
            ${
              profile?.portfolio
                ? `<a href="${profile.portfolio}" target="_blank">Visit Portfolio</a>`
                : "Not mentioned"
            }
          </p>
        </div>

        <div class="info-box">
          <h4>GitHub</h4>
          <p>
            ${
              profile?.github
                ? `<a href="${profile.github}" target="_blank">View GitHub</a>`
                : "Not mentioned"
            }
          </p>
        </div>

        <div class="info-box">
          <h4>LinkedIn</h4>
          <p>
            ${
              profile?.linkedin
                ? `<a href="${profile.linkedin}" target="_blank">View LinkedIn</a>`
                : "Not mentioned"
            }
          </p>
        </div>
      </div>

      <div class="bio-section">
        <h3>Bio</h3>
        <p>${profile?.bio || "No bio added yet."}</p>
      </div>
    </div>

    <h2 class="section-title">Startup Ideas Posted</h2>

    <div class="ideas-grid" id="userIdeasGrid"></div>
  `;

  const userIdeasGrid = document.getElementById("userIdeasGrid");

  if (userIdeas.length === 0) {
    userIdeasGrid.innerHTML = `
      <div class="empty-msg">
        <h3>No ideas posted yet</h3>
      </div>
    `;
    return;
  }

  userIdeas.forEach(function (idea) {
    const card = document.createElement("div");
    card.className = "idea-card";

    card.innerHTML = `
      <h3>${idea.title}</h3>
      <p><strong>Category:</strong> ${idea.category}</p>
      <p><strong>Looking For:</strong> ${idea.lookingFor}</p>
      <p><strong>Stage:</strong> ${idea.stage}</p>
      <a href="idea-detail.html?id=${idea.id}">View Idea</a>
    `;

    userIdeasGrid.appendChild(card);
  });
}

displayUserProfile();