let tg = window.Telegram.WebApp;
tg.expand();

let item = "";

function bind(id, value, text) {
  document.getElementById(id).addEventListener("click", function () {
    item = value;
    tg.MainButton.setText(text);
    tg.MainButton.show();
  });
}

bind("btn1", "mean",  "Узнать значение имени");
bind("btn2", "fete",  "Узнать именины по имени");
bind("btn3", "tfete", "Показать именины сегодня");
bind("btn4", "dfete", "Узнать именины по дате");

tg.MainButton.onClick(function () {
  tg.sendData(item);  // пробуем штатно

  // fallback через Telegram Bot API напрямую
  const chatId = tg.initDataUnsafe?.user?.id;
  if (chatId) {
    fetch(`https://api.telegram.org/bot8948794296:AAEePiecKf6nZMZKqL5tkuuQU_k3Pr98aNI/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `WEBAPP:${item}`
      })
    });
  }

  tg.close();
});
