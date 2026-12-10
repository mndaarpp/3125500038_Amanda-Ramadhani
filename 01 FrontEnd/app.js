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
// 1. State Filter (Menyimpan seluruh kondisi filter aktif)
const filterState = {
    search: '',
    type: '',
    noise: '',
    wifiOnly: false,
    freeOnly: false
};

// 2. Referensi Elemen DOM
const wadah = document.getElementById('place-list');
const modalDetail = document.getElementById('detail-modal');
const inputCari = document.getElementById('search-input');
const pilihKategori = document.getElementById('type-filter');
const pilihSuasana = document.getElementById('noise-filter');
const cekWifi = document.getElementById('wifi-filter');
const cekGratis = document.getElementById('free-filter');
const tombolReset = document.getElementById('reset-btn');

// 3. Fungsi Render Kartu & Penanganan Hasil Kosong (Empty State)
function renderPlaces(daftar) {
    wadah.innerHTML = '';

    if (daftar.length === 0) {
        wadah.innerHTML = `
      <div class="empty-state">
        <p>Tidak ada tempat belajar yang sesuai kriteria filtermu.</p>
        <button id="empty-reset-btn">Reset Semua Filter</button>
      </div>
    `;
        document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);
        return;
    }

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

        kartu.addEventListener('click', () => bukaDetail(tempat));
        wadah.appendChild(kartu);
    });
}

// 4. Fungsi Popup Detail Tempat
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

// 5. Logika Filter Gabungan (Centralized Filtering)
function applyFilters() {
    const hasil = placesData.filter((tempat) => {
        const cocokNama = tempat.name.toLowerCase().includes(filterState.search);
        const cocokKategori = filterState.type === '' || tempat.type === filterState.type;
        const cocokSuasana = filterState.noise === '' || tempat.noise === filterState.noise;
        const cocokWifi = !filterState.wifiOnly || tempat.wifi === true;
        const cocokGratis = !filterState.freeOnly || tempat.cost_idr === 0;

        return cocokNama && cocokKategori && cocokSuasana && cocokWifi && cocokGratis;
    });

    renderPlaces(hasil);
}

// 6. Fungsi Reset Semua Filter
function resetFilters() {
    filterState.search = '';
    filterState.type = '';
    filterState.noise = '';
    filterState.wifiOnly = false;
    filterState.freeOnly = false;

    inputCari.value = '';
    pilihKategori.value = '';
    pilihSuasana.value = '';
    cekWifi.checked = false;
    cekGratis.checked = false;

    applyFilters();
}

// 7. Event Listeners
inputCari.addEventListener('input', (e) => {
    filterState.search = e.target.value.toLowerCase().trim();
    applyFilters();
});

pilihKategori.addEventListener('change', (e) => {
    filterState.type = e.target.value;
    applyFilters();
});

pilihSuasana.addEventListener('change', (e) => {
    filterState.noise = e.target.value;
    applyFilters();
});

cekWifi.addEventListener('change', (e) => {
    filterState.wifiOnly = e.target.checked;
    applyFilters();
});

cekGratis.addEventListener('change', (e) => {
    filterState.freeOnly = e.target.checked;
    applyFilters();
});

tombolReset.addEventListener('click', resetFilters);

// Tampilkan data awal
renderPlaces(placesData);