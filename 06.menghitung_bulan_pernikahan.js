const prompt = require(`prompt-sync`)()
let bulanSaatIni = Number(prompt("Masukkan bulan saat ini (1-12) : "))
let nBulan = Number(prompt("Masukkan berapa bulan kedepan (1-12): "))

let bulanNikah = 0

bulanNikah = ((bulanSaatIni - 1 + nBulan) % 12) + 1

console.log(`Bulan Pernikahan: ${bulanNikah}`)