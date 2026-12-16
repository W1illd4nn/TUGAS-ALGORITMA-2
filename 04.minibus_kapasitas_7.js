const prompt = require(`prompt-sync`)()
let jumlahPeserta = Number(prompt("Masukkan jumlah peserta :"))
let jumlahMinibus = Math.ceil(jumlahPeserta / 7)

console.log(`Jumlah peserta: ${jumlahPeserta}
Jumlah minibus: ${jumlahMinibus}`)