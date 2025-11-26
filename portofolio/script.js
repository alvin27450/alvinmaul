// Mengambil elemen dari DOM (Document Object Model)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Menambahkan event listener saat tombol hamburger diklik
hamburger.addEventListener('click', () => {
    // Toggle class 'nav-active' pada daftar menu
    navLinks.classList.toggle('nav-active');
    
    // (Opsional) Animasi hamburger menjadi X
    // Anda bisa menambahkan class 'toggle' untuk animasi garis
    // hamburger.classList.toggle('toggle'); 
});

// Fitur tambahan: Menutup menu saat salah satu link diklik
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        // hamburger.classList.remove('toggle');
    });
});