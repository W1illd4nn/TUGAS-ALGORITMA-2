const prompt = require(`prompt-sync`)()
let jamMulai = Number(prompt("Masukkan jam mulai : "))
let menitMulai = Number(prompt("Masukkan menit mulai : "))

let jamSelesai = Number(prompt("Masukkan jam selesai : "))
let menitSelesai = Number(prompt("Masukkan menit selesai : "))

// mengubah waktu menjadi menit
let waktuMulai = (jamMulai * 60) + menitMulai
let waktuSelesai = (jamSelesai * 60) + menitSelesai

// menghitung selisih waktu
if (waktuSelesai < waktuMulai) {
    waktuSelesai = waktuSelesai + (12 * 60)
}

let lamaMenit = waktuSelesai - waktuMulai

// mengubah menit menjadi jam dan menit
let jam = Math.floor(lamaMenit / 60)
let menit = lamaMenit % 60

console.log(`Lama waktu (menit): ${lamaMenit} menit
Lama waktu (jam,menit): ${jam} jam ${menit} menit`)