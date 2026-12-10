const placesData =
    [
        {
            "id": 1,
            "name": "Study Corner",
            "type": "Perpustakaan",
            "wifi": true,
            "power_outlet": true,
            "noise": "tenang",
            "cost_idr": 0,
            "group_friendly": false,
            "capacity": 2
        },
        {
            "id": 2,
            "name": "Coffee Space",
            "type": "Kafe",
            "wifi": true,
            "power_outlet": true,
            "noise": "ramai",
            "cost_idr": 25000,
            "group_friendly": true,
            "capacity": 6
        },
        {
            "id": 3,
            "name": "Open Space",
            "type": "Ruang terbuka",
            "wifi": false,
            "power_outlet": false,
            "noise": "sedang",
            "cost_idr": 0,
            "group_friendly": true,
            "capacity": 8
        },
        {
            "id": 4,
            "name": "Learning Hub",
            "type": "Coworking",
            "wifi": true,
            "power_outlet": true,
            "noise": "tenang",
            "cost_idr": 15000,
            "group_friendly": true,
            "capacity": 4
        },
        {
            "id": 5,
            "name": "Student Lounge",
            "type": "Ruang kampus",
            "wifi": true,
            "power_outlet": false,
            "noise": "sedang",
            "cost_idr": 0,
            "group_friendly": true,
            "capacity": 5
        },
        {
            "id": 6,
            "name": "Reading Room",
            "type": "Perpustakaan",
            "wifi": true,
            "power_outlet": true,
            "noise": "tenang",
            "cost_idr": 0,
            "group_friendly": false,
            "capacity": 1
        },
        {
            "id": 7,
            "name": "Garden Bench",
            "type": "Ruang terbuka",
            "wifi": false,
            "power_outlet": false,
            "noise": "tenang",
            "cost_idr": 0,
            "group_friendly": false,
            "capacity": 2
        },
        {
            "id": 8,
            "name": "Group Lab",
            "type": "Ruang kampus",
            "wifi": true,
            "power_outlet": true,
            "noise": "sedang",
            "cost_idr": 10000,
            "group_friendly": true,
            "capacity": 8
        },
        {
            "id": 9,
            "name": "Brew & Read",
            "type": "Kafe",
            "wifi": true,
            "power_outlet": false,
            "noise": "tenang",
            "cost_idr": 20000,
            "group_friendly": false,
            "capacity": 2
        },
        {
            "id": 10,
            "name": "Project Studio",
            "type": "Coworking",
            "wifi": true,
            "power_outlet": true,
            "noise": "ramai",
            "cost_idr": 30000,
            "group_friendly": true,
            "capacity": 10
        }
    ];
const wadah = document.getElementById('place-list');
const modalDetail = document.getElementById('detail-modal');
const inputCari = document.getElementById('search-input');
const pilihKategori = document.getElementById('type-filter');

// 1. Fungsi menampilkan daftar kartu
function renderPlaces(daftar) {
    wadah.innerHTML = '';

    daftar.forEach((tempat) => {
        const kartu = document.createElement('div');
        kartu.className = 'card';
        kartu.innerHTML = `
      <span class="badge">${tempat.type}</span>
      <h3>${tempat.name}</h3>
      <p>Biaya: ${tempat.cost_idr === 0 ? 'Gratis' : 'Rp ' + tempat.cost_idr.toLocaleString('id-ID')}</p>
      <p>Wi-Fi: ${tempat.wifi ? 'Tersedia' : 'Tidak ada'} | Colokan: ${tempat.power_outlet ? 'Ada' : 'Tidak ada'}</p>
      <p>Suasana: ${tempat.noise}</p>
    `;

        // Klik kartu untuk membuka detail lengkap
        kartu.addEventListener('click', () => bukaDetail(tempat));
        wadah.appendChild(kartu);
    });
}

// 2. Fungsi popup detail tempat (menampilkan kapasitas & group_friendly)
function bukaDetail(tempat) {
    modalDetail.innerHTML = `
    <h2>${tempat.name}</h2>
    <p><strong>Kategori:</strong> ${tempat.type}</p>
    <p><strong>Biaya:</strong> ${tempat.cost_idr === 0 ? 'Gratis' : 'Rp ' + tempat.cost_idr.toLocaleString('id-ID')}</p>
    <p><strong>Suasana:</strong> ${tempat.noise}</p>
    <p><strong>Wi-Fi:</strong> ${tempat.wifi ? 'Tersedia' : 'Tidak ada'}</p>
    <p><strong>Colokan:</strong> ${tempat.power_outlet ? 'Ada' : 'Tidak ada'}</p>
    <p><strong>Kapasitas:</strong> ${tempat.capacity} orang</p>
    <p><strong>Cocok untuk Kelompok:</strong> ${tempat.group_friendly ? 'Ya' : 'Tidak'}</p>
    <button id="tutup-btn">Tutup</button>
  `;
    modalDetail.showModal();
    document.getElementById('tutup-btn').addEventListener('click', () => modalDetail.close());
}

// 3. Fitur Pencarian (berdasarkan nama)
inputCari.addEventListener('input', () => {
    const kataKunci = inputCari.value.toLowerCase();
    const hasil = placesData.filter((tempat) => tempat.name.toLowerCase().includes(kataKunci));
    renderPlaces(hasil);
});

// 4. Fitur Filter Kategori
pilihKategori.addEventListener('change', () => {
    const kategori = pilihKategori.value;
    const hasil = kategori === ''
        ? placesData
        : placesData.filter((tempat) => tempat.type === kategori);
    renderPlaces(hasil);
});

// Tampilkan semua data saat halaman pertama dibuka
renderPlaces(placesData);