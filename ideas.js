import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ideaForm = document.querySelector(".idea-form");
const ideasContainer = document.getElementById("ideasContainer");

let currentUser = null;

onAuthStateChanged(auth, function (user) {
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  currentUser = user;

  if (ideaForm) {
    setupPostIdea();
  }

  if (ideasContainer) {
    displayIdeas();
  }
});

function setupPostIdea() {
  ideaForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const newIdea = {
      founderId: currentUser.uid,
      founderName: currentUser.displayName || currentUser.email,
      founderEmail: currentUser.email,

      title: document.getElementById("title").value.trim(),
      category: document.getElementById("category").value,
      problem: document.getElementById("problem").value.trim(),
      description: document.getElementById("description").value.trim(),
      lookingFor: document.getElementById("lookingFor").value,
      stage: document.getElementById("stage").value,
      skills: document.getElementById("skills").value.trim(),
      equity: document.getElementById("equity").value.trim(),
      createdAt: new Date()
    };

    await addDoc(collection(db, "ideas"), newIdea);

    alert("Startup idea posted successfully!");
    window.location.href = "ideas.html";
  });
}

async function displayIdeas() {
  ideasContainer.innerHTML = "";

  const q = query(collection(db, "ideas"), orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    ideasContainer.innerHTML = `
      <div class="empty-msg">
        <h3>No startup ideas found</h3>
        <p>Post a new startup idea first.</p>
      </div>
    `;
    return;
  }

  querySnapshot.forEach(function (docSnap) {
    const idea = docSnap.data();
    const ideaId = docSnap.id;

    const card = document.createElement("div");
    card.className = "idea-card";

    card.innerHTML = `
      <span class="badge">${idea.category}</span>
      <h3>${idea.title}</h3>
      <p><strong>Founder:</strong> ${idea.founderName}</p>
      <p><strong>Looking For:</strong> ${idea.lookingFor}</p>
      <p><strong>Stage:</strong> ${idea.stage}</p>
      <p><strong>Skills:</strong> ${idea.skills || "Not mentioned"}</p>

      <div class="card-buttons">
        <a href="idea-detail.html?id=${ideaId}" class="view-btn">View</a>
      </div>
    `;

    ideasContainer.appendChild(card);
  });
}