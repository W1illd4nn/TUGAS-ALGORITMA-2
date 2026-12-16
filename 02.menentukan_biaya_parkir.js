const prompt = require(`prompt-sync`)()
let jamMasuk = Number(prompt("Masukkan jam masuk :"))
let jamKeluar = Number(prompt("Masukkan jam keluar :"))

let lamaParkir = 0
let biaya = 0

if (jamKeluar > jamMasuk) {
    lamaParkir = jamKeluar - jamMasuk
} else {
    lamaParkir = (12 - jamMasuk) + jamKeluar
}

// menghitung biaya parkir
if (lamaParkir <= 2) {
    biaya = 2000
} else {
    biaya = 2000 + (lamaParkir - 2) * 500
}

console.log(`Lama Parkir: ${lamaParkir} jam
Biaya Parkir: Rp.${biaya}`)