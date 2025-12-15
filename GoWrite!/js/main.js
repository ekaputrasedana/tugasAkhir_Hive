import { initAuth } from "./hive/auth.js";
import { loadFeed } from "./ui/feed.js";
import { showNotification } from "./ui/notifications.js";
import { HIVE_API_ENDPOINTS } from "./utils/constants.js";

// Initialize the application
document.addEventListener("DOMContentLoaded", async () => {
  try {
    // Initialize authentication
    await initAuth();

    // Load main feed
    await loadFeed();

    // Check for existing session
    const username = localStorage.getItem("hive_username");
    if (username) {
      document.getElementById("username").value = username;
    }
  } catch (error) {
    showNotification("Failed to initialize app: " + error.message, "error");
    console.error("Initialization error:", error);
  }
});

// Event listeners
document.getElementById("login-btn").addEventListener("click", handleLogin);
