
 import * as readlineSync from "readline-sync";

// 1. STRUKTUR DATA 

interface TransaksiParkir {
    id: string;
    platNomor: string;
    jenisKendaraan: string;
    durasiJam: number;
    hari: number;
    isMember: boolean;
    metodeBayar: number;
    biayaParkir: number;
    kenaBatasHarian: boolean;
    diskonPersen: number;
    potonganDiskon: number;
    totalBayar: number;
}

// Menampung data input sebelum dihitung menjadi transaksi
interface InputParkir {
    platNomor: string;
    jenisKendaraan: string;
    durasiJam: number;
    hari: number;
    isMember: boolean;
    metodeBayar: number;
}


// 2. DATA TETAP DAN PENYIMPANAN

// Menentukan batas maksimal tarif dan pembulatan
const BATAS_TARIF_HARIAN: number = 40000;
const PEMBULATAN: number = 500;

// Array untuk menyimpan seluruh transaksi parkir
const daftarTransaksi: TransaksiParkir[] = [];

// Nomor urut untuk membuat ID transaksi
let nomorTransaksi: number = 1;

// 3. FUNGSI INPUT


// Membaca input teks dari pengguna
function inputTeks(pesan: string): string {
    return readlineSync.question(pesan).trim();
}

// Membaca dan memvalidasi input bilangan bulat dalam rentang tertentu
function inputAngka(pesan: string, minimal: number, maksimal: number): number {
    while (true) {
        const jawaban: string = inputTeks(pesan);

        // Validasi 1: menolak input kosong
        if (jawaban === "") {
            console.log("[ERROR] Input tidak boleh kosong!");
            continue;
        }

        const angka: number = Number(jawaban);

        // Validasi 2: menolak input bukan angka (NaN)
        if (Number.isNaN(angka)) {
            console.log("[ERROR] Input harus berupa angka yang valid (bukan huruf/simbol)!");
            continue;
        }

        // Validasi 3: menolak nilai negatif
        if (angka < 0) {
            console.log("[ERROR] Nilai tidak boleh negatif!");
            continue;
        }

        // Validasi 4: memastikan bilangan bulat dan sesuai rentang minimal-maksimal
        if (!Number.isInteger(angka) || angka < minimal || angka > maksimal) {
            console.log(`[ERROR] Masukkan bilangan bulat antara ${minimal} sampai ${maksimal}!`);
            continue;
        }

        return angka;
    }
}
// Membaca status member dengan pilihan Ya atau Tidak
function inputMember(): boolean {
    while (true) {
        const jawaban: string = inputTeks(
            "Apakah member? (ya/tidak): "
        ).toLowerCase();

        if (jawaban === "ya") {
            return true;
        } else if (jawaban === "tidak") {
            return false;
        }

        console.log("[ERROR] Masukkan ya atau tidak!");
    }
}


// 4. INPUT DATA TRANSAKSI


// Meminta data kendaraan dan detail parkir
function inputDataParkir(): InputParkir {
    console.log("\n========== INPUT DATA PARKIR ==========");

    let platNomor: string = "";

    // Plat nomor tidak boleh kosong
    while (platNomor === "") {
        platNomor = inputTeks("Plat nomor kendaraan: ");

        if (platNomor === "") {
            console.log("[ERROR] Plat nomor tidak boleh kosong!");
        }
    }

    const pilihanKendaraan: number = inputAngka(
        "Jenis kendaraan (1=Motor, 2=Mobil, 3=Truk): ",
        1,
        3
    );

    let jenisKendaraan: string = "";

    // Menentukan nama kendaraan berdasarkan pilihan
    switch (pilihanKendaraan) {
        case 1:
            jenisKendaraan = "Motor";
            break;
        case 2:
            jenisKendaraan = "Mobil";
            break;
        case 3:
            jenisKendaraan = "Truk";
            break;
        default:
            
            jenisKendaraan = "Tidak Diketahui";
            break;
    }

    const durasiJam: number = inputAngka(
        "Lama parkir (jam): ",
        1,
        100000
    );

    const hari: number = inputAngka(
        "Hari (1=Senin-Jumat, 2=Sabtu, 3=Minggu): ",
        1,
        3
    );

    const isMember: boolean = inputMember();

    const metodeBayar: number = inputAngka(
        "Metode bayar (1=Tunai, 2=E-Money, 3=QRIS): ",
        1,
        3
    );

    return {
        platNomor: platNomor.toUpperCase(),
        jenisKendaraan,
        durasiJam,
        hari,
        isMember,
        metodeBayar
    };
}


// 5. PERHITUNGAN TARIF PARKIR

// Menghitung biaya parkir dan menghasilkan transaksi
function hitungTransaksi(
    data: InputParkir,
    id: string
): TransaksiParkir {
    let tarifJamPertama: number = 0;
    let tarifJamBerikut: number = 0;

    // Menentukan tarif berdasarkan jenis kendaraan
    switch (data.jenisKendaraan) {
        case "Motor":
            tarifJamPertama = 2000;
            tarifJamBerikut = 1000;
            break;
        case "Mobil":
            tarifJamPertama = 5000;
            tarifJamBerikut = 3000;
            break;
        case "Truk":
            tarifJamPertama = 8000;
            tarifJamBerikut = 5000;
            break;
        default:
            tarifJamPertama = 0;
            tarifJamBerikut = 0;
            break;
    }

    // Menghitung biaya berdasarkan durasi parkir
    let biayaParkir: number = tarifJamPertama;

    if (data.durasiJam > 1) {
        biayaParkir +=
            (data.durasiJam - 1) * tarifJamBerikut;
    }

    // Membatasi biaya maksimal harian
    let kenaBatasHarian: boolean = false;

    if (biayaParkir > BATAS_TARIF_HARIAN) {
        biayaParkir = BATAS_TARIF_HARIAN;
        kenaBatasHarian = true;
    }

    // Menghitung persentase diskon
    let diskonPersen: number = 0;

    switch (data.hari) {
        case 1:
            if (data.isMember) {
                switch (data.metodeBayar) {
                    case 1:
                        diskonPersen += 5;
                        break;
                    case 2:
                        diskonPersen += 10;
                        break;
                    case 3:
                        diskonPersen += 8;
                        break;
                }

                if (
                    data.durasiJam >= 5 &&
                    biayaParkir >= 20000
                ) {
                    diskonPersen += 5;
                }
            } else {
                if (data.durasiJam >= 8) {
                    diskonPersen += 3;
                }
            }
            break;

        case 2:
            if (data.isMember) {
                diskonPersen += 5;
            }
            break;

        case 3:
            diskonPersen += 10;
            break;
    }

    // Menghitung nominal potongan diskon
    const potonganDiskon: number =
        (biayaParkir * diskonPersen) / 100;

    // Menghitung total pembayaran
    let totalBayar: number = biayaParkir;
    totalBayar -= potonganDiskon;

    // Membulatkan total ke bawah ke kelipatan Rp500
    const sisa: number = totalBayar % PEMBULATAN;
    totalBayar -= sisa;

    // Mengembalikan seluruh data transaksi
    return {
        id,
        platNomor: data.platNomor,
        jenisKendaraan: data.jenisKendaraan,
        durasiJam: data.durasiJam,
        hari: data.hari,
        isMember: data.isMember,
        metodeBayar: data.metodeBayar,
        biayaParkir,
        kenaBatasHarian,
        diskonPersen,
        potonganDiskon,
        totalBayar
    };
}


// 6. TAMPILAN DETAIL TRANSAKSI

// Menampilkan detail satu transaksi
function tampilkanDetail(
    transaksi: TransaksiParkir
): void {
    console.log("\n========== DETAIL TRANSAKSI ==========");
    console.log(`ID Transaksi   : ${transaksi.id}`);
    console.log(`Plat Nomor     : ${transaksi.platNomor}`);
    console.log(`Kendaraan      : ${transaksi.jenisKendaraan}`);
    console.log(`Durasi Parkir  : ${transaksi.durasiJam} jam`);

    let namaHari: string = "";

    switch (transaksi.hari) {
        case 1:
            namaHari = "Senin-Jumat";
            break;
        case 2:
            namaHari = "Sabtu";
            break;
        case 3:
            namaHari = "Minggu";
            break;
    }

    console.log(`Hari           : ${namaHari}`);
    console.log(
        `Status Member  : ${transaksi.isMember ? "Member" : "Non-member"}`
    );

    let namaMetode: string = "";

    switch (transaksi.metodeBayar) {
        case 1:
            namaMetode = "Tunai";
            break;
        case 2:
            namaMetode = "E-Money";
            break;
        case 3:
            namaMetode = "QRIS";
            break;
    }

    console.log(`Metode Bayar   : ${namaMetode}`);
    console.log(`Biaya Parkir   : Rp ${transaksi.biayaParkir}`);

    if (transaksi.kenaBatasHarian) {
        console.log(
            `(Terkena batas maksimal Rp ${BATAS_TARIF_HARIAN})`
        );
    }

    console.log(`Diskon         : ${transaksi.diskonPersen}%`);
    console.log(`Potongan       : Rp ${transaksi.potonganDiskon}`);
    console.log(`TOTAL BAYAR    : Rp ${transaksi.totalBayar}`);
    console.log("======================================");
}


// 7. FITUR CREATE


// Menghasilkan ID transaksi unik (PRK-001, dst.) dan mencegah duplikasi ID
function buatIdTransaksi(): string {
    let idBaru: string = "";

    do {
        idBaru = `PRK-${String(nomorTransaksi).padStart(3, "0")}`;
        nomorTransaksi++;
    } while (
        daftarTransaksi.find((item) => item.id === idBaru)
    );

    return idBaru;
}

// Menambahkan transaksi parkir baru ke dalam daftarTransaksi
function tambahTransaksi(): void {
    console.log("\n========== TAMBAH TRANSAKSI ==========");

    // Membaca dan memvalidasi seluruh data input parkir dari pengguna
    const data: InputParkir = inputDataParkir();

    // Validasi tambahan: memastikan panjang plat nomor minimal 3 karakter
    if (data.platNomor.length < 3) {
        console.log("[ERROR] Plat nomor minimal 3 karakter!");
        return;
    }

    // Validasi tambahan: mencegah pencatatan ganda untuk plat nomor yang sudah tersimpan
    const sudahTerdaftar: TransaksiParkir | undefined = daftarTransaksi.find(
        (item) => item.platNomor === data.platNomor
    );

    if (sudahTerdaftar !== undefined) {
        console.log(
            `[ERROR] Kendaraan dengan plat "${data.platNomor} sudah tercatat pada ID ${sudahTerdaftar.id}!`
        );
        return;
    }

    // Membuat ID unik otomatis dan menghitung rincian tarif parkir
    const id: string = buatIdTransaksi();
    const transaksi: TransaksiParkir = hitungTransaksi(data, id);

    // menyimpan objek transaksi baru ke array menggunakan operasi push
    daftarTransaksi.push(transaksi);

    // Menampilkan pesan konfirmasi berhasil dan rincian struk transaksi
    console.log("\n[BERHASIL] Transaksi berhasil disimpan!");
    tampilkanDetail(transaksi);
}


// 8. FITUR READ

// Menghitung total pendapatan dari seluruh transaksi menggunakan loop for...of
function hitungTotalPendapatan(): number {
    let total: number = 0;

    for (const transaksi of daftarTransaksi) {
        total += transaksi.totalBayar;
    }

    return total;
}

// Menghitung proyeksi pendapatan kotor beberapa hari operasional menggunakan operator *=
function hitungProyeksiPendapatan(totalHarian: number, jumlahHari: number): number {
    let proyeksi: number = totalHarian;
    // Mengalikan total pendapatan harian dengan jumlah hari operasional
    proyeksi *= jumlahHari;
    return proyeksi;
}

//Menampilkan seluruh transaksi dalam format tabel
function tampilkanSemuaTransaksi(): void {
    console.log("\n======================= DAFTAR TRANSAKSI =======================");

    //Kasus tepi: apabila belum ada data transaksi tersimpan
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada transaksi yang tersimpan.");
        return;
    }

    console.log(
        "ID".padEnd(8) +
        " | " +
        "Plat Nomor".padEnd(12) +
        " | " +
        "Kendaraan".padEnd(9) +
        " | " +
        "Durasi".padEnd(6) +
        " | " +
        "Status".padEnd(10) +
        " | " +
        "Total Bayar"
    );
    console.log("-".repeat(66));

    for (const transaksi of daftarTransaksi) {
        const kolomId: string = transaksi.id.padEnd(8);
        const kolomPlat: string = transaksi.platNomor.padEnd(12);
        const kolomJenis: string = transaksi.jenisKendaraan.padEnd(9);
        const kolomDurasi: string = (transaksi.durasiJam + " jam").padEnd(6);
        const kolomStatus: string = (transaksi.isMember ? "Member" : "Non-member").padEnd(10);
        const kolomTotal: string = "Rp " + transaksi.totalBayar;

        console.log(
            kolomId + " | " + kolomPlat + " | " + kolomJenis + " | " + kolomDurasi + " | " + kolomStatus + " | " + kolomTotal
        );
    }

    const totalPendapatan: number = hitungTotalPendapatan();

    console.log("-".repeat(66));
    console.log(`Jumlah transaksi : ${daftarTransaksi.length} data`);
    console.log(`TOTAL PENDAPATAN : Rp ${totalPendapatan}`);
    console.log(`Proyeksi 7 hari : Rp ${hitungProyeksiPendapatan(totalPendapatan, 7)}`);
}

// Mencari satu transaksi berdasarkan ID menggunakan metode find
function cariTransaksiById(id: string): TransaksiParkir | undefined{
    return daftarTransaksi.find((item) => item.id === id)
} 


// Menampilkan detail transaksi berdasarkan ID
function cariDetailID(): void {
    const id: string = inputTeks(
        "Masukkan ID Transaksi: "
    ).toUpperCase();

    //Kasus tepi: menolak input 10 kosong
    if (id === "") {
        console.log("[ERROR] ID Transaksi tidak boleh kosong!");
        return;
    }

    const Transaksi: TransaksiParkir | undefined = cariTransaksiById(id);

    //kasus tepi: menampilkan pesan khusus apabila 10 tidak ditemukan
    if (Transaksi === undefined) {
        console.log (`[ERROR] Transaksi dengan ID "${id}" tidak ditemukan!`);
    } else {
        tampilkanDetail(Transaksi);
    }
}

// 9. FITUR UPDATE

// Mengubah data transaksi berdasarkan ID (mendukung melewati kolom dengan Enter)
function ubahTransaksi(): void {
    console.log("\n========== UBAH TRANSAKSI ==========");

    // Kasus tepi: apabila belum ada data transaksi yang tersimpan
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada transaksi yang tersimpan.");
        return;
    }

    // Membaca ID transaksi yang akan diubah
    const id: string = inputTeks(
        "Masukkan ID transaksi yang akan diubah: "
    ).toUpperCase();

    // Validasi ID tidak boleh kosong
    if (id === "") {
        console.log("[ERROR] ID transaksi tidak boleh kosong!");
        return;
    }

    // Mencari posisi indeks transaksi di dalam array
    const indeks: number = daftarTransaksi.findIndex(
        (item) => item.id === id
    );

    // Kasus tepi: apabila ID tidak ditemukan
    if (indeks === -1) {
        console.log(`[ERROR] Transaksi dengan ID "${id}" tidak ditemukan!`);
        return;
    }

    const dataLama: TransaksiParkir = daftarTransaksi[indeks];

    // Menampilkan data transaksi lama terlebih dahulu sebelum diubah
    console.log("\nData transaksi lama:");
    tampilkanDetail(dataLama);

    console.log("\nMasukkan data baru (tekan Enter jika kolom tidak ingin diubah):");

    // 1. Pembaruan Plat Nomor (opsional diubah)
    let platBaru: string = dataLama.platNomor;
    while (true) {
        const inputPlat: string = inputTeks(
            `Plat nomor [${dataLama.platNomor}]: `
        ).toUpperCase();

        // Jika ditekan Enter, pertahankan nilai plat nomor lama
        if (inputPlat === "") {
            break;
        }

        // Validasi panjang minimal plat nomor
        if (inputPlat.length < 3) {
            console.log("[ERROR] Plat nomor minimal 3 karakter!");
            continue;
        }

        // Validasi anti-duplikasi plat nomor dengan transaksi ID lain
        const duplikat: TransaksiParkir | undefined = daftarTransaksi.find(
            (item) => item.id !== id && item.platNomor === inputPlat
        );

        if (duplikat !== undefined) {
            console.log(
                `[ERROR] Kendaraan dengan plat "${inputPlat}" sudah tercatat pada ID ${duplikat.id}!`
            );
            continue;
        }

        platBaru = inputPlat;
        break;
    }

    // 2. Pembaruan Jenis Kendaraan (opsional diubah)
    let jenisBaru: string = dataLama.jenisKendaraan;
    while (true) {
        const inputJenis: string = inputTeks(
            `Jenis kendaraan [${dataLama.jenisKendaraan}] (1=Motor, 2=Mobil, 3=Truk): `
        );

        if (inputJenis === "") {
            break;
        }

        const angkaJenis: number = Number(inputJenis);
        if (
            Number.isNaN(angkaJenis) ||
            !Number.isInteger(angkaJenis) ||
            angkaJenis < 1 ||
            angkaJenis > 3
        ) {
            console.log("[ERROR] Masukkan pilihan 1, 2, 3, atau tekan Enter untuk melewati!");
            continue;
        }

        switch (angkaJenis) {
            case 1:
                jenisBaru = "Motor";
                break;
            case 2:
                jenisBaru = "Mobil";
                break;
            case 3:
                jenisBaru = "Truk";
                break;
        }
        break;
    }

    // 3. Pembaruan Durasi Parkir (opsional diubah)
    let durasiBaru: number = dataLama.durasiJam;
    while (true) {
        const inputDurasi: string = inputTeks(
            `Lama parkir [${dataLama.durasiJam} jam]: `
        );

        if (inputDurasi === "") {
            break;
        }

        const angkaDurasi: number = Number(inputDurasi);
        if (
            Number.isNaN(angkaDurasi) ||
            !Number.isInteger(angkaDurasi) ||
            angkaDurasi < 1 ||
            angkaDurasi > 100000
        ) {
            console.log("[ERROR] Masukkan bilangan bulat antara 1 sampai 100000, atau tekan Enter untuk melewati!");
            continue;
        }

        durasiBaru = angkaDurasi;
        break;
    }

    // 4. Pembaruan Kategori Hari (opsional diubah)
    let hariBaru: number = dataLama.hari;
    while (true) {
        const inputHari: string = inputTeks(
            `Hari [${dataLama.hari}: 1=Senin-Jumat, 2=Sabtu, 3=Minggu]: `
        );

        if (inputHari === "") {
            break;
        }

        const angkaHari: number = Number(inputHari);
        if (
            Number.isNaN(angkaHari) ||
            !Number.isInteger(angkaHari) ||
            angkaHari < 1 ||
            angkaHari > 3
        ) {
            console.log("[ERROR] Masukkan pilihan 1, 2, 3, atau tekan Enter untuk melewati!");
            continue;
        }

        hariBaru = angkaHari;
        break;
    }

    // 5. Pembaruan Status Member (opsional diubah)
    let memberBaru: boolean = dataLama.isMember;
    while (true) {
        const inputStatus: string = inputTeks(
            `Apakah member? [${dataLama.isMember ? "ya" : "tidak"}] (ya/tidak): `
        ).toLowerCase();

        if (inputStatus === "") {
            break;
        }

        if (inputStatus === "ya") {
            memberBaru = true;
            break;
        } else if (inputStatus === "tidak") {
            memberBaru = false;
            break;
        }

        console.log("[ERROR] Masukkan ya, tidak, atau tekan Enter untuk melewati!");
    }

    // 6. Pembaruan Metode Pembayaran (opsional diubah)
    let metodeBaru: number = dataLama.metodeBayar;
    while (true) {
        const inputMetode: string = inputTeks(
            `Metode bayar [${dataLama.metodeBayar}: 1=Tunai, 2=E-Money, 3=QRIS]: `
        );

        if (inputMetode === "") {
            break;
        }

        const angkaMetode: number = Number(inputMetode);
        if (
            Number.isNaN(angkaMetode) ||
            !Number.isInteger(angkaMetode) ||
            angkaMetode < 1 ||
            angkaMetode > 3
        ) {
            console.log("[ERROR] Masukkan pilihan 1, 2, 3, atau tekan Enter untuk melewati!");
            continue;
        }

        metodeBaru = angkaMetode;
        break;
    }

    // Menyusun objek masukan terbaru
    const dataBaru: InputParkir = {
        platNomor: platBaru,
        jenisKendaraan: jenisBaru,
        durasiJam: durasiBaru,
        hari: hariBaru,
        isMember: memberBaru,
        metodeBayar: metodeBaru
    };

    // Menghitung ulang biaya parkir dan diskon dengan ID yang sama
    daftarTransaksi[indeks] = hitungTransaksi(dataBaru, id);

    console.log("\n[BERHASIL] Data transaksi berhasil diperbarui!");
    tampilkanDetail(daftarTransaksi[indeks]);
}
// 10. FITUR DELETE

// Menghapus transaksi berdasarkan ID dengan konfirmasi (y/n)
function hapusTransaksi(): void {
    console.log("\n========== HAPUS TRANSAKSI ==========");

    // Kasus tepi: apabila belum ada data transaksi yang tersimpan
    if (daftarTransaksi.length === 0) {
        console.log("Belum ada transaksi yang tersimpan.");
        return;
    }

    // Membaca ID transaksi yang akan dihapus
    const id: string = inputTeks(
        "Masukkan ID transaksi yang akan dihapus: "
    ).toUpperCase();

    // Validasi ID tidak boleh kosong
    if (id === "") {
        console.log("[ERROR] ID transaksi tidak boleh kosong!");
        return;
    }

    // Mencari posisi indeks transaksi di dalam array
    const indeks: number = daftarTransaksi.findIndex(
        (item) => item.id === id
    );

    // Kasus tepi: apabila ID tidak ditemukan
    if (indeks === -1) {
        console.log(`[ERROR] Transaksi dengan ID "${id}" tidak ditemukan!`);
        return;
    }

    // Menampilkan detail transaksi yang akan dihapus sebagai bahan konfirmasi
    tampilkanDetail(daftarTransaksi[indeks]);

    // Perulangan validasi konfirmasi penghapusan (y/n)
    while (true) {
        const konfirmasi: string = inputTeks(
            "Yakin ingin menghapus transaksi ini? (y/n): "
        ).toLowerCase();

        if (konfirmasi === "y") {
            // Menghapus 1 elemen pada posisi indeks menggunakan metode splice
            daftarTransaksi.splice(indeks, 1);
            console.log(
                `[BERHASIL] Transaksi ${id} berhasil dihapus! (Sisa data: ${daftarTransaksi.length})`
            );
            break;
        } else if (konfirmasi === "n") {
            console.log("Penghapusan transaksi dibatalkan.");
            break;
        }

        console.log("[ERROR] Pilihan tidak valid! Masukkan y atau n.");
    }
}
 
// 11. FITUR SEARCH

// Mencari transaksi berdasarkan kata kunci (case-insensitive) dan filter ganda
function cariTransaksi(): void {
    console.log("\n========== CARI TRANSAKSI ==========");

    // Kasus tepi: memeriksa apakah data transaksi masih kosong
    if (daftarTransaksi.length === 0) {
        console.log("Data transaksi masih kosong.");
        return;
    }

    // Membaca kata kunci pencarian dan mengubah ke huruf kecil (case-insensitive)
    const keyword: string = inputTeks(
        "Masukkan kata kunci (ID / Plat Nomor / Jenis Kendaraan, kosongkan untuk semua): "
    ).toLowerCase();

    // Filter 1: Kategori jenis kendaraan
    console.log("\nFilter jenis kendaraan:");
    console.log("0. Semua kendaraan");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");

    const filterJenis: number = inputAngka(
        "Pilih filter kendaraan (0-3): ",
        0,
        3
    );

    let jenisFilter: string = "";
    switch (filterJenis) {
        case 1:
            jenisFilter = "Motor";
            break;
        case 2:
            jenisFilter = "Mobil";
            break;
        case 3:
            jenisFilter = "Truk";
            break;
        default:
            jenisFilter = "";
            break;
    }

    // Filter 2: Status keanggotaan (Member / Non-Member)
    console.log("\nFilter status member:");
    console.log("0. Semua status");
    console.log("1. Member");
    console.log("2. Non-Member");

    const filterMember: number = inputAngka(
        "Pilih filter status (0-2): ",
        0,
        2
    );

    // Menyaring data transaksi berdasarkan kata kunci dan kedua filter
    const hasil: TransaksiParkir[] = daftarTransaksi.filter((item) => {
        const cocokKeyword: boolean =
            keyword === "" ||
            item.platNomor.toLowerCase().includes(keyword) ||
            item.jenisKendaraan.toLowerCase().includes(keyword) ||
            item.id.toLowerCase().includes(keyword);

        const cocokJenis: boolean =
            filterJenis === 0 ||
            item.jenisKendaraan.toLowerCase() === jenisFilter.toLowerCase();

        const cocokMember: boolean =
            filterMember === 0 ||
            (filterMember === 1 && item.isMember) ||
            (filterMember === 2 && !item.isMember);

        return cocokKeyword && cocokJenis && cocokMember;
    });

    console.log("\n========== HASIL PENCARIAN ==========");

    // Kasus tepi: apabila tidak ada transaksi yang cocok dengan kriteria
    if (hasil.length === 0) {
        console.log("Tidak ada transaksi yang cocok dengan kriteria pencarian.");
        console.log("Jumlah data ditemukan: 0");
        return;
    }

    // Menggunakan perulangan for klasik untuk menampilkan daftar hasil bernomor dan total tarif
    let totalTarifHasil: number = 0;
    for (let i: number = 0; i < hasil.length; i++) {
        const transaksi: TransaksiParkir = hasil[i];
        totalTarifHasil = totalTarifHasil + transaksi.totalBayar;

        console.log("--------------------------------------");
        console.log(`Hasil #${i + 1}`);
        console.log(`ID          : ${transaksi.id}`);
        console.log(`Plat Nomor  : ${transaksi.platNomor}`);
        console.log(`Kendaraan   : ${transaksi.jenisKendaraan}`);
        console.log(`Durasi      : ${transaksi.durasiJam} jam`);
        console.log(`Status      : ${transaksi.isMember ? "Member" : "Non-Member"}`);
        console.log(`Total Bayar : Rp ${transaksi.totalBayar}`);
    }

    // Menghitung rata-rata tarif hasil pencarian menggunakan operator /=
    let rataRataHasil: number = totalTarifHasil;
    rataRataHasil /= hasil.length;

    console.log("--------------------------------------");
    console.log(`Jumlah data ditemukan : ${hasil.length} transaksi`);
    console.log(`Total tarif hasil     : Rp ${totalTarifHasil}`);
    console.log(`Rata-rata tarif hasil : Rp ${Math.round(rataRataHasil)}`);
}
// 12. MENU UTAMA

// Menampilkan pilihan menu aplikasi
function tampilkanMenu(): void {
    console.log("\n======================================");
    console.log("       SISTEM MANAJEMEN PARKIR        ");
    console.log(`   Total Transaksi Tersimpan: ${daftarTransaksi.length} data`);
    console.log("======================================");
    console.log("1. Tambah Transaksi (Create)");
    console.log("2. Lihat Transaksi (Read)");
    console.log("3. Ubah Transaksi (Update)");
    console.log("4. Hapus Transaksi (Delete)");
    console.log("5. Cari Transaksi (Search)");
    console.log("6. Keluar");
    console.log("======================================");
}

// Memeriksa apakah pilihan menu valid
function validasiMenu(pilihan: string): boolean {
    return ["1", "2", "3", "4", "5", "6"].includes(pilihan);
}

// 13. PROGRAM UTAMA


// Menjalankan aplikasi dan mengatur perulangan menu
function main(): void {
    console.log("======================================");
    console.log("       KASIR TARIF PARKIR KAMPUS      ");
    console.log("======================================");
    console.log("Selamat datang di aplikasi parkir!");

    let berjalan: boolean = true;

    // Menu akan terus ditampilkan selama berjalan bernilai true
    while (berjalan) {
        tampilkanMenu();

        const pilihan: string = inputTeks(
            "Pilih menu (1-6): "
        );

        // Memeriksa pilihan menu
        if (!validasiMenu(pilihan)) {
            console.log(`[ERROR] Pilihan menu "${pilihan}" tidak valid! Silakan pilih 1-6.`);
            continue;
        }

        // Menjalankan fitur sesuai pilihan pengguna
        switch (pilihan) {
           case "1":
                // Perulangan agar pengguna dapat menambah transaksi berulang tanpa kembali ke menu utama
                while (true) {
                    tambahTransaksi();

                    let tambahLagi: string = "";

                    // Validasi input konfirmasi tambah transaksi lagi (y/n)
                    while (true) {
                        tambahLagi = inputTeks(
                            "\nIngin tambah transaksi lagi? (y/n): "
                        ).toLowerCase();

                        if (tambahLagi === "y" || tambahLagi === "n") {
                            break;
                        }

                        console.log("[ERROR] Pilihan tidak valid! Masukkan y atau n.");
                    }

                    if (tambahLagi === "n") {
                        break;
                    }
                }
                break;

            case "2":
                tampilkanSemuaTransaksi();

                if (daftarTransaksi.length > 0) {
                 while (true){
                    const lihatDetail: string = inputTeks(
                        "Lihat detail transaksi berdasarkan ID? (y/n): "
                    ).toLowerCase();

                    if (lihatDetail === "y") {
                        cariDetailID();
                     break;    
                } else if (lihatDetail === "n"){
                     break;
                }
               
                    console.log("[ERROR] Pilihan tidak valid! masukan y atau n.");
                 }
          } 
          break;

            case "3":
                ubahTransaksi();
                break;

            case "4":
                hapusTransaksi();
                break;

           case "5":
                // Perulangan agar pengguna dapat melakukan pencarian berulang tanpa kembali ke menu utama
                while (true) {
                    cariTransaksi();

                    // Jika data masih kosong, langsung kembali ke menu utama tanpa konfirmasi ulang
                    if (daftarTransaksi.length === 0) {
                        break;
                    }

                    let cariLagi: string = "";

                    // Validasi input konfirmasi pencarian lagi (y/n)
                    while (true) {
                        cariLagi = inputTeks(
                            "\nIngin mencari transaksi lagi? (y/n): "
                        ).toLowerCase();

                        if (cariLagi === "y" || cariLagi === "n") {
                            break;
                        }

                        console.log("[ERROR] Pilihan tidak valid! Masukkan y atau n.");
                    }

                    if (cariLagi === "n") {
                        break;
                    }
                }
                break;

            case "6":
                berjalan = false;
                console.log(`\nTotal transaksi sesi ini: ${daftarTransaksi.length} data`);
                console.log("\nTerima kasih telah menggunakan aplikasi!");
                break;
        }
    }
}

// Memulai program
main();

