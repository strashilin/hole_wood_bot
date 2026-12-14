const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

let item = "";
let selectedBtn = null;

const sendButton = document.getElementById("sendButton");
const summary = document.getElementById("summary");

function updateSummary() {
  summary.replaceChildren();
  const p = document.createElement("p");
  if (item) {
    p.textContent = "Выбрано: " + item;
  } else {
    p.textContent = "Нажми на кнопку — бот попросит имя или дату.";
  }
  summary.appendChild(p);
  sendButton.disabled = !item;
}

document.querySelectorAll(".btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    item = btn.getAttribute("data-value");
    updateSummary();
  });
});

sendButton.addEventListener("click", function () {
  if (!item) return;
  if (tg) {
    tg.sendData(item);
    tg.close();
  } else {
    alert("Открой страницу через Telegram.");
    console.log("payload:", item);
  }
});

updateSummary();
