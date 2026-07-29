require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

console.log("Chat ID:", process.env.CHAT_ID);
// Agar server bisa membaca data JSON
app.use(express.json());

// Menjadikan folder project sebagai folder website
app.use(express.static(__dirname));

// Halaman utama
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/send-message", async function(req, res) {

    const { nama, email, pesan } = req.body;

    console.log("Pesan diterima dari website:");
    console.log("Nama:", nama);
    console.log("Email:", email);
    console.log("Pesan:", pesan);

    const botToken = process.env.BOT_TOKEN;
    const chatId = process.env.CHAT_ID;

    const telegramMessage =
        "📩 PESAN BARU DARI WEBSITE\n\n" +
        "👤 Nama: " + nama + "\n" +
        "📧 Email: " + email + "\n\n" +
        "💬 Pesan:\n" + pesan;

    try {

        const response = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    chat_id: chatId,
                    text: telegramMessage
                })
            }
        );

        const data = await response.json();

        console.log("Respons Telegram:", data);

        if (data.ok) {

            res.json({
                success: true,
                message: "Pesan berhasil dikirim ke Telegram!"
            });

        } else {

            res.status(500).json({
                success: false,
                message: "Gagal mengirim pesan ke Telegram."
            });

        }

    } catch (error) {

        console.error("Error Telegram:", error);

        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan server."
        });

    }

});

app.listen(PORT, function() {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});