const currentUser = getCurrentUser();
const notificationsContainer = document.getElementById("notificationsContainer");

if (!currentUser) {
  alert("Please login first!");
  window.location.href = "login.html";
}

function getNotifications() {
  return JSON.parse(localStorage.getItem("notifications")) || [];
}

function saveNotifications(notifications) {
  localStorage.setItem("notifications", JSON.stringify(notifications));
}

function displayNotifications() {
  const notifications = getNotifications();

  const myNotifications = notifications.filter(function (note) {
    return note.toUserId === currentUser.id;
  });

  notificationsContainer.innerHTML = "";

  if (myNotifications.length === 0) {
    notificationsContainer.innerHTML = `
      <div class="empty-msg">
        <h3>No notifications yet</h3>
        <p>New messages and activity will appear here.</p>
      </div>
    `;
    return;
  }

  myNotifications.forEach(function (note) {
    const card = document.createElement("div");
    card.className = "notification-card";

    card.innerHTML = `
      <div>
        <h3>${note.title}</h3>
        <p>${note.message}</p>
        <p><strong>Date:</strong> ${note.date}</p>
      </div>

      <button onclick="deleteNotification(${note.id})">Clear</button>
    `;

    notificationsContainer.appendChild(card);
  });
}

function deleteNotification(id) {
  let notifications = getNotifications();

  notifications = notifications.filter(function (note) {
    return note.id !== id;
  });

  saveNotifications(notifications);
  displayNotifications();
}

displayNotifications();