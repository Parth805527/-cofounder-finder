const currentUser = getCurrentUser();

if(currentUser){

const messages =
JSON.parse(localStorage.getItem("messages")) || [];

const notifications =
JSON.parse(localStorage.getItem("notifications")) || [];

const myMessages =
messages.filter(msg => msg.toUserId === currentUser.id);

const myNotifications =
notifications.filter(note => note.toUserId === currentUser.id);

const messageCount =
document.getElementById("messageCount");

const notificationCount =
document.getElementById("notificationCount");

if(messageCount){
messageCount.textContent = myMessages.length;
}

if(notificationCount){
notificationCount.textContent = myNotifications.length;
}

}