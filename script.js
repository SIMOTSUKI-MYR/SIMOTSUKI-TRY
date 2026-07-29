// ==============================
// DARK MODE
// ==============================

const darkModeButton = document.getElementById("darkModeButton");

if (darkModeButton) {
    darkModeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
}


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        // Mencegah halaman refresh
        event.preventDefault();

        // Mengambil data dari form
        const nama = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const pesan = document.getElementById("message").value;

        try {

            // Mengirim data ke server Node.js
            const response = await fetch("/send-message", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    nama: nama,
                    email: email,
                    pesan: pesan
                })

            });

            // Mengambil response dari server
            const data = await response.json();

            // Jika berhasil
            if (data.success) {

                alert("Pesan berhasil dikirim!");

                // Mengosongkan form
                contactForm.reset();

            } else {

                alert("Pesan gagal dikirim.");

            }

        } catch (error) {

            console.error("Terjadi error:", error);

            alert("Terjadi kesalahan saat mengirim pesan.");

        }

    });

}


// ==============================
// CEK JAVASCRIPT
// ==============================

console.log("SCRIPT.JS BERHASIL TERHUBUNG!");