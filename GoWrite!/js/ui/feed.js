import { client } from "../hive/auth.js";
import { showNotification } from "./notifications.js";

export async function loadFeed() {
  try {
    const discussions = await client.database.getDiscussions("trending", {
      tag: "hive-173115",
      limit: 20,
    });

    renderPosts(discussions);
  } catch (error) {
    showNotification("Failed to load feed: " + error.message, "error");
  }
}

function renderPosts(posts) {
  const feedContainer = document.getElementById("posts-feed");
  feedContainer.innerHTML = "";

  posts.forEach((post) => {
    const postElement = document.createElement("div");
    postElement.className = "post-card";
    postElement.innerHTML = `
            <div class="post-header">
                <img src="${getAvatarUrl(post.author)}" alt="${post.author}" class="post-avatar">
                <div class="post-meta">
                    <span class="post-author">@${post.author}</span>
                    <span class="post-date">${formatDate(post.created)}</span>
                </div>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <div class="post-content">${truncateContent(post.body)}</div>
            <div class="post-footer">
                <button class="btn-vote"><i class="fas fa-heart"></i> ${post.stats.total_votes}</button>
                <a href="/post/${post.permlink}" class="btn-read">Read More</a>
            </div>
        `;

    feedContainer.appendChild(postElement);
  });
}
