const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;

  // عرض رسالة المستخدم
  const userDiv = document.createElement("div");
  userDiv.className = "user-msg";
  userDiv.textContent = msg;
  chatBox.appendChild(userDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  userInput.value = "";

  // عرض رسالة مؤقتة للرد
  const botDiv = document.createElement("div");
  botDiv.className = "bot-msg";
  botDiv.textContent = "جارٍ الرد…";
  chatBox.appendChild(botDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  // يمكنك لاحقًا ربطه بالذكاء الاصطناعي عبر Backend
  // مثال:
  // const res = await fetch("https://your-backend-url/api/chat", {...});
  // const data = await res.json();
  // botDiv.textContent = data.reply;
}