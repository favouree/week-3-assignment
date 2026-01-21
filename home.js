const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chatHistory = document.getElementById("chatHistory");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (input.value.trim() === "") {
    return;
  }

  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", "user-message");
  messageDiv.textContent = input.value;

    chatHistory.appendChild(messageDiv);

      chatHistory.scrollTop = chatHistory.scrollHeight;

        input.value = "";
});
