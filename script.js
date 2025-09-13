const API_URL = "https://jsonplaceholder.typicode.com";

    // 1
    document.getElementById("postForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const newPost = {
        userId: document.getElementById("userId").value,
        title: document.getElementById("title").value,
        body: document.getElementById("body").value,
      };

      try {
        const res = await fetch(`${API_URL}/posts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPost),
        });
        const data = await res.json();
        document.getElementById("postResponse").innerText = 
          "Пост создан: " + JSON.stringify(data, null, 2);
      } catch (err) {
        console.error("Ошибка:", err);
      }
    });

    // 2
    document.getElementById("loadPosts").addEventListener("click", async () => {
      try {
        const res = await fetch(`${API_URL}/posts?_limit=5`);
        const posts = await res.json();
        const container = document.getElementById("postsContainer");
        container.innerHTML = "";

        posts.forEach(post => {
          const div = document.createElement("div");
          div.className = "post";
          div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <button onclick="deletePost(${post.id}, this)">Удалить</button>
          `;
          container.appendChild(div);
        });
      } catch (err) {
        console.error("Ошибка:", err);
      }
    });

    // 3
    async function deletePost(id, button) {
      try {
        await fetch(`${API_URL}/posts/${id}`, { method: "DELETE" });
        button.parentElement.remove(); 
        console.log(`Пост ${id} удалён`);
      } catch (err) {
        console.error("Ошибка:", err);
      }
    }

    // 4
    document.getElementById("updateUserForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const userId = document.getElementById("updateUserId").value;
      const updatedUser = {
        name: document.getElementById("updateName").value,
        email: document.getElementById("updateEmail").value,
      };

      try {
        const res = await fetch(`${API_URL}/users/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedUser),
        });
        const data = await res.json();
        document.getElementById("userResponse").innerText =
          "Пользователь обновлен: " + JSON.stringify(data, null, 2);
      } catch (err) {
        console.error("Ошибка:", err);
      }
    });