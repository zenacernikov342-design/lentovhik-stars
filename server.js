const express = require("express");
const app = express();

app.use(express.json());
const path = require("path");
app.use(express.static(__dirname));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/test", (req, res) => {
  res.send("LENTOVHIK SERVER WORKS!");
});
app.post("/api/order", async (req, res) => {
  try {
    const { product, amount, username, contact } = req.body;

    if (!product || !username || !contact) {
      return res.status(400).json({
        error: "Заполни все поля"
      });
    }

    const token = process.env.BOT_TOKEN;
    const chatId = process.env.CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({
        error: "Магазин ещё не настроен"
      });
    }

    const message =
      "🛒 НОВЫЙ ЗАКАЗ\n\n" +
      "Товар: " + product + "\n" +
      "Количество: " + (amount || "Не указано") + "\n" +
      "Telegram: " + username + "\n" +
      "Контакт: " + contact;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    if (!response.ok) {
      throw new Error("Telegram error");
    }

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({
      error: "Не удалось отправить заказ"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Lentovhik Stars started");
});
