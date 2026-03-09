function notifyMe() {
    // 1. Check if the browser supports the Notification API
    if (!("Notification" in window)) {
        alert("This browser does not support desktop notification");
        return;
    }

    // 2. Check current permission status
    if (Notification.permission === "granted") {
        // Permission already granted, show the notification immediately
        showOneNotification();
    }
    // If permission is 'denied', we can't show a notification unless the user changes browser settings.
}

function showOneNotification() {
    const title = "Oh Notification!";
    const options = {
        body: "There's A Notification To In Html!",
    };
    
    // Create and display the notification
    new Notification(title, options);
    alert("Notification shown! It will only appear once.");
}
