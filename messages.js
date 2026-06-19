const currentUser = getCurrentUser();
const messagesContainer = document.getElementById("messagesContainer");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getMessages() {
  return JSON.parse(localStorage.getItem("messages")) || [];
}

function saveMessages(messages) {
  localStorage.setItem("messages", JSON.stringify(messages));
}

function displayMessages() {
  const messages = getMessages();

  const myMessages = messages.filter(function (msg) {
    return msg.toUserId === currentUser.id;
  });

  messagesContainer.innerHTML = "";

  if (myMessages.length === 0) {
    messagesContainer.innerHTML = `
      <div class="empty-msg">
        <h3>No messages yet</h3>
        <p>When someone contacts you, their request will appear here.</p>
      </div>
    `;
    return;
  }

  myMessages.forEach(function (msg) {
    const card = document.createElement("div");
    card.className = "message-card";

    card.innerHTML = `
      <h3>${msg.ideaTitle}</h3>
      <p><strong>From:</strong> ${msg.fromName}</p>
      <p><strong>Message:</strong> ${msg.message}</p>
      <p><strong>Date:</strong> ${msg.date}</p>
      <button onclick="markAsRead(${msg.id})">Mark as Read</button>
    `;

    messagesContainer.appendChild(card);
  });
}

function markAsRead(messageId) {
  let messages = getMessages();

  messages = messages.filter(function (msg) {
    return msg.id !== messageId;
  });

  saveMessages(messages);
  displayMessages();
}

displayMessages();