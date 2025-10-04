// Fungsi untuk menampilkan halaman tertentu
function showClip(clipNumber) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.clip').forEach(clip => {
        clip.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    document.getElementById(`clip${clipNumber}`).classList.add('active');
}

// Fungsi untuk memainkan suara dan menampilkan halaman
function playSoundAndShowClip(clipNumber) {
    const audio = document.getElementById('clickSound');
    audio.play();
    
    // Tunggu sebentar agar suara terdengar sebelum pindah halaman
    setTimeout(() => {
        showClip(clipNumber);
    }, 300);
}

// Fungsi untuk menampilkan/menyembunyikan nomor
function toggleNumber(elementId) {
    const numberElement = document.getElementById(elementId);
    numberElement.classList.toggle('revealed');
    
    // Ubah teks tombol jika perlu
    const button = event.target;
    if (numberElement.classList.contains('revealed')) {
        button.textContent = 'Sembunyikan';
    } else {
        if (elementId === 'dana-number') {
            button.textContent = 'Click Untuk melihat no dana';
        } else if (elementId === 'gopay-number') {
            button.textContent = 'Click Untuk melihat no gopay';
        }
    }
}

// Fungsi untuk mengubah ukuran QRIS
function toggleQrisSize() {
    const modal = document.getElementById('qrisModal');
    modal.style.display = 'block';
}

// Fungsi untuk menutup modal
function closeModal() {
    const modal = document.getElementById('qrisModal');
    modal.style.display = 'none';
}

// Tutup modal jika mengklik di luar gambar
window.onclick = function(event) {
    const modal = document.getElementById('qrisModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Pastikan halaman pertama yang ditampilkan
    showClip(1);
    
    // Tambahkan event listener untuk tombol next di halaman 1
    const nextBtn = document.querySelector('#clip1 .next-btn button');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            showClip(2);
        });
    }
});