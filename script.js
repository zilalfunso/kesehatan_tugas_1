// Tunggu hingga seluruh konten DOM dimuat
document.addEventListener('DOMContentLoaded', function() {

    // ==== FUNGSI MENU HAMBURGER ====
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        // Toggle class 'active' pada nav-links
        navLinks.classList.toggle('active');

        // Ganti ikon hamburger menjadi 'X' dan sebaliknya
        const icon = menuToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Menutup menu saat link di-klik (opsional, tapi bagus untuk UX)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });


    // ==== FUNGSI VALIDASI FORM SEDERHANA ====
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', function(event) {
        // Hentikan pengiriman form default
        event.preventDefault(); 

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name === '' || email === '' || message === '') {
            // Cek jika ada field yang kosong
            alert('Mohon isi semua field yang wajib diisi.');
        } else {
            // Simulasi pengiriman berhasil
            alert('Pesan Anda telah terkirim! Terima kasih telah menghubungi kami.');
            // Kosongkan form setelah berhasil
            contactForm.reset();
        }
    });

});