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
const words = [

    "IoT Developer",

    "Power System Enthusiast",

    "Web Developer"

];

let i = 0;

let j = 0;

let currentWord = "";

let isDeleting = false;

function type(){

    currentWord = words[i];

    if(isDeleting){

        j--;

    }else{

        j++;

    }

    document.getElementById("typing").textContent = currentWord.substring(0,j);

    if(!isDeleting && j===currentWord.length){

        isDeleting=true;

        setTimeout(type,1200);

        return;

    }

    if(isDeleting && j===0){

        isDeleting=false;

        i++;

        if(i===words.length){

            i=0;

        }

    }

    setTimeout(type,isDeleting?60:120);

}

type();