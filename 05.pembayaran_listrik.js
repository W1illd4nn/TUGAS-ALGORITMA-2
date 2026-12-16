const prompt = require(`prompt-sync`)()
let golongan = Number(prompt("Masukkan golongan listrik (1/2 : "))
let pemakaian = Number(prompt("Masukkan pemakaian listrik (kwh) :"))

let tarif = 0
let biaya = 0

// menentukan tarif berdasarkan golongan
if (golongan === 1) {
    tarif = 1000
} else if (golongan === 2) {
    tarif = 2000
} else {
    console.log("Golongan tidak valid!")
}

// menghitung pembayaran
if (golongan === 1 || golongan === 2) {
    //minimum pembayaran 100 kwh
    if (pemakaian < 100) {
        pemakaian = 100
    }

    biaya = pemakaian * tarif

    // tambahan 10% jika pemakaian 1000 kwh atau lebih
    if (pemakaian >= 1000) {
        biaya = biaya + (biaya * 0.10)
    }

console.log(`Golongan: ${golongan}
Pemakaian: ${pemakaian} kwh
Pembayaran: Rp${biaya.toLocaleString("id-ID")}`)

}