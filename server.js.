import express from "express";

const app = express();

app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const OWNER_CHAT_ID = process.env.OWNER_CHAT_ID;

const products = {
  "50": { name: "50 Stars", price: 99 },
  "100": { name: "100 Stars", price: 189 },
  "250": { name: "250 Stars", price: 449 },
  "500": { name: "500 Stars", price: 879 },
  "1000": { name: "1000 Stars", price: 1699 }
};

app.post("/api/order", async (req, res) => {
  try {
    if (!BOT_TOKEN || !OWNER_CHAT_ID) {
      return res.status(500).json({
        error: "Server is not configured"
      });
    }

    const { productId, username } = req.body;
    const product = products[String(productId)];

    if (!product) {
      return res.status(400).json({
        error: "Unknown product"
      });
    }

    const message =
      `⭐ Новый заказ Lentovhik STARS\n\n` +
      `Товар: ${product.name}\n` +
      `Цена: ${product.price} ₽\n` +
      `Покупатель: ${String(username || "Не указан").slice(0, 50)}\n\n` +
      `Статус: ожидает проверки`;

    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: OWNER_CHAT_ID,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      throw new Error("Telegram notification failed");
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Could not create order"
    });
  }
});

app.get("/", (req, res) => {
  res.send("Lentovhik STARS server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
