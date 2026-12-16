const prompt = require(`prompt-sync`)()
let jamMasuk = Number(prompt("Masukkan jam masuk (1-12) :"))
let jamKeluar = Number(prompt("Masukkan jam keluar (1-12) :"))

let lamaKerja = ""

if (jamKeluar > jamMasuk) {
    lamaKerja = jamKeluar - jamMasuk
} else {
    lamaKerja = (12 - jamMasuk) + jamKeluar
}

console.log(`Lama Bekerja: ${lamaKerja} jam`)