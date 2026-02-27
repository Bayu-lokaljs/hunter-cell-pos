//kita siapkan variabel globalnya dulu
let sewaSenjata = {};
let inputHunter = document.getElementById("input-hunter");
let inputLevel = document.getElementById("input-level");
let inputSenjata = document.getElementById("input-senjata");
let idYangMauDiedit = null;

//kita bikin fungsi untuk jadi kurir (prosesInput) buat nampilin dilayar hasil masakan dari fungsi lain
function prosesInput() {
  let nama = inputHunter.value; //apa yang diketik di inputHunter, akan menjadi value disini
  let level = inputLevel.value;
  let senjata = inputSenjata.value; //sama kyk diatas

  if (nama === "" || senjata === "" || level === "") {
    alert("Mohon lengkapi datanya!");
    return; //berhenti disini kalo kosong
  }

  //logika untuk mengedit data yang sudah ada
  if (idYangMauDiedit === null) {
    //mode tambahOrder
    tambahOrder(nama, level, senjata);
  } else {
    //mode edit data yang sudah ada
    updateData(nama, level, senjata);
  }

  //kita buat pembersihan ketika sudah menginput tambahan/hapus data
  inputHunter.value = "";
  inputLevel.value = "";
  inputSenjata.value = "";
  idYangMauDiedit = null; //balikin ke mode null biar bisa nambah data
  document.querySelector("button[onclick='prosesInput()']").innerHTML =
    "sewa Senjata"; //balikin tombol dari simpan perubahan menjadi sewa senjata kembali
}

//kita bikin fungsi tambahOrder untuk menambah orderan beserta tampilan hasil akhirnya
function tambahOrder(nama, level, senjata) {
  let id = "HUNT-" + Math.floor(Math.random() * 1000);
  sewaSenjata[id] = { nama, level, senjata };

  simpanKeGudang();

  document.getElementById("hasil").innerHTML += `
  <div style="position: relative; font-family: Arial; margin-bottom: 15px; padding: 20px; border: 2px solid white; border-radius: 10px; width: 300px; color: white; background: ${ambilWarnaLevel(
    level
  )};">
    <span style="position: absolute; top: 10px; right: 10px; font-size: 12px; font-weight: bold;">
        RANK ${level.toUpperCase()}
    </span>
    <h3 style="margin-top: 0;">Sistem Sewa Senjata</h3>
          <p><b>ID:</b> ${id}</p>
          <p><b>Pelanggan:</b> ${nama}</p>
          <p><b>Level:</b> ${level}</p>
          <p><b>Senjata:</b> ${senjata}</p>
          <p><b>Durasi Pinjam:</b> 3 hari</p>
          <p style="color: white;">Status: Dipinjam ⚔</p>
          
          <div class="btn-container">
              <button onclick="hapusData('${id}', this.parentElement.parentElement)" class="btn-kembali">DIKEMBALIKAN ⚔</button>
              <button onclick="persiapanEdit('${id}')" class="btn-edit">EDIT 📝</button>
          </div>
      </div>
    `;

  updateDashboard();
}

//membuat fungsi hapus, secara visual dan datanya. btw itu kata element asalnya dari buttom diatas yang parentElement
function hapusData(id, element) {
  delete sewaSenjata[id]; //Hapus datanya
  simpanKeGudang(); //buat laporin ke gudang hapus datanya
  element.remove(); //Hapus visualnya
  console.log(`Data ${id} resmi dihapus dari gudang!`);
  updateDashboard();
}

//membuat fungsi untuk edit
function persiapanEdit(id) {
  let dataLama = sewaSenjata[id]; //data dari gudang/yang sudah diinput istilahnya

  //munculin balik variabel tadi ke kotak input
  inputHunter.value = dataLama.nama;
  inputLevel.value = dataLama.level;
  inputSenjata.value = dataLama.senjata;

  //simpan id yang mau diedit tadi ke sebuah variabel buat jadi penanda
  idYangMauDiedit = id;

  //(opsional) ganti tulisan tombol "tambah" jadi "simpan perubahan"
  document.querySelector("button[onclick='prosesInput()']").innerHTML =
    "Simpan Perubahan";
}

//Sekarang kita bikin fungsi yang ganti data di variabel sewaSenjata dan ganti teks di layar tanpa bikin kartu baru
function updateData(namaBaru, levelBaru, senjataBaru) {
  //update data sudah diinput
  sewaSenjata[idYangMauDiedit].nama = namaBaru;
  sewaSenjata[idYangMauDiedit].level = levelBaru;
  sewaSenjata[idYangMauDiedit].senjata = senjataBaru;

  //variabel buat mengupdate hasilnya secara visual
  let semuaKartu = document.querySelectorAll("#hasil > div"); //mencari div yang berasal dari hasil, knpa div? karna div itu atau hasil yang kita input tadi dan hasilnya td dibungkus dalam div, jadinya nyari si div
  //knp forEach? karena setelah kita dapat semua div yang dihasilkan dari id hasil, kita kumpulin dan cari yang mau diedit
  semuaKartu.forEach((kartu) => {
    if (kartu.innerText.includes(idYangMauDiedit)) {
      //ganti text nama dan senjata di dalam kartu ini, innertext itu cuma fokus sama text yang ada di kartu, kalo innerthtml itu semua yang ada dihtml kyk stylenya, huruf besar dan kecil, dll
      kartu.querySelector(
        //knp ko 4? kan harusnya 3? karena 1 nya itu si span, span termasuk ke dalam anak dari dvin hasil tadi si Rank di ujung kartu
        "p:nth-child(4)"
      ).innerHTML = `<b>Pelanggan:</b> ${namaBaru}`;
      kartu.querySelector(
        "p:nth-child(5)"
      ).innerHTML = `<b>Level:</b> ${levelBaru}`;
      kartu.querySelector(
        "p:nth-child(6)"
      ).innerHTML = `<b>Senjata:</b> ${senjataBaru}`;

      kartu.style.background = ambilWarnaLevel(levelBaru);

      kartu.querySelector("span").innerHTML = `Rank ${levelBaru.toUpperCase()}`;
    }
  });

  simpanKeGudang();

  console.log(`Data ${idYangMauDiedit} berhasil diupdate!`);

  updateDashboard();
}

//kita bikin fungsi untuk menyimpan data ke gudang
function simpanKeGudang() {
  let dataText = JSON.stringify(sewaSenjata); //json itu javascript object notation itu bahasa umum dikomputer,jadi komputer bakal ngerti. stringfy itu merubah object jadi text biasa, supaya apa? supaya bisa disimpan ke localstorage yang hnya mau menerima text
  localStorage.setItem("sewaSenjata", dataText); //ini kita nyimpan di localstoragenya isinya "label" dan "barangnya"
}

//kita bikin global code, tujuannya adalah sewaktu2 kita buka webnya, webnya otomatis jalan tanpa perintah apapun, untuk saat ini gunanya agar waktu kita buka web dia lngsng bangun dari tidurnya, jalan otomatis, ibarat kata webnya lagi tidur, kita buka baru dia bangun
//cek apakah data ada di gudang
let dataDariGudang = localStorage.getItem("sewaSenjata");

//kalau ada, ubah text tadi jadi object lagi
if (dataDariGudang) {
  sewaSenjata = JSON.parse(dataDariGudang); //kebalikan dari stringfy. parse membongkar semua text stringfy menjadi obejct kembali yang bisa gerak atau menjadi seperti sedia kala

  //tampilkan semua data ke layar satu pe satu
  //ini adalah loop atau mengmpulkan semua data, dicari satu2 trus dikumpulin, apa aja id dari sewaSenjata bakal ditampilin
  for (let id in sewaSenjata) {
    let d = sewaSenjata[id];
    tampilkanUlangDariGudang(id, d.nama, d.level, d.senjata);
  }
  updateDashboard();
}

function tampilkanUlangDariGudang(id, nama, level, senjata) {
  document.getElementById("hasil").innerHTML += `
  <div style="position: relative; font-family: Arial; margin-bottom: 15px; padding: 20px; border: 2px solid white; border-radius: 10px; width: 300px; color: white; background: ${ambilWarnaLevel(
    level
  )};">
    <span style="position: absolute; top: 10px; right: 10px; font-size: 12px; font-weight: bold;">
        RANK ${level.toUpperCase()}
    </span>
    <h3 style="margin-top: 0;">Sistem Sewa Senjata</h3>
        <p><b>ID:</b> ${id}</p>
        <p><b>Pelanggan:</b> ${nama}</p>
        <p><b>Level:</b> ${level}</p>
        <p><b>Senjata:</b> ${senjata}</p>
        <p><b>Durasi Pinjam:</b> 3 hari</p>
        <p style="color: white;">Status: Dipinjam ⚔</p>
        <div class="btn-container">
              <button onclick="hapusData('${id}', this.parentElement.parentElement)" class="btn-kembali">KEMBALIKAN ⚔</button>
              <button onclick="persiapanEdit('${id}')" class="btn-edit">EDIT 📝</button>
          </div>
    </div>
  `;
}

//kita membuat fungsi untuk menerjemahkan warna
function ambilWarnaLevel(level) {
  let lvl = level.toUpperCase(); // ini biar kita ngetik s kecil, berubah jadi S kapital. tapi kalo toLowerCase itu semua huruf jadi kecil

  //logika if elsenya
  if (lvl === "S") return "linear-gradient(45deg, #4b0082, #00d4ff)";
  if (lvl === "A") return "#ff8c00"; //orange
  if (lvl === "B") return "#228b22"; //hijau

  return "#1a1a1a"; //standar warna hitam buat rank c ke bawah
}

//kita bikin fungsi untuk memfilter nama ketika searching
function filterHunter() {
  let kataKunci = document.getElementById("input-search").value.toLowerCase();
  let semuaKartu = document.querySelectorAll("#hasil > div");

  semuaKartu.forEach((kartu) => {
    let isiKartu = kartu.innerText.toLowerCase(); //biasanya buat cek itu kita ambil text nama aja, tapi biar aman kita ambil seluruh text di kartu

    //logika if else nya
    if (isiKartu.includes(kataKunci)) {
      kartu.style.display = "block"; //tampilan kalau cocok
    } else {
      kartu.style.display = "none"; //sembunyikan kalau gak cocok
    }
  });
}

//kita bikin fungsi untuk sorting objek/data
function urutkanHunter(berdasarkan) {
  //obejct.keys itu nyatet apa aja yang didalam sewa senjata, keys itu labelnya, jadi cmn nyatat nama id/labelnya. map itu akan mencatat semua sis dari id/label tadi ke dalam returnnya dan menjadikannya array sehingga bisa di sort
  let daftarHunter = Object.keys(sewaSenjata).map((id) => {
    //kita ubah object/datanya jadi array biar bisa disort
    return { id: id, ...sewaSenjata[id] }; //... itu artinya isi dari object sewaSenjata[id], yaitu nama, level, dan senjata
  });

  //logika pengurutannya
  if (berdasarkan === "nama") {
    //knpa jadi a, b? ini semacam tumbal buat komputer ngerti kalo a hrus lebih dulu dari b. apa itu localecompare? itu wasitnya yg bilng a lebih dulu dari b. kalo datanya angka juga bisa, tapi pake a - b, knpa? karena localecompare hanya membaca text/string
    daftarHunter.sort((a, b) => a.nama.localeCompare(b.nama));
  } else if (berdasarkan === "level") {
    //const ini artinya tetap, gabisa diubah dan menjadi variabel yg teguh
    const urutanRank = { S: 1, A: 2, B: 3, C: 4, D: 5, E: 6 };
    daftarHunter.sort((a, b) => {
      let rankA = urutanRank[a.level.toUpperCase()] || 99; // simbol || artinya "atau"
      let rankB = urutanRank[b.level.toUpperCase()] || 99;
      return rankA - rankB; //adanya variabel rankA dan rankB adalah untuk dikurangin, jika hasilnya lebih kecil maka paling depan, sesuai variabel const urutanRank
    });
  }

  //bersihkan layar dan tampilkan ulang hasil yang sudah rapi
  document.getElementById("hasil").innerHTML = "";
  daftarHunter.forEach((h) => {
    tampilkanUlangDariGudang(h.id, h.nama, h.level, h.senjata);
  });
}

//kita bikin fungsi untuk mengupdate dashboardnya
function updateDashboard() {
  let daftarId = Object.keys(sewaSenjata); //ambil semua id dari dari objek sewaSenjata
  let totalHunter = daftarId.length; //karna jd array, kita hitung totalnya pakai length
  let jumlahRankS = 0; //variabel khusus ngitung rank S

  //data hunter kita cek satu2
  daftarId.forEach((id) => {
    if (sewaSenjata[id].level.toUpperCase() === "S") {
      jumlahRankS++; //kalo data rank S nambah, nambah juga angkanya
    }
  });

  //update text di html sesuai id yang sdh dbikin tadi
  document.getElementById("stat-total").innerText = totalHunter;
  document.getElementById("stat-rank-s").innerText = jumlahRankS;
  document.getElementById("stat-senjata").innerText = totalHunter;
}

function downloadLaporan() {
  const element = document.getElementById("hasil"); //variabel ini dibuat untuk fokus ke hasilnya aja, bukan seluruh fitur atau website

  // 1. Sembunyikan tombol & kasih gaya khusus PDF agar proporsional
  const tombol = document.querySelectorAll(".btn-container");
  tombol.forEach((btn) => (btn.style.display = "none"));

  // Simpan gaya asli buat dibalikin nanti
  const styleAsli = element.style.cssText;

  // 2. Buff: Kecilin ukuran kartu & font biar MUAT di A4
  element.style.display = "grid";
  element.style.gridTemplateColumns = "1fr 1fr";
  element.style.gap = "10px"; // Kecilin jarak antar kartu
  element.style.width = "100%";
  element.style.fontSize = "12px"; // Kecilin tulisan agar gak meluber

  const opsi = {
    margin: [0.4, 0.4], // Margin lebih tipis biar area kerja luas
    filename: "Laporan_Hunter_Utuh.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 2,
      backgroundColor: "#0d0e12",
      scrollY: -window.scrollY,
      useCORS: true,
    },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    pagebreak: { mode: "avoid-all" },
  };

  // 3. Eksekusi "Raid" (Download)
  html2pdf()
    .set(opsi)
    .from(element)
    .save()
    .then(() => {
      // 4. Balikin semua ke normal
      tombol.forEach((btn) => (btn.style.display = "flex"));
      element.style.cssText = styleAsli;
    });
}
