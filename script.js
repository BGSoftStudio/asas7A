// Batas Ketuntasan (KKM / KKTP)
const KKM = 75;

// DATA SISWA KELAS 7A (Ganti dengan data asli)
const dataSiswa = [
  {
    nisn: "0012345678",
    nama: "Ahmad Fauzan",
    kelas: "7A",
    kehadiran: "98%",
    catatan: "Pertahankan semangat belajarmu dan terus tingkatkan keaktifan di kelas.",
    nilai: [
      { mapel: "Pendidikan Agama", skor: 88 },
      { mapel: "PPKn", skor: 85 },
      { mapel: "Bahasa Indonesia", skor: 82 },
      { mapel: "Matematika", skor: 80 },
      { mapel: "IPA", skor: 86 },
      { mapel: "IPS", skor: 84 },
      { mapel: "Bahasa Inggris", skor: 83 },
      { mapel: "Informatika", skor: 90 }
    ]
  },
  {
    nisn: "0012345679",
    nama: "Siti Aisyah Putri",
    kelas: "7A",
    kehadiran: "100%",
    catatan: "Prestasi sangat baik! Pertahankan kedisiplinan dan kerja kerasnya.",
    nilai: [
      { mapel: "Pendidikan Agama", skor: 92 },
      { mapel: "PPKn", skor: 90 },
      { mapel: "Bahasa Indonesia", skor: 91 },
      { mapel: "Matematika", skor: 89 },
      { mapel: "IPA", skor: 93 },
      { mapel: "IPS", skor: 88 },
      { mapel: "Bahasa Inggris", skor: 94 },
      { mapel: "Informatika", skor: 91 }
    ]
  },
  {
    nisn: "0012345680",
    nama: "Budi Santoso",
    kelas: "7A",
    kehadiran: "92%",
    catatan: "Perlu perbaikan (remidi) pada mata pelajaran yang belum mencapai batas tuntas. Silakan hubungi guru mapel terkait.",
    nilai: [
      { mapel: "Pendidikan Agama", skor: 80 },
      { mapel: "PPKn", skor: 78 },
      { mapel: "Bahasa Indonesia", skor: 76 },
      { mapel: "Matematika", skor: 68 },
      { mapel: "IPA", skor: 72 },
      { mapel: "IPS", skor: 77 },
      { mapel: "Bahasa Inggris", skor: 75 },
      { mapel: "Informatika", skor: 82 }
    ]
  }
];

// Elemen DOM
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const errorMessage = document.getElementById("errorMessage");
const resultSection = document.getElementById("resultSection");
const resetBtn = document.getElementById("resetBtn");

function hitungPredikat(rata) {
  if (rata >= 90) return "A (Sangat Baik)";
  if (rata >= 82) return "B (Baik)";
  if (rata >= 75) return "C (Cukup)";
  return "D (Perlu Bimbingan)";
}

function tampilkanHasil(siswa) {
  errorMessage.classList.add("hidden");
  
  document.getElementById("resNama").textContent = siswa.nama;
  document.getElementById("resNisn").textContent = siswa.nisn;
  document.getElementById("resKelas").textContent = siswa.kelas;
  document.getElementById("resHadir").textContent = siswa.kehadiran;
  document.getElementById("resCatatan").textContent = "Catatan Wali Kelas: " + siswa.catatan;

  // Hitung rata-rata & status ketuntasan
  let total = 0;
  let adaRemidi = false;
  const tbody = document.getElementById("resTableBody");
  tbody.replaceChildren(); // Kosongkan tabel dengan aman

  siswa.nilai.forEach((item, index) => {
    total += item.skor;
    const tuntas = item.skor >= KKM;
    if (!tuntas) adaRemidi = true;

    const tr = document.createElement("tr");

    const tdNo = document.createElement("td");
    tdNo.textContent = String(index + 1);

    const tdMapel = document.createElement("td");
    tdMapel.textContent = item.mapel;

    const tdSkor = document.createElement("td");
    tdSkor.textContent = String(item.skor);
    tdSkor.style.fontWeight = "600";

    const tdKet = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "pill " + (tuntas ? "status-tuntas" : "status-remidi");
    badge.textContent = tuntas ? "Tuntas" : "Perlu Remidi";
    tdKet.appendChild(badge);

    tr.append(tdNo, tdMapel, tdSkor, tdKet);
    tbody.appendChild(tr);
  });

  const rataRata = (total / siswa.nilai.length).toFixed(1);
  document.getElementById("resRata").textContent = rataRata;
  document.getElementById("resPredikat").textContent = hitungPredikat(Number(rataRata));

  const statusBadge = document.getElementById("resStatusBadge");
  statusBadge.className = "status-badge " + (adaRemidi ? "status-remidi" : "status-tuntas");
  statusBadge.textContent = adaRemidi ? "Tuntas Bersyarat (Ada Remidi)" : "Tuntas Semua Mapel";

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = searchInput.value.trim().toLowerCase();

  if (!keyword) return;

  const hasil = dataSiswa.find(
    (s) => s.nisn.toLowerCase() === keyword || s.nama.toLowerCase().includes(keyword)
  );

  if (!hasil) {
    resultSection.classList.add("hidden");
    errorMessage.textContent = "Data siswa tidak ditemukan. Pastikan NISN atau nama yang dimasukkan sudah benar.";
    errorMessage.classList.remove("hidden");
    return;
  }

  tampilkanHasil(hasil);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultSection.classList.add("hidden");
  errorMessage.classList.add("hidden");
  searchInput.focus();
});