const orderForm = document.getElementById('orderForm');
        const btnKirim = document.getElementById('btnKirim');
        const successContainer = document.getElementById('successContainer');

        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Loading state
            btnKirim.innerHTML = `<i class="fas fa-circle-notch animate-spin"></i> <span>MENGIRIM...</span>`;
            btnKirim.disabled = true;

            const nama = document.getElementById('nama').value;
            const wa = document.getElementById('wa').value;
            const tujuan = document.getElementById('tujuan').value;
            const catatan = document.getElementById('catatan').value;

            // Template Chat Admin
            const pesanWhatsApp = `*KONFIRMASI FORM SATRIA X RAPZ* 💎\n` +
                                 `────────────────────\n` +
                                 `👤 *Nama Pelanggan:* ${nama}\n` +
                                 `📱 *No. WhatsApp:* ${wa}\n` +
                                 `🎯 *Tujuan:* ${tujuan}\n` +
                                 `💬 *Catatan:* _"${catatan}"_\n` +
                                 `────────────────────\n` +
                                 `🕒 _Waktu: ${new Date().toLocaleString('id-ID')}_`;

            // API FONTE
            fetch('https://api.fonnte.com/send', {
                method: 'POST',
                headers: { 'Authorization': 'AaaAzvco48eS44JBkB7f' },
                body: new URLSearchParams({
                    'target': '6289525156094',
                    'message': pesanWhatsApp
                })
            })
            .then(res => res.json())
            .then(data => {
                if(data.status) {
                    orderForm.classList.add('hidden');
                    successContainer.classList.remove('hidden');
                } else {
                    alert('Gagal mengirim ke sistem. Cek API Key/Koneksi.');
                    btnKirim.innerHTML = `KIRIM PERMINTAAN <i class="fas fa-chevron-right text-xs ml-2"></i>`;
                    btnKirim.disabled = false;
                }
            })
            .catch(err => {
                console.error(err);
                alert('Terjadi kesalahan jaringan.');
                btnKirim.disabled = false;
            });
        });
