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

placesData.forEach((tempat) => {
    const kartu = document.createElement('div');
    kartu.className = 'card';
    kartu.innerHTML = `
    <h3>${tempat.name}</h3>
    <p>Kategori: ${tempat.type}</p>
    <p>Biaya: ${tempat.cost_idr === 0 ? 'Gratis' : 'Rp ' + tempat.cost_idr.toLocaleString('id-ID')}</p>
    <p>Wi-Fi: ${tempat.wifi ? 'Tersedia' : 'Tidak ada'}</p>
    <p>Colokan: ${tempat.power_outlet ? 'Ada' : 'Tidak ada'}</p>
    <p>Suasana: ${tempat.noise}</p>
  `;
    wadah.appendChild(kartu);
});