document.getElementById('downloadBtn').addEventListener('click', function () {
    const url = document.getElementById('videoUrl').value;
    
    if (url === "") {
        alert("Masukkan URL video TikTok terlebih dahulu.");
        return;
    }

    // Fungsi untuk mengambil video dari URL TikTok (Contoh: menggunakan API atau server)
    fetch(`https://api.somedownloader.com/download?url=${encodeURIComponent(url)}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const videoUrl = data.videoUrl;  // URL video tanpa watermark
                const downloadLink = document.getElementById('downloadLink');
                downloadLink.href = videoUrl;
                downloadLink.textContent = 'Klik di sini untuk mengunduh video';
                
                document.getElementById('result').classList.remove('hidden');
            } else {
                alert("Gagal mendownload video. Coba lagi.");
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Terjadi kesalahan, coba lagi nanti.');
        });
});
