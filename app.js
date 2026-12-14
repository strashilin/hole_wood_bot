let tg = window.Telegram.WebApp;
tg.expand();
tg.MainButton.textColor = "#FFFFFF";
tg.MainButton.color = "#2cab37";

let item = "";

function bind(id, value, text) {
  document.getElementById(id).addEventListener("click", function () {
    if (tg.MainButton.isVisible) {
      tg.MainButton.hide();
    } else {
      tg.MainButton.setText(text);
      item = value;
      tg.MainButton.show();
    }
  });
}

bind("btn1", "mean",  "Узнать значение имени");
bind("btn2", "fete",  "Узнать именины по имени");
bind("btn3", "tfete", "Показать именины сегодня");
bind("btn4", "dfete", "Узнать именины по дате");

Telegram.WebApp.onEvent("mainButtonClicked", function () {
  tg.sendData(item);
});